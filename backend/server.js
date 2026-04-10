const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// --- APP SETUP ---
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
// Replace with your MongoDB connection string in production
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolioDB'; 

// --- DATABASE CONNECTION ---
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// --- SCHEMAS & MODELS ---
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  features: [{ type: String }],
  techStack: [{ type: String }],
  role: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const Project = mongoose.model('Project', projectSchema);
const Contact = mongoose.model('Contact', contactSchema);

// --- API ENDPOINTS ---

// 1. Fetch all projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching projects', error });
  }
});

// 2. Submit Contact Form
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    const newContact = new Contact({ name, email, message });
    await newContact.save();
    res.status(201).json({ message: 'Message sent successfully!' });
  } catch (error) {
    res.status(500).json({ message: 'Error saving message', error });
  }
});

// 3. SEED ROUTE (Helper to populate DB with initial data)
// Hit this route once at http://localhost:5000/api/seed to load the initial projects
app.get('/api/seed', async (req, res) => {
  const initialProjects = [
    {
      title: "StanBySell — Student Marketplace App",
      description: "A mobile app that allows students to buy and sell items within their community.",
      features: [
        "Item upload with images and details",
        "Real-time product listings",
        "In-app chat between buyers and sellers",
        "Seller info with payment preferences",
        "User-friendly and clean UI"
      ],
      techStack: ["Flutter", "Firebase", "Cloudinary"],
      role: "Designed UI, implemented real-time database integration, and built chat functionality"
    },
    {
      title: "Artisan Marketplace — AI-Powered Platform",
      description: "A platform promoting local artisans using AI-generated storytelling and sustainability insights.",
      features: [
        "AI-generated product stories (Gemini API)",
        "Multi-language translation",
        "Eco-impact comparison features",
        "Interactive artisan-focused UI"
      ],
      techStack: ["Flutter", "Gemini API"],
      role: "Integrated AI features, worked on translation and storytelling modules, designed engaging UI"
    }
  ];

  try {
    await Project.deleteMany(); // Clear existing
    await Project.insertMany(initialProjects);
    res.status(200).json({ message: 'Database seeded successfully with initial projects!' });
  } catch (error) {
    res.status(500).json({ message: 'Error seeding database', error });
  }
});

// --- SERVER START ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});