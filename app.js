document.addEventListener("DOMContentLoaded", () => {
  // 1. Manejo del menú móvil
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // 2. Inserción de tu foto de perfil en el avatar del Navbar
  const navAvatar = document.getElementById("nav-avatar");
  if (navAvatar) {
    const img = document.createElement("img");
    img.src = "img/profile.png";
    img.alt = "Johan David Méndez Hawasly";
    img.className = "w-full h-full object-cover";

    img.onload = () => {
      navAvatar.innerHTML = "";
      navAvatar.appendChild(img);
    };
  }

  // 3. Log de descarga del CV
  const downloadBtn = document.querySelector("a[download]");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      console.log("Iniciando descarga de CV...");
    });
  }

  // 4. Efecto visual al hacer scroll en el Navbar
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("shadow-lg", "bg-brandDark/95", "py-2");
    } else {
      navbar.classList.remove("shadow-lg", "bg-brandDark/95", "py-2");
    }
  });

  // 5. Animación de aparición suave para las tarjetas de proyectos
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("opacity-100", "translate-y-0");
        entry.target.classList.remove("opacity-0", "translate-y-10");
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".group.relative").forEach((projectCard) => {
    projectCard.classList.add("transition-all", "duration-700", "opacity-0", "translate-y-10");
    observer.observe(projectCard);
  });
});