// ===================================
// SMOOTH SCROLL FUNCTIONALITY
// ===================================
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

// ===================================
// BACK TO TOP BUTTON
// ===================================
const backToTopButton = document.getElementById('backToTop');

// Afficher/masquer le bouton selon le scroll
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopButton.classList.add('visible');
    } else {
        backToTopButton.classList.remove('visible');
    }
});

// Fonctionnalité du bouton
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// STICKY NAVIGATION
// ===================================
const nav = document.querySelector('.main-nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Ajouter une ombre plus prononcée lors du scroll
    if (currentScroll > 100) {
        nav.style.boxShadow = '0 5px 30px rgba(0, 247, 255, 0.3)';
    } else {
        nav.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.5)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// INTERSECTION OBSERVER - ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animation spéciale pour les cartes
            if (entry.target.classList.contains('feature-card') || 
                entry.target.classList.contains('tech-card')) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
            }
        }
    });
}, observerOptions);

// Observer tous les éléments qui doivent s'animer
document.querySelectorAll('.content-section, .feature-card, .tech-card, .domain-item, .timeline-item').forEach(el => {
    observer.observe(el);
});

// ===================================
// ANIMATED COUNTER FOR TECH BARS
// ===================================
const techBars = document.querySelectorAll('.tech-progress');

const animateBars = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.style.width;
            bar.style.width = '0%';
            
            setTimeout(() => {
                bar.style.transition = 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)';
                bar.style.width = width;
            }, 200);
            
            observer.unobserve(bar);
        }
    });
};

const barObserver = new IntersectionObserver(animateBars, {
    threshold: 0.5
});

techBars.forEach(bar => barObserver.observe(bar));

// ===================================
// PARALLAX EFFECT FOR HEADER
// ===================================
const header = document.querySelector('.main-header');
const headerContent = document.querySelector('.header-content');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    
    if (headerContent) {
        headerContent.style.transform = `translateY(${rate}px)`;
        headerContent.style.opacity = 1 - (scrolled / 600);
    }
});

// ===================================
// QR CODE INTERACTION
// ===================================
const qrContainer = document.querySelector('.qr-container');

qrContainer.addEventListener('mouseenter', () => {
    qrContainer.style.transform = 'scale(1.1) rotate(5deg)';
});

qrContainer.addEventListener('mouseleave', () => {
    qrContainer.style.transform = 'scale(1) rotate(0deg)';
});

// ===================================
// DYNAMIC GRADIENT ANIMATION
// ===================================
const title = document.querySelector('.main-title');
let hue = 0;

setInterval(() => {
    hue = (hue + 1) % 360;
    if (title) {
        title.style.filter = `hue-rotate(${hue}deg)`;
    }
}, 50);

// ===================================
// TABLE ROW HIGHLIGHT
// ===================================
const tableRows = document.querySelectorAll('.comparison-table tbody tr');

tableRows.forEach(row => {
    row.addEventListener('mouseenter', () => {
        row.style.transform = 'scale(1.02) translateX(5px)';
        row.style.boxShadow = '0 5px 20px rgba(0, 247, 255, 0.3)';
    });
    
    row.addEventListener('mouseleave', () => {
        row.style.transform = 'scale(1) translateX(0)';
        row.style.boxShadow = 'none';
    });
});

// ===================================
// ACTIVE NAV LINK HIGHLIGHTING
// ===================================
const sections = document.querySelectorAll('.content-section');
const navLinks = document.querySelectorAll('.nav-list a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
            link.style.background = 'rgba(0, 247, 255, 0.2)';
            link.style.color = '#00f7ff';
        } else {
            link.style.background = 'transparent';
            link.style.color = '#e0e0e0';
        }
    });
});

// ===================================
// EASTER EGG: KONAMI CODE
// ===================================
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        activateMatrixMode();
    }
});

function activateMatrixMode() {
    document.body.style.background = 'black';
    
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.zIndex = '-1';
    document.body.appendChild(canvas);
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const chars = '01アイウエオカキクケコサシスセソタチツテト';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);
    
    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#0F0';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    const matrixInterval = setInterval(draw, 33);
    
    // Désactiver après 10 secondes
    setTimeout(() => {
        clearInterval(matrixInterval);
        canvas.remove();
        document.body.style.background = '';
    }, 10000);
    
    alert('🎉 Code Matrix activé! Profitez du spectacle pendant 10 secondes! 🎉');
}

// ===================================
// CURSOR GLOW EFFECT
// ===================================
const cursorGlow = document.createElement('div');
cursorGlow.className = 'cursor-glow';
cursorGlow.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0, 247, 255, 0.6) 0%, transparent 70%);
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.1s ease;
`;
document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// ===================================
// LOADING ANIMATION
// ===================================
window.addEventListener('load', () => {
    // Petit délai pour l'effet
    setTimeout(() => {
        document.querySelectorAll('.content-section').forEach((section, index) => {
            setTimeout(() => {
                section.style.opacity = '1';
                section.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 300);
});

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c🚀 AI & ML Explorer 🚀', 'font-size: 20px; font-weight: bold; color: #00f7ff; text-shadow: 0 0 10px #00f7ff;');
console.log('%cBienvenue dans le futur de l\'intelligence artificielle!', 'font-size: 14px; color: #ff00ff;');
console.log('%cTape le code Konami (↑↑↓↓←→←→BA) pour un easter egg! 😉', 'font-size: 12px; color: #7c3aed;');

// ===================================
// PERFORMANCE MONITORING
// ===================================
console.log('%cPerformance:', 'font-weight: bold; color: #00f7ff;');
window.addEventListener('load', () => {
    const perfData = performance.getEntriesByType('navigation')[0];
    console.log(`⚡ Page chargée en ${Math.round(perfData.loadEventEnd - perfData.fetchStart)}ms`);
});
