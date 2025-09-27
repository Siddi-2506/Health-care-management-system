const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config({ path: './backend/.env' });

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// A simple route for testing
app.get('/', (req, res) => {
  res.send('DHMS Backend is running!');
});

// Routes
const authRoutes = require('../routes/auth');
const medicalRecordRoutes = require('../routes/medicalRecord');

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/records', medicalRecordRoutes);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('MongoDB Connected...');
    app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });