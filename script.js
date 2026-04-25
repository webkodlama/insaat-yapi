/**
 * SÜMBÜL İNŞAAT A.Ş. - JavaScript
 * Modern, Performanslı ve Erişilebilir JS
 */

// ========================================
// 1. DOM HAZIRLIK KONTROLÜ
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    
    // Element Seçiciler
    const header = document.getElementById('header');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMobile = document.getElementById('navMobile');
    const scrollTopBtn = document.getElementById('scrollTop');
    const contactForm = document.getElementById('contactForm');
    const statNumbers = document.querySelectorAll('.stat-number');
    const navLinks = document.querySelectorAll('.nav-link, .nav-mobile-link');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    // ========================================
    // 2. HEADER SCROLL EFEKTİ
    // ========================================
    function handleHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    
    // ========================================
    // 3. MOBIL MENU
    // ========================================
    function toggleMobileMenu() {
        const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
        mobileMenuBtn.classList.toggle('active');
        navMobile.classList.toggle('active');
        mobileMenuBtn.setAttribute('aria-expanded', !isExpanded);
        document.body.style.overflow = isExpanded ? '' : 'hidden';
    }
    
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    document.querySelectorAll('.nav-mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMobile.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // ========================================
    // 4. SMOOTH SCROLL
    // ========================================
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // ========================================
    // 5. SCROLL TO TOP
    // ========================================
    function handleScrollTop() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    window.addEventListener('scroll', handleScrollTop, { passive: true });
    
    // ========================================
    // 6. COUNTER ANIMATION
    // ========================================
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        updateCounter();
    }
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => counterObserver.observe(stat));
    
    // ========================================
    // 7. SCROLL REVEAL
    // ========================================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.service-card, .contract-card, .project-card');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        revealElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            revealObserver.observe(el);
        });
    }
    
    initScrollReveal();
    
    // ========================================
    // 8. PROJE FILTRELEME
    // ========================================
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInScale 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
    
    // ========================================
    // 9. FORM VALIDATION
    // ========================================
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const subject = formData.get('subject');
            const message = formData.get('message');
            const privacy = formData.get('privacy');
            
            // Basit validasyon
            if (!name || !phone || !subject || !message || !privacy) {
                alert('Lutfen tum zorunlu alanlari doldurun.');
                return;
            }
            
            // Telefon validasyonu
            const phoneRegex = /^[0-9]{10,11}$/;
            const phoneClean = phone.replace(/\s|-/g, '');
            if (!phoneRegex.test(phoneClean)) {
                alert('Lutfen gecerli bir telefon numarasi girin.');
                return;
            }
            
            // Basarili mesaj
            alert('Mesajiniz basariyla gonderildi! En kisa surede size donus yapacagiz.');
            this.reset();
        });
    }
    
    // ========================================
    // 10. AKTIF NAV LINK GUNCELLEME
    // ========================================
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + header.offsetHeight + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    
    // ========================================
    // 11. PARALLAX EFEKT
    // ========================================
    function handleParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-bg-pattern');
        
        parallaxElements.forEach(el => {
            const speed = 0.5;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
    
    window.addEventListener('scroll', handleParallax, { passive: true });
    
    // ========================================
    // 12. INPUT MASK (Telefon)
    // ========================================
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 0 && value[0] === '0') {
                value = value.substring(1);
            }
            
            let formattedValue = '';
            if (value.length > 0) {
                formattedValue = '0' + value;
            }
            
            if (formattedValue.length > 14) {
                formattedValue = formattedValue.substring(0, 14);
            }
            
            e.target.value = formattedValue;
        });
    }
    
    // ========================================
    // 13. TYPED EFEKTI (Opsiyonel)
    // ========================================
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }
    
    console.log('Sumbul Insaat A.S. - Website yuklendi!');
});
