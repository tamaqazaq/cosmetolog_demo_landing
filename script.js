// Ждем загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    
    // Инициализация поиска по услугам
    initServiceSearch();
    
    // Плавная прокрутка для навигации
    initSmoothScrolling();
    
    // Анимация появления элементов при скролле
    initScrollAnimations();
    
    // Инициализация FAQ
    initFAQ();
    
    // Обработка кликов по кнопкам (отключено для реальных ссылок WhatsApp)
    // initButtonHandlers();
});

// Функция поиска по услугам
function initServiceSearch() {
    const searchInput = document.getElementById('serviceSearch');
    const serviceCards = document.querySelectorAll('.service-card');
    
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        serviceCards.forEach(card => {
            const serviceName = card.querySelector('h4').textContent.toLowerCase();
            const serviceDescription = card.querySelector('.service-description').textContent.toLowerCase();
            const serviceCategory = card.getAttribute('data-category').toLowerCase();
            
            // Проверяем, содержит ли услуга поисковый запрос
            const matchesSearch = serviceName.includes(searchTerm) || 
                                serviceDescription.includes(searchTerm) || 
                                serviceCategory.includes(searchTerm);
            
            if (searchTerm === '' || matchesSearch) {
                card.classList.remove('hidden');
                card.style.display = 'block';
            } else {
                card.classList.add('hidden');
                card.style.display = 'none';
            }
        });
        
        // Показываем/скрываем категории в зависимости от результатов поиска
        updateCategoryVisibility(searchTerm);
    });
    
    // Очистка поиска при клике на крестик (если добавим)
    searchInput.addEventListener('search', function() {
        if (this.value === '') {
            serviceCards.forEach(card => {
                card.classList.remove('hidden');
                card.style.display = 'block';
            });
            updateCategoryVisibility('');
        }
    });
}

// Функция обновления видимости категорий
function updateCategoryVisibility(searchTerm) {
    const categories = document.querySelectorAll('.service-category');
    
    categories.forEach(category => {
        const visibleCards = category.querySelectorAll('.service-card:not(.hidden)');
        const categoryTitle = category.querySelector('h3');
        
        if (searchTerm === '') {
            // Показываем все категории при пустом поиске
            category.style.display = 'block';
            if (categoryTitle) categoryTitle.style.opacity = '1';
        } else {
            // Показываем категорию только если в ней есть видимые карточки
            if (visibleCards.length > 0) {
                category.style.display = 'block';
                if (categoryTitle) categoryTitle.style.opacity = '1';
            } else {
                category.style.display = 'none';
            }
        }
    });
}

// Плавная прокрутка для навигации
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return; // Пропускаем ссылки-заглушки
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Анимация появления элементов при скролле
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Наблюдаем за карточками услуг и отзывов
    const animatedElements = document.querySelectorAll('.service-card, .review-card, .about-content, .contacts-content');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Обработка кликов по кнопкам
function initButtonHandlers() {
    // Добавляем обработчики для всех кнопок WhatsApp
    const whatsappButtons = document.querySelectorAll('a[href="#"]');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.textContent.includes('WhatsApp')) {
                e.preventDefault();
                showWhatsAppMessage();
            }
        });
    });
}

// Показ сообщения о WhatsApp (для демо)
function showWhatsAppMessage() {
    // Создаем модальное окно
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 20px;
        text-align: center;
        max-width: 400px;
        margin: 20px;
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;
    
    modalContent.innerHTML = `
        <h3 style="margin-bottom: 20px; color: #333;">Запись в WhatsApp</h3>
                 <p style="margin-bottom: 25px; color: #666; line-height: 1.6;">
             Для записи на процедуру свяжитесь с нами в WhatsApp по номеру:<br>
             <strong>+77712254541</strong>
         </p>
        <button id="closeModal" style="
            background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 25px;
            cursor: pointer;
            font-family: 'Montserrat', sans-serif;
            font-weight: 500;
        ">Понятно</button>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Анимация появления
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);
    
    // Обработчик закрытия
    const closeModal = () => {
        modal.style.opacity = '0';
        modalContent.style.transform = 'scale(0.8)';
        setTimeout(() => {
            document.body.removeChild(modal);
        }, 300);
    };
    
    modalContent.querySelector('#closeModal').addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) closeModal();
    });
}

// Дополнительные функции для улучшения UX

// Добавление счетчика символов для поиска
function addSearchCounter() {
    const searchInput = document.getElementById('serviceSearch');
    if (!searchInput) return;
    
    const counter = document.createElement('div');
    counter.style.cssText = `
        text-align: center;
        margin-top: 10px;
        font-size: 14px;
        color: #666;
    `;
    counter.textContent = 'Найдено услуг: 9';
    
    searchInput.parentNode.appendChild(counter);
    
    // Обновление счетчика при поиске
    searchInput.addEventListener('input', function() {
        const visibleCards = document.querySelectorAll('.service-card:not(.hidden)');
        counter.textContent = `Найдено услуг: ${visibleCards.length}`;
    });
}

// Инициализация счетчика после загрузки
setTimeout(addSearchCounter, 100);

// Добавление анимации для кнопок при наведении
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Функция для показа уведомления о загрузке
function showLoadingNotification() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1001;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    notification.textContent = 'Сайт загружен! 🎉';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Показываем уведомление после полной загрузки
window.addEventListener('load', showLoadingNotification);

// Функция инициализации FAQ
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Закрываем все FAQ элементы
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Если текущий элемент не был активен, открываем его
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}
