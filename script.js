// 🌊 Restaurante Moderno - Script Principal
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar componentes
    initSmoothScrolling();
    initFormHandlers();
    initLazyLoading();
    initScrollEffects();
    initMobileMenu();
    initGSAPAnimations();
    initRealMenu();
    initFloatingLabels();
    initParallaxEffects();
});

// ================================
// 🎞️ Animaciones con GSAP
// ================================
const initGSAPAnimations = () => {
    if (typeof gsap !== 'undefined') {
        // Animación inicial en el Hero
        gsap.from('#hero h1', {
            duration: 1.2,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.3
        });

        gsap.to('#hero h1', {
            y: 10,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        gsap.to("#hero video", {
            scale: 1.05,
            duration: 10,
            repeat: -1,
            yoyo: true,
            ease: "none"
        });

        gsap.from('#hero p', {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.6
        });

        gsap.from('#hero .flex', {
            duration: 1,
            y: 30,
            opacity: 0,
            ease: 'power3.out',
            delay: 0.9
        });

        // Animaciones de secciones
        gsap.utils.toArray('section').forEach(section => {
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: 'top 80%',
                    toggleActions: 'play none none none'
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            });
        });

        // Animación de items del menú
        gsap.utils.toArray('.menu-item').forEach((item, i) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 80%'
                },
                x: i % 2 === 0 ? -50 : 50,
                opacity: 0,
                duration: 0.8,
                ease: 'back.out(1.7)'
            });
        });
    }
};

// ================================
// 🧭 Desplazamiento suave
// ================================
const initSmoothScrolling = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }

            // Cerrar menú móvil si está abierto
            const mobileMenu = document.getElementById('mobile-menu');
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                document.body.classList.remove('overflow-hidden');
            }
        });
    });
};

// ================================
// 📝 Validación y envío de formularios
// ================================
const initFormHandlers = () => {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (!validateForm(form)) return;

            const formData = new FormData(form);
            const formValues = Object.fromEntries(formData.entries());

            try {
                await new Promise(resolve => setTimeout(resolve, 1000)); // simulación de API
                showSweetAlert('¡Éxito!', 'Tu reservación ha sido confirmada', 'success', () => {
                    form.reset();
                });
            } catch {
                showSweetAlert('Error', 'Hubo un problema al enviar tu solicitud', 'error');
            }
        });
    });
};

const validateForm = (form) => {
    let isValid = true;
    const inputs = form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
        input.classList.remove('error');
        const errorElement = input.nextElementSibling;

        if (input.required && !input.value.trim()) {
            input.classList.add('error');
            if (errorElement) errorElement.textContent = 'Este campo es obligatorio';
            isValid = false;
            return;
        }

        if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
            input.classList.add('error');
            if (errorElement) errorElement.textContent = 'Ingresa un email válido';
            isValid = false;
            return;
        }

        if (input.type === 'tel' && !/^[\d\s\(\)\-+]+$/.test(input.value)) {
            input.classList.add('error');
            if (errorElement) errorElement.textContent = 'Ingresa un teléfono válido';
            isValid = false;
            return;
        }

        if (input.type === 'date') {
            const selectedDate = new Date(input.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                input.classList.add('error');
                if (errorElement) errorElement.textContent = 'La fecha no puede ser en el pasado';
                isValid = false;
            }
        }
    });

    return isValid;
};

// ================================
// 🍬 SweetAlert (mensajes)
const showSweetAlert = (title, text, icon, callback = null) => {
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            title,
            text,
            icon,
            confirmButtonText: 'OK',
            willClose: () => callback && callback()
        });
    } else {
        alert(`${title}: ${text}`);
        if (callback) callback();
    }
};

// ================================
// 🍤 Menú dinámico
// ================================
const initRealMenu = async () => {
    try {
        const menuData = {
            entradas: [
                {
                    name: "Tostones Rellenos de Camarón",
                    description: "Plátanos verdes rellenos de camarones en salsa criolla",
                    price: 450,
                    image: "http://static.photos/food/640x360/1"
                },
                {
                    name: "Ceviche Mixto",
                    description: "Mezcla de pescado, camarón y pulpo marinados en limón",
                    price: 650,
                    image: "http://static.photos/food/640x360/2"
                }
            ],
            mariscos: [
                {
                    name: "Langosta al Ajillo",
                    description: "Langosta fresca con salsa de ajo y hierbas",
                    price: 1450,
                    image: "http://static.photos/food/640x360/3"
                }
            ]
        };
        renderMenu(menuData);
    } catch (error) {
        console.error("Error loading menu:", error);
    }
};

const renderMenu = (menuData) => {
    const container = document.querySelector('#menu-container');
    if (!container) return;

    let html = '';
    for (const [category, items] of Object.entries(menuData)) {
        html += `
            <div class="menu-section" id="${category}">
                <h2 class="text-3xl font-serif mb-8 border-b pb-2">${category.toUpperCase()}</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    ${items.map(item => `
                        <div class="menu-item bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1">
                            <div class="flex gap-6">
                                <img src="${item.image}" alt="${item.name}" class="w-24 h-24 rounded-full object-cover">
                                <div>
                                    <h3 class="text-xl font-bold">${item.name}</h3>
                                    <p class="text-gray-600 my-2">${item.description}</p>
                                    <p class="text-amber-500 font-bold">RD$ ${item.price.toLocaleString()}</p>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    container.innerHTML = html;
};

// ================================
// 🌅 Parallax
// ================================
const initParallaxEffects = () => {
    if (typeof gsap !== 'undefined') {
        gsap.utils.toArray('.parallax').forEach(section => {
            const img = section.querySelector('img');
            gsap.to(img, {
                yPercent: 20,
                ease: "none",
                scrollTrigger: {
                    trigger: section,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        });
    }
};

// ================================
// 🏷️ Etiquetas flotantes
// ================================
const initFloatingLabels = () => {
    document.querySelectorAll('.form-group').forEach(group => {
        const input = group.querySelector('input, textarea, select');
        const label = group.querySelector('label');

        if (!input || !label) return;

        input.addEventListener('focus', () => label.classList.add('floating'));
        input.addEventListener('blur', () => {
            if (!input.value) label.classList.remove('floating');
        });

        if (input.value) label.classList.add('floating');
    });
};

// ================================
// 🐢 Lazy Loading
// ================================
const initLazyLoading = () => {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img.lazy');
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        images.forEach(img => observer.observe(img));
    }
};

// ================================
// 🧭 Efectos de scroll en navbar
// ================================
const initScrollEffects = () => {
    const navbar = document.querySelector('custom-navbar')?.shadowRoot?.querySelector('nav');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 100);
        });
    }
};

// ================================
// 📱 Menú móvil
// ================================
const initMobileMenu = () => {
    const button = document.querySelector('.mobile-menu-button');
    const menu = document.getElementById('mobile-menu');

    if (button && menu) {
        button.addEventListener('click', () => {
            menu.classList.toggle('active');
            document.body.classList.toggle('overflow-hidden');
        });
    }
};

// ================================
// 📍 Google Maps
// ================================
function initMap() {
    if (document.getElementById('map')) {
        const map = new google.maps.Map(document.getElementById('map'), {
            center: { lat: 18.4539, lng: -69.6066 },
            zoom: 15
        });

        new google.maps.Marker({
            position: { lat: 18.4539, lng: -69.6066 },
            map,
            title: 'El Sabor del Mar'
        });
    }
}
