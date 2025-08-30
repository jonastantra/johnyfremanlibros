// ULTRA-OPTIMIZED JAVASCRIPT - JOHNY FREEMAN LANDING PAGE
// Lazy-loaded after critical content renders

(function() {
    'use strict';
    
    // Performance monitoring
    const perfMark = (name) => {
        if ('performance' in window && 'mark' in performance) {
            performance.mark(name);
        }
    };
    
    perfMark('script-start');
    
    // Cache DOM queries
    const DOM = {};
    const cacheDOM = () => {
        DOM.body = document.body;
        DOM.exitPopup = document.getElementById('exitIntentPopup');
        DOM.lazyFadeElements = document.querySelectorAll('.lazy-fade');
        DOM.ctaButtons = document.querySelectorAll('.cta-primary, .cta-quick-buy');
        DOM.bookCards = document.querySelectorAll('.book-card');
    };
    
    // Ultra-efficient scroll handler
    let scrollTimeout;
    let maxScrollReached = 0;
    let popupShown = false;
    let timeOnPageStarted = Date.now();
    
    const handleScroll = () => {
        if (scrollTimeout) return;
        
        scrollTimeout = requestAnimationFrame(() => {
            const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
            
            if (scrollPercent > maxScrollReached) {
                maxScrollReached = scrollPercent;
                
                // Trigger popup at 50% scroll
                if (scrollPercent >= 50 && !popupShown) {
                    setTimeout(() => {
                        if (!popupShown) {
                            showExitPopup('50_percent_scroll');
                        }
                    }, 1000);
                }
            }
            
            scrollTimeout = null;
        });
    };
    
    // Exit intent popup system - Ultra lightweight
    window.showExitPopup = (triggerType = 'unknown') => {
        if (!popupShown && DOM.exitPopup) {
            popupShown = true;
            DOM.exitPopup.style.display = 'flex';
            DOM.body.style.overflow = 'hidden';
            
            // Track popup event
            trackEvent('popup_shown', { trigger: triggerType, time_on_page: Math.round((Date.now() - timeOnPageStarted) / 1000) });
        }
    };
    
    window.closeExitPopup = () => {
        if (DOM.exitPopup) {
            DOM.exitPopup.style.display = 'none';
            DOM.body.style.overflow = 'auto';
        }
    };
    
    // Enhanced tracking functions
    const trackEvent = (eventName, eventData = {}) => {
        // Use requestIdleCallback for non-critical tracking
        const trackAction = () => {
            if (typeof fbq !== 'undefined') {
                fbq('track', 'CustomEvent', { event_name: eventName, ...eventData });
            }
            
            if (typeof gtag !== 'undefined') {
                gtag('event', eventName, eventData);
            }
            
            console.log('Event tracked:', eventName, eventData);
        };
        
        if ('requestIdleCallback' in window) {
            requestIdleCallback(trackAction);
        } else {
            setTimeout(trackAction, 0);
        }
    };
    
    // Optimized Facebook tracking functions
    window.trackViewContent = (id, name, value) => {
        if (typeof fbq !== 'undefined') {
            requestIdleCallback(() => {
                fbq('track', 'ViewContent', {
                    content_ids: [id],
                    content_name: name,
                    value: parseFloat(value),
                    currency: 'USD',
                    content_type: 'product'
                });
            });
        }
    };
    
    window.trackAddToCart = (id, value) => {
        if (typeof fbq !== 'undefined') {
            requestIdleCallback(() => {
                fbq('track', 'AddToCart', {
                    content_ids: [id],
                    value: parseFloat(value),
                    currency: 'USD'
                });
            });
        }
    };
    
    window.trackInitiateCheckout = (value, ids) => {
        if (typeof fbq !== 'undefined') {
            requestIdleCallback(() => {
                fbq('track', 'InitiateCheckout', {
                    content_ids: ids,
                    value: parseFloat(value),
                    currency: 'USD',
                    num_items: ids.length
                });
            });
        }
    };
    
    window.trackPurchase = (value, ids, contents) => {
        if (typeof fbq !== 'undefined') {
            requestIdleCallback(() => {
                fbq('track', 'Purchase', {
                    content_ids: ids,
                    contents: contents,
                    value: parseFloat(value),
                    currency: 'USD'
                });
            });
        }
    };
    
    // Smooth scrolling for anchor links
    const initSmoothScrolling = () => {
        document.addEventListener('click', (e) => {
            const anchor = e.target.closest('a[href^="#"]');
            if (!anchor) return;
            
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }, { passive: false });
    };
    
    // Intersection Observer for animations - Ultra efficient
    const initScrollAnimations = () => {
        if (!('IntersectionObserver' in window)) {
            // Fallback for older browsers
            DOM.lazyFadeElements.forEach(el => el.classList.add('fade-in'));
            return;
        }
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        DOM.lazyFadeElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });
    };
    
    // Event tracking for user interactions
    const initEventTracking = () => {
        // Track CTA clicks
        DOM.ctaButtons.forEach(button => {
            button.addEventListener('click', () => {
                trackEvent('cta_click', {
                    button_text: button.textContent.trim().substring(0, 30),
                    section: button.closest('section')?.className || 'unknown'
                });
            }, { passive: true });
        });
        
        // Track book card engagement
        DOM.bookCards.forEach((card, index) => {
            let engagementTimer;
            
            card.addEventListener('mouseenter', () => {
                engagementTimer = setTimeout(() => {
                    trackEvent('book_engagement', {
                        book_title: card.querySelector('h3')?.textContent || 'unknown',
                        position: index + 1
                    });
                }, 2000);
            }, { passive: true });
            
            card.addEventListener('mouseleave', () => {
                if (engagementTimer) clearTimeout(engagementTimer);
            }, { passive: true });
        });
    };
    
    // Exit intent detection - Multiple triggers
    const initExitIntent = () => {
        let mouseLeaveTimer;
        let time15Triggered = false;
        
        // Mouse leave detection
        document.addEventListener('mouseleave', (e) => {
            if (e.clientY <= 0 && !popupShown) {
                clearTimeout(mouseLeaveTimer);
                mouseLeaveTimer = setTimeout(() => showExitPopup('exit_intent'), 300);
            }
        });
        
        document.addEventListener('mouseenter', () => {
            clearTimeout(mouseLeaveTimer);
        });
        
        // Time-based trigger (15 seconds)
        setTimeout(() => {
            if (!popupShown && !time15Triggered) {
                time15Triggered = true;
                showExitPopup('15_seconds_timer');
            }
        }, 15000);
        
        // Fallback timer (45 seconds)
        setTimeout(() => {
            if (!popupShown) {
                showExitPopup('fallback_timer');
            }
        }, 45000);
        
        // ESC key and click outside to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && popupShown) {
                closeExitPopup();
            }
        });
        
        if (DOM.exitPopup) {
            DOM.exitPopup.addEventListener('click', (e) => {
                if (e.target.classList.contains('exit-popup-overlay')) {
                    closeExitPopup();
                }
            });
        }
    };
    
    // Advanced performance monitoring
    const initPerformanceMonitoring = () => {
        if (!('performance' in window)) return;
        
        window.addEventListener('load', () => {
            perfMark('page-loaded');
            
            // Report Core Web Vitals
            if ('PerformanceObserver' in window) {
                const observer = new PerformanceObserver((list) => {
                    list.getEntries().forEach((entry) => {
                        if (entry.entryType === 'largest-contentful-paint') {
                            trackEvent('core_web_vital', {
                                metric: 'LCP',
                                value: Math.round(entry.startTime)
                            });
                        }
                    });
                });
                
                try {
                    observer.observe({ entryTypes: ['largest-contentful-paint'] });
                } catch (e) {
                    // Browser doesn't support this metric
                }
            }
            
            // Report load time
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            trackEvent('page_performance', {
                load_time: loadTime,
                dom_ready: performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart
            });
        });
    };
    
    // Main initialization
    const init = () => {
        perfMark('init-start');
        
        cacheDOM();
        initSmoothScrolling();
        initScrollAnimations();
        initEventTracking();
        initExitIntent();
        initPerformanceMonitoring();
        
        // Add scroll listener with passive flag for better performance
        window.addEventListener('scroll', handleScroll, { passive: true });
        
        // Track page view
        trackEvent('page_view', {
            page: 'landing_optimized',
            timestamp: Date.now()
        });
        
        perfMark('init-end');
    };
    
    // Service Worker registration
    const registerServiceWorker = () => {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                    .then(registration => {
                        console.log('SW registered:', registration);
                        trackEvent('sw_registered', { success: true });
                    })
                    .catch(error => {
                        console.log('SW registration failed:', error);
                        trackEvent('sw_registered', { success: false, error: error.message });
                    });
            });
        }
    };
    
    // Enhanced user engagement tracking
    const trackUserEngagement = () => {
        let startTime = Date.now();
        let isActive = true;
        let maxScroll = 0;
        
        // Track time on page
        const trackTimeOnPage = () => {
            if (isActive) {
                const timeSpent = Math.round((Date.now() - startTime) / 1000);
                trackEvent('time_on_page', { seconds: timeSpent });
            }
        };
        
        // Track scroll depth
        const trackScrollDepth = () => {
            const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
            if (scrollPercent > maxScroll) {
                maxScroll = scrollPercent;
                if (scrollPercent >= 25 && scrollPercent < 50) {
                    trackEvent('scroll_depth', { depth: 25 });
                } else if (scrollPercent >= 50 && scrollPercent < 75) {
                    trackEvent('scroll_depth', { depth: 50 });
                } else if (scrollPercent >= 75) {
                    trackEvent('scroll_depth', { depth: 75 });
                }
            }
        };
        
        // Visibility change tracking
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                isActive = false;
                trackTimeOnPage();
            } else {
                isActive = true;
                startTime = Date.now();
            }
        });
        
        // Before unload tracking
        window.addEventListener('beforeunload', trackTimeOnPage);
        
        // Scroll tracking
        window.addEventListener('scroll', trackScrollDepth, { passive: true });
    };
    
    // Initialize everything
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Initialize additional features
    registerServiceWorker();
    trackUserEngagement();
    
    // Export public API
    window.LandingPageOptimized = {
        showPopup: showExitPopup,
        closePopup: closeExitPopup,
        trackEvent: trackEvent,
        version: '2.0-ultra-optimized'
    };
    
    perfMark('script-end');
    
})();

