// Search Module
const SearchModule = {
    init() {
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('globalSearch');
        
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.performSearch());
        }
        
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch();
                }
            });
        }
    },

    async performSearch() {
        const query = document.getElementById('globalSearch').value.trim();
        const category = document.getElementById('searchCategory').value;
        const resultsContainer = document.getElementById('searchResults');

        if (!query) {
            alert('Please enter a search term');
            return;
        }

        if (resultsContainer) {
            resultsContainer.style.display = 'block';
            resultsContainer.innerHTML = '<div class="loading"><div class="spinner"></div><p>Searching...</p></div>';
        }

        try {
            const results = await API.search(query, category);
            this.displayResults(results);
        } catch (error) {
            console.error('Search error:', error);
            if (resultsContainer) {
                resultsContainer.innerHTML = '<p class="error">Error performing search. Please try again.</p>';
            }
        }
    },

    displayResults(results) {
        const container = document.getElementById('searchResults');
        if (!container) return;

        let html = '<h2>Search Results</h2>';

        if (results.cities && results.cities.length > 0) {
            html += '<h3>Cities</h3><div class="grid">';
            const citiesArray = Array.isArray(results.cities) ? results.cities : [results.cities];
            html += citiesArray.map(city => {
                const cityObj = {
                    id: Array.isArray(city.id) ? city.id[0] : city.id,
                    name: Array.isArray(city.name) ? city.name[0] : city.name,
                    country: Array.isArray(city.country) ? city.country[0] : city.country,
                    description: Array.isArray(city.description) ? city.description[0] : city.description
                };
                return `
                    <div class="card" onclick="CitiesModule.showCityDetails('${cityObj.id}')">
                        <h3>${cityObj.name}</h3>
                        <p><strong>${cityObj.country}</strong></p>
                        <p>${cityObj.description || ''}</p>
                        <button class="btn btn-primary" onclick="event.stopPropagation(); CitiesModule.showCityDetails('${cityObj.id}')">
                            View Details
                        </button>
                    </div>
                `;
            }).join('');
            html += '</div>';
        }

        if (results.hotels && results.hotels.length > 0) {
            html += '<h3>Hotels</h3><div class="grid">';
            const hotelsArray = Array.isArray(results.hotels) ? results.hotels : [results.hotels];
            html += hotelsArray.map(hotel => {
                const hotelObj = {
                    id: Array.isArray(hotel.id) ? hotel.id[0] : hotel.id,
                    name: Array.isArray(hotel.name) ? hotel.name[0] : hotel.name,
                    city: Array.isArray(hotel.city) ? hotel.city[0] : hotel.city,
                    price: Array.isArray(hotel.price) ? hotel.price[0] : hotel.price,
                    rating: Array.isArray(hotel.rating) ? hotel.rating[0] : hotel.rating
                };
                return `
                    <div class="card">
                        <h3>${hotelObj.name}</h3>
                        <p><strong>${hotelObj.city}</strong></p>
                        <p><strong>Rating:</strong> ${hotelObj.rating}/5</p>
                        <p><strong>Price:</strong> $${hotelObj.price}/night</p>
                        <button class="btn btn-primary" onclick="HotelsModule.showHotelDetails('${hotelObj.id}')">
                            View Details
                        </button>
                    </div>
                `;
            }).join('');
            html += '</div>';
        }

        if (results.transport && results.transport.length > 0) {
            html += '<h3>Transport</h3><div class="grid">';
            const transportArray = Array.isArray(results.transport) ? results.transport : [results.transport];
            html += transportArray.map(service => {
                const serviceObj = {
                    id: Array.isArray(service.id) ? service.id[0] : service.id,
                    name: Array.isArray(service.name) ? service.name[0] : service.name,
                    type: Array.isArray(service.type) ? service.type[0] : service.type,
                    city: Array.isArray(service.city) ? service.city[0] : service.city
                };
                return `
                    <div class="card">
                        <h3>${serviceObj.name}</h3>
                        <p><strong>Type:</strong> ${serviceObj.type}</p>
                        <p><strong>City:</strong> ${serviceObj.city}</p>
                    </div>
                `;
            }).join('');
            html += '</div>';
        }

        if ((!results.cities || results.cities.length === 0) &&
            (!results.hotels || results.hotels.length === 0) &&
            (!results.transport || results.transport.length === 0)) {
            html += '<p>No results found.</p>';
        }

        container.innerHTML = html;
    }
};

// Export
window.SearchModule = SearchModule;
window.searchModule = SearchModule;

