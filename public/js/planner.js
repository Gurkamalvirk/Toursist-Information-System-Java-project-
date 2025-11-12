// Travel Planner Module
const PlannerModule = {
    async load() {
        await this.loadCities();
        this.setupEventListeners();
    },

    async loadCities() {
        try {
            const cities = await API.getCities();
            const select = document.getElementById('plannerCity');
            if (!select) return;

            const citiesArray = Array.isArray(cities) ? cities : [cities];
            select.innerHTML = '<option value="">Select City</option>' + 
                citiesArray.map(city => {
                    const cityObj = {
                        id: Array.isArray(city.id) ? city.id[0] : city.id,
                        name: Array.isArray(city.name) ? city.name[0] : city.name
                    };
                    return `<option value="${cityObj.id}">${cityObj.name}</option>`;
                }).join('');
        } catch (error) {
            console.error('Error loading cities for planner:', error);
        }
    },

    setupEventListeners() {
        const generateBtn = document.getElementById('generateItinerary');
        if (generateBtn) {
            generateBtn.addEventListener('click', () => this.generateItinerary());
        }

        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        const startDate = document.getElementById('startDate');
        const endDate = document.getElementById('endDate');
        if (startDate) startDate.min = today;
        if (endDate) endDate.min = today;
    },

    async generateItinerary() {
        const cityId = document.getElementById('plannerCity').value;
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        const preferences = document.getElementById('preferences').value;

        if (!cityId || !startDate || !endDate) {
            alert('Please fill in all required fields');
            return;
        }

        if (new Date(endDate) < new Date(startDate)) {
            alert('End date must be after start date');
            return;
        }

        try {
            const result = await API.createItinerary({
                cityId,
                startDate,
                endDate,
                preferences
            });

            this.displayItinerary(result);
        } catch (error) {
            console.error('Error generating itinerary:', error);
            alert('Error generating itinerary. Please try again.');
        }
    },

    displayItinerary(itinerary) {
        const container = document.getElementById('itineraryResult');
        if (!container) return;

        const city = itinerary.city;
        const cityObj = {
            name: Array.isArray(city.name) ? city.name[0] : city.name,
            country: Array.isArray(city.country) ? city.country[0] : city.country,
            description: Array.isArray(city.description) ? city.description[0] : city.description,
            bestTimeToVisit: Array.isArray(city.bestTimeToVisit) ? city.bestTimeToVisit[0] : city.bestTimeToVisit
        };

        const hotels = Array.isArray(itinerary.hotels) ? itinerary.hotels : [itinerary.hotels];
        const attractions = Array.isArray(itinerary.attractions) ? itinerary.attractions : [itinerary.attractions];
        const transport = Array.isArray(itinerary.transport) ? itinerary.transport : [itinerary.transport];

        container.innerHTML = `
            <div class="itinerary-section">
                <h2>${cityObj.name}, ${cityObj.country}</h2>
                <p>${cityObj.description}</p>
                <p><strong>Best Time to Visit:</strong> ${itinerary.suggestions.bestTime}</p>
                <p><strong>Recommended Duration:</strong> ${itinerary.suggestions.recommendedDays}</p>
            </div>

            <div class="itinerary-section">
                <h3>Recommended Hotels</h3>
                ${hotels.length > 0 ? hotels.slice(0, 3).map(hotel => {
                    const h = Array.isArray(hotel) ? hotel[0] : hotel;
                    return `
                        <div class="card" style="margin-bottom: 1rem;">
                            <h4>${Array.isArray(h.name) ? h.name[0] : h.name}</h4>
                            <p>${Array.isArray(h.address) ? h.address[0] : h.address}</p>
                            <p><strong>Price:</strong> ${Array.isArray(h.currency) ? h.currency[0] : h.currency || '$'}${Array.isArray(h.price) ? h.price[0] : h.price}/night</p>
                            <p><strong>Rating:</strong> ${Array.isArray(h.rating) ? h.rating[0] : h.rating}/5</p>
                            <button class="btn btn-primary" onclick="HotelsModule.openBookingModal('${Array.isArray(h.id) ? h.id[0] : h.id}', 'hotel', '${Array.isArray(h.name) ? h.name[0] : h.name}')">
                                Book Now
                            </button>
                        </div>
                    `;
                }).join('') : '<p>No hotels available for this city.</p>'}
            </div>

            <div class="itinerary-section">
                <h3>Top Attractions</h3>
                ${attractions.length > 0 ? attractions.map(attr => {
                    const a = Array.isArray(attr) ? attr[0] : attr;
                    return `
                        <div class="attraction-item">
                            <h4>${Array.isArray(a.name) ? a.name[0] : a.name}</h4>
                            <p>${Array.isArray(a.description) ? a.description[0] : a.description}</p>
                            <p><strong>Rating:</strong> ${Array.isArray(a.rating) ? a.rating[0] : a.rating}/5</p>
                            <p><strong>Ticket Price:</strong> ${Array.isArray(a.ticketPrice) && a.ticketPrice[0] === '0' ? 'Free' : '$' + (Array.isArray(a.ticketPrice) ? a.ticketPrice[0] : a.ticketPrice)}</p>
                        </div>
                    `;
                }).join('') : '<p>No attractions listed.</p>'}
            </div>

            <div class="itinerary-section">
                <h3>Transport Options</h3>
                ${transport.length > 0 ? transport.map(service => {
                    const s = Array.isArray(service) ? service[0] : service;
                    return `
                        <div class="card" style="margin-bottom: 1rem;">
                            <h4>${Array.isArray(s.name) ? s.name[0] : s.name}</h4>
                            <p><strong>Type:</strong> ${Array.isArray(s.type) ? s.type[0] : s.type}</p>
                            <p>${Array.isArray(s.description) ? s.description[0] : s.description}</p>
                            <p><strong>Price:</strong> ${Array.isArray(s.currency) ? s.currency[0] : s.currency || '$'}${Array.isArray(s.price) ? s.price[0] : s.price}</p>
                        </div>
                    `;
                }).join('') : '<p>No transport options available.</p>'}
            </div>

            <div class="itinerary-section">
                <h3>Travel Tips</h3>
                <ul>
                    <li>Book accommodations in advance, especially during peak season</li>
                    <li>Check local transportation schedules before your trip</li>
                    <li>Consider purchasing city passes for multiple attractions</li>
                    <li>Respect local customs and traditions</li>
                    <li>Keep copies of important documents</li>
                </ul>
            </div>
        `;
    }
};

// Export
window.PlannerModule = PlannerModule;
window.plannerModule = PlannerModule;

