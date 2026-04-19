const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let listings = [
    {
        id: 1,
        name: "Charming Studio with Terrace",
        price: 120,
        location: "Paris",
        rating: 4.7,
        guests: 2
    },
    {
        id: 2,
        name: "Modern Apartment Downtown",
        price: 150,
        location: "London",
        rating: 4.5,
        guests: 3
    },
    {
        id: 3,
        name: "Cozy Beach House",
        price: 200,
        location: "Barcelona",
        rating: 4.9,
        guests: 5
    },
    {
        id: 4,
        name: "Mountain Cabin Retreat",
        price: 180,
        location: "Zurich",
        rating: 4.8,
        guests: 4
    },
    {
        id: 5,
        name: "Luxury City Loft",
        price: 250,
        location: "New York",
        rating: 4.6,
        guests: 2
    }
];

let bookings = [
    {
        id: 1,
        listingId: 2,
        guestName: "Alice Johnson",
        checkIn: "2026-04-20",
        checkOut: "2026-04-25",
        ticketNumber: "BK10001"
    },
    {
        id: 2,
        listingId: 4,
        guestName: "Michael Brown",
        checkIn: "2026-05-01",
        checkOut: "2026-05-06",
        ticketNumber: "BK10002"
    }
];

app.get('/listings', (req, res) => {
    
    const queryLocation = req.query.location || req.query.city || req.query.country;

    if (queryLocation) {
        const filteredListings = listings.filter(item => 
            item.location.toLowerCase().includes(queryLocation.toLowerCase())
        );
        return res.json(filteredListings);
    }

    res.json(listings);
});

app.get('/bookings', (req, res) => {
    res.json(bookings);
});

app.post('/bookings', (req, res) => {
    const { listingId, guestName, checkIn, checkOut } = req.body;

    const newBooking = {
        id: bookings.length + 1,
        listingId,
        guestName,
        checkIn,
        checkOut,
        ticketNumber: `BK${10000 + bookings.length + 1}`
    };

    bookings.push(newBooking);

    res.json({
        message: "Stay successfully booked!",
        booking: newBooking
    });
});

app.listen(5000, () => {
    console.log('Midterm API 5000 portunda çalışıyor.');
});