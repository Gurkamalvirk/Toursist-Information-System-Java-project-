// Bookings Module
const BookingsModule = {
    async load() {
        await this.loadBookings();
        this.setupBookingForm();
    },

    async loadBookings() {
        try {
            const userId = window.Auth ? window.Auth.getCurrentUserId() : 'guest';
            if (userId === 'guest') {
                document.getElementById('bookingsList').innerHTML = 
                    '<p>Please login to view your bookings.</p>';
                return;
            }

            const bookings = await API.getBookings(userId);
            this.renderBookings(bookings);
        } catch (error) {
            console.error('Error loading bookings:', error);
            document.getElementById('bookingsList').innerHTML = 
                '<p class="error">Error loading bookings. Please try again.</p>';
        }
    },

    renderBookings(bookings) {
        const container = document.getElementById('bookingsList');
        if (!container) return;

        if (!bookings || bookings.length === 0) {
            container.innerHTML = '<p>No bookings found. Start booking your travel!</p>';
            return;
        }

        const bookingsArray = Array.isArray(bookings) ? bookings : [bookings];

        container.innerHTML = bookingsArray.map(booking => {
            const bookingObj = this.normalizeBooking(booking);
            return `
                <div class="booking-item">
                    <h3>${bookingObj.type === 'hotel' ? '🏨' : '🚗'} ${bookingObj.type.toUpperCase()} Booking</h3>
                    <p><strong>Item ID:</strong> ${bookingObj.itemId}</p>
                    <p><strong>Name:</strong> ${bookingObj.name}</p>
                    <p><strong>Email:</strong> ${bookingObj.email}</p>
                    <p><strong>Date:</strong> ${bookingObj.date}</p>
                    <p><strong>Guests:</strong> ${bookingObj.guests}</p>
                    ${bookingObj.notes ? `<p><strong>Notes:</strong> ${bookingObj.notes}</p>` : ''}
                    <p><strong>Booking ID:</strong> ${bookingObj.id}</p>
                    <p><strong>Booking Date:</strong> ${new Date(bookingObj.bookingDate).toLocaleString()}</p>
                </div>
            `;
        }).join('');
    },

    normalizeBooking(booking) {
        return {
            id: Array.isArray(booking.id) ? booking.id[0] : booking.id,
            type: Array.isArray(booking.type) ? booking.type[0] : booking.type,
            itemId: Array.isArray(booking.itemId) ? booking.itemId[0] : booking.itemId,
            name: Array.isArray(booking.name) ? booking.name[0] : booking.name,
            email: Array.isArray(booking.email) ? booking.email[0] : booking.email,
            date: Array.isArray(booking.date) ? booking.date[0] : booking.date,
            guests: Array.isArray(booking.guests) ? booking.guests[0] : booking.guests,
            notes: Array.isArray(booking.notes) ? booking.notes[0] : booking.notes,
            bookingDate: Array.isArray(booking.bookingDate) ? booking.bookingDate[0] : booking.bookingDate
        };
    },

    setupBookingForm() {
        const form = document.getElementById('bookingForm');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                await this.handleBooking();
            });
        }
    },

    async handleBooking() {
        const userId = window.Auth ? window.Auth.getCurrentUserId() : 'guest';
        if (userId === 'guest') {
            alert('Please login to make a booking');
            window.Auth.showLoginModal();
            return;
        }

        const bookingData = {
            type: document.getElementById('bookingType').value,
            itemId: document.getElementById('bookingItemId').value,
            name: document.getElementById('bookingName').value,
            email: document.getElementById('bookingEmail').value,
            date: document.getElementById('bookingDate').value,
            guests: document.getElementById('bookingGuests').value,
            notes: document.getElementById('bookingNotes').value,
            userId: userId
        };

        try {
            const result = await API.createBooking(bookingData);
            if (result.success) {
                alert('Booking confirmed! Booking ID: ' + result.bookingId);
                document.getElementById('bookingModal').style.display = 'none';
                document.getElementById('bookingForm').reset();
                // Reload bookings if on bookings page
                const bookingsSection = document.getElementById('bookings');
                if (bookingsSection && bookingsSection.classList.contains('active')) {
                    this.loadBookings();
                }
            }
        } catch (error) {
            console.error('Error creating booking:', error);
            alert('Error creating booking. Please try again.');
        }
    }
};

// Export
window.BookingsModule = BookingsModule;
window.bookingsModule = BookingsModule;

