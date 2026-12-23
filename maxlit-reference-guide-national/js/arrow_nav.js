/* script2.js
 * For lesson HTML nav:
 * - Active state based on current page (data-extlink / href)
 * - Expands all collapsed parents containing active link
 * - Prev/Next buttons navigate within active link's closest .card-body
 *
 * CHANGE REQUEST (your ask):
 * ✅ Keep this script as the baseline
 * ✅ Only change the "navigation" mechanism to be a CLICK interaction
 *    (instead of window.location.href), for BOTH:
 *      - arrow nav (Prev/Next)
 *      - clicking items in the nav menu
 *
 * Robust current-page detection:
 *  1) location.pathname
 *  2) sessionStorage["NAV_LAST_TARGET"]
 *  3) document.title vs nav link text
 */

(function () {
  "use strict";

  // -------------------------
  // Utilities
  // -------------------------

  function cssEscapeSafe(sel) {
    // CSS.escape isn't available in some environments
    if (window.CSS && typeof window.CSS.escape === "function") return window.CSS.escape(sel);
    // minimal escape: quotes and backslashes
    return String(sel).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  }

  function normalizePathFromUrlish(urlish) {
    if (!urlish) return "";
    var s = String(urlish).trim();

    // strip query/hash if raw
    s = s.split("#")[0].split("?")[0];

    // ignore placeholders
    if (!s || s === "#" || s === "/#" || s.toLowerCase().indexOf("javascript") === 0) return "";

    // Resolve to a pathname when possible
    try {
      var u = new URL(s, window.location.origin);
      s = u.pathname || "";
    } catch (e) {
      // best effort
    }

    if (s && s.charAt(0) !== "/") s = "/" + s;
    if (s.length > 1 && s.charAt(s.length - 1) === "/") s = s.slice(0, -1);

    return s.toLowerCase();
  }

  function getNavTarget(a) {
    if (!a) return "";
    // Nav uses lowercase data-extlink; resources elsewhere use data-extLink
    return (
      a.getAttribute("data-extlink") ||
      a.getAttribute("data-extLink") ||
      a.getAttribute("href") ||
      ""
    );
  }

  function getNavDisplayText(a) {
    if (!a) return "";
    var p = a.querySelector("p");
    var t = p ? p.textContent : a.textContent;
    return (t || "").trim().toLowerCase();
  }

  // Turn a nav <a> into a real clickable link, then click it.
  // This avoids direct window.location.* which some platforms block.
  function navigateByClick(aOrUrl, fallbackUrl) {
    try {
      if (!aOrUrl) return false;

      // If passed an element
      if (aOrUrl && aOrUrl.nodeType === 1) {
        var a = aOrUrl;

        var raw = getNavTarget(a);
        var tgt = raw && raw !== "#" ? raw : "";
        if (!tgt) return false;

        // Store for active detection on next load
        try { sessionStorage.setItem("NAV_LAST_TARGET", tgt); } catch (e0) {}

        // Make sure it has a real href so the platform treats it like normal nav
        try { a.setAttribute("href", tgt); } catch (e1) {}

        // Click it (native navigation)
        a.click();
        return true;
      }

      // If passed a URL string
      var url = String(aOrUrl || fallbackUrl || "");
      if (!url || url === "#") return false;

      // create a temporary anchor and click it
      var temp = document.createElement("a");
      temp.href = url;
      temp.style.display = "none";
      document.body.appendChild(temp);

      try { sessionStorage.setItem("NAV_LAST_TARGET", url); } catch (e2) {}

      temp.click();
      document.body.removeChild(temp);
      return true;
    } catch (e) {
      return false;
    }
  }

  // -------------------------
  // Active detection
  // -------------------------

  function findActiveNavLink() {
    var navLinks = document.querySelectorAll('#nav_root a[data-type="internal"]');
    if (!navLinks.length) return null;

    var currentPath = normalizePathFromUrlish(window.location.pathname);
    var lastTarget = normalizePathFromUrlish(sessionStorage.getItem("NAV_LAST_TARGET") || "");
    var titleText = (document.title || "").trim().toLowerCase();

    // Helper: match a nav link by path
    function matchByPath(pathNeedle) {
      if (!pathNeedle) return null;
      for (var i = 0; i < navLinks.length; i++) {
        var tgt = normalizePathFromUrlish(getNavTarget(navLinks[i]));
        if (!tgt) continue;
        if (tgt === pathNeedle) return navLinks[i];
      }
      return null;
    }

    // 1) try pathname exact
    var hit = matchByPath(currentPath);
    if (hit) return hit;

    // 2) try last clicked target
    hit = matchByPath(lastTarget);
    if (hit) return hit;

    // 3) fallback: match by title == nav text (unique per page in practice)
    if (titleText) {
      for (var j = 0; j < navLinks.length; j++) {
        if (getNavDisplayText(navLinks[j]) === titleText) return navLinks[j];
      }
    }

    return null;
  }

  // -------------------------
  // Active styling + expansion
  // -------------------------

  function clearExistingActive() {
    var existing = document.querySelectorAll('#nav_root a.active, #nav_root a.is-active');
    for (var i = 0; i < existing.length; i++) {
      existing[i].classList.remove("active", "is-active");
      existing[i].removeAttribute("aria-current");
      var p = existing[i].querySelector("p");
      if (p) p.classList.remove("active", "is-active");
    }
  }

  function setActive(a) {
    clearExistingActive();
    if (!a) return;

    a.classList.add("active", "is-active");
    a.setAttribute("aria-current", "page");

    var p = a.querySelector("p");
    if (p) p.classList.add("active", "is-active");
  }

  function showCollapse(el) {
    if (!el) return;

    // Prefer Bootstrap 5 if present
    if (window.bootstrap && window.bootstrap.Collapse) {
      var inst = window.bootstrap.Collapse.getOrCreateInstance(el, { toggle: false });
      inst.show();
      return;
    }

    // Fallback
    el.classList.add("show");
    el.style.height = "auto";
  }

  function expandParents(a) {
    if (!a) return;

    // Expand every ancestor that is a .collapse container
    var node = a.parentElement;
    while (node && node !== document.body) {
      if (node.classList && node.classList.contains("collapse")) {
        showCollapse(node);

        // Mark its controlling button expanded
        var id = node.getAttribute("id");
        if (id) {
          var btn = document.querySelector('[data-bs-target="#' + cssEscapeSafe(id) + '"]');
          if (btn) {
            btn.classList.remove("collapsed");
            btn.setAttribute("aria-expanded", "true");
          }
        }
      }
      node = node.parentElement;
    }
  }

  // -------------------------
  // Prev/Next within active card-body
  // -------------------------

  function scopedLinkList(activeA) {
    if (!activeA) return { links: [], idx: -1 };

    var cardBody = activeA.closest(".card-body");
    if (!cardBody) return { links: [], idx: -1 };

    var all = cardBody.querySelectorAll('a[data-type="internal"]');
    var links = [];
    for (var i = 0; i < all.length; i++) {
      var tgt = normalizePathFromUrlish(getNavTarget(all[i]));
      if (!tgt) continue;
      links.push(all[i]);
    }

    var activeTgt = normalizePathFromUrlish(getNavTarget(activeA));
    var idx = -1;
    for (var j = 0; j < links.length; j++) {
      var t = normalizePathFromUrlish(getNavTarget(links[j]));
      if (links[j] === activeA || (activeTgt && t === activeTgt)) {
        idx = j;
        break;
      }
    }

    return { links: links, idx: idx };
  }

  function setBtnDisabled(btn, disabled) {
    if (!btn) return;
    btn.disabled = !!disabled;
    btn.classList.toggle("disabled", !!disabled);
    btn.setAttribute("aria-disabled", disabled ? "true" : "false");

    // update circle classes (your markup uses is-prev-active / is-active)
    var circle = btn.querySelector(".top-nav-icon-circle");
    if (circle) {
      circle.classList.remove("is-active", "is-prev-active");
      circle.classList.toggle("is-inactive", !!disabled);
      if (!disabled) {
        if (btn.getAttribute("data-nav") === "prev") circle.classList.add("is-prev-active");
        else circle.classList.add("is-active");
      }
    }
  }

  function wirePrevNext(activeA) {
    var scoped = scopedLinkList(activeA);
    var links = scoped.links;
    var idx = scoped.idx;

    var prevBtns = document.querySelectorAll('.top-page-nav button[data-nav="prev"]');
    var nextBtns = document.querySelectorAll('.top-page-nav button[data-nav="next"]');

    if (!links.length || idx < 0) {
      for (var a = 0; a < prevBtns.length; a++) setBtnDisabled(prevBtns[a], true);
      for (var b = 0; b < nextBtns.length; b++) setBtnDisabled(nextBtns[b], true);
      return;
    }

    var hasPrev = idx > 0;
    var hasNext = idx < links.length - 1;

    for (var p = 0; p < prevBtns.length; p++) setBtnDisabled(prevBtns[p], !hasPrev);
    for (var n = 0; n < nextBtns.length; n++) setBtnDisabled(nextBtns[n], !hasNext);

    function goTo(newIdx) {
      if (newIdx < 0 || newIdx >= links.length) return;

      var targetA = links[newIdx];
      if (!targetA) return;

      // ✅ NEW: click navigation instead of window.location.href
      navigateByClick(targetA);
    }

    function onClick(e) {
      e.preventDefault();
      var dir = this.getAttribute("data-nav");
      if (dir === "prev" && hasPrev) goTo(idx - 1);
      if (dir === "next" && hasNext) goTo(idx + 1);
    }

    for (var p2 = 0; p2 < prevBtns.length; p2++) prevBtns[p2].onclick = onClick;
    for (var n2 = 0; n2 < nextBtns.length; n2++) nextBtns[n2].onclick = onClick;
  }

  // -------------------------
  // Nav link click handling
  // -------------------------

  function wireNavClicks() {
    // Use event delegation so we override other handlers
    document.addEventListener(
      "click",
      function (e) {
        var a =
          e.target && e.target.closest
            ? e.target.closest('#nav_root a[data-type="internal"]')
            : null;
        if (!a) return;

        var raw = getNavTarget(a);
        var tgt = raw && raw !== "#" ? raw : "";
        if (!tgt) return;

        // store last clicked for robust active matching
        try { sessionStorage.setItem("NAV_LAST_TARGET", tgt); } catch (e0) {}

        // prevent "#" behavior
        e.preventDefault();

        // ✅ NEW: click navigation instead of window.location.href
        // Ensure href is real and click the element (platform-native nav)
        navigateByClick(a);
      },
      true // capture to beat other handlers
    );
  }

  // -------------------------
  // Init
  // -------------------------

  function init() {
    wireNavClicks();

    var activeA = findActiveNavLink();
    setActive(activeA);
    expandParents(activeA);
    wirePrevNext(activeA);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();