// Анимация появления элементов при скролле
function checkScroll() {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
            element.classList.add('visible');
        }
    });
}

// Плавкая прокрутка для навигации
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Валидация и отправка формы
function submitForm() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            input.classList.remove('is-invalid');
        }
    });

    if (isValid) {
        // Здесь обычно отправка данных на сервер
        const toast = new bootstrap.Toast(document.getElementById('successToast'));
        toast.show();
        
        // Закрываем модальное окно
        const modal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
        modal.hide();
        
        // Очищаем форму
        form.reset();
    }
}

// Инициализация карусели с автопрокруткой
const heroCarousel = document.getElementById('heroCarousel');
if (heroCarousel) {
    const carousel = new bootstrap.Carousel(heroCarousel, {
        interval: 5000,
        wrap: true
    });
}

// Обработчики событий
window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    checkScroll();
});