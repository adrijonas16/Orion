// ../js/main.js
document.addEventListener("DOMContentLoaded", () => {
  // =====================
  // NAVBAR (toggle + active link)
  // =====================
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("show");
    });

    // cerrar menú al hacer click en cualquier link
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
      })
    );

    // cerrar al hacer click fuera
    document.addEventListener("click", (e) => {
      if (
        navLinks.classList.contains("show") &&
        !e.target.closest(".v483_10")
      ) {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    // cerrar al cambiar a desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });

    // marcar link activo según la URL
    const current = window.location.pathname.split("/").pop();
    navLinks.querySelectorAll("a").forEach((link) => {
      if (link.getAttribute("href") === current) {
        link.classList.add("active");
      }
    });
  }

  // =====================
  // FAQ toggle
  // =====================
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const header = item.querySelector(".faq-content h3");
    const answer = item.querySelector(".faq-content p");

    if (!header || !answer) return;

    // accesibilidad
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.setAttribute("aria-expanded", "false");
    answer.setAttribute("aria-hidden", "true");
    answer.style.maxHeight = "0";
    answer.style.overflow = "hidden";

    const toggle = () => {
      const opening = item.classList.toggle("open");
      item.setAttribute("aria-expanded", String(opening));

      if (opening) {
        answer.style.maxHeight = answer.scrollHeight + "px";
        answer.setAttribute("aria-hidden", "false");
      } else {
        answer.style.maxHeight = "0";
        answer.setAttribute("aria-hidden", "true");
      }
    };

    item.addEventListener("click", toggle);
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });

  // reajustar altura de FAQs abiertas al redimensionar
  window.addEventListener("resize", () => {
    document.querySelectorAll(".faq-item.open .faq-content p").forEach((p) => {
      p.style.maxHeight = p.scrollHeight + "px";
    });
  });

  // =====================
  // Presupuesto (slider live)
  // =====================
  const slider = document.getElementById("presupuesto");
  const valor = document.getElementById("valor-presupuesto");

  if (slider && valor) {
    slider.addEventListener("input", () => {
      valor.textContent = `S/.${slider.value}`;
    });
  }

  // =====================
  // EmailJs
  // =====================

  (function () {
    emailjs.init("5C8XDYy-ZL1cuiVTN"); // <- reemplaza
  })();

  // =====================
  // Formulario con EmailJS
  // =====================
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // unir checkboxes "motivos"
      const motivosChecked =
        Array.from(form.querySelectorAll('input[name="motivos"]:checked'))
          .map((i) => i.value)
          .join(", ") || "No especificado";

      // añadir input oculto
      let hidden = form.querySelector('input[name="motivos"]');
      if (!hidden) {
        hidden = document.createElement("input");
        hidden.type = "hidden";
        hidden.name = "motivos";
        form.appendChild(hidden);
      }
      hidden.value = motivosChecked;

      // enviar con EmailJS
      emailjs.sendForm("prueba_orion", "template_bmubbz4", form).then(
        () => {
          alert("✅ Mensaje enviado. ¡Gracias!");
          form.reset();
          if (valor) valor.textContent = "S/.1000"; // reset slider
        },
        (error) => {
          console.error("EmailJS error:", error);
          alert("❌ Ocurrió un error al enviar. Revisa la consola.");
        }
      );
    });
  }
});
