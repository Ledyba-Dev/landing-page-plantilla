// Navegación móvil
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Header scroll effect
const header = document.querySelector('.header');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }

    // Hide/show header on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }

    lastScrollY = currentScrollY;
});

// Smooth scrolling para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth',
            });
        }
    });
});

// Intersection Observer para animaciones de scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Función para añadir animaciones a elementos
function addScrollAnimations() {
    // Elementos que aparecen con fade-in
    const fadeElements = document.querySelectorAll(
        '.section-title, .section-subtitle, .about-text p, .contact-info'
    );
    fadeElements.forEach((el) => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Elementos que aparecen desde la izquierda
    const slideLeftElements = document.querySelectorAll(
        '.about-text, .contact-info'
    );
    slideLeftElements.forEach((el) => {
        el.classList.add('slide-in-left');
        observer.observe(el);
    });

    // Elementos que aparecen desde la derecha
    const slideRightElements = document.querySelectorAll(
        '.about-images, .contact-form'
    );
    slideRightElements.forEach((el) => {
        el.classList.add('slide-in-right');
        observer.observe(el);
    });

    // Animación especial para las tarjetas de servicios
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        card.classList.add('fade-in');
        observer.observe(card);
    });

    // Animación para las imágenes del about
    const imageCards = document.querySelectorAll('.image-card');
    imageCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.3}s`;
        card.classList.add('fade-in');
        observer.observe(card);
    });
}

// Animación de escritura para el título del hero
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Contador animado para estadísticas
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }

    updateCounter();
}

// Parallax effect para el hero
function parallaxEffect() {
    const hero = document.querySelector('.hero');
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
}

// Efecto de partículas en el hero (opcional)
function createParticles() {
    const hero = document.querySelector('.hero');
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
    `;

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            animation: float ${Math.random() * 3 + 2}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        particlesContainer.appendChild(particle);
    }

    hero.appendChild(particlesContainer);

    // CSS para la animación de partículas
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
        }
    `;
    document.head.appendChild(style);
}

// Validación del formulario
function setupFormValidation() {
    const form = document.querySelector('.contact-form form');
    const inputs = form.querySelectorAll('input, textarea');

    // Validación en tiempo real
    inputs.forEach((input) => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearErrors);
    });

    // Envío del formulario
    form.addEventListener('submit', handleFormSubmit);
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();

    // Remover errores previos
    clearFieldError(field);

    // Validaciones
    if (!value) {
        showFieldError(field, 'Este campo es requerido');
        return false;
    }

    if (field.type === 'email' && !isValidEmail(value)) {
        showFieldError(field, 'Por favor ingresa un email válido');
        return false;
    }

    return true;
}

function clearErrors(e) {
    clearFieldError(e.target);
}

function showFieldError(field, message) {
    field.style.borderColor = '#e74c3c';

    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #e74c3c;
        font-size: 0.9rem;
        margin-top: 5px;
    `;

    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.style.borderColor = '#e0e0e0';
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;

    // Validar todos los campos
    inputs.forEach((input) => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });

    if (isValid) {
        // Enviar con EmailJS
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;

        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;

        // Enviar email usando EmailJS
        emailjs
            .sendForm('service_cxsatst', 'template_e0rc31l', form)
            .then(function (response) {
                console.log('SUCCESS!', response.status, response.text);
                alert(
                    '¡Mensaje enviado correctamente! Te contactaremos pronto.'
                );
                form.reset();
                // Limpiar errores de validación
                inputs.forEach((input) => clearFieldError(input));
            })
            .catch(function (error) {
                console.log('FAILED...', error);
                alert(
                    'Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.'
                );
            })
            .finally(function () {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            });
    }
}

// Scroll indicator en el hero
function setupScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    addScrollAnimations();
    setupFormValidation();
    setupScrollIndicator();
    createParticles();

    // Efecto de escritura para el título (opcional)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
        }, 500);
    }
});

// Event listeners para scroll
window.addEventListener('scroll', () => {
    parallaxEffect();
});

// Optimización del rendimiento para scroll
let ticking = false;

function updateOnScroll() {
    parallaxEffect();
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
});

// Preloader (opcional)
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});
