const coupons = [
    {
        id: 1,
        title: "PIZZA PEPPERONI",
        subtitle: "Cualquier sabor",
        price: "$1,500",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=80",
        description: "Muestra esta imagen o indica el código alfanumérico y llévate 1 Pizza Personal del sabor de tu preferencia por solo $1,500. Aplican condiciones. La redención del cupón está sujeta a disponibilidad del producto en los restaurantes.",
        code: "PEPP1500",
        validUntil: "31-12-2025"
    },
    {
        id: 2,
        title: "PIZZA HAWAIANA",
        subtitle: "Exclusivo para llevar",
        price: "$2,200",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
        description: "Muestra esta imagen o indica el código alfanumérico y llévate 1 Pizza Mediana Hawaiana por solo $2,200. Aplican condiciones. La redención del cupón está sujeta a disponibilidad del producto en los restaurantes.",
        code: "HAWA2200",
        validUntil: "31-12-2025"
    },
    {
        id: 3,
        title: "PIZZA DE CARNES",
        subtitle: "Cualquier sabor",
        price: "$2,800",
        image: "https://images.unsplash.com/photo-1700760934249-93efbb574d23?w=800&q=80",
        description: "Muestra esta imagen o indica el código alfanumérico y llévate 1 Pizza Grande de Carnes por solo $2,800. Aplican condiciones. La redención del cupón está sujeta a disponibilidad del producto en los restaurantes.",
        code: "MEAT2800",
        validUntil: "31-12-2025"
    },
    {
        id: 4,
        title: "PIZZA VEGETARIANA",
        subtitle: "Exclusivo para llevar",
        price: "$2,000",
        image: "https://images.unsplash.com/photo-1617343251257-b5d709934ddd?w=800&q=80",
        description: "Muestra esta imagen o indica el código alfanumérico y llévate 1 Pizza Mediana Vegetariana por solo $2,000. Aplican condiciones. La redención del cupón está sujeta a disponibilidad del producto en los restaurantes.",
        code: "VEGE2000",
        validUntil: "31-12-2025"
    },
    {
        id: 5,
        title: "PIZZA MARGARITA",
        subtitle: "Cualquier sabor",
        price: "$1,800",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
        description: "Muestra esta imagen o indica el código alfanumérico y llévate 1 Pizza Personal Margarita por solo $1,800. Aplican condiciones. La redención del cupón está sujeta a disponibilidad del producto en los restaurantes.",
        code: "MARG1800",
        validUntil: "31-12-2025"
    }
];

// Variables globales
let currentIndex = 0;
let touchStartX = 0;
let touchEndX = 0;
let autoplayInterval = null;
let isTransitioning = false;

// Elementos del DOM
const carouselTrack = document.getElementById('carouselTrack');
const ctaButton = document.getElementById('ctaButton');
const mainContent = document.getElementById('mainContent');
const refreshIndicator = document.getElementById('refreshIndicator');

// Crear slide HTML
function createSlideHTML(coupon, index) {
    return `
        <div class="carousel-slide" data-index="${index}">
            <div class="slide-image-container">
                <img src="${coupon.image}" alt="${coupon.title}" class="slide-image">
                <div class="slide-image-overlay"></div>
                <div class="price-badge">${coupon.price}</div>
            </div>
            <div class="slide-content">
                <h3 class="slide-title">${coupon.title}</h3>
                <p class="slide-subtitle">${coupon.subtitle}</p>
                <p class="slide-description">${coupon.description}</p>
                <div class="coupon-code-box">
                    <p class="coupon-code">
                        Código: <span class="coupon-code-value">${coupon.code}</span>
                    </p>
                    <p class="coupon-valid">Válido hasta el ${coupon.validUntil}</p>
                </div>
                <div class="dots-container">
                    ${coupons.map((_, i) => `
                        <div class="dot ${i === index ? 'active' : ''}" data-dot-index="${i}"></div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

// Animar elementos del slide actual
function animateSlideElements(index) {
    // Obtener el slide actual
    const currentSlide = document.querySelector(`.carousel-slide[data-index="${index}"]`);
    
    if (!currentSlide) return;

    // Remover animaciones de TODOS los slides
    document.querySelectorAll('.carousel-slide').forEach(slide => {
        const elements = slide.querySelectorAll('.price-badge, .slide-title, .slide-subtitle, .slide-description, .coupon-code-box, .dots-container');
        elements.forEach(el => el.classList.remove('animate'));
    });

    // Forzar reflow
    void currentSlide.offsetWidth;

    // Animar solo los elementos del slide actual
    const priceBadge = currentSlide.querySelector('.price-badge');
    const title = currentSlide.querySelector('.slide-title');
    const subtitle = currentSlide.querySelector('.slide-subtitle');
    const description = currentSlide.querySelector('.slide-description');
    const codeBox = currentSlide.querySelector('.coupon-code-box');
    const dots = currentSlide.querySelector('.dots-container');

    // Agregar clase animate con un pequeño delay para forzar la animación
    setTimeout(() => {
        if (priceBadge) priceBadge.classList.add('animate');
        if (title) title.classList.add('animate');
        if (subtitle) subtitle.classList.add('animate');
        if (description) description.classList.add('animate');
        if (codeBox) codeBox.classList.add('animate');
        if (dots) dots.classList.add('animate');
    }, 50);
}

// Actualizar dots en todos los slides
function updateAllDots() {
    document.querySelectorAll('.dot').forEach((dot) => {
        const dotIndex = parseInt(dot.dataset.dotIndex);
        dot.classList.toggle('active', dotIndex === currentIndex);
    });
}

// Inicializar carrusel
function initCarousel() {
    // Crear todos los slides
    carouselTrack.innerHTML = coupons.map((coupon, index) => 
        createSlideHTML(coupon, index)
    ).join('');

    // Añadir event listeners a todos los dots
    document.querySelectorAll('.dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.dotIndex);
            goToSlide(index);
        });
    });

    // Animar el primer slide
    setTimeout(() => {
        animateSlideElements(0);
    }, 100);
    
    // Mostrar el primer slide
    updateCarousel();
    startAutoplay();
}

// Actualizar posición del carrusel
function updateCarousel(withAnimation = false) {
    if (isTransitioning) return;
    
    isTransitioning = true;
    
    // Actualizar transformación
    carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    // Actualizar todos los dots
    updateAllDots();

    // Si es con animación, animar elementos después de la transición
    if (withAnimation) {
        setTimeout(() => {
            animateSlideElements(currentIndex);
            isTransitioning = false;
        }, 100);
    } else {
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    }
}

// Ir a un slide específico
function goToSlide(index) {
    if (index === currentIndex || isTransitioning) return;
    
    currentIndex = index;
    updateCarousel(true);
    resetAutoplay();
}

// Siguiente slide
function nextSlide() {
    if (isTransitioning) return;
    
    currentIndex = (currentIndex + 1) % coupons.length;
    updateCarousel(true);
}

// Slide anterior
function previousSlide() {
    if (isTransitioning) return;
    
    currentIndex = (currentIndex - 1 + coupons.length) % coupons.length;
    updateCarousel(true);
}

// Autoplay
function startAutoplay() {
    stopAutoplay();
    autoplayInterval = setInterval(nextSlide, 4000);
}

function stopAutoplay() {
    if (autoplayInterval) {
        clearInterval(autoplayInterval);
        autoplayInterval = null;
    }
}

function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
}

// Touch events para swipe
carouselTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    stopAutoplay();
});

carouselTrack.addEventListener('touchmove', (e) => {
    touchEndX = e.touches[0].clientX;
});

carouselTrack.addEventListener('touchend', () => {
    const swipeDistance = touchStartX - touchEndX;
    
    if (Math.abs(swipeDistance) > 75) {
        if (swipeDistance > 0) {
            nextSlide();
        } else {
            previousSlide();
        }
    }
    
    startAutoplay();
});

// Prevenir comportamiento por defecto
carouselTrack.addEventListener('dragstart', (e) => {
    e.preventDefault();
});

// Botón CTA
ctaButton.addEventListener('click', () => {
    const currentCoupon = coupons[currentIndex];
    
    // Crear un modal personalizado en lugar de alert
    const modalHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.2s ease;
        " id="couponModal">
            <div style="
                background: white;
                border-radius: 1.5rem;
                padding: 2rem;
                max-width: 90%;
                width: 320px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                animation: slideUp 0.3s ease;
            ">
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <div style="
                        width: 60px;
                        height: 60px;
                        background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
                        border-radius: 50%;
                        margin: 0 auto 1rem;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 2rem;
                    ">🎉</div>
                    <h3 style="
                        font-size: 1.5rem;
                        font-weight: 600;
                        color: #111827;
                        margin-bottom: 0.5rem;
                    ">¡Cupón Obtenido!</h3>
                </div>
                <div style="
                    background: #f3f4f6;
                    border-radius: 1rem;
                    padding: 1rem;
                    margin-bottom: 1.5rem;
                    text-align: center;
                ">
                    <p style="font-size: 0.875rem; color: #6b7280; margin-bottom: 0.5rem;">
                        Código del cupón
                    </p>
                    <p style="
                        font-size: 1.5rem;
                        font-weight: 700;
                        color: #dc2626;
                        letter-spacing: 2px;
                    ">${currentCoupon.code}</p>
                </div>
                <p style="
                    font-size: 0.875rem;
                    color: #6b7280;
                    text-align: center;
                    margin-bottom: 1.5rem;
                ">
                    Válido hasta el <strong>${currentCoupon.validUntil}</strong>
                </p>
                <button onclick="document.getElementById('couponModal').remove()" style="
                    width: 100%;
                    background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
                    color: white;
                    padding: 1rem;
                    border: none;
                    border-radius: 0.75rem;
                    font-size: 1rem;
                    font-weight: 600;
                    cursor: pointer;
                    box-shadow: 0 4px 14px rgba(220, 38, 38, 0.4);
                ">Cerrar</button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
});

// Pull to refresh
let pullStartY = 0;
let isPulling = false;
let pullDistance = 0;

mainContent.addEventListener('touchstart', (e) => {
    if (mainContent.scrollTop === 0) {
        pullStartY = e.touches[0].clientY;
        isPulling = true;
    }
});

mainContent.addEventListener('touchmove', (e) => {
    if (isPulling && mainContent.scrollTop === 0) {
        pullDistance = Math.max(0, e.touches[0].clientY - pullStartY);
        
        if (pullDistance > 0 && pullDistance < 100) {
            refreshIndicator.style.opacity = Math.min(pullDistance / 60, 1);
            const icon = refreshIndicator.querySelector('.refresh-icon');
            icon.style.transform = `rotate(${pullDistance * 3.6}deg)`;
            
            if (pullDistance > 60) {
                icon.classList.add('spinning');
            } else {
                icon.classList.remove('spinning');
            }
        }
    }
});

mainContent.addEventListener('touchend', (e) => {
    if (isPulling) {
        if (pullDistance > 60) {
            // Refresh: volver al primer slide con animación
            currentIndex = 0;
            updateCarousel(true);
            resetAutoplay();
        }
        
        // Reset
        refreshIndicator.style.opacity = 0;
        const icon = refreshIndicator.querySelector('.refresh-icon');
        icon.classList.remove('spinning');
        icon.style.transform = 'rotate(0deg)';
        isPulling = false;
        pullDistance = 0;
    }
});

// Soporte para navegación con teclado
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        previousSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// Inicializar cuando cargue la página
document.addEventListener('DOMContentLoaded', initCarousel);

// Limpiar interval al cerrar
window.addEventListener('beforeunload', stopAutoplay);

// Pausar autoplay cuando la pestaña no está visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        stopAutoplay();
    } else {
        startAutoplay();
    }
});