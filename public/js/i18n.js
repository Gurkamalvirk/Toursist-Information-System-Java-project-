// Internationalization (i18n) Module
const translations = {
    en: {
        'hero.title': 'Welcome to Tourist Information System',
        'hero.subtitle': 'Discover amazing destinations, book hotels, and plan your perfect trip',
        'cities.title': 'City Information',
        'hotels.title': 'Hotels & Accommodation',
        'transport.title': 'Transport Information',
        'planner.title': 'Travel Planner',
        'bookings.title': 'My Bookings',
        'login.title': 'Login',
        'booking.title': 'Book Now',
        'review.title': 'Leave a Review',
        'review.rating': 'Rating:',
        'featured.cities': 'Featured Cities',
        'search.placeholder': 'Search cities, hotels, attractions...',
        'no.results': 'No results found',
        'loading': 'Loading...',
        'error.loading': 'Error loading data',
        'book.now': 'Book Now',
        'view.details': 'View Details',
        'submit.review': 'Submit Review',
        'see.reviews': 'See Reviews',
        'back': 'Back',
        'price': 'Price',
        'rating': 'Rating',
        'facilities': 'Facilities',
        'availability': 'Availability',
        'available': 'Available',
        'not.available': 'Not Available'
    },
    es: {
        'hero.title': 'Bienvenido al Sistema de Información Turística',
        'hero.subtitle': 'Descubre destinos increíbles, reserva hoteles y planifica tu viaje perfecto',
        'cities.title': 'Información de Ciudades',
        'hotels.title': 'Hoteles y Alojamiento',
        'transport.title': 'Información de Transporte',
        'planner.title': 'Planificador de Viajes',
        'bookings.title': 'Mis Reservas',
        'login.title': 'Iniciar Sesión',
        'booking.title': 'Reservar Ahora',
        'review.title': 'Dejar una Reseña',
        'review.rating': 'Calificación:',
        'featured.cities': 'Ciudades Destacadas',
        'search.placeholder': 'Buscar ciudades, hoteles, atracciones...',
        'no.results': 'No se encontraron resultados',
        'loading': 'Cargando...',
        'error.loading': 'Error al cargar datos',
        'book.now': 'Reservar Ahora',
        'view.details': 'Ver Detalles',
        'submit.review': 'Enviar Reseña',
        'see.reviews': 'Ver Reseñas',
        'back': 'Atrás',
        'price': 'Precio',
        'rating': 'Calificación',
        'facilities': 'Instalaciones',
        'availability': 'Disponibilidad',
        'available': 'Disponible',
        'not.available': 'No Disponible'
    },
    fr: {
        'hero.title': 'Bienvenue dans le Système d\'Information Touristique',
        'hero.subtitle': 'Découvrez des destinations incroyables, réservez des hôtels et planifiez votre voyage parfait',
        'cities.title': 'Informations sur les Villes',
        'hotels.title': 'Hôtels et Hébergement',
        'transport.title': 'Informations sur les Transports',
        'planner.title': 'Planificateur de Voyage',
        'bookings.title': 'Mes Réservations',
        'login.title': 'Connexion',
        'booking.title': 'Réserver Maintenant',
        'review.title': 'Laisser un Avis',
        'review.rating': 'Note:',
        'featured.cities': 'Villes en Vedette',
        'search.placeholder': 'Rechercher des villes, hôtels, attractions...',
        'no.results': 'Aucun résultat trouvé',
        'loading': 'Chargement...',
        'error.loading': 'Erreur lors du chargement des données',
        'book.now': 'Réserver Maintenant',
        'view.details': 'Voir les Détails',
        'submit.review': 'Soumettre un Avis',
        'see.reviews': 'Voir les Avis',
        'back': 'Retour',
        'price': 'Prix',
        'rating': 'Note',
        'facilities': 'Équipements',
        'availability': 'Disponibilité',
        'available': 'Disponible',
        'not.available': 'Non Disponible'
    },
    de: {
        'hero.title': 'Willkommen im Tourist-Informationssystem',
        'hero.subtitle': 'Entdecken Sie erstaunliche Reiseziele, buchen Sie Hotels und planen Sie Ihre perfekte Reise',
        'cities.title': 'Stadtinformationen',
        'hotels.title': 'Hotels & Unterkünfte',
        'transport.title': 'Transportinformationen',
        'planner.title': 'Reiseplaner',
        'bookings.title': 'Meine Buchungen',
        'login.title': 'Anmelden',
        'booking.title': 'Jetzt Buchen',
        'review.title': 'Bewertung Hinterlassen',
        'review.rating': 'Bewertung:',
        'featured.cities': 'Empfohlene Städte',
        'search.placeholder': 'Städte, Hotels, Sehenswürdigkeiten suchen...',
        'no.results': 'Keine Ergebnisse gefunden',
        'loading': 'Lädt...',
        'error.loading': 'Fehler beim Laden der Daten',
        'book.now': 'Jetzt Buchen',
        'view.details': 'Details Anzeigen',
        'submit.review': 'Bewertung Absenden',
        'see.reviews': 'Bewertungen Anzeigen',
        'back': 'Zurück',
        'price': 'Preis',
        'rating': 'Bewertung',
        'facilities': 'Einrichtungen',
        'availability': 'Verfügbarkeit',
        'available': 'Verfügbar',
        'not.available': 'Nicht Verfügbar'
    }
};

let currentLanguage = localStorage.getItem('language') || 'en';

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    updateUI();
}

function t(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
}

function updateUI() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = t(key);
    });
    
    // Update placeholders
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.placeholder = t('search.placeholder');
    }
}

// Initialize i18n
document.addEventListener('DOMContentLoaded', () => {
    updateUI();
    
    const languageSelector = document.getElementById('languageSelector');
    if (languageSelector) {
        languageSelector.value = currentLanguage;
        languageSelector.addEventListener('change', (e) => {
            setLanguage(e.target.value);
        });
    }
});

// Export for use in other modules
window.i18n = { t, setLanguage, currentLanguage };

