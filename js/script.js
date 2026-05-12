/* ========== js/script.js ========== */
// EXLO - Interactividad: navbar scroll, menú hamburguesa, contadores animados, validación, smooth scroll, reveal elements

(function() {
    // ---------- NAVBAR SCROLL EFECTO ----------
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ---------- MENÚ HAMBURGUESA (responsive) ----------
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Opcional: cambiar estilo de las barras (animación X)
            const bars = document.querySelectorAll('.bar');
            if (navMenu.classList.contains('active')) {
                bars[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }

    // Cerrar menú al hacer click en un enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const bars = document.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    });

    // ---------- SMOOTH SCROLL (para enlaces internos) ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === "#" || targetId === "") return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---------- CONTADORES ANIMADOS (Intersection Observer) ----------
    const statNumbers = [
        { element: document.getElementById('statClients'), target: 168, current: 0, suffix: '' },
        { element: document.getElementById('statCountries'), target: 24, current: 0, suffix: '' },
        { element: document.getElementById('statExports'), target: 12500, current: 0, suffix: 'T' }
    ];

    function animateNumber(stat, start, end, duration = 2000) {
        const stepTime = 16;
        const steps = duration / stepTime;
        const increment = (end - start) / steps;
        let current = start;
        const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
                clearInterval(timer);
                stat.element.innerText = end.toLocaleString() + (stat.suffix ? ` ${stat.suffix}` : '');
            } else {
                stat.element.innerText = Math.floor(current).toLocaleString() + (stat.suffix ? ` ${stat.suffix}` : '');
            }
        }, stepTime);
    }

    const statsSection = document.querySelector('.stats-section');
    let statsAnimated = false;

    const observerStats = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                statNumbers.forEach(stat => {
                    if (stat.element) {
                        stat.element.innerText = '0';
                        animateNumber(stat, 0, stat.target, 1800);
                    }
                });
                observerStats.disconnect();
            }
        });
    }, { threshold: 0.4 });
    if (statsSection) observerStats.observe(statsSection);

    // ---------- FORMULARIO VALIDACIÓN ----------
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const msgError = document.getElementById('msgError');
            const feedbackDiv = document.getElementById('formFeedback');

            nameError.innerText = '';
            emailError.innerText = '';
            msgError.innerText = '';
            feedbackDiv.innerText = '';

            if (!name.value.trim()) {
                nameError.innerText = 'Nombre requerido';
                isValid = false;
            }
            const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
            if (!email.value.trim() || !emailRegex.test(email.value)) {
                emailError.innerText = 'Correo electrónico inválido';
                isValid = false;
            }
            if (!message.value.trim()) {
                msgError.innerText = 'Mensaje requerido';
                isValid = false;
            }

            if (isValid) {
                feedbackDiv.innerHTML = '<span style="color:#0A400C;">✅ Mensaje enviado correctamente. Te contactaremos pronto.</span>';
                form.reset();
                setTimeout(() => {
                    feedbackDiv.innerHTML = '';
                }, 5000);
            } else {
                feedbackDiv.innerHTML = '<span style="color:#c0392b;">⚠️ Por favor completa los campos correctamente.</span>';
            }
        });
    }

    // ---------- REVEAL ANIMATIONS CON SCROLL (Intersection Observer) ----------
    const revealElements = document.querySelectorAll('.about-card, .service-card, .mv-card, .timeline-step, .testimonial-card, .product-showcase, .stat-card, .gallery-item, .contact-wrapper');
    
    function addRevealClass() {
        revealElements.forEach(el => {
            if (!el.classList.contains('reveal')) {
                el.classList.add('reveal');
            }
        });
    }
    addRevealClass();

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -30px 0px" });
    
    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // Asegurar que los elementos iniciales en vista se activen rápido
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                el.classList.add('active');
                revealObserver.unobserve(el);
            }
        });
    }, 200);

    // Hover elegante para las cards extra (pequeños detalles)
    const allCards = document.querySelectorAll('.service-card, .about-card, .mv-card');
    allCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.25s';
        });
    });
    
    // Actualizar año en footer si se requiere dinámico (opcional)
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        footerYear.innerHTML = `&copy; ${new Date().getFullYear()} EXLO S.A. – Todos los derechos reservados. Guatemala, Centroamérica.`;
    }
    // ========== MODO OSCURO ==========
(function() {
    // Crear el botón si no existe (por si acaso)
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    // Verificar si hay una preferencia guardada en localStorage
    const savedMode = localStorage.getItem('darkMode');
    
    // Si el modo oscuro estaba activado, aplicarlo
    if (savedMode === 'enabled') {
        document.body.classList.add('dark-mode');
        if (darkModeToggle) {
            darkModeToggle.innerHTML = '☀️'; // Cambiar ícono a sol
        }
    }
    
    // Función para activar/desactivar modo oscuro
    function toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
        
        // Guardar preferencia en localStorage
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
            if (darkModeToggle) {
                darkModeToggle.innerHTML = '☀️'; // Sol (modo claro)
            }
        } else {
            localStorage.setItem('darkMode', 'disabled');
            if (darkModeToggle) {
                darkModeToggle.innerHTML = '🌙'; // Luna (modo oscuro)
            }
        }
    }
    
    // Agregar evento al botón
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
    
    // Opcional: Detectar preferencia del sistema operativo
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    if (prefersDark.matches && !savedMode) {
        // Si el sistema está en modo oscuro y no hay preferencia guardada
        document.body.classList.add('dark-mode');
        if (darkModeToggle) {
            darkModeToggle.innerHTML = '☀️';
        }
        localStorage.setItem('darkMode', 'enabled');
    }
})();
})();