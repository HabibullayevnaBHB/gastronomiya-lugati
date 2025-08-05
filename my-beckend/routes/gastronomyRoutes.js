import express from 'express';
import GastronomyWord from '../models/GastronomyWord.js';

const router = express.Router();

router.get('/words', async (req, res) => {
  try {
    const words = await GastronomyWord.find();
    res.json(words);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router; // ⬅️ bu muhim
