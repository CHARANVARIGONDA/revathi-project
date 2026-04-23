import express from "express";
import mongoose from "mongoose";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());

const servicesData = [
    {
        id: 1,
        name: "Individual Therapy",
        description: "A one-on-one session focused on understanding your thoughts, emotions, and personal challenges to improve mental well-being.",
        price: 1000,
        duration: 60,
        image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Career Counselling",
        description: "Helps you gain clarity on career paths, set goals, and make confident decisions about your future.",
        price: 800,
        duration: 45,
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Depression Counselling",
        description: "Provides support for dealing with low mood, lack of motivation, and emotional struggles in a safe and understanding space.",
        price: 1100,
        duration: 60,
        image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Anxiety Counselling",
        description: "Helps manage anxiety, panic, and overthinking through practical techniques and guided support.",
        price: 900,
        duration: 45,
        image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Relationship Counselling",
        description: "Improves communication, resolves conflicts, and helps build stronger and healthier relationships.",
        price: 1400,
        duration: 60,
        image: "https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Couples Counselling",
        description: "Designed for couples to work through challenges, improve understanding, and strengthen their bond together.",
        price: 1600,
        duration: 60,
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
    }
];

app.get("/services", (req, res) => {
    res.json(servicesData);
});

// In-memory master schedule for the therapist
let timeSlots = [
    { id: "slot-1", time: "09:00 AM", booked: false, bookedBy: null },
    { id: "slot-2", time: "10:30 AM", booked: false, bookedBy: null },
    { id: "slot-3", time: "12:00 PM", booked: true, bookedBy: "John Doe" },
    { id: "slot-4", time: "02:30 PM", booked: false, bookedBy: null },
    { id: "slot-5", time: "04:00 PM", booked: false, bookedBy: null },
    { id: "slot-6", time: "05:30 PM", booked: false, bookedBy: null }
];

app.get("/slots", (req, res) => {
    res.json(timeSlots);
});

app.post("/book", (req, res) => {
    const { slotId, name, email, serviceId } = req.body;
    
    // Find and update the slot
    const slotIndex = timeSlots.findIndex(s => s.id === slotId);
    if (slotIndex !== -1 && !timeSlots[slotIndex].booked) {
        timeSlots[slotIndex].booked = true;
        timeSlots[slotIndex].bookedBy = name;
        res.json({ success: true, message: "Slot booked successfully", slot: timeSlots[slotIndex] });
    } else {
        res.status(400).json({ success: false, message: "Slot is already booked or not found" });
    }
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});