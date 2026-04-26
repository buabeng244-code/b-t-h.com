// On-page text search
function searchText() {
    let query = document.getElementById('page-search-input').value;
    if (query) {
        window.find(query);
    } else {
        alert("Enter search term");
    }
}

// High Contrast Toggle + Slider + Back to Top
document.addEventListener('DOMContentLoaded', function() {
    let toggleBtn = document.getElementById('contrast-toggle');
    if(toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            document.body.classList.toggle('high-contrast');
        });
    }
    
    initSlider();
    initBackToTop();
});

// ===== IMAGE SLIDER =====
let currentSlide = 0;
let sliderInterval;

function initSlider() {
    showSlide(0);
    sliderInterval = setInterval(nextSlide, 4000);
}

function showSlide(index) {
    let slider = document.querySelector('.slider');
    let dots = document.querySelectorAll('.slider-dots span');
    if (!slider || !dots.length) return;
    
    currentSlide = index;
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function nextSlide() {
    let totalSlides = document.querySelectorAll('.slide').length;
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function goToSlide(index) {
    showSlide(index);
    clearInterval(sliderInterval);
    sliderInterval = setInterval(nextSlide, 4000);
}

// ===== BACK TO TOP BUTTON =====
function initBackToTop() {
    let btn = document.getElementById('back-to-top');
    if (!btn) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            btn.style.display = 'block';
        } else {
            btn.style.display = 'none';
        }
    });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== ADD TO CART =====
function addToCart(productName, price) {
    alert('✅ ' + productName + ' added to cart!\n\nPrice: ' + price + '\n\nProceed to WhatsApp to order.');
    window.open('https://wa.me/233244495319?text=I%20want%20to%20order:%20' + encodeURIComponent(productName), '_blank');
}