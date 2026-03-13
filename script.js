/* =====================================================
   TRÂNSITO ZEN - JAVASCRIPT
   Instituto Gaia Soul
   ===================================================== */

// =====================================================
// VIDEO PLAYER
// =====================================================

const videoContainer = document.querySelector('.video-container');
const video = document.querySelector('.preview-video');
const playBtn = document.querySelector('.video-play-btn');

if (videoContainer && video && playBtn) {
    // Play/Pause ao clicar no botão
    playBtn.addEventListener('click', () => {
        if (video.paused) {
            video.play();
            videoContainer.classList.add('playing');
        } else {
            video.pause();
            videoContainer.classList.remove('playing');
        }
    });
    
    // Play/Pause ao clicar no vídeo
    video.addEventListener('click', () => {
        if (video.paused) {
            video.play();
            videoContainer.classList.add('playing');
        } else {
            video.pause();
            videoContainer.classList.remove('playing');
        }
    });
    
    // Mostrar overlay quando vídeo pausar
    video.addEventListener('pause', () => {
        videoContainer.classList.remove('playing');
    });
    
    // Esconder overlay quando vídeo começar
    video.addEventListener('play', () => {
        videoContainer.classList.add('playing');
    });
    
    // Analytics - rastrear visualização do vídeo
    let videoTracked = false;
    video.addEventListener('timeupdate', () => {
        if (!videoTracked && video.currentTime > 3) {
            console.log('Vídeo assistido por 3+ segundos');
            // gtag('event', 'video_start', { 'video_title': 'Trânsito Zen Preview' });
            videoTracked = true;
        }
    });
}

// Smooth Scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 70;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Animação de entrada dos elementos ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observar capítulos
document.querySelectorAll('.chapter-card').forEach(card => {
    observer.observe(card);
});

// Observar seções
document.querySelectorAll('.pain-section, .author-section, .raffle-box').forEach(section => {
    observer.observe(section);
});

// Adicionar classe de animação CSS
const style = document.createElement('style');
style.textContent = `
    .chapter-card,
    .pain-section,
    .author-section,
    .raffle-box {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .chapter-card.animate-in,
    .pain-section.animate-in,
    .author-section.animate-in,
    .raffle-box.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);

// Contador de CTA clicks (analytics)
const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
ctaButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Track CTA click
        const buttonText = this.textContent.trim();
        console.log('CTA Clicked:', buttonText);
        
        // Aqui você pode adicionar código de tracking do Google Analytics, Facebook Pixel, etc.
        // Exemplo: gtag('event', 'cta_click', { 'button_text': buttonText });
    });
});

// Sticky CTA (aparece após scroll)
let lastScroll = 0;
const stickyCTA = document.createElement('div');
stickyCTA.className = 'sticky-cta';
stickyCTA.innerHTML = `
    <div class="sticky-cta-content">
        <span class="sticky-cta-text">Garanta seu Trânsito Zen por R$ 29,90</span>
        <a href="#checkout" class="btn btn-primary btn-sticky">COMPRAR AGORA</a>
    </div>
`;
document.body.appendChild(stickyCTA);

// Estilo do Sticky CTA
const stickyCTAStyle = document.createElement('style');
stickyCTAStyle.textContent = `
    .sticky-cta {
        position: fixed;
        bottom: -100px;
        left: 0;
        right: 0;
        background: linear-gradient(135deg, var(--color-primary), var(--color-navy));
        padding: 15px 20px;
        box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.2);
        z-index: 998;
        transition: bottom 0.4s ease;
    }
    
    .sticky-cta.show {
        bottom: 0;
    }
    
    .sticky-cta-content {
        max-width: 1140px;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 20px;
    }
    
    .sticky-cta-text {
        color: white;
        font-weight: 600;
        font-size: 16px;
    }
    
    .btn-sticky {
        padding: 12px 30px !important;
        font-size: 14px !important;
        white-space: nowrap;
    }
    
    @media (max-width: 768px) {
        .sticky-cta-content {
            flex-direction: column;
            text-align: center;
            gap: 15px;
        }
        
        .sticky-cta-text {
            font-size: 14px;
        }
        
        .btn-sticky {
            width: 100%;
        }
    }
`;
document.head.appendChild(stickyCTAStyle);

// Mostrar/ocultar sticky CTA baseado no scroll
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const heroHeight = document.querySelector('.hero').offsetHeight;
    
    if (currentScroll > heroHeight) {
        stickyCTA.classList.add('show');
    } else {
        stickyCTA.classList.remove('show');
    }
    
    lastScroll = currentScroll;
});

// Preloader simples (opcional)
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Countdown Timer (opcional - para criar urgência)
// Descomente se quiser adicionar um contador de tempo limitado
/*
function createCountdown(endDate) {
    const countdownElement = document.createElement('div');
    countdownElement.className = 'countdown-timer';
    countdownElement.innerHTML = `
        <div class="countdown-content">
            <span class="countdown-label">⏰ Oferta especial termina em:</span>
            <div class="countdown-numbers">
                <div class="countdown-item">
                    <span class="countdown-value" id="hours">00</span>
                    <span class="countdown-unit">horas</span>
                </div>
                <div class="countdown-item">
                    <span class="countdown-value" id="minutes">00</span>
                    <span class="countdown-unit">min</span>
                </div>
                <div class="countdown-item">
                    <span class="countdown-value" id="seconds">00</span>
                    <span class="countdown-unit">seg</span>
                </div>
            </div>
        </div>
    `;
    
    // Inserir após o hero
    const hero = document.querySelector('.hero');
    hero.after(countdownElement);
    
    // Atualizar contador
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = endDate - now;
        
        if (distance < 0) {
            countdownElement.style.display = 'none';
            return;
        }
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Criar countdown para 24 horas a partir de agora
// const tomorrow = new Date().getTime() + (24 * 60 * 60 * 1000);
// createCountdown(tomorrow);
*/

// Validação e feedback de formulário (se houver)
const checkoutForm = document.querySelector('#checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Aqui você pode adicionar validação de campos
        // e integração com gateway de pagamento
        
        console.log('Formulário enviado');
    });
}

// Easter Egg: Tecla de atalho para scroll suave até o checkout
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'c') {
        e.preventDefault();
        document.querySelector('#checkout').scrollIntoView({ behavior: 'smooth' });
    }
});

// Adicionar efeito parallax suave no hero (opcional)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < hero.offsetHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Log de boas-vindas no console
console.log('%c🌊 Trânsito Zen - Instituto Gaia Soul', 'font-size: 20px; font-weight: bold; color: #055BA6;');
console.log('%cParceiro UNESCO - Década do Oceano', 'font-size: 14px; color: #4E8BBF;');
console.log('%cDesenvolvido com 💚 para transformar trajetos em paz', 'font-size: 12px; color: #4EBF7D;');

// Função para compartilhar nas redes sociais
function shareOnSocial(platform) {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Descubra como ter paz no trânsito com Trânsito Zen!');
    
    let shareUrl;
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${text}%20${url}`;
            break;
        case 'linkedin':
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}

// Expor função de compartilhamento globalmente
window.shareOnSocial = shareOnSocial;

// Lazy loading de imagens (se houver)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Analytics de tempo na página
let startTime = Date.now();
let maxScroll = 0;

window.addEventListener('scroll', () => {
    const scrollPercent = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    maxScroll = Math.max(maxScroll, scrollPercent);
});

window.addEventListener('beforeunload', () => {
    const timeOnPage = Math.round((Date.now() - startTime) / 1000);
    
    // Aqui você pode enviar dados para analytics
    console.log('Tempo na página:', timeOnPage, 'segundos');
    console.log('Scroll máximo:', Math.round(maxScroll), '%');
    
    // Exemplo com Google Analytics:
    // gtag('event', 'page_engagement', {
    //     'time_on_page': timeOnPage,
    //     'max_scroll': Math.round(maxScroll)
    // });
});

// Proteção contra fechamento acidental (apenas em checkout)
const isOnCheckout = () => window.location.hash === '#checkout';

window.addEventListener('beforeunload', (e) => {
    if (isOnCheckout()) {
        e.preventDefault();
        e.returnValue = 'Você tem certeza que deseja sair? Sua compra não foi finalizada.';
        return e.returnValue;
    }
});

// Inicialização completa
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Landing Page Trânsito Zen carregada com sucesso!');
    
    // Adicionar classe loaded ao body
    setTimeout(() => {
        document.body.classList.add('page-loaded');
    }, 100);
});
