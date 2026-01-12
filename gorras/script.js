// Summit Caps - JavaScript Vanilla para Catálogo de 100 Gorras
// CONFIGURACIÓN - EDITA ESTOS VALORES CON TUS DATOS REALES

// Sistema de carga de datos desde localStorage o datos por defecto
function loadCapsData() {
    try {
        // Intentar cargar desde localStorage (datos del admin)
        const savedData = localStorage.getItem('summitCapsData');
        if (savedData) {
            const data = JSON.parse(savedData);
            console.log('✅ Cargando datos desde localStorage admin');
            return data.caps || generateDefaultCaps();
        }
    } catch (error) {
        console.log('❌ Error cargando desde localStorage, usando datos por defecto');
    }
    
    // Si no hay datos en localStorage, usar datos por defecto
    return generateDefaultCaps();
}

function generateDefaultCaps() {
    const defaultCaps = [];
    const capNames = [
        'Summit Classic', 'Urban Elite', 'Sport Pro', 'Vintage Deluxe', 'Modern Minimal',
        'Street Style', 'Premium Edition', 'Casual Comfort', 'Athletic Performance', 'Fashion Forward',
        'Tech Wear', 'Retro Revival', 'Luxury Line', 'Urban Explorer', 'Sport Champion',
        'Classic Heritage', 'Modern Twist', 'Street Culture', 'Premium Quality', 'Comfort Plus'
    ];
    
    const descriptions = [
        'Diseño exclusivo con materiales premium y acabados impecables.',
        'Estilo urbano moderno para destacar en cualquier ocasión.',
        'Rendimiento deportivo con tecnología avanzada.',
        'Elegancia atemporal con toque contemporáneo.',
        'Minimalismo sofisticado para los puristas del estilo.'
    ];
    
    for (let i = 1; i <= 100; i++) {
        const baseName = capNames[(i - 1) % capNames.length];
        const description = descriptions[Math.floor(Math.random() * descriptions.length)];
        const price = 29.99 + (Math.random() * 40);
        
        defaultCaps.push({
            id: i,
            number: i.toString().padStart(3, '0'),
            name: `${baseName} #${i}`,
            description: description,
            price: price,
            image: `ftosgorras/gorra-${i.toString().padStart(2, '0')}.jpeg`,
            featured: i <= 5
        });
    }
    
    return defaultCaps;
}

// Cargar configuración desde localStorage o valores por defecto
function loadConfig() {
    try {
        const savedData = localStorage.getItem('summitCapsData');
        if (savedData) {
            const data = JSON.parse(savedData);
            return data.settings || {
                whatsappNumber: '52557541088695',
                whatsappMessage: 'Hola, quiero consultar sobre la gorra',
                basePrice: 29.99
            };
        }
    } catch (error) {
        console.log('❌ Error cargando configuración, usando valores por defecto');
    }
    
    return {
        whatsappNumber: '52557541088695',
        whatsappMessage: 'Hola, quiero consultar sobre la gorra',
        basePrice: 29.99
    };
}

const CONFIG = loadConfig();
let capsData = loadCapsData();

document.addEventListener('DOMContentLoaded', function() {
    // Variables globales
    let currentCap = null;
    let mouseX = 0;
    let mouseY = 0;
    
    // 2. Renderizar el catálogo
    function renderCatalog() {
        const grid = document.getElementById('capsGrid');
        grid.innerHTML = '';
        
        capsData.forEach((cap, index) => {
            const capCard = createCapCard(cap, index);
            grid.appendChild(capCard);
        });
        
        // Forzar visibilidad de las tarjetas
        setTimeout(() => {
            const cards = document.querySelectorAll('.grid-item');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 50);
            });
        }, 100);
    }
    
    function createCapCard(cap, index) {
        const card = document.createElement('div');
        card.className = 'cap-card bg-gray-light/20 backdrop-blur-sm rounded-2xl overflow-hidden border border-text-secondary/10 grid-item gpu-accelerated';
        card.style.animationDelay = `${index * 0.02}s`;
        
        card.innerHTML = `
            <div class="relative">
                <div class="aspect-square bg-gray-light/30 flex items-center justify-center overflow-hidden">
                    <div class="w-full h-full flex items-center justify-center bg-gray-light/40">
                        <span class="text-4xl text-text-secondary">🧢</span>
                    </div>
                    <img src="${cap.image}" alt="${cap.name}" class="cap-image w-full h-full object-cover absolute inset-0" onerror="this.style.display='none'; this.previousElementSibling.style.display='flex';" onload="this.previousElementSibling.style.display='none';">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div class="cap-number">#${cap.number}</div>
                ${cap.featured ? '<div class="absolute top-8 right-8 bg-accent text-dark px-3 py-1 rounded-full text-xs font-bold">Destacado</div>' : ''}
            </div>
            <div class="p-4">
                <h3 class="font-serif text-light mb-2 text-sm truncate">${cap.name}</h3>
                <div class="flex items-center justify-between">
                    <span class="text-accent font-bold text-lg">$${cap.price.toFixed(2)}</span>
                    <a href="${generateWhatsAppLink(cap)}" target="_blank" class="text-accent hover:text-light transition-colors p-2 rounded-full hover:bg-accent/10" onclick="event.stopPropagation()">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.081 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                    </a>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => openCapModal(cap));
        return card;
    }
    
    // 3. Generar link de WhatsApp
    function generateWhatsAppLink(cap) {
        const message = `${CONFIG.whatsappMessage} ${cap.name} - Precio: $${cap.price.toFixed(2)}`;
        return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    }
    
    // 4. Modal functionality
    function openCapModal(cap) {
        currentCap = cap;
        const modal = document.getElementById('capModal');
        
        // Actualizar contenido del modal
        document.getElementById('modalTitle').textContent = cap.name;
        document.getElementById('modalDescription').textContent = cap.description;
        document.getElementById('modalPrice').textContent = `$${cap.price.toFixed(2)}`;
        
        // Imagen principal
        const modalImage = document.getElementById('modalImage');
        modalImage.src = cap.image;
        modalImage.alt = cap.name;
        
        // Link de WhatsApp
        const modalWhatsApp = document.getElementById('modalWhatsApp');
        modalWhatsApp.href = generateWhatsAppLink(cap);
        
        // Mostrar modal
        modal.classList.remove('hidden');
        modal.classList.add('modal-backdrop');
        
        // Prevenir scroll del body
        document.body.style.overflow = 'hidden';
        
        // Forzar recarga de la imagen si es necesario
        modalImage.onload = function() {
            this.classList.add('loaded');
        };
    }
    
    function closeCapModal() {
        const modal = document.getElementById('capModal');
        modal.classList.add('hidden');
        document.body.style.overflow = '';
        currentCap = null;
    }
    
    // 5. Efecto de desvanecimiento al cargar
    function initializePageLoad() {
        const loadingOverlay = document.getElementById('loadingOverlay');
        
        setTimeout(() => {
            loadingOverlay.classList.add('fade-out');
            
            setTimeout(() => {
                loadingOverlay.style.display = 'none';
            }, 800);
        }, 2000);
    }
    
    // 6. Efecto de cursor con gradiente
    function initializeGradientCursor() {
        const cursor = document.getElementById('gradientCursor');
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            cursor.style.left = mouseX - 200 + 'px';
            cursor.style.top = mouseY - 200 + 'px';
        });
        
        // Ocultar en dispositivos móviles
        if ('ontouchstart' in window) {
            cursor.style.display = 'none';
        }
    }
    
    // 7. Lazy loading para imágenes
    function initializeLazyLoading() {
        // Eliminado lazy loading para evitar problemas de visibilidad
        // Las imágenes se cargarán inmediatamente
    }
    
    // 8. Header scroll effect
    function initializeHeaderScroll() {
        const header = document.getElementById('header');
        let lastScrollY = 0;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.pageYOffset;
            
            if (currentScrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScrollY = currentScrollY;
        });
    }
    
    // 9. Event listeners
    function initializeEventListeners() {
        // Cerrar modal
        document.getElementById('closeModal').addEventListener('click', closeCapModal);
        
        // Cerrar modal haciendo clic fuera
        document.getElementById('capModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeCapModal();
            }
        });
        
        // Tecla ESC para cerrar modal
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && currentCap) {
                closeCapModal();
            }
        });
        
        // Mobile menu
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('show');
            });
            
            // Cerrar al hacer clic fuera
            document.addEventListener('click', (e) => {
                if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                    mobileMenu.classList.remove('show');
                }
            });
        }
        
        // Smooth scrolling para enlaces internos
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    // 10. Animaciones al hacer scroll
    function initializeScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-in');
                }
            });
        }, observerOptions);
        
        // Observar elementos para animar
        const animateElements = document.querySelectorAll('.grid-item');
        animateElements.forEach(element => {
            observer.observe(element);
        });
    }
    
    // 11. Optimización de rendimiento
    function initializePerformanceOptimizations() {
        // Throttle para eventos de scroll
        let ticking = false;
        
        function updateOnScroll() {
            if (!ticking) {
                requestAnimationFrame(() => {
                    // Actualizar efectos de scroll aquí si es necesario
                    ticking = false;
                });
                ticking = true;
            }
        }
        
        window.addEventListener('scroll', updateOnScroll);
        
        // Preload imágenes críticas
        const criticalImages = [
            'ftosgorras/gorra-destacada.jpeg',
            'ftosgorras/gorra-01.jpeg',
            'ftosgorras/gorra-02.jpeg'
        ];
        
        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }
    
    // 12. Inicialización principal
    function initialize() {
        console.log('🧢 Summit Caps - Inicializando catálogo premium...');
        
        // Renderizar catálogo (datos ya cargados)
        renderCatalog();
        
        // Inicializar componentes
        initializePageLoad();
        initializeGradientCursor();
        initializeHeaderScroll();
        initializeEventListeners();
        initializeScrollAnimations();
        initializePerformanceOptimizations();
        
        // Forzar que las gorras sean visibles
        setTimeout(() => {
            const grid = document.getElementById('capsGrid');
            if (grid && grid.children.length === 0) {
                console.log('🔄 Re-renderizando catálogo...');
                renderCatalog();
            }
        }, 1000);
        
        console.log('✅ Summit Caps - Catálogo inicializado correctamente');
        console.log(`📱 Configurado WhatsApp: ${CONFIG.whatsappNumber}`);
        console.log(`💰 Precio base: $${CONFIG.basePrice}`);
        console.log(`📊 Total gorras cargadas: ${capsData.length}`);
    }
    
    // Iniciar la aplicación
    initialize();
    
    // Exponer funciones globalmente si son necesarias
    window.SummitCaps = {
        openCapModal,
        closeCapModal,
        generateWhatsAppLink,
        CONFIG,
        capsData,
        refreshCatalog: () => {
            capsData = loadCapsData();
            renderCatalog();
        }
    };
});

// Manejo de errores
window.addEventListener('error', function(e) {
    console.error('❌ Error en Summit Caps:', e.error);
});

// Optimización para dispositivos móviles
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}
