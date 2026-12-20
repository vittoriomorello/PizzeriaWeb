// Gestione delle schede del menù: Pizze / Dolci / Bevande
var tabs = document.querySelectorAll("nav button");
var panels = document.querySelectorAll(".tm-tab-content");

tabs.forEach(function (btn) {
  btn.addEventListener("click", function () {
    tabs.forEach(function (b) { b.classList.remove("active"); });
    panels.forEach(function (p) { p.classList.remove("active"); });
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});
