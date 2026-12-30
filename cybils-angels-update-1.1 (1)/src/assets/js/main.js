// Small progressive enhancements. Every page and form works without this file.
(function () {
  "use strict";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 1061px)").addEventListener("change", function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  // Date fields: no dates in the past
  var today = new Date();
  var iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  document.querySelectorAll('input[type="date"][data-future]').forEach(function (el) {
    el.min = iso;
  });

  // Resume upload: Netlify Forms accepts up to 8 MB per submission
  var MAX = 8 * 1024 * 1024;
  document.querySelectorAll('input[type="file"][data-max-size]').forEach(function (input) {
    var msg = document.createElement("p");
    msg.className = "file-error";
    msg.id = input.id + "-error";
    msg.setAttribute("role", "alert");
    msg.hidden = true;
    input.insertAdjacentElement("afterend", msg);
    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      if (file && file.size > MAX) {
        input.value = "";
        msg.textContent = "That file is larger than 8 MB. Please upload a smaller PDF or Word file.";
        msg.hidden = false;
        input.setAttribute("aria-describedby", (input.getAttribute("aria-describedby") || "") + " " + msg.id);
      } else {
        msg.hidden = true;
      }
    });
  });

  // Print buttons
  document.querySelectorAll("[data-print]").forEach(function (btn) {
    btn.addEventListener("click", function () { window.print(); });
  });

  // Prevent double submission
  document.querySelectorAll("form[data-netlify]").forEach(function (form) {
    form.addEventListener("submit", function () {
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.dataset.label = btn.dataset.label || btn.textContent;
        btn.disabled = true;
        btn.textContent = "Sending...";
      }
    });
  });

  // Reset the button if the visitor comes back to the form with the Back button
  window.addEventListener("pageshow", function () {
    document.querySelectorAll('form[data-netlify] button[type="submit"]').forEach(function (btn) {
      if (btn.dataset.label) {
        btn.disabled = false;
        btn.textContent = btn.dataset.label;
      }
    });
  });
})();
