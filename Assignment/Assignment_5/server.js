require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/students', studentRoutes);

// Base route
app.get('/', (req, res) => {
  res.json({ message: 'Student Records REST API is running.' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});