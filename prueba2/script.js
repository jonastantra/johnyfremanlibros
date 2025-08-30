// Ultra-Optimized JavaScript - Minimalista Version
// Johny Freeman Landing Page

(function() {
    'use strict';
    
    // FAQ Toggle Functionality
    window.toggleFaq = function(element) {
        const faqItem = element.closest('.faq-item');
        const isActive = faqItem.classList.contains('active');
        
        // Close all other FAQs
        document.querySelectorAll('.faq-item.active').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
            }
        });
        
        // Toggle current FAQ
        if (isActive) {
            faqItem.classList.remove('active');
        } else {
            faqItem.classList.add('active');
        }
    };

    // Countdown Timer
    function startCountdown() {
        const countdownDate = new Date().getTime() + (12 * 60 * 60 * 1000); // 12 hours
        
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const distance = countdownDate - now;
            
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            const hoursEl = document.getElementById('hours');
            const minutesEl = document.getElementById('minutes');
            const secondsEl = document.getElementById('seconds');
            
            if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
            if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
            if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
            
            // Reset countdown if expired
            if (distance < 0) {
                clearInterval(timer);
                setTimeout(startCountdown, 1000);
            }
        }, 1000);
    }

    // Smooth scrolling for anchor links
    function initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerHeight = 0; // Adjust if you add a header
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Intersection Observer for fade-in animations
    function initScrollAnimations() {
        // Only use if browser supports IntersectionObserver
        if ('IntersectionObserver' in window) {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Observe all animatable elements
            document.querySelectorAll('.book-card, .quiz-item, .faq-item').forEach(el => {
                observer.observe(el);
            });
        } else {
            // Fallback for older browsers
            document.querySelectorAll('.book-card, .quiz-item, .faq-item').forEach(el => {
                el.classList.add('fade-in');
            });
        }
    }

    // Performance monitoring (optional)
    function trackPerformance() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
                console.log(`Page loaded in ${loadTime}ms`);
                
                // Track Core Web Vitals if available
                if ('web-vitals' in window) {
                    // Implementation would go here
                }
            });
        }
    }

    // Analytics event tracking
    function trackEvent(eventName, eventData = {}) {
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, eventData);
        }
        
        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', eventName, eventData);
        }
        
        // Console log for debugging
        console.log('Event tracked:', eventName, eventData);
    }

    // Track user interactions
    function initEventTracking() {
        // Track CTA clicks
        document.querySelectorAll('.btn-primary, .cta-primary').forEach(button => {
            button.addEventListener('click', () => {
                trackEvent('cta_click', {
                    button_text: button.textContent.trim(),
                    section: button.closest('section')?.className || 'unknown'
                });
            });
        });

        // Track FAQ interactions
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                trackEvent('faq_opened', {
                    question: question.textContent.trim()
                });
            });
        });

        // Track book card hovers (engagement)
        document.querySelectorAll('.book-card').forEach((card, index) => {
            let hoverTimer;
            card.addEventListener('mouseenter', () => {
                hoverTimer = setTimeout(() => {
                    trackEvent('book_viewed', {
                        book_title: card.querySelector('h3')?.textContent || 'unknown',
                        position: index + 1
                    });
                }, 2000); // Track if hovering for 2+ seconds
            });
            
            card.addEventListener('mouseleave', () => {
                if (hoverTimer) clearTimeout(hoverTimer);
            });
        });
    }

    // Initialize all functionality
    function init() {
        startCountdown();
        initSmoothScrolling();
        initScrollAnimations();
        initEventTracking();
        trackPerformance();
    }

    // DOM Ready - Initialize critical features
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Export functions for external use
    window.LandingPage = {
        toggleFaq: window.toggleFaq,
        trackEvent: trackEvent,
        scrollToSection: function(sectionId) {
            const target = document.getElementById(sectionId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    };

})();

