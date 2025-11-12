// Cities Module
const CitiesModule = {
    async load() {
        try {
            const cities = await API.getCities();
            this.renderCities(cities);
        } catch (error) {
            console.error('Error loading cities:', error);
            document.getElementById('citiesList').innerHTML = 
                '<p class="error">Error loading cities. Please try again.</p>';
        }
    },

    renderCities(cities, containerId = 'citiesList') {
        const container = document.getElementById(containerId);
        if (!container) return;

        if (!cities || cities.length === 0) {
            container.innerHTML = '<p>No cities found.</p>';
            return;
        }

        // Normalize XML structure (xml2js wraps arrays)
        const citiesArray = Array.isArray(cities) ? cities : [cities];

        container.innerHTML = citiesArray.map(city => {
            const cityObj = this.normalizeCity(city);
            return `
                <div class="card" onclick="CitiesModule.showCityDetails('${cityObj.id}')">
                    <h3>${cityObj.name}</h3>
                    <p><strong>${cityObj.country}</strong></p>
                    <p>${cityObj.description || ''}</p>
                    <p><strong>Best Time to Visit:</strong> ${cityObj.bestTimeToVisit || 'Year-round'}</p>
                    <p><strong>Recommended:</strong> ${cityObj.recommendedDays || '3-5 days'}</p>
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="event.stopPropagation(); CitiesModule.showCityDetails('${cityObj.id}')">
                            ${window.i18n ? window.i18n.t('view.details') : 'View Details'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    },

    normalizeCity(city) {
        return {
            id: Array.isArray(city.id) ? city.id[0] : city.id,
            name: Array.isArray(city.name) ? city.name[0] : city.name,
            country: Array.isArray(city.country) ? city.country[0] : city.country,
            description: Array.isArray(city.description) ? city.description[0] : city.description,
            bestTimeToVisit: Array.isArray(city.bestTimeToVisit) ? city.bestTimeToVisit[0] : city.bestTimeToVisit,
            recommendedDays: Array.isArray(city.recommendedDays) ? city.recommendedDays[0] : city.recommendedDays,
            latitude: Array.isArray(city.latitude) ? city.latitude[0] : city.latitude,
            longitude: Array.isArray(city.longitude) ? city.longitude[0] : city.longitude,
            attractions: city.attractions?.attraction || [],
            events: city.events?.event || []
        };
    },

    async showCityDetails(cityId) {
        try {
            const city = await API.getCity(cityId);
            if (!city) {
                alert('City not found');
                return;
            }

            const cityObj = this.normalizeCity(city);
            const detailsContainer = document.getElementById('cityDetails');
            const listContainer = document.getElementById('citiesList');

            if (detailsContainer && listContainer) {
                listContainer.style.display = 'none';
                detailsContainer.style.display = 'block';

                const attractions = Array.isArray(cityObj.attractions) ? cityObj.attractions : [cityObj.attractions];
                const events = Array.isArray(cityObj.events) ? cityObj.events : [cityObj.events];

                detailsContainer.innerHTML = `
                    <div class="details-header">
                        <div>
                            <h2>${cityObj.name}, ${cityObj.country}</h2>
                            <p>${cityObj.description || ''}</p>
                        </div>
                        <button class="btn btn-secondary" onclick="CitiesModule.hideCityDetails()">
                            ${window.i18n ? window.i18n.t('back') : 'Back'}
                        </button>
                    </div>
                    <div class="map-container">
                        ${cityObj.latitude && cityObj.longitude ? 
                            `<iframe width="100%" height="100%" frameborder="0" style="border:0" 
                            src="https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${cityObj.latitude},${cityObj.longitude}" allowfullscreen></iframe>` :
                            'Map unavailable'
                        }
                    </div>
                    <div class="attractions-list">
                        <h3>Attractions</h3>
                        ${attractions.length > 0 ? attractions.map(attr => {
                            const a = Array.isArray(attr) ? attr[0] : attr;
                            const attrObj = {
                                id: Array.isArray(a.id) ? a.id[0] : a.id,
                                name: Array.isArray(a.name) ? a.name[0] : a.name,
                                type: Array.isArray(a.type) ? a.type[0] : a.type,
                                description: Array.isArray(a.description) ? a.description[0] : a.description,
                                rating: Array.isArray(a.rating) ? a.rating[0] : a.rating,
                                openingHours: Array.isArray(a.openingHours) ? a.openingHours[0] : a.openingHours,
                                ticketPrice: Array.isArray(a.ticketPrice) ? a.ticketPrice[0] : a.ticketPrice
                            };
                            return `
                                <div class="attraction-item">
                                    <h4>${attrObj.name}</h4>
                                    <p><strong>Type:</strong> ${attrObj.type}</p>
                                    <p>${attrObj.description}</p>
                                    <p><strong>Rating:</strong> ${attrObj.rating}/5</p>
                                    <p><strong>Opening Hours:</strong> ${attrObj.openingHours}</p>
                                    <p><strong>Ticket Price:</strong> ${attrObj.ticketPrice === '0' ? 'Free' : '$' + attrObj.ticketPrice}</p>
                                    <button class="btn btn-primary" onclick="ReviewsModule.showReviews('${attrObj.id}', 'attraction')">
                                        ${window.i18n ? window.i18n.t('see.reviews') : 'See Reviews'}
                                    </button>
                                </div>
                            `;
                        }).join('') : '<p>No attractions listed.</p>'}
                    </div>
                    ${events.length > 0 ? `
                        <div class="events-list">
                            <h3>Events</h3>
                            ${events.map(event => {
                                const e = Array.isArray(event) ? event[0] : event;
                                return `
                                    <div class="attraction-item">
                                        <h4>${Array.isArray(e.name) ? e.name[0] : e.name}</h4>
                                        <p><strong>Date:</strong> ${Array.isArray(e.date) ? e.date[0] : e.date}</p>
                                        <p>${Array.isArray(e.description) ? e.description[0] : e.description}</p>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    ` : ''}
                `;
            }
        } catch (error) {
            console.error('Error loading city details:', error);
            alert('Error loading city details');
        }
    },

    hideCityDetails() {
        const detailsContainer = document.getElementById('cityDetails');
        const listContainer = document.getElementById('citiesList');
        if (detailsContainer) detailsContainer.style.display = 'none';
        if (listContainer) listContainer.style.display = 'grid';
    }
};

// Export
window.CitiesModule = CitiesModule;
window.citiesModule = CitiesModule;

