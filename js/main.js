// Animación fade-in al hacer scroll
function onScrollFade() {
  const elements = document.querySelectorAll('.fade-in');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', onScrollFade);
window.addEventListener('load', onScrollFade);

// Menú móvil
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

function toggleMenu() {
  nav.classList.toggle('open');
  hamburger.classList.toggle('open');
  const expanded = hamburger.getAttribute('aria-expanded') === 'true';
  hamburger.setAttribute('aria-expanded', String(!expanded));
}

hamburger.addEventListener('click', toggleMenu);
hamburger.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleMenu();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const message = document.getElementById('formMessage');

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // evitar redirección

    if (!form.checkValidity()) {
      message.textContent = 'Por favor completá todos los campos correctamente.';
      message.style.color = 'red';
      return;
    }

    const formData = new FormData(form);

    try {
      const response = await fetch('https://formsubmit.co/ajax/lumasiconsultora@gmail.com', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      });

      if (response.ok) {
        message.textContent = 'Gracias por tu mensaje. Te responderemos pronto.';
        message.style.color = 'green';
        form.reset();
      } else {
        message.textContent = 'Hubo un error al enviar el formulario.';
        message.style.color = 'red';
      }
    } catch (error) {
      message.textContent = 'Error de conexión. Intentá más tarde.';
      message.style.color = 'red';
    }
  });
});
