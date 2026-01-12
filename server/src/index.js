import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './routes/authRoutes.js'; // <--- Import Routes
import contentRoutes from './routes/contentRoutes.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// --- ROUTES ---
app.use('/api/auth', authRoutes); // <--- Mount Routes
app.use('/api/content', contentRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'HSS Pandalime API is Running 🚀' });
});

app.listen(PORT, () => {
  console.log(`\nServer running on http://localhost:${PORT}`);
});