import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import mongoose from 'mongoose';
import { fileURLToPath } from 'url';

// Routerlar
import wordRoutes from './routes/wordRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import dictionaryRoutes from './routes/dictionaryRoutes.js';
import authRoutes from './routes/authRoutes.js';
import gastronomyRoutes from './routes/gastronomyRoutes.js';
import sectionsRoutes from './routes/sectionsRoutes.js';

// .env faylini o‘qish
dotenv.config();

// __dirname ni topish (ESM uchun)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Express ilovasini yaratish
const app = express();

// Middleware: CORS
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

// Middleware: JSON body parsing
app.use(express.json());

// Statik fayllar (masalan: rasmlar)
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

// MongoDB ulanish
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB ulandi'))
.catch((err) => console.error('❌ MongoDB ulanishda xatolik:', err.message));

// Routerlar
app.use('/api/words', wordRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/dictionaries', dictionaryRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/gastronomy', gastronomyRoutes);
app.use('/api/sections', sectionsRoutes); // ← MUHIM: bu mavjud bo‘lishi kerak!

// Serverni ishga tushurish
const PORT = process.env.PORT || 7072;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server ishga tushdi: http://localhost:${PORT}`);
});
