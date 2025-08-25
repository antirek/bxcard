// Добавляем интерактивность и анимации
document.addEventListener('DOMContentLoaded', function() {
    
    // Анимация появления элементов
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

    // Наблюдаем за кнопками контактов
    document.querySelectorAll('.contact-btn').forEach(btn => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(20px)';
        btn.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(btn);
    });

    // Добавляем эффект пульсации для логотипа
    const logo = document.querySelector('.logo-placeholder');
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }

    // Добавляем эффект клика для кнопок
    document.querySelectorAll('.contact-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Создаем эффект ripple
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Добавляем CSS для ripple эффекта
    const style = document.createElement('style');
    style.textContent = `
        .contact-btn {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Добавляем счетчик кликов для аналитики
    let clickCount = 0;
    document.querySelectorAll('.contact-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            clickCount++;
            console.log(`Клик по кнопке ${this.querySelector('span').textContent}. Всего кликов: ${clickCount}`);
            
            // Здесь можно добавить отправку данных в аналитику
            // Например, Google Analytics или собственную систему
        });
    });

    // Добавляем поддержку темной темы
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    function handleThemeChange(e) {
        if (e.matches) {
            document.body.style.background = 'linear-gradient(135deg, #1a202c 0%, #2d3748 100%)';
            document.querySelector('.card').style.background = 'rgba(45, 55, 72, 0.95)';
            document.querySelector('.company-name').style.color = '#f7fafc';
            document.querySelector('.company-tagline').style.color = '#a0aec0';
        } else {
            document.body.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            document.querySelector('.card').style.background = 'rgba(255, 255, 255, 0.95)';
            document.querySelector('.company-name').style.color = '#2d3748';
            document.querySelector('.company-tagline').style.color = '#718096';
        }
    }
    
    prefersDarkScheme.addListener(handleThemeChange);
    handleThemeChange(prefersDarkScheme);

    // Добавляем анимацию загрузки
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });

    // Добавляем поддержку жестов для мобильных устройств
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartY = e.changedTouches[0].screenY;
    });

    document.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Свайп вверх
                document.querySelector('.card').style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    document.querySelector('.card').style.transform = 'translateY(0)';
                }, 200);
            } else {
                // Свайп вниз
                document.querySelector('.card').style.transform = 'translateY(10px)';
                setTimeout(() => {
                    document.querySelector('.card').style.transform = 'translateY(0)';
                }, 200);
            }
        }
    }
}); 