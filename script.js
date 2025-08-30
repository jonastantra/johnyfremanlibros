// Ultra-optimized JavaScript for instant loading
(function() {
    'use strict';
    
    // Critical JavaScript - Execute immediately
    const initCriticalFeatures = () => {
        // Smooth scrolling for anchor links
        const anchors = document.querySelectorAll('a[href^="#"]');
        anchors.forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerHeight = 0;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Intersection Observer for scroll animations
        if ('IntersectionObserver' in window) {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const delay = Math.random() * 300;
                        setTimeout(() => {
                            entry.target.classList.add('fade-in');
                        }, delay);
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Observe elements for animation
            const animatedElements = document.querySelectorAll('.book-card, .benefit-item, .testimonial, .quiz-item, .book-cover-3d');
            animatedElements.forEach(el => observer.observe(el));
        } else {
            // Fallback for browsers without IntersectionObserver
            document.querySelectorAll('.book-card, .benefit-item, .testimonial').forEach(el => {
                el.classList.add('fade-in');
            });
        }
    };

    // Non-critical JavaScript - Load after page is ready
    const initNonCriticalFeatures = () => {
        // Performance monitoring
        if ('performance' in window && 'mark' in performance) {
            performance.mark('app-init-start');
            
            window.addEventListener('load', () => {
                performance.mark('app-init-end');
                performance.measure('app-init', 'app-init-start', 'app-init-end');
            });
        }

        // Lazy load improvements
        if ('requestIdleCallback' in window) {
            requestIdleCallback(() => {
                // Preload critical resources for better UX
                const preloadLinks = [
                    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap'
                ];
                
                preloadLinks.forEach(href => {
                    const link = document.createElement('link');
                    link.rel = 'preload';
                    link.as = 'style';
                    link.href = href;
                    document.head.appendChild(link);
                });
            });
        }

        // Analytics and tracking (placeholder)
        const trackEvent = (eventName, eventData = {}) => {
            // Implement your analytics tracking here
            if (window.gtag) {
                gtag('event', eventName, eventData);
            }
            console.log('Event tracked:', eventName, eventData);
        };

        // Track CTA clicks
        document.querySelectorAll('.cta-primary').forEach(cta => {
            cta.addEventListener('click', () => {
                trackEvent('cta_click', {
                    cta_location: cta.textContent.trim().substring(0, 30),
                    page_section: cta.closest('section')?.className || 'unknown'
                });
            });
        });

        // Track book card interactions
        document.querySelectorAll('.book-card').forEach((card, index) => {
            card.addEventListener('mouseenter', () => {
                trackEvent('book_hover', {
                    book_title: card.querySelector('h3')?.textContent || 'unknown',
                    book_position: index + 1
                });
            });
        });
    };

    // Optimized scroll handler
    let scrollTimeout;
    const handleScroll = () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            // Add scroll-based optimizations here if needed
            const scrollY = window.scrollY;
            
            // Example: Add header shadow on scroll (if you add a header later)
            if (scrollY > 100) {
                document.body.classList.add('scrolled');
            } else {
                document.body.classList.remove('scrolled');
            }
        }, 10);
    };

    // Initialize on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initCriticalFeatures);
    } else {
        initCriticalFeatures();
    }

    // Initialize non-critical features after load
    if (document.readyState === 'complete') {
        initNonCriticalFeatures();
    } else {
        window.addEventListener('load', initNonCriticalFeatures);
    }

    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Service Worker registration for PWA capabilities (optional)
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }

    // Export functions for external use if needed
    window.LandingPageApp = {
        trackEvent: function(eventName, eventData) {
            // Public API for tracking events
            if (window.gtag) {
                gtag('event', eventName, eventData);
            }
        },
        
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
