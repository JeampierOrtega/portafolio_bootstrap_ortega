document.addEventListener('DOMContentLoaded', () => {
    console.log("✅ script.js cargado correctamente");
  
    // --- Validación del formulario ---
    const formulario = document.getElementById('formulario-contacto');
  
    if (formulario) {
      formulario.addEventListener('submit', function (e) {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
  
        if (!nombre || !correo || !mensaje) {
          alert('Por favor, complete todos los campos.');
          return;
        }
  
        alert(`¡Gracias por tu mensaje, ${nombre}! Me pondré en contacto pronto.`);
        formulario.reset();
      });
    }
  
    // --- Animación al hacer scroll ---
    const secciones = document.querySelectorAll('section');
  
    const mostrarSeccionesVisibles = () => {
      secciones.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          sec.classList.add('mostrar');
        }
      });
    };
  
    // Mostrar al cargar
    mostrarSeccionesVisibles();
  
    // Mostrar al hacer scroll
    window.addEventListener('scroll', mostrarSeccionesVisibles);
  
    // --- Código efecto chispas al click en botón contacto ---
  
    const contactoBtn = document.getElementById('contactoBtn');
    const canvas = document.getElementById('sparkCanvas');
  
    // Verificar que existan ambos elementos
    if (!contactoBtn || !canvas) {
      console.warn("No se encontró el botón contacto o el canvas para chispas.");
      return;
    }
  
    const ctx = canvas.getContext('2d');
    let particles = [];
  
    // Ajustar canvas al tamaño de la ventana
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
  
    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 4 + 2;
        this.speedX = (Math.random() - 0.5) * 5;
        this.speedY = (Math.random() - 0.5) * 5;
        this.color = `hsl(${Math.random() * 50 + 180}, 100%, 75%)`;
        this.life = 30;
      }
  
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life--;
        this.size *= 0.95;
      }
  
      draw() {
        ctx.beginPath();
        ctx.fillStyle = this.color;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 10;
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  
    function handleParticles() {
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].life <= 0 || particles[i].size <= 0.5) {
          particles.splice(i, 1);
          i--;
        }
      }
    }
  
    function createParticles(x, y) {
      for (let i = 0; i < 20; i++) {
        particles.push(new Particle(x, y));
      }
    }
  
    contactoBtn.addEventListener('click', () => {
      const rect = contactoBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      createParticles(x, y);
    });
  
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      handleParticles();
      requestAnimationFrame(animate);
    }
  
    animate();
  
  });
// Animación para llenar las barras cuando la sección esté visible
document.addEventListener('DOMContentLoaded', () => {
    const skillBars = document.querySelectorAll('.progress-bar');
    let animated = false;
  
    function animateSkills() {
      const container = document.getElementById('skills-container');
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
  
      if (!animated && rect.top < windowHeight && rect.bottom > 0) {
        skillBars.forEach(bar => {
          const targetWidth = bar.parentElement.getAttribute('aria-valuenow') + '%';
          bar.style.width = targetWidth;
        });
        animated = true;
        window.removeEventListener('scroll', animateSkills);
      }
    }
  
    window.addEventListener('scroll', animateSkills);
    animateSkills(); // por si ya está visible al cargar
  });
  document.querySelectorAll('.accordion-button').forEach(button => {
    button.addEventListener('click', () => {
      // Esperamos un pequeño delay para que Bootstrap actualice clases (por animación)
      setTimeout(() => {
        document.querySelectorAll('.accordion-button').forEach(btn => {
          const isExpanded = btn.getAttribute('aria-expanded') === 'true';
          if (isExpanded) {
            btn.classList.add('activo');
          } else {
            btn.classList.remove('activo');
          }
        });
      }, 150); // 150ms va bien para esperar animación
    });
  });
  document.querySelectorAll('.accordion-button').forEach(button => {
    button.addEventListener('click', () => {
      // Obtener el contenido relacionado con el botón (el .accordion-body)
      const content = button.closest('.accordion-item').querySelector('.accordion-body');
  
      // Si el contenido está ya visible (tiene clase 'show'), se está cerrando, quito estilos
      if (content.classList.contains('show')) {
        content.style.backgroundColor = '';
        content.style.color = '';
      } else {
        // Se está abriendo, ponemos estilos personalizados
        content.style.backgroundColor = '#0056d2'; // azul oscuro
        content.style.color = '#fff'; // texto blanco
      }
    });
  });
  