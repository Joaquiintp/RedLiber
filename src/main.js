import './style.css'

// ============================================================================
// Inicialización del sitio web de la Asociación Civil Duarte y Quirós
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
  initializeNavigation();
  initializeBenefitsCategories();
  initializeContactForm();
  initializeSmoothScrolling();
  initializeHeroScrollEffect();
  initializeInteractiveCard();
});

// ============================================================================
// Navegación
// ============================================================================
function initializeNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Toggle del menú móvil
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      navToggle.classList.toggle('active');
    });
  }
  
  // Actualizar enlace activo basado en scroll
  window.addEventListener('scroll', () => {
    updateActiveNavLink();
  });
  
  // Cerrar menú móvil al hacer click en un enlace
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
    });
  });
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');
  const heroHeight = document.querySelector('.hero').offsetHeight;
  
  let current = '';
  const scrollPos = window.pageYOffset;
  
  // Si estamos en la parte superior (hero visible), marcar inicio como activo
  if (scrollPos < heroHeight * 0.7) {
    current = 'inicio';
  } else {
    // Para el resto de secciones, usar la lógica normal pero ajustada
    sections.forEach(section => {
      if (section.id === 'inicio') return; // Saltar el hero
      
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      const adjustedScrollPos = scrollPos + 150; // Offset para el header fijo
      
      if (adjustedScrollPos >= sectionTop && adjustedScrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
  }
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ============================================================================
// Efecto de Hero Fijo con Scroll
// ============================================================================
function initializeHeroScrollEffect() {
  const hero = document.querySelector('.hero');
  const contentSections = document.querySelector('.content-sections');
  
  if (!hero || !contentSections) return;
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const heroHeight = hero.offsetHeight;
    
    // Calcular opacidad del hero basada en scroll
    const opacity = Math.max(0, 1 - (scrollTop / (heroHeight * 0.7)));
    
    // Aplicar efecto de paralaje suave al hero
    const parallaxOffset = scrollTop * 0.3;
    hero.style.transform = `translateY(${parallaxOffset}px)`;
    
    // Cambiar opacidad gradualmente
    hero.style.opacity = opacity;
    
    // Agregar clase cuando el contenido esté visible
    if (scrollTop > heroHeight * 0.3) {
      contentSections.classList.add('content-visible');
    } else {
      contentSections.classList.remove('content-visible');
    }
  });
}

// ============================================================================
// Tarjeta Interactiva
// ============================================================================
function initializeInteractiveCard() {
  const card = document.getElementById('interactive-card');
  if (!card) return;
  
  // Efecto de seguimiento del mouse para 3D
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 8;
    const rotateY = (x - centerX) / 8;
    
    card.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    
    // Efecto de brillo que sigue al mouse
    const glowX = (x / rect.width) * 100;
    const glowY = (y / rect.height) * 100;
    
    // Mantener siempre el gradiente original
    card.style.background = `
      radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.1) 0%, transparent 50%),
      linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)
    `;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    // Restaurar siempre al gradiente original
    card.style.background = 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)';
  });
  
  // Animación de click
  card.addEventListener('click', () => {
    card.style.transform = 'perspective(1000px) scale(0.95)';
    
    setTimeout(() => {
      card.style.transform = 'perspective(1000px) scale(1.05)';
    }, 150);
    
    // Efecto de pulso
    showCardPulse();
    
    // Mostrar mensaje de interacción
    showNotification('¡Explorá todos los beneficios disponibles para vos!', 'info');
  });
  
  // Animación automática cada cierto tiempo
  setInterval(() => {
    if (!card.matches(':hover')) {
      animateCardAutomatically();
    }
  }, 8000);
}

function showCardPulse() {
  const card = document.getElementById('interactive-card');
  if (!card) return;
  
  // Crear elemento de pulso
  const pulse = document.createElement('div');
  pulse.className = 'card-pulse';
  pulse.style.cssText = `
    position: absolute;
    top: -5px;
    left: -5px;
    right: -5px;
    bottom: -5px;
    border: 2px solid var(--secondary-color);
    border-radius: calc(var(--border-radius-lg) + 5px);
    opacity: 0.8;
    animation: cardPulse 0.6s ease-out;
    pointer-events: none;
    z-index: -1;
  `;
  
  card.style.position = 'relative';
  card.appendChild(pulse);
  
  setTimeout(() => {
    if (pulse.parentNode) {
      pulse.remove();
    }
  }, 600);
}

function animateCardAutomatically() {
  const card = document.getElementById('interactive-card');
  if (!card) return;
  
  // Animación sutil automática
  card.style.transition = 'transform 0.8s ease';
  card.style.transform = 'perspective(1000px) rotateY(5deg) scale(1.02)';
  
  setTimeout(() => {
    card.style.transform = 'perspective(1000px) rotateY(-5deg) scale(1.02)';
  }, 400);
  
  setTimeout(() => {
    card.style.transform = 'perspective(1000px) rotateY(0deg) scale(1)';
    card.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
  }, 800);
}

// ============================================================================
// Categorías de Beneficios
// ============================================================================
function initializeBenefitsCategories() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const benefitsGrids = document.querySelectorAll('.benefits-grid');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.getAttribute('data-category');
      
      // Remover clase active de todos los botones y grids
      tabButtons.forEach(btn => btn.classList.remove('active'));
      benefitsGrids.forEach(grid => grid.classList.remove('active'));
      
      // Agregar clase active al botón clickeado con animación
      button.classList.add('active');
      
      // Efecto de pulso en el botón
      button.style.transform = 'scale(0.95)';
      setTimeout(() => {
        button.style.transform = 'scale(1)';
      }, 150);
      
      // Mostrar el grid correspondiente con animación escalonada
      const targetGrid = document.getElementById(category);
      if (targetGrid) {
        setTimeout(() => {
          targetGrid.classList.add('active');
          animateBenefitItems(targetGrid);
        }, 100);
      }
    });
  });
  
  // Animar items de beneficios al cargar
  const initialGrid = document.querySelector('.benefits-grid.active');
  if (initialGrid) {
    setTimeout(() => animateBenefitItems(initialGrid), 500);
  }
  
  // Agregar interactividad a los items de beneficios
  initializeBenefitItems();
}

function initializeBenefitItems() {
  const benefitItems = document.querySelectorAll('.benefit-item');
  
  benefitItems.forEach(item => {
    item.addEventListener('click', () => {
      // Efecto de pulso
      item.style.transform = 'translateY(-5px) scale(0.95)';
      
      setTimeout(() => {
        item.style.transform = 'translateY(-10px) scale(1.02)';
      }, 150);
      
      // Obtener información del beneficio
      const title = item.querySelector('h4').textContent;
      const discount = item.querySelector('.discount').textContent;
      
      // Mostrar información detallada
      showBenefitDetail(title, discount);
      
      // Efecto de brillo
      createSparkleEffect(item);
    });
  });
}

function showBenefitDetail(title, discount) {
  const messages = {
    'Comercios Locales': '¡Descuentos exclusivos en una amplia red de comercios adheridos en Córdoba!',
    'Automotriz': 'Servicios automotrices con descuentos especiales para asociados.',
    'Hogar y Construcción': 'Todo para tu hogar con precios preferenciales.',
    'Indumentaria': 'Las mejores marcas de ropa y calzado con descuentos únicos.',
    'Servicios Jurídicos': 'Asesoramiento legal profesional de egresados especializados.',
    'Consultoría Empresarial': 'Impulsa tu negocio con consultoría de primera calidad.',
    'Arquitectura e Ingeniería': 'Proyectos realizados por profesionales de confianza.',
    'Contabilidad': 'Servicios contables y fiscales con la experiencia monserratense.',
    'Cursos y Capacitaciones': 'Formación continua con descuentos especiales.',
    'Librerías y Material Educativo': 'Todo el material de estudio que necesitas.',
    'Tecnología Educativa': 'Herramientas tecnológicas para tu crecimiento profesional.',
    'Servicios Médicos': 'Atención médica de calidad con profesionales de la comunidad.',
    'Farmacias': 'Medicamentos y productos de salud con descuentos.',
    'Deportes y Fitness': 'Mantente en forma con nuestros centros deportivos adheridos.',
    'Alojamiento': 'Viaja y disfruta con tarifas preferenciales.',
    'Gastronomía': 'Los mejores sabores con descuentos especiales.',
    'Entretenimiento': 'Cultura y entretenimiento al alcance de tu tarjeta.'
  };
  
  const message = messages[title] || `Descubre los beneficios de ${title}`;
  showNotification(`${title}: ${discount} - ${message}`, 'success');
}

function createSparkleEffect(element) {
  const sparkles = 6;
  const rect = element.getBoundingClientRect();
  
  for (let i = 0; i < sparkles; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.cssText = `
      position: fixed;
      width: 6px;
      height: 6px;
      background: var(--secondary-color);
      border-radius: 50%;
      pointer-events: none;
      z-index: 1000;
      left: ${rect.left + Math.random() * rect.width}px;
      top: ${rect.top + Math.random() * rect.height}px;
      animation: sparkleAnimation 0.8s ease-out forwards;
    `;
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
      if (sparkle.parentNode) {
        sparkle.remove();
      }
    }, 800);
  }
}

function animateBenefitItems(grid) {
  const items = grid.querySelectorAll('.benefit-item');
  items.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    
    setTimeout(() => {
      item.style.transition = 'all 0.5s ease';
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
    }, index * 100);
  });
}

// ============================================================================
// Formulario de Contacto
// ============================================================================
function initializeContactForm() {
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactFormSubmit);
  }
}

function handleContactFormSubmit(e) {
  e.preventDefault();
  
  const formData = new FormData(e.target);
  const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
  const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
  const message = formData.get('message') || e.target.querySelector('textarea').value;
  
  // Validación básica
  if (!name || !email || !message) {
    showNotification('Por favor, completá todos los campos', 'error');
    return;
  }
  
  if (!isValidEmail(email)) {
    showNotification('Por favor, ingresá un email válido', 'error');
    return;
  }
  
  // Simular envío del formulario
  showNotification('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
  e.target.reset();
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ============================================================================
// Sistema de Notificaciones
// ============================================================================
function showNotification(message, type = 'info') {
  // Remover notificación existente si la hay
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <span>${message}</span>
    <button class="notification-close">&times;</button>
  `;
  
  // Estilos para la notificación
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#8B1538'};
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 10000;
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: 400px;
    animation: slideInRight 0.3s ease;
  `;
  
  // Botón de cerrar
  const closeBtn = notification.querySelector('.notification-close');
  closeBtn.style.cssText = `
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
    padding: 0;
    margin-left: 10px;
  `;
  
  closeBtn.addEventListener('click', () => {
    notification.remove();
  });
  
  document.body.appendChild(notification);
  
  // Auto-remover después de 5 segundos
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 5000);
}

// ============================================================================
// Scroll Suave
// ============================================================================
function initializeSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        let targetPosition;
        
        if (targetId === '#inicio') {
          // Para la sección inicio (hero), scroll al top
          targetPosition = 0;
        } else {
          // Para otras secciones, calcular posición ajustada
          const headerHeight = document.querySelector('.header').offsetHeight;
          const heroHeight = document.querySelector('.hero').offsetHeight;
          const sectionTop = targetSection.offsetTop;
          
          // Ajustar la posición considerando que las secciones están dentro de content-sections
          targetPosition = sectionTop - headerHeight + 50;
        }
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ============================================================================
// Efectos de Scroll y Animaciones
// ============================================================================
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);
  
  // Observar elementos que queremos animar
  const animatedElements = document.querySelectorAll('.benefit-item, .institutional-item, .news-item, .step');
  animatedElements.forEach(el => {
    observer.observe(el);
  });
}

// ============================================================================
// Manejo de Eventos de Ventana
// ============================================================================
window.addEventListener('scroll', () => {
  // Parallax effect en hero section
  const hero = document.querySelector('.hero');
  if (hero) {
    const scrolled = window.pageYOffset;
    const parallaxSpeed = 0.5;
    hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
  }
});

// ============================================================================
// Inicialización de animaciones cuando el DOM esté listo
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Agregar estilos de animación CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes cardPulse {
      0% {
        transform: scale(1);
        opacity: 0.8;
      }
      50% {
        transform: scale(1.05);
        opacity: 0.4;
      }
      100% {
        transform: scale(1.1);
        opacity: 0;
      }
    }
    
    @keyframes cardFloat {
      0%, 100% {
        transform: perspective(1000px) translateY(0px);
      }
      50% {
        transform: perspective(1000px) translateY(-5px);
      }
    }
    
    @keyframes cardGlow {
      0%, 100% {
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      }
      50% {
        box-shadow: 0 20px 40px rgba(139, 21, 56, 0.4);
      }
    }
    
    @keyframes fadeInUp {
      from {
        transform: translateY(30px);
        opacity: 0;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }
    
    /* Animación flotante sutil para la tarjeta */
    .card-design {
      animation: cardFloat 4s ease-in-out infinite;
    }
    
    .card-design:hover {
      animation: none;
    }
    
    /* Efecto de resplandor */
    .card-glow {
      position: absolute;
      top: -2px;
      left: -2px;
      right: -2px;
      bottom: -2px;
      background: linear-gradient(45deg, transparent, var(--secondary-color), transparent);
      border-radius: calc(var(--border-radius-lg) + 2px);
      opacity: 0;
      z-index: -1;
      transition: opacity 0.3s ease;
    }
    
    .card-design:hover .card-glow {
      opacity: 0.3;
      animation: cardGlow 2s ease-in-out infinite;
    }
    
    @keyframes sparkleAnimation {
      0% {
        transform: scale(0) rotate(0deg);
        opacity: 1;
      }
      50% {
        transform: scale(1) rotate(180deg);
        opacity: 1;
      }
      100% {
        transform: scale(0) rotate(360deg);
        opacity: 0;
      }
    }
    
    .animate-in {
      animation: fadeInUp 0.6s ease forwards;
    }
    
    /* Estilos para menú móvil */
    @media (max-width: 768px) {
      .nav-menu {
        position: fixed;
        top: 80px;
        left: -100%;
        width: 100%;
        height: calc(100vh - 80px);
        background-color: white;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
        padding-top: 2rem;
        transition: left 0.3s ease;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      }
      
      .nav-menu.active {
        left: 0;
      }
      
      .nav-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
      }
      
      .nav-toggle.active span:nth-child(2) {
        opacity: 0;
      }
      
      .nav-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
      }
    }
  `;
  document.head.appendChild(style);
  
  // Inicializar animaciones de scroll
  setTimeout(initializeScrollAnimations, 100);
});
