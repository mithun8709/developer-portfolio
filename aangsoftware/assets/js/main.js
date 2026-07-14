/* ============================================================
   AangSoftware — Navigation interactions
   Vanilla JavaScript. No jQuery.
============================================================ */
(function () {
  "use strict";

  var header = document.getElementById("asHeader");
  var overlay = document.getElementById("asOverlay");
  var page = document.getElementById("asPage");
  var triggers = document.querySelectorAll(".as-menu__item[data-mega]");
  var megas = document.querySelectorAll(".as-mega");

  var openName = null;
  var closeTimer = null;
  var HOVER_CLOSE_DELAY = 160; // small grace period when moving between trigger and panel

  /* ----------------------------------------------------------
     Sticky header shadow on scroll
  ---------------------------------------------------------- */
  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----------------------------------------------------------
     Mega menu open / close
  ---------------------------------------------------------- */
  function getMega(name) {
    return document.querySelector('.as-mega[data-mega-panel="' + name + '"]');
  }

  function getTrigger(name) {
    return document.querySelector('.as-menu__item[data-mega="' + name + '"]');
  }

  function openMega(name) {
    clearTimeout(closeTimer);
    if (openName === name) return;
    if (openName) closeMega(true); // instantly swap when moving between menus

    var mega = getMega(name);
    var trigger = getTrigger(name);
    if (!mega || !trigger) return;

    mega.classList.add("is-open");
    trigger.classList.add("is-open");
    trigger.querySelector(".as-menu__link").setAttribute("aria-expanded", "true");
    overlay.classList.add("is-visible");
    if (page) page.classList.add("is-blurred");
    openName = name;
  }

  function closeMega(keepOverlay) {
    clearTimeout(closeTimer);
    if (!openName) return;

    var mega = getMega(openName);
    var trigger = getTrigger(openName);
    if (mega) mega.classList.remove("is-open");
    if (trigger) {
      trigger.classList.remove("is-open");
      trigger.querySelector(".as-menu__link").setAttribute("aria-expanded", "false");
    }
    openName = null;

    if (!keepOverlay) {
      overlay.classList.remove("is-visible");
      if (page) page.classList.remove("is-blurred");
    }
  }

  function scheduleClose() {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(function () {
      closeMega(false);
    }, HOVER_CLOSE_DELAY);
  }

  // Hover + click + keyboard on triggers
  triggers.forEach(function (item) {
    var name = item.getAttribute("data-mega");
    var link = item.querySelector(".as-menu__link");

    item.addEventListener("mouseenter", function () {
      openMega(name);
    });
    item.addEventListener("mouseleave", scheduleClose);

    link.addEventListener("click", function () {
      if (openName === name) {
        closeMega(false);
      } else {
        openMega(name);
      }
    });

    link.addEventListener("focus", function () {
      openMega(name);
    });
  });

  // Keep open while hovering the panel itself
  megas.forEach(function (mega) {
    mega.addEventListener("mouseenter", function () {
      clearTimeout(closeTimer);
    });
    mega.addEventListener("mouseleave", scheduleClose);
  });

  // Close on ESC
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && openName) {
      var trigger = getTrigger(openName);
      closeMega(false);
      if (trigger) trigger.querySelector(".as-menu__link").focus();
    }
  });

  // Close on outside click
  document.addEventListener("click", function (e) {
    if (!openName) return;
    if (!e.target.closest(".as-mega") && !e.target.closest(".as-menu__item[data-mega]")) {
      closeMega(false);
    }
  });

  // Close when clicking the overlay
  overlay.addEventListener("click", function () {
    closeMega(false);
  });

  // Close when focus leaves the header entirely (tab navigation)
  document.addEventListener("focusin", function (e) {
    if (openName && !header.contains(e.target)) {
      closeMega(false);
    }
  });

  /* ----------------------------------------------------------
     Mega menu category panes (left nav -> right content swap)
  ---------------------------------------------------------- */
  document.querySelectorAll(".as-mega__cat").forEach(function (cat) {
    function activate() {
      var paneId = cat.getAttribute("data-pane");
      var card = cat.closest(".as-mega__card");
      if (!card || !paneId) return;

      card.querySelectorAll(".as-mega__cat").forEach(function (c) {
        c.classList.toggle("is-active", c === cat);
      });
      card.querySelectorAll(".as-mega__pane").forEach(function (pane) {
        pane.classList.toggle(
          "is-active",
          pane.getAttribute("data-pane-id") === paneId
        );
      });
    }

    cat.addEventListener("mouseenter", activate);
    cat.addEventListener("click", activate);
    cat.addEventListener("focus", activate);
  });
})();
