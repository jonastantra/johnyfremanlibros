// Service Worker for Ultra-Fast Caching
// Version 2.0 - Johny Freeman Landing Page Ultra-Optimized

const CACHE_NAME = 'johny-freeman-v2.0-ultra';
const STATIC_CACHE = 'static-v2.0-ultra';
const DYNAMIC_CACHE = 'dynamic-v2.0-ultra';

// Files to cache immediately (critical resources)
const STATIC_FILES = [
  '/',
  '/index.html',
  '/index-optimized.html',
  '/index-ultra-optimized.html',
  '/content-sections.html',
  '/styles.css',
  '/styles-optimized.css',
  '/script.js',
  '/script-optimized.js',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap'
];

// Cache strategy for different resource types
const CACHE_STRATEGIES = {
  fonts: 'cache-first',
  styles: 'stale-while-revalidate', 
  scripts: 'stale-while-revalidate',
  images: 'cache-first',
  html: 'network-first'
};

// Install event - cache critical resources
self.addEventListener('install', event => {
  console.log('SW: Installing Service Worker...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => {
        console.log('SW: Caching static files');
        return cache.addAll(STATIC_FILES);
      })
      .then(() => {
        console.log('SW: Static files cached successfully');
        return self.skipWaiting();
      })
      .catch(error => {
        console.error('SW: Error caching static files:', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  console.log('SW: Activating Service Worker...');
  
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames
            .filter(cacheName => {
              return cacheName !== STATIC_CACHE && 
                     cacheName !== DYNAMIC_CACHE &&
                     cacheName.startsWith('johny-freeman-') ||
                     cacheName.startsWith('static-') ||
                     cacheName.startsWith('dynamic-');
            })
            .map(cacheName => {
              console.log('SW: Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            })
        );
      })
      .then(() => {
        console.log('SW: Service Worker activated');
        return self.clients.claim();
      })
  );
});

// Fetch event - implement caching strategies
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip non-GET requests
  if (request.method !== 'GET') return;
  
  // Skip chrome-extension and non-http requests
  if (!request.url.startsWith('http')) return;
  
  event.respondWith(
    handleRequest(request, url)
  );
});

// Main request handler with different strategies
async function handleRequest(request, url) {
  const resourceType = getResourceType(url);
  const strategy = CACHE_STRATEGIES[resourceType] || 'network-first';
  
  try {
    switch (strategy) {
      case 'cache-first':
        return await cacheFirst(request);
      case 'network-first':
        return await networkFirst(request);
      case 'stale-while-revalidate':
        return await staleWhileRevalidate(request);
      default:
        return await networkFirst(request);
    }
  } catch (error) {
    console.error('SW: Error handling request:', error);
    return await handleOffline(request);
  }
}

// Cache-first strategy (for fonts, images)
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }
  
  const response = await fetch(request);
  if (response.status === 200) {
    const cache = await caches.open(DYNAMIC_CACHE);
    cache.put(request, response.clone());
  }
  
  return response;
}

// Network-first strategy (for HTML)
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.status === 200) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) {
      return cached;
    }
    throw error;
  }
}

// Stale-while-revalidate strategy (for CSS, JS)
async function staleWhileRevalidate(request) {
  const cached = await caches.match(request);
  
  // Update cache in background
  const fetchPromise = fetch(request)
    .then(response => {
      if (response.status === 200) {
        const cache = caches.open(DYNAMIC_CACHE);
        cache.then(c => c.put(request, response.clone()));
      }
      return response;
    })
    .catch(() => cached); // Fallback to cached if network fails
  
  return cached || fetchPromise;
}

// Handle offline scenarios
async function handleOffline(request) {
  const url = new URL(request.url);
  
  // Return cached version if available
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }
  
  // Fallback for HTML pages
  if (request.destination === 'document') {
    const offlinePage = await caches.match('/index.html');
    if (offlinePage) {
      return offlinePage;
    }
  }
  
  // Generic offline response
  return new Response(
    '<h1>Sin conexión</h1><p>Por favor, verifica tu conexión a internet.</p>',
    {
      status: 503,
      headers: { 'Content-Type': 'text/html' }
    }
  );
}

// Determine resource type from URL
function getResourceType(url) {
  const pathname = url.pathname.toLowerCase();
  const hostname = url.hostname.toLowerCase();
  
  // Fonts
  if (hostname.includes('fonts.g') || 
      pathname.includes('.woff') || 
      pathname.includes('.ttf') || 
      pathname.includes('.eot')) {
    return 'fonts';
  }
  
  // Images
  if (pathname.includes('.jpg') || 
      pathname.includes('.jpeg') || 
      pathname.includes('.png') || 
      pathname.includes('.gif') || 
      pathname.includes('.webp') || 
      pathname.includes('.svg')) {
    return 'images';
  }
  
  // Styles
  if (pathname.includes('.css')) {
    return 'styles';
  }
  
  // Scripts
  if (pathname.includes('.js')) {
    return 'scripts';
  }
  
  // HTML
  if (pathname === '/' || pathname.includes('.html') || !pathname.includes('.')) {
    return 'html';
  }
  
  return 'other';
}

// Background sync for analytics (when network is available)
self.addEventListener('sync', event => {
  if (event.tag === 'analytics-sync') {
    event.waitUntil(syncAnalytics());
  }
});

// Sync pending analytics data
async function syncAnalytics() {
  try {
    // Implementation for syncing analytics data when back online
    console.log('SW: Syncing analytics data...');
    // This would sync any stored analytics events
  } catch (error) {
    console.error('SW: Error syncing analytics:', error);
  }
}

// Handle push notifications (future feature)
self.addEventListener('push', event => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body || 'Nueva actualización disponible',
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      vibrate: [200, 100, 200],
      data: data.url || '/'
    };
    
    event.waitUntil(
      self.registration.showNotification(data.title || 'Johny Freeman', options)
    );
  }
});

// Handle notification clicks
self.addEventListener('notificationclick', event => {
  event.notification.close();
  
  const url = event.notification.data || '/';
  
  event.waitUntil(
    self.clients.matchAll().then(clients => {
      // Check if already open
      for (const client of clients) {
        if (client.url === url && 'focus' in client) {
          return client.focus();
        }
      }
      
      // Open new window/tab
      if (self.clients.openWindow) {
        return self.clients.openWindow(url);
      }
    })
  );
});

// Performance monitoring
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'PERFORMANCE_MARK') {
    console.log('SW: Performance mark:', event.data.name, event.data.time);
  }
});

// Cache size management
async function cleanOldCaches() {
  const caches = await caches.keys();
  const dynamicCache = await caches.open(DYNAMIC_CACHE);
  const requests = await dynamicCache.keys();
  
  // Remove old entries if cache is too large
  if (requests.length > 50) {
    const oldRequests = requests.slice(0, requests.length - 40);
    await Promise.all(
      oldRequests.map(request => dynamicCache.delete(request))
    );
  }
}

// Run cache cleanup periodically
setInterval(cleanOldCaches, 60000 * 30); // Every 30 minutes
