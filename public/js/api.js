// API Communication Module
const API_BASE_URL = 'http://localhost:3000/api';

class API {
    static async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        try {
            const response = await fetch(url, { ...defaultOptions, ...options });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            // Try to load from cache if offline
            if (window.offlineCache) {
                const cached = window.offlineCache.get(endpoint);
                if (cached) {
                    return cached;
                }
            }
            throw error;
        }
    }

    static async getCities() {
        return this.request('/cities');
    }

    static async getCity(cityId) {
        return this.request(`/cities/${cityId}`);
    }

    static async getHotels(filters = {}) {
        const params = new URLSearchParams(filters);
        return this.request(`/hotels?${params}`);
    }

    static async getHotel(hotelId) {
        return this.request(`/hotels/${hotelId}`);
    }

    static async getTransport(filters = {}) {
        const params = new URLSearchParams(filters);
        return this.request(`/transport?${params}`);
    }

    static async search(query, category = 'all') {
        const params = new URLSearchParams({ q: query, category });
        return this.request(`/search?${params}`);
    }

    static async createBooking(bookingData) {
        return this.request('/bookings', {
            method: 'POST',
            body: JSON.stringify(bookingData),
        });
    }

    static async getBookings(userId) {
        return this.request(`/bookings?userId=${userId}`);
    }

    static async getReviews(itemId, type) {
        const params = new URLSearchParams({ itemId, type });
        return this.request(`/reviews?${params}`);
    }

    static async createReview(reviewData) {
        return this.request('/reviews', {
            method: 'POST',
            body: JSON.stringify(reviewData),
        });
    }

    static async createItinerary(plannerData) {
        return this.request('/planner/itinerary', {
            method: 'POST',
            body: JSON.stringify(plannerData),
        });
    }

    static async login(username, password) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
        });
    }

    static async getCurrentUser() {
        return this.request('/auth/current');
    }
}

// Export for use in other modules
window.API = API;

