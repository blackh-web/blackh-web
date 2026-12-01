document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú hamburguesa en dispositivos móviles
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Cerrar el menú móvil automáticamente al tocar un enlace
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });

  // 2. Manejo del formulario de contacto
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      formFeedback.textContent = 'Por favor completa todos los campos obligatorios.';
      return;
    }

    const bodyText = `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`;
    const mailtoLink = `mailto:mangblackh@gmail.com?subject=${encodeURIComponent(
      `${subject} - ${name}`
    )}&body=${encodeURIComponent(bodyText)}`;

    formFeedback.textContent = 'Abriendo tu aplicación de correo para enviar el mensaje...';
    window.location.href = mailtoLink;
    contactForm.reset();
  });
});