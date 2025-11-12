# Tourist Information System

A comprehensive XML-driven Tourist Information System that centralizes travel information, enabling users to discover destinations, book accommodations, plan trips, and access travel information both online and offline.

## Features

### 1. City-Wise Information Module
- Browse cities with detailed information
- View attractions, cultural sites, and events
- Interactive maps and location data
- Best time to visit recommendations

### 2. Hotel & Accommodation Info
- Search hotels by city, price, and rating
- View detailed hotel information including facilities
- Filter hotels by price range and ratings
- Real-time availability information

### 3. Transport Information
- Browse transportation options (buses, trains, taxis, rental cars)
- Filter by type and city
- View schedules and pricing
- Real-time availability updates

### 4. Travel Planner
- Create personalized itineraries
- Get recommendations for best visiting times
- Suggested hotels and attractions
- Travel route suggestions

### 5. User-Friendly Search
- Search across cities, hotels, and transport
- Filter by category
- Advanced filtering options
- Quick access to relevant information

### 6. Booking Assistance
- Book hotels and transport services
- Store booking records in XML
- View booking history
- Booking confirmation system

### 7. Reviews & Ratings
- Leave reviews for hotels and attractions
- View average ratings
- Read user feedback
- Rating-based decision support

### 8. Offline Access
- Cached XML data for offline use
- Service worker for offline functionality
- Works in low connectivity environments
- Automatic cache updates when online

### 9. Multilingual Support
- Support for English, Spanish, French, and German
- Easy language switching
- Translated user interface
- Localized content display

### 10. Security & User Roles
- **Tourist Role**: Search, view, plan, and book
- **Admin Role**: Update information, manage data
- Protected booking records
- Secure authentication system

## Technology Stack

- **Backend**: Node.js with Express
- **Data Storage**: XML files
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **XML Processing**: xml2js library
- **Offline Support**: Service Workers, LocalStorage
- **API**: RESTful API design

## Project Structure

```
project/
├── server.js                 # Express server and API routes
├── package.json              # Dependencies and scripts
├── data/                     # XML data files
│   ├── cities.xml           # City information
│   ├── hotels.xml           # Hotel data
│   ├── transport.xml        # Transport services
│   ├── bookings.xml         # Booking records
│   ├── reviews.xml          # User reviews
│   └── users.xml            # User accounts
├── public/                   # Frontend files
│   ├── index.html           # Main HTML file
│   ├── styles.css           # Styling
│   ├── manifest.json        # PWA manifest
│   ├── sw.js                # Service worker
│   └── js/                  # JavaScript modules
│       ├── main.js          # Main application logic
│       ├── api.js           # API communication
│       ├── auth.js          # Authentication
│       ├── i18n.js          # Internationalization
│       ├── cities.js        # Cities module
│       ├── hotels.js        # Hotels module
│       ├── transport.js     # Transport module
│       ├── planner.js       # Travel planner
│       ├── bookings.js      # Booking system
│       ├── reviews.js       # Reviews system
│       ├── search.js        # Search functionality
│       └── offline.js       # Offline support
└── README.md                # This file
```

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

3. **Access the Application**
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Usage

### For Tourists

1. **Browse Cities**: Navigate to the Cities section to explore destinations
2. **Search Hotels**: Use filters to find hotels by city, price, and rating
3. **View Transport**: Check transportation options for your destination
4. **Plan Trip**: Use the Travel Planner to create personalized itineraries
5. **Make Bookings**: Book hotels and transport services
6. **Leave Reviews**: Share your experiences with ratings and comments

### For Administrators

1. **Login**: Use credentials `admin/admin` to access admin features
2. **Manage Data**: Add, update, or modify city, hotel, and transport information
3. **View Bookings**: Access all booking records
4. **Manage Reviews**: Monitor user reviews and ratings

## Default Credentials

- **Admin**: 
  - Username: `admin`
  - Password: `admin`
  
- **Tourist**: 
  - Any username (no password required)
  - Or use: `tourist` / `tourist`

## API Endpoints

### Cities
- `GET /api/cities` - Get all cities
- `GET /api/cities/:id` - Get city by ID
- `POST /api/cities` - Create city (Admin only)

### Hotels
- `GET /api/hotels` - Get all hotels (with filters)
- `GET /api/hotels/:id` - Get hotel by ID
- `POST /api/hotels` - Create hotel (Admin only)

### Transport
- `GET /api/transport` - Get transport services (with filters)
- `POST /api/transport` - Create transport service (Admin only)

### Bookings
- `GET /api/bookings?userId=:userId` - Get user bookings
- `POST /api/bookings` - Create booking

### Reviews
- `GET /api/reviews?itemId=:id&type=:type` - Get reviews
- `POST /api/reviews` - Create review

### Search
- `GET /api/search?q=:query&category=:category` - Search across all data

### Travel Planner
- `POST /api/planner/itinerary` - Generate itinerary

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/current` - Get current user

## XML Data Structure

### City XML Example
```xml
<city>
    <id>1</id>
    <name>Paris</name>
    <country>France</country>
    <description>City of Light...</description>
    <attractions>
        <attraction>
            <id>1</id>
            <name>Eiffel Tower</name>
            <type>Landmark</type>
            <rating>4.7</rating>
        </attraction>
    </attractions>
</city>
```

### Hotel XML Example
```xml
<hotel>
    <id>1</id>
    <name>Grand Paris Hotel</name>
    <city>Paris</city>
    <price>150</price>
    <rating>4.5</rating>
    <facilities>
        <facility>WiFi</facility>
        <facility>Parking</facility>
    </facilities>
</hotel>
```

## Features in Detail

### Offline Support
- Data is cached in localStorage
- Service worker enables offline functionality
- Automatic cache updates when online
- Works seamlessly in low connectivity areas

### Multilingual Support
- Switch between languages using the dropdown
- Supported languages: English, Spanish, French, German
- All UI elements are translated
- Language preference is saved in localStorage

### Security
- Role-based access control
- Protected admin endpoints
- Secure booking records
- User authentication system

## Development

### Adding New Cities
Edit `data/cities.xml` or use the admin interface to add new cities with attractions and events.

### Adding New Hotels
Edit `data/hotels.xml` or use the admin interface to add hotels with pricing and facilities.

### Adding Transport Services
Edit `data/transport.xml` to add new transportation options.

## Future Enhancements

- [ ] Payment integration
- [ ] Email notifications
- [ ] Mobile app version
- [ ] Advanced map integration
- [ ] Social media integration
- [ ] Photo galleries
- [ ] Weather information
- [ ] Currency converter

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions, please open an issue on the repository.

## Acknowledgments

- Built with modern web technologies
- XML-based data storage for flexibility
- Service worker for offline functionality
- Responsive design for all devices

