// Transport Module
const TransportModule = {
    async load() {
        await this.loadTransport();
    },

    async loadTransport(filters = {}) {
        try {
            const services = await API.getTransport(filters);
            this.renderTransport(services);
        } catch (error) {
            console.error('Error loading transport:', error);
            document.getElementById('transportList').innerHTML = 
                '<p class="error">Error loading transport information. Please try again.</p>';
        }
    },

    renderTransport(services) {
        const container = document.getElementById('transportList');
        if (!container) return;

        if (!services || services.length === 0) {
            container.innerHTML = '<p>No transport services found.</p>';
            return;
        }

        const servicesArray = Array.isArray(services) ? services : [services];

        container.innerHTML = servicesArray.map(service => {
            const serviceObj = this.normalizeService(service);
            return `
                <div class="card">
                    <h3>${serviceObj.name}</h3>
                    <p><strong>Type:</strong> ${serviceObj.type}</p>
                    <p><strong>City:</strong> ${serviceObj.city}</p>
                    <p>${serviceObj.description || ''}</p>
                    ${serviceObj.schedule ? `
                        <p><strong>Schedule:</strong> ${serviceObj.schedule}</p>
                    ` : ''}
                    ${serviceObj.route ? `
                        <p><strong>Route:</strong> ${serviceObj.route}</p>
                    ` : ''}
                    <div class="price">${serviceObj.currency || '$'}${serviceObj.price} ${serviceObj.pricing || ''}</div>
                    <p><strong>Availability:</strong> ${serviceObj.availability === 'true' ? 'Available' : 'Not Available'}</p>
                    ${serviceObj.seats ? `
                        <p><strong>Seats:</strong> ${serviceObj.seats}</p>
                    ` : ''}
                    <div class="card-actions">
                        <button class="btn btn-success" onclick="TransportModule.openBookingModal('${serviceObj.id}', 'transport', '${serviceObj.name}')">
                            ${window.i18n ? window.i18n.t('book.now') : 'Book Now'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    },

    normalizeService(service) {
        const schedule = service.schedule;
        let scheduleText = '';
        if (schedule) {
            const day = Array.isArray(schedule.day) ? schedule.day[0] : schedule.day;
            const time = Array.isArray(schedule.time) ? schedule.time[0] : schedule.time;
            scheduleText = `${day}: ${time}`;
        }

        return {
            id: Array.isArray(service.id) ? service.id[0] : service.id,
            name: Array.isArray(service.name) ? service.name[0] : service.name,
            type: Array.isArray(service.type) ? service.type[0] : service.type,
            city: Array.isArray(service.city) ? service.city[0] : service.city,
            description: Array.isArray(service.description) ? service.description[0] : service.description,
            schedule: scheduleText,
            price: Array.isArray(service.price) ? service.price[0] : service.price,
            currency: Array.isArray(service.currency) ? service.currency[0] : service.currency,
            pricing: Array.isArray(service.pricing) ? service.pricing[0] : service.pricing,
            availability: Array.isArray(service.availability) ? service.availability[0] : service.availability,
            seats: Array.isArray(service.seats) ? service.seats[0] : service.seats,
            route: Array.isArray(service.route) ? service.route[0] : service.route
        };
    },

    openBookingModal(serviceId, type, name) {
        const modal = document.getElementById('bookingModal');
        if (modal) {
            document.getElementById('bookingType').value = type;
            document.getElementById('bookingItemId').value = serviceId;
            modal.style.display = 'block';
        }
    }
};

// Export
window.TransportModule = TransportModule;
window.transportModule = TransportModule;

