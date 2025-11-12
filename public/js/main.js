// Main Application Module
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
    }
    
    // Activate corresponding nav link
    const navLink = document.querySelector(`[data-section="${sectionId}"]`);
    if (navLink) {
        navLink.classList.add('active');
    }
    
    // Load section data
    loadSectionData(sectionId);
}

function loadSectionData(sectionId) {
    switch(sectionId) {
        case 'home':
            loadHomeSection();
            break;
        case 'cities':
            if (window.CitiesModule) {
                CitiesModule.load();
            }
            break;
        case 'hotels':
            if (window.HotelsModule) {
                HotelsModule.load();
                setupHotelFilters();
            }
            break;
        case 'transport':
            if (window.TransportModule) {
                TransportModule.load();
                setupTransportFilters();
            }
            break;
        case 'planner':
            if (window.PlannerModule) {
                PlannerModule.load();
            }
            break;
        case 'bookings':
            if (window.BookingsModule) {
                BookingsModule.load();
            }
            break;
    }
}

function loadHomeSection() {
    // Load featured cities
    if (window.API && window.CitiesModule) {
        API.getCities().then(cities => {
            const citiesArray = Array.isArray(cities) ? cities : [cities];
            const featured = citiesArray.slice(0, 3); // Show first 3 cities
            const container = document.getElementById('featuredCities');
            if (container) {
                CitiesModule.renderCities(featured, 'featuredCities');
            }
        }).catch(error => {
            console.error('Error loading featured cities:', error);
        });
    }
}

function setupHotelFilters() {
    const applyBtn = document.getElementById('applyFilters');
    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            const filters = {
                city: document.getElementById('hotelCityFilter').value,
                minPrice: document.getElementById('minPriceFilter').value,
                maxPrice: document.getElementById('maxPriceFilter').value,
                minRating: document.getElementById('minRatingFilter').value
            };
            
            // Remove empty filters
            Object.keys(filters).forEach(key => {
                if (!filters[key]) delete filters[key];
            });
            
            if (window.HotelsModule) {
                HotelsModule.loadHotels(filters);
            }
        });
    }
}

function setupTransportFilters() {
    const applyBtn = document.getElementById('applyTransportFilters');
    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            const filters = {
                type: document.getElementById('transportTypeFilter').value,
                city: document.getElementById('transportCityFilter').value
            };
            
            // Remove empty filters
            Object.keys(filters).forEach(key => {
                if (!filters[key]) delete filters[key];
            });
            
            if (window.TransportModule) {
                TransportModule.loadTransport(filters);
            }
        });
    }
}

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    // Setup navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            showSection(sectionId);
        });
    });
    
    // Initialize search module
    if (window.SearchModule) {
        SearchModule.init();
    }
    
    // Show home section by default
    showSection('home');
    
    // Setup filter handlers (they will be re-setup when sections are loaded)
    setupHotelFilters();
    setupTransportFilters();
});

// Make showSection available globally
window.showSection = showSection;

