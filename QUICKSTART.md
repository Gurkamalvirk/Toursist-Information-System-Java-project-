# Quick Start Guide

## Installation

1. **Install Node.js** (version 14 or higher)
   - Download from https://nodejs.org/

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Server**
   ```bash
   npm start
   ```

4. **Open in Browser**
   - Navigate to: http://localhost:3000

## First Steps

### As a Tourist

1. **Browse Cities**
   - Click on "Cities" in the navigation
   - Explore available destinations
   - Click on a city to see detailed information

2. **Search for Hotels**
   - Go to "Hotels" section
   - Use filters to find hotels by city, price, or rating
   - Click "View Details" to see more information
   - Click "Book Now" to make a reservation

3. **Check Transport Options**
   - Visit "Transport" section
   - Filter by type (Train, Bus, Taxi, Rental Car) or city
   - View schedules and pricing

4. **Plan Your Trip**
   - Go to "Travel Planner"
   - Select a city and dates
   - Click "Generate Itinerary" to get recommendations

5. **Make Bookings**
   - Click "Book Now" on any hotel or transport service
   - Fill in your details
   - Confirm your booking

6. **Leave Reviews**
   - After viewing a hotel or attraction
   - Click "See Reviews" to view existing reviews
   - Click "Submit Review" to leave your feedback

### As an Admin

1. **Login**
   - Click "Login" button
   - Username: `admin`
   - Password: `admin`

2. **Manage Data**
   - Once logged in, you can add/update cities, hotels, and transport
   - Use the API endpoints or modify XML files directly

## Features

- **Search**: Use the search bar on the home page to search across all data
- **Filters**: Use filters in Hotels and Transport sections to narrow down results
- **Offline Mode**: Data is cached for offline access
- **Multilingual**: Switch languages using the dropdown in the header
- **Reviews**: View and submit reviews for hotels and attractions

## Troubleshooting

### Server won't start
- Make sure port 3000 is not in use
- Check that all dependencies are installed: `npm install`

### Data not loading
- Check that XML files exist in the `data/` directory
- Check browser console for errors
- Verify server is running on port 3000

### Offline mode not working
- Make sure service worker is registered (check browser console)
- Clear cache and reload the page
- Check that you've visited the site while online first

## API Testing

You can test the API directly using curl or Postman:

```bash
# Get all cities
curl http://localhost:3000/api/cities

# Get hotels in Paris
curl http://localhost:3000/api/hotels?city=Paris

# Search for "Paris"
curl http://localhost:3000/api/search?q=Paris&category=all
```

## Default Data

The system comes with sample data for:
- 3 cities: Paris, Tokyo, New York
- 4 hotels across these cities
- 7 transport services
- Sample reviews

## Next Steps

- Add more cities and hotels by editing XML files
- Customize the UI in `public/styles.css`
- Add more languages in `public/js/i18n.js`
- Extend the API in `server.js`

## Support

For issues or questions, check the README.md file or open an issue on the repository.

