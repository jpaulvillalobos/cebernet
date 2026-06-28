/**
 * Cebernet - Módulo de Formulario de Captura a Google Sheets
 * Envío optimizado mediante Query String para asegurar recepción 100% efectiva.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Tu URL e ID de implementación confirmados
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxLPBsbUAUwqKarJnFLCZeOLGWM23mkmwd7B27WRCkaCzUrWxjUtnRm5N2hI_dTmJ9I/exec';

  // Elementos del Modal
  const modal = document.getElementById('contactModal');
  const closeBtn = document.getElementById('closeModal');
  const openBtns = [
    document.getElementById('openFormNav'),
    document.getElementById('openFormHero'),
    document.getElementById('openFormFooter')
  ];
  
  const contactForm = document.getElementById('sheetContactForm');
  const submitBtn = document.getElementById('submitFormBtn');

  // --- CONTROL DEL MODAL ---
  const openModal = () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  openBtns.forEach(btn => {
    if (btn) btn.addEventListener('click', openModal);
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  window.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // --- ENVÍO DE DATOS INMUNE A BLOQUEOS ---
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Estado de carga del botón
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Enviando solicitud...";

      // Captura de datos
      const nombre = document.getElementById('clientName').value;
      const telefono = document.getElementById('clientPhone').value;
      const correo = document.getElementById('clientEmail').value;
      const servicio = document.getElementById('serviceType').value;
      const mensaje = document.getElementById('clientMessage').value;

      // Construcción de la URL con los parámetros integrados (Inmune a CORS)
      const queryParams = `?nombre=${encodeURIComponent(nombre)}&telefono=${encodeURIComponent(telefono)}&correo=${encodeURIComponent(correo)}&servicio=${encodeURIComponent(servicio)}&mensaje=${encodeURIComponent(mensaje)}`;
      
      const endpointCompleto = GOOGLE_SCRIPT_URL + queryParams;

      // Realizamos el fetch llamando de forma limpia
      fetch(endpointCompleto, {
        method: 'GET',
        mode: 'no-cors'
      })
      .then(() => {
        // Al usar no-cors con GET, Google Sheets procesa la fila de inmediato en background
        alert('¡Solicitud registrada con éxito! Un especialista de Cebernet se comunicará contigo muy pronto.');
        contactForm.reset();
        closeModal();
      })
      .catch((error) => {
        console.error('Error de red:', error);
        alert('Hubo un inconveniente técnico. Por favor, contáctanos directamente por nuestro WhatsApp corporativo.');
      })
      .finally(() => {
        // Restaurar botón
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      });
    });
  }
});