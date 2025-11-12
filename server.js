const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs-extra');
const path = require('path');
const xml2js = require('xml2js');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.text({ type: 'application/xml', limit: '10mb' }));
app.use(express.static('public'));

// XML Parser Builder
const parser = new xml2js.Parser();
const builder = new xml2js.Builder({ rootName: 'root', xmldec: { version: '1.0', encoding: 'UTF-8' } });

// XML Data Paths
const DATA_DIR = path.join(__dirname, 'data');
const XML_FILES = {
  cities: path.join(DATA_DIR, 'cities.xml'),
  hotels: path.join(DATA_DIR, 'hotels.xml'),
  transport: path.join(DATA_DIR, 'transport.xml'),
  bookings: path.join(DATA_DIR, 'bookings.xml'),
  reviews: path.join(DATA_DIR, 'reviews.xml'),
  users: path.join(DATA_DIR, 'users.xml')
};

// Ensure data directory exists
fs.ensureDirSync(DATA_DIR);

// Helper function to read XML file
async function readXML(filePath) {
  try {
    if (await fs.pathExists(filePath)) {
      const xmlData = await fs.readFile(filePath, 'utf8');
      const result = await parser.parseStringPromise(xmlData);
      return result.root || result;
    }
    return null;
  } catch (error) {
    console.error(`Error reading XML file ${filePath}:`, error);
    return null;
  }
}

// Helper function to write XML file
async function writeXML(filePath, data) {
  try {
    const xml = builder.buildObject(data);
    await fs.writeFile(filePath, xml, 'utf8');
    return true;
  } catch (error) {
    console.error(`Error writing XML file ${filePath}:`, error);
    return false;
  }
}

// Initialize XML files if they don't exist
async function initializeXMLFiles() {
  const defaults = {
    cities: { cities: { city: [] } },
    hotels: { hotels: { hotel: [] } },
    transport: { transport: { service: [] } },
    bookings: { bookings: { booking: [] } },
    reviews: { reviews: { review: [] } },
    users: { users: { user: [] } }
  };

  for (const [key, defaultData] of Object.entries(defaults)) {
    if (!(await fs.pathExists(XML_FILES[key]))) {
      await writeXML(XML_FILES[key], defaultData);
    }
  }
}

// Authentication (Simple token-based)
let currentUser = { role: 'tourist', userId: 'guest' };

// Middleware to check user role (must be before routes)
app.use('/api', (req, res, next) => {
  req.userRole = currentUser.role;
  req.userId = currentUser.userId;
  next();
});

// Cities API Routes
app.get('/api/cities', async (req, res) => {
  const data = await readXML(XML_FILES.cities);
  const cities = data?.cities?.city || [];
  // Ensure it's an array
  res.json(Array.isArray(cities) ? cities : [cities].filter(Boolean));
});

app.get('/api/cities/:cityId', async (req, res) => {
  const data = await readXML(XML_FILES.cities);
  const cities = data?.cities?.city || [];
  const citiesArray = Array.isArray(cities) ? cities : [cities].filter(Boolean);
  const city = citiesArray.find(c => {
    const id = Array.isArray(c.id) ? c.id[0] : c.id;
    return id === req.params.cityId;
  });
  res.json(city || null);
});

app.post('/api/cities', async (req, res) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  const data = await readXML(XML_FILES.cities);
  if (!data.cities) data.cities = { city: [] };
  if (!data.cities.city) data.cities.city = [];
  data.cities.city.push(req.body);
  await writeXML(XML_FILES.cities, data);
  res.json({ success: true });
});

// Hotels API Routes
app.get('/api/hotels', async (req, res) => {
  const data = await readXML(XML_FILES.hotels);
  let hotels = data?.hotels?.hotel || [];
  hotels = Array.isArray(hotels) ? hotels : [hotels].filter(Boolean);
  
  // Apply filters
  if (req.query.city) {
    hotels = hotels.filter(h => {
      const city = Array.isArray(h.city) ? h.city[0] : h.city;
      return city === req.query.city;
    });
  }
  if (req.query.minPrice) {
    hotels = hotels.filter(h => {
      const price = parseFloat(Array.isArray(h.price) ? h.price[0] : h.price || 0);
      return price >= parseFloat(req.query.minPrice);
    });
  }
  if (req.query.maxPrice) {
    hotels = hotels.filter(h => {
      const price = parseFloat(Array.isArray(h.price) ? h.price[0] : h.price || 0);
      return price <= parseFloat(req.query.maxPrice);
    });
  }
  if (req.query.minRating) {
    hotels = hotels.filter(h => {
      const rating = parseFloat(Array.isArray(h.rating) ? h.rating[0] : h.rating || 0);
      return rating >= parseFloat(req.query.minRating);
    });
  }
  
  res.json(hotels);
});

app.get('/api/hotels/:hotelId', async (req, res) => {
  const data = await readXML(XML_FILES.hotels);
  const hotels = data?.hotels?.hotel || [];
  const hotelsArray = Array.isArray(hotels) ? hotels : [hotels].filter(Boolean);
  const hotel = hotelsArray.find(h => {
    const id = Array.isArray(h.id) ? h.id[0] : h.id;
    return id === req.params.hotelId;
  });
  res.json(hotel || null);
});

app.post('/api/hotels', async (req, res) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  const data = await readXML(XML_FILES.hotels);
  if (!data.hotels) data.hotels = { hotel: [] };
  if (!data.hotels.hotel) data.hotels.hotel = [];
  data.hotels.hotel.push(req.body);
  await writeXML(XML_FILES.hotels, data);
  res.json({ success: true });
});

// Transport API Routes
app.get('/api/transport', async (req, res) => {
  const data = await readXML(XML_FILES.transport);
  let services = data?.transport?.service || [];
  services = Array.isArray(services) ? services : [services].filter(Boolean);
  
  if (req.query.type) {
    services = services.filter(s => {
      const type = Array.isArray(s.type) ? s.type[0] : s.type;
      return type === req.query.type;
    });
  }
  if (req.query.city) {
    services = services.filter(s => {
      const city = Array.isArray(s.city) ? s.city[0] : s.city;
      return city === req.query.city;
    });
  }
  
  res.json(services);
});

app.post('/api/transport', async (req, res) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  const data = await readXML(XML_FILES.transport);
  if (!data.transport) data.transport = { service: [] };
  if (!data.transport.service) data.transport.service = [];
  data.transport.service.push(req.body);
  await writeXML(XML_FILES.transport, data);
  res.json({ success: true });
});

// Bookings API Routes
app.get('/api/bookings', async (req, res) => {
  const data = await readXML(XML_FILES.bookings);
  let bookings = data?.bookings?.booking || [];
  bookings = Array.isArray(bookings) ? bookings : [bookings].filter(Boolean);
  
  if (req.query.userId) {
    bookings = bookings.filter(b => {
      const userId = Array.isArray(b.userId) ? b.userId[0] : b.userId;
      return userId === req.query.userId;
    });
  }
  
  res.json(bookings);
});

app.post('/api/bookings', async (req, res) => {
  const data = await readXML(XML_FILES.bookings);
  if (!data.bookings) data.bookings = { booking: [] };
  if (!data.bookings.booking) data.bookings.booking = [];
  
  const booking = {
    ...req.body,
    id: [Date.now().toString()],
    date: [new Date().toISOString()]
  };
  
  data.bookings.booking.push(booking);
  await writeXML(XML_FILES.bookings, data);
  res.json({ success: true, bookingId: booking.id[0] });
});

// Reviews API Routes
app.get('/api/reviews', async (req, res) => {
  const data = await readXML(XML_FILES.reviews);
  let reviews = data?.reviews?.review || [];
  reviews = Array.isArray(reviews) ? reviews : [reviews].filter(Boolean);
  
  if (req.query.itemId) {
    reviews = reviews.filter(r => {
      const itemId = Array.isArray(r.itemId) ? r.itemId[0] : r.itemId;
      return itemId === req.query.itemId;
    });
  }
  if (req.query.type) {
    reviews = reviews.filter(r => {
      const type = Array.isArray(r.type) ? r.type[0] : r.type;
      return type === req.query.type;
    });
  }
  
  res.json(reviews);
});

app.post('/api/reviews', async (req, res) => {
  const data = await readXML(XML_FILES.reviews);
  if (!data.reviews) data.reviews = { review: [] };
  if (!data.reviews.review) data.reviews.review = [];
  
  const review = {
    ...req.body,
    id: [Date.now().toString()],
    date: [new Date().toISOString()]
  };
  
  data.reviews.review.push(review);
  await writeXML(XML_FILES.reviews, data);
  res.json({ success: true });
});

// Search API
app.get('/api/search', async (req, res) => {
  const query = req.query.q?.toLowerCase() || '';
  const category = req.query.category || 'all';
  
  const results = {
    cities: [],
    hotels: [],
    transport: []
  };
  
  if (category === 'all' || category === 'cities') {
    const citiesData = await readXML(XML_FILES.cities);
    const cities = citiesData?.cities?.city || [];
    const citiesArray = Array.isArray(cities) ? cities : [cities].filter(Boolean);
    results.cities = citiesArray.filter(c => {
      const name = Array.isArray(c.name) ? c.name[0] : c.name || '';
      const description = Array.isArray(c.description) ? c.description[0] : c.description || '';
      return name.toLowerCase().includes(query) || description.toLowerCase().includes(query);
    });
  }
  
  if (category === 'all' || category === 'hotels') {
    const hotelsData = await readXML(XML_FILES.hotels);
    const hotels = hotelsData?.hotels?.hotel || [];
    const hotelsArray = Array.isArray(hotels) ? hotels : [hotels].filter(Boolean);
    results.hotels = hotelsArray.filter(h => {
      const name = Array.isArray(h.name) ? h.name[0] : h.name || '';
      const city = Array.isArray(h.city) ? h.city[0] : h.city || '';
      return name.toLowerCase().includes(query) || city.toLowerCase().includes(query);
    });
  }
  
  if (category === 'all' || category === 'transport') {
    const transportData = await readXML(XML_FILES.transport);
    const services = transportData?.transport?.service || [];
    const servicesArray = Array.isArray(services) ? services : [services].filter(Boolean);
    results.transport = servicesArray.filter(s => {
      const name = Array.isArray(s.name) ? s.name[0] : s.name || '';
      const city = Array.isArray(s.city) ? s.city[0] : s.city || '';
      return name.toLowerCase().includes(query) || city.toLowerCase().includes(query);
    });
  }
  
  res.json(results);
});

// Travel Planner API
app.post('/api/planner/itinerary', async (req, res) => {
  const { cityId, startDate, endDate, preferences } = req.body;
  
  // Get city information
  const citiesData = await readXML(XML_FILES.cities);
  const cities = citiesData?.cities?.city || [];
  const citiesArray = Array.isArray(cities) ? cities : [cities].filter(Boolean);
  const city = citiesArray.find(c => {
    const id = Array.isArray(c.id) ? c.id[0] : c.id;
    return id === cityId;
  });
  
  if (!city) {
    return res.status(404).json({ error: 'City not found' });
  }
  
  const cityName = Array.isArray(city.name) ? city.name[0] : city.name;
  
  // Get hotels in city
  const hotelsData = await readXML(XML_FILES.hotels);
  const hotels = hotelsData?.hotels?.hotel || [];
  const hotelsArray = Array.isArray(hotels) ? hotels : [hotels].filter(Boolean);
  const cityHotels = hotelsArray.filter(h => {
    const hCity = Array.isArray(h.city) ? h.city[0] : h.city;
    return hCity === cityName;
  });
  
  // Get attractions
  const attractions = city.attractions?.attraction || [];
  const attractionsArray = Array.isArray(attractions) ? attractions : [attractions].filter(Boolean);
  
  // Get transport options
  const transportData = await readXML(XML_FILES.transport);
  const services = transportData?.transport?.service || [];
  const servicesArray = Array.isArray(services) ? services : [services].filter(Boolean);
  const cityTransport = servicesArray.filter(s => {
    const sCity = Array.isArray(s.city) ? s.city[0] : s.city;
    return sCity === cityName;
  });
  
  const bestTime = Array.isArray(city.bestTimeToVisit) ? city.bestTimeToVisit[0] : city.bestTimeToVisit || 'Year-round';
  const recommendedDays = Array.isArray(city.recommendedDays) ? city.recommendedDays[0] : city.recommendedDays || '3-5 days';
  
  const itinerary = {
    city: city,
    hotels: cityHotels,
    attractions: attractionsArray,
    transport: cityTransport,
    suggestions: {
      bestTime: bestTime,
      recommendedDays: recommendedDays
    }
  };
  
  res.json(itinerary);
});

app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body;
  // Simple authentication - in production, use proper authentication
  if (username === 'admin' && password === 'admin') {
    currentUser = { role: 'admin', userId: 'admin', username: 'admin' };
    res.json({ success: true, user: currentUser });
  } else {
    currentUser = { role: 'tourist', userId: username || 'guest', username: username || 'guest' };
    res.json({ success: true, user: currentUser });
  }
});

app.get('/api/auth/current', (req, res) => {
  res.json(currentUser);
});

// Start server
initializeXMLFiles().then(() => {
  app.listen(PORT, () => {
    console.log(`Tourist Information System server running on http://localhost:${PORT}`);
  });
});

