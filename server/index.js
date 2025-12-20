// 1. Import the tools we need
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); 

// --- IMPORT ROUTERS ---
const ideasRouter = require('./routes/ideas');
const authRouter = require('./routes/auth'); // <--- 1. We import the auth file

// 2. Initialize the app
const app = express();
const PORT = process.env.PORT || 5000;

// 3. Middleware
app.use(cors());
app.use(express.json());

// --- DATABASE CONNECTION ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully! ✅'))
  .catch((err) => console.error('MongoDB Connection Failed ❌:', err));

// --- CONNECT ROUTES ---
app.use('/api/ideas', ideasRouter); // Handles ideas
app.use('/api/auth', authRouter);   // <--- 2. WE ADD THIS LINE (Connects the wiring)

// 4. Test Route
app.get('/', (req, res) => {
  res.send('Backend is running successfully! 🚀');
});

// 5. Start the Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});