// Flynns site script: mobile menu + form links. No libraries.

// ===== EDIT HERE: paste your Microsoft Forms links between the quotes. =====
// While a link is empty, its button opens an email to Patrick instead.
var FORMS = {
  contact: "",     // "Contact us" form
  newsletter: "",  // Newsletter / prayer-update sign-up form
  volunteer: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=4_O3x3gK5EOb4YO8II4icEl_jqx3hMxFigm6qhexSb1UNzFFUEs5WUdZMDJEUkpOOURKNEJMUDE2Ri4u"
};
var TEAM_AREA_URL = ""; // Link to the private volunteer area (e.g. a Google Site). Empty = "ask us for access".
// ==========================================================================

(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-form]").forEach(function (a) {
    var url = FORMS[a.getAttribute("data-form")];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  });

  document.querySelectorAll("[data-team-area]").forEach(function (a) {
    if (TEAM_AREA_URL) { a.href = TEAM_AREA_URL; a.target = "_blank"; a.rel = "noopener"; }
  });

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
