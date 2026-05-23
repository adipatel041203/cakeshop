const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./db');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

connectDB();

// Models
const Cake = require('./backend/models/Cake');

// Cake routes
app.get('/api/cakes', async (req, res) => {
  const cakes = await Cake.find();
  res.json(cakes);
});

app.post('/api/cakes', async (req, res) => {
  const cake = new Cake(req.body);
  await cake.save();
  res.json(cake);
});

app.delete('/api/cakes/:id', async (req, res) => {
  await Cake.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

// Order routes (mock)
app.get('/api/orders', async (req, res) => {
  res.json([]); // Replace with real order model
});

// User and admin routes would go here

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
