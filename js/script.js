/**
 * Cebernet - Soluciones Informáticas Profesionales
 * Script de interactividad, efectos de navegación y animaciones dinámicas.
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. INICIALIZACIÓN DE ANIMACIONES (AOS Library)
  // Configuración premium para que las animaciones ocurran de manera fluida al hacer scroll
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,     // Duración de la animación en milisegundos (1 segundo)
      once: true,         // La animación ocurre solo una vez al hacer scroll hacia abajo
      offset: 120,        // Distancia en píxeles para activar la animación antes de que el elemento entre en pantalla
      easing: 'ease-out-cubic' // Curva de aceleración suavizada
    });
  }

  // 2. EFECTO DINÁMICO EN EL ENCABEZADO (Navbar Sticky Blur Accent)
  // Añade una sombra y un fondo más sólido al hacer scroll para mejorar la legibilidad sobre el contenido
  const header = document.querySelector('.site-header');
  
  const handleHeaderScroll = () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 10px 30px rgba(2, 7, 20, 0.5)';
      header.style.background = 'rgba(3, 10, 28, 0.9)';
    } else {
      header.style.boxShadow = 'none';
      header.style.background = 'rgba(3, 10, 28, 0.75)';
    }
  };

  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Ejecución inicial por si la página carga con scroll activo

  // 3. DESPLAZAMIENTO SUAVE ADAPTADO (Smooth Scroll)
  // Mejora la transición al hacer clic en los enlaces del menú de navegación
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        // Calculamos la altura del header para que el scroll no tape los títulos de las secciones
        const headerOffset = header.offsetHeight || 80;
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // 4. PREPARACIÓN Y ARQUITECTURA PARA EL PRÓXIMO FORMULARIO
  // Esta función quedará lista para procesar, validar y enviar los datos del formulario de contacto
  window.initContactForm = (formId) => {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      // Captura de datos de manera limpia
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      
      // Estado visual: Deshabilitar botón para evitar doble envío
      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        console.log('Procesando datos del formulario de Cebernet:', data);
        
        // Aquí conectaremos la API, EmailJS, o n8n automation próximamente...
        // Ejemplo ficticio de éxito:
        alert('¡Mensaje enviado con éxito! Nos comunicaremos contigo en la menor brevedad.');
        form.reset();
        
      } catch (error) {
        console.error('Error al enviar el formulario:', error);
        alert('Hubo un inconveniente al enviar tu mensaje. Por favor, inténtalo de nuevo o contáctanos por WhatsApp.');
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  };

  console.log('Cebernet Core Engine listo y cargado con éxito.');
});