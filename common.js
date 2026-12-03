/* ===================================================================
   SNACI GAMES 2026 (V5) — scripts compartidos por todas las páginas:
   menú móvil, secciones plegables, cuenta regresiva e imágenes faltantes.
   =================================================================== */
document.addEventListener("DOMContentLoaded", function () {
  // Menú móvil
  var menuBtn = document.getElementById("menu-toggle");
  var navMenu = document.getElementById("nav-menu");
  if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", isOpen);
    });
  }

  // Secciones plegables (workouts y horarios)
  document.querySelectorAll(".wod-toggle").forEach(function (header) {
    header.setAttribute("role", "button");
    header.setAttribute("tabindex", "0");
    function toggle(e) {
      e.stopPropagation();
      var body = document.getElementById(header.dataset.target);
      if (!body) return;
      var isOpen = body.classList.toggle("is-open");
      header.classList.toggle("is-open", isOpen);
      header.setAttribute("aria-expanded", isOpen);
    }
    header.addEventListener("click", toggle);
    header.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(e); }
    });
  });

  // Imágenes que todavía no existen en la carpeta → recuadro "Próximamente"
  document.querySelectorAll("img[data-pending]").forEach(function (img) {
    function swap() {
      var box = document.createElement("div");
      box.className = "img-pending";
      box.innerHTML = '<span class="g">☥</span><span>Imagen próximamente</span><span>' + img.getAttribute("src") + "</span>";
      img.replaceWith(box);
    }
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener("error", swap);
  });

  // Cuenta regresiva (solo si la página tiene #countdown)
  var cd = document.getElementById("countdown");
  if (cd && typeof SNACI_DATA !== "undefined" && SNACI_DATA.evento) {
    var target = new Date(SNACI_DATA.evento.fecha).getTime();
    var tick = function () {
      var diff = target - Date.now();
      if (diff <= 0) {
        cd.innerHTML = '<div class="u"><b>¡HOY!</b><span>Que comiencen los juegos</span></div>';
        return;
      }
      var d = Math.floor(diff / 864e5),
          h = Math.floor((diff % 864e5) / 36e5),
          m = Math.floor((diff % 36e5) / 6e4),
          s = Math.floor((diff % 6e4) / 1e3);
      var pad = function (n) { return String(n).padStart(2, "0"); };
      cd.innerHTML =
        '<div class="u"><b>' + d + '</b><span>Días</span></div>' +
        '<div class="u"><b>' + pad(h) + '</b><span>Horas</span></div>' +
        '<div class="u"><b>' + pad(m) + '</b><span>Min</span></div>' +
        '<div class="u"><b>' + pad(s) + '</b><span>Seg</span></div>';
      setTimeout(tick, 1000);
    };
    tick();
  }
});
