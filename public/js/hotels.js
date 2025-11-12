// Hotels Module
const HotelsModule = {
    async load() {
        await this.loadHotels();
    },

    async loadHotels(filters = {}) {
        try {
            const hotels = await API.getHotels(filters);
            this.renderHotels(hotels);
        } catch (error) {
            console.error('Error loading hotels:', error);
            document.getElementById('hotelsList').innerHTML = 
                '<p class="error">Error loading hotels. Please try again.</p>';
        }
    },

    renderHotels(hotels) {
        const container = document.getElementById('hotelsList');
        if (!container) return;

        if (!hotels || hotels.length === 0) {
            container.innerHTML = '<p>No hotels found.</p>';
            return;
        }

        const hotelsArray = Array.isArray(hotels) ? hotels : [hotels];

        container.innerHTML = hotelsArray.map(hotel => {
            const hotelObj = this.normalizeHotel(hotel);
            return `
                <div class="card">
                    <h3>${hotelObj.name}</h3>
                    <p><strong>${hotelObj.city}</strong></p>
                    <p>${hotelObj.address || ''}</p>
                    <div class="rating">
                        ⭐ ${hotelObj.rating}/5 (${hotelObj.stars} stars)
                    </div>
                    <div class="price">${hotelObj.currency || '$'}${hotelObj.price}/night</div>
                    <p>${hotelObj.description || ''}</p>
                    <div class="facilities">
                        ${hotelObj.facilities.map(f => {
                            const facility = Array.isArray(f) ? f[0] : f;
                            return `<span class="facility-tag">${facility}</span>`;
                        }).join('')}
                    </div>
                    <p><strong>Availability:</strong> ${hotelObj.availability === 'true' ? 'Available' : 'Not Available'}</p>
                    <div class="card-actions">
                        <button class="btn btn-primary" onclick="HotelsModule.showHotelDetails('${hotelObj.id}')">
                            ${window.i18n ? window.i18n.t('view.details') : 'View Details'}
                        </button>
                        <button class="btn btn-success" onclick="HotelsModule.openBookingModal('${hotelObj.id}', 'hotel', '${hotelObj.name}')">
                            ${window.i18n ? window.i18n.t('book.now') : 'Book Now'}
                        </button>
                        <button class="btn btn-secondary" onclick="ReviewsModule.showReviews('${hotelObj.id}', 'hotel')">
                            ${window.i18n ? window.i18n.t('see.reviews') : 'See Reviews'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    },

    normalizeHotel(hotel) {
        return {
            id: Array.isArray(hotel.id) ? hotel.id[0] : hotel.id,
            name: Array.isArray(hotel.name) ? hotel.name[0] : hotel.name,
            city: Array.isArray(hotel.city) ? hotel.city[0] : hotel.city,
            address: Array.isArray(hotel.address) ? hotel.address[0] : hotel.address,
            price: Array.isArray(hotel.price) ? hotel.price[0] : hotel.price,
            currency: Array.isArray(hotel.currency) ? hotel.currency[0] : hotel.currency,
            rating: Array.isArray(hotel.rating) ? hotel.rating[0] : hotel.rating,
            stars: Array.isArray(hotel.stars) ? hotel.stars[0] : hotel.stars,
            facilities: hotel.facilities?.facility || [],
            availability: Array.isArray(hotel.availability) ? hotel.availability[0] : hotel.availability,
            rooms: Array.isArray(hotel.rooms) ? hotel.rooms[0] : hotel.rooms,
            description: Array.isArray(hotel.description) ? hotel.description[0] : hotel.description,
            checkIn: Array.isArray(hotel.checkIn) ? hotel.checkIn[0] : hotel.checkIn,
            checkOut: Array.isArray(hotel.checkOut) ? hotel.checkOut[0] : hotel.checkOut
        };
    },

    async showHotelDetails(hotelId) {
        try {
            const hotel = await API.getHotel(hotelId);
            if (!hotel) {
                alert('Hotel not found');
                return;
            }

            const hotelObj = this.normalizeHotel(hotel);
            const detailsContainer = document.getElementById('hotelDetails');
            const listContainer = document.getElementById('hotelsList');

            if (detailsContainer && listContainer) {
                listContainer.style.display = 'none';
                detailsContainer.style.display = 'block';

                detailsContainer.innerHTML = `
                    <div class="details-header">
                        <div>
                            <h2>${hotelObj.name}</h2>
                            <p><strong>${hotelObj.city}</strong></p>
                            <p>${hotelObj.address}</p>
                        </div>
                        <button class="btn btn-secondary" onclick="HotelsModule.hideHotelDetails()">
                            ${window.i18n ? window.i18n.t('back') : 'Back'}
                        </button>
                    </div>
                    <div class="rating">⭐ ${hotelObj.rating}/5 (${hotelObj.stars} stars)</div>
                    <div class="price">${hotelObj.currency || '$'}${hotelObj.price}/night</div>
                    <p>${hotelObj.description}</p>
                    <p><strong>Rooms:</strong> ${hotelObj.rooms}</p>
                    <p><strong>Check-in:</strong> ${hotelObj.checkIn}</p>
                    <p><strong>Check-out:</strong> ${hotelObj.checkOut}</p>
                    <div class="facilities">
                        <h4>Facilities:</h4>
                        ${hotelObj.facilities.map(f => {
                            const facility = Array.isArray(f) ? f[0] : f;
                            return `<span class="facility-tag">${facility}</span>`;
                        }).join('')}
                    </div>
                    <div class="card-actions" style="margin-top: 1rem;">
                        <button class="btn btn-success" onclick="HotelsModule.openBookingModal('${hotelObj.id}', 'hotel', '${hotelObj.name}')">
                            ${window.i18n ? window.i18n.t('book.now') : 'Book Now'}
                        </button>
                        <button class="btn btn-secondary" onclick="ReviewsModule.showReviews('${hotelObj.id}', 'hotel')">
                            ${window.i18n ? window.i18n.t('see.reviews') : 'See Reviews'}
                        </button>
                    </div>
                `;
            }
        } catch (error) {
            console.error('Error loading hotel details:', error);
            alert('Error loading hotel details');
        }
    },

    hideHotelDetails() {
        const detailsContainer = document.getElementById('hotelDetails');
        const listContainer = document.getElementById('hotelsList');
        if (detailsContainer) detailsContainer.style.display = 'none';
        if (listContainer) listContainer.style.display = 'grid';
    },

    openBookingModal(hotelId, type, name) {
        const modal = document.getElementById('bookingModal');
        if (modal) {
            document.getElementById('bookingType').value = type;
            document.getElementById('bookingItemId').value = hotelId;
            modal.style.display = 'block';
        }
    }
};

// Export
window.HotelsModule = HotelsModule;
window.hotelsModule = HotelsModule;

