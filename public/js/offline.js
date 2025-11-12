// Offline Access Module with XML Caching
const OfflineCache = {
    cache: new Map(),
    cacheName: 'tourist-info-cache',
    
    init() {
        // Register service worker for offline support
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(reg => console.log('Service Worker registered'))
                .catch(err => console.log('Service Worker registration failed:', err));
        }

        // Load cache from localStorage
        this.loadCache();
        
        // Setup online/offline indicators
        this.setupOfflineIndicator();
        
        // Cache API responses
        this.interceptAPI();
    },

    loadCache() {
        try {
            const cached = localStorage.getItem(this.cacheName);
            if (cached) {
                this.cache = new Map(JSON.parse(cached));
            }
        } catch (error) {
            console.error('Error loading cache:', error);
        }
    },

    saveCache() {
        try {
            const cacheArray = Array.from(this.cache.entries());
            localStorage.setItem(this.cacheName, JSON.stringify(cacheArray));
        } catch (error) {
            console.error('Error saving cache:', error);
        }
    },

    set(key, value) {
        this.cache.set(key, {
            data: value,
            timestamp: Date.now()
        });
        this.saveCache();
    },

    get(key) {
        const cached = this.cache.get(key);
        if (cached) {
            // Cache is valid for 24 hours
            const age = Date.now() - cached.timestamp;
            if (age < 24 * 60 * 60 * 1000) {
                return cached.data;
            } else {
                this.cache.delete(key);
                this.saveCache();
            }
        }
        return null;
    },

    interceptAPI() {
        // Intercept fetch requests to cache responses
        const originalFetch = window.fetch;
        window.fetch = async (...args) => {
            const url = args[0];
            
            // Check if we're offline
            if (!navigator.onLine) {
                // Try to get from cache
                const cached = this.get(url);
                if (cached) {
                    return new Response(JSON.stringify(cached), {
                        headers: { 'Content-Type': 'application/json' }
                    });
                }
            }

            try {
                const response = await originalFetch(...args);
                
                // Cache successful GET requests
                if (response.ok && args[1]?.method !== 'POST' && args[1]?.method !== 'PUT' && args[1]?.method !== 'DELETE') {
                    const data = await response.clone().json();
                    this.set(url, data);
                }
                
                return response;
            } catch (error) {
                // If fetch fails, try cache
                const cached = this.get(url);
                if (cached) {
                    return new Response(JSON.stringify(cached), {
                        headers: { 'Content-Type': 'application/json' }
                    });
                }
                throw error;
            }
        };
    },

    setupOfflineIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'offline-indicator';
        indicator.id = 'offlineIndicator';
        indicator.textContent = '⚠️ You are offline. Using cached data.';
        document.body.appendChild(indicator);

        window.addEventListener('online', () => {
            indicator.classList.remove('active');
            console.log('Back online');
        });

        window.addEventListener('offline', () => {
            indicator.classList.add('active');
            console.log('Gone offline');
        });
    },

    async cacheXMLData() {
        // Pre-cache important data
        try {
            const cities = await API.getCities();
            this.set('/api/cities', cities);

            const hotels = await API.getHotels();
            this.set('/api/hotels', hotels);

            const transport = await API.getTransport();
            this.set('/api/transport', transport);
        } catch (error) {
            console.error('Error caching XML data:', error);
        }
    }
};

// Make cache available globally
window.offlineCache = OfflineCache;

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    OfflineCache.init();
    
    // Cache data when online
    if (navigator.onLine) {
        setTimeout(() => {
            OfflineCache.cacheXMLData();
        }, 2000);
    }
});

// Export
window.OfflineCache = OfflineCache;

