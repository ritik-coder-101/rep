import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';

const app = express();
const PORT = process.env.PORT || 3001;
// Replace this with your actual MongoDB connection string
const MONGODB_URI='mongodb://localhost:27017/jwtauth'

// --- Middlewares ---
app.use(express.json()); // Allows us to get data from the body of POST requests
app.use(cors()); // Enables cross-origin requests

// --- Database Connection ---
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB connected successfully!');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

// --- Routes ---
// Mount the authentication routes under the /api/auth path
app.use('/api/auth', authRoutes);

// --- Server Start ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
