const express = require('express');
require('dotenv').config();

const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 8080;

// Body parser middleware
app.use(express.json());

// Health route - 200 OK
app.get('/health', (req, res) => {
  res.status(200).json({
    status: "UP",
    message: "Server is healthy and running smoothly!"
  });
});

// Mounting user routes
app.use('/api/users', userRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});