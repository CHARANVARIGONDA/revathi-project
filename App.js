import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// ============ IN-MEMORY STORAGE ============
// Using in-memory storage instead of MongoDB for simplicity
let bookings = [
  {
    id: '1',
    slotId: 'slot-1',
    name: 'Priya S.',
    email: 'priya@example.com',
    serviceId: 'anxiety',
    time: '10:00 AM',
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date()
  },
  {
    id: '2',
    slotId: 'slot-4',
    name: 'Arjun M.',
    email: 'arjun@example.com',
    serviceId: 'depression',
    time: '02:00 PM',
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date()
  }
];

let bookingIdCounter = 3;

// ============ HARDCODED DATA ============

const services = [
  {
    id: 'depression',
    name: 'Depression Counselling',
    duration: 60,
    price: 2000,
    description: 'Professional help for managing depression with proven techniques',
    image: 'https://source.unsplash.com/featured/800x600/?depression,therapy&sig=11'
  },
  {
    id: 'anxiety',
    name: 'Anxiety Counselling',
    duration: 45,
    price: 1500,
    description: 'Specialized anxiety management and coping strategies',
    image: 'https://source.unsplash.com/featured/800x600/?anxiety,calm&sig=22'
  },
  {
    id: 'relationship',
    name: 'Relationship Issues',
    duration: 60,
    price: 2000,
    description: 'Guidance for relationship conflicts and communication',
    image: 'https://source.unsplash.com/featured/800x600/?couple,relationship&sig=33'
  },
  {
    id: 'grief',
    name: 'Grief Counselling',
    duration: 60,
    price: 2000,
    description: 'Support through loss and emotional healing',
    image: 'https://source.unsplash.com/featured/800x600/?grief,support&sig=44'
  },
  {
    id: 'addiction',
    name: 'Addiction Support',
    duration: 60,
    price: 2000,
    description: 'Recovery and rehabilitation guidance',
    image: 'https://source.unsplash.com/featured/800x600/?addiction,recovery&sig=55'
  },
  {
    id: 'trauma',
    name: 'Trauma Therapy',
    duration: 60,
    price: 2500,
    description: 'Trauma-focused cognitive behavioral therapy',
    image: 'https://source.unsplash.com/featured/800x600/?trauma,healing&sig=66'
  }
];

// Time slots (today)
const timeSlots = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM'
];

// ============ HELPER FUNCTIONS ============

const getSlots = () => {
  return timeSlots.map((time, idx) => {
    const booking = bookings.find(b => b.time === time);
    
    return {
      id: `slot-${idx}`,
      time: time,
      booked: !!booking,
      bookedBy: booking ? booking.name : null
    };
  });
};

// ============ ROUTES ============

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: '✅ Server is running' });
});

// Get all services
app.get('/services', (req, res) => {
  res.json(services);
});

// Get all slots
app.get('/slots', (req, res) => {
  const slots = getSlots();
  res.json(slots);
});

// Book a session
app.post('/book', (req, res) => {
  try {
    const { slotId, name, email, serviceId } = req.body;

    // Validate input
    if (!slotId || !name || !email || !serviceId) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields' 
      });
    }

    // Get current slots
    const slots = getSlots();
    const selectedSlot = slots.find(s => s.id === slotId);

    // Check if slot is already booked
    if (selectedSlot.booked) {
      return res.status(400).json({ 
        success: false, 
        message: 'This slot is already booked' 
      });
    }

    // Create new booking
    const newBooking = {
      id: String(bookingIdCounter++),
      slotId,
      name,
      email,
      serviceId,
      time: selectedSlot.time,
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date()
    };

    bookings.push(newBooking);

    res.json({ 
      success: true, 
      message: 'Booking confirmed!',
      booking: newBooking
    });
  } catch (err) {
    console.error('Booking error:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Booking failed: ' + err.message 
    });
  }
});

// Get all bookings
app.get('/bookings', (req, res) => {
  res.json(bookings);
});

// Delete a booking (admin)
app.delete('/bookings/:id', (req, res) => {
  try {
    bookings = bookings.filter(b => b.id !== req.params.id);
    res.json({ success: true, message: 'Booking deleted' });
  } catch (error) {
    console.error('Booking delete error:', error);
    res.status(500).json({ error: 'Failed to delete booking' });
  }
});

// ============ START SERVER ============

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   🎯 Booking Server Started            ║
║   🔗 http://localhost:${PORT}           ║
║   📱 API Ready for Frontend             ║
╚════════════════════════════════════════╝
  `);
});

export default app;
