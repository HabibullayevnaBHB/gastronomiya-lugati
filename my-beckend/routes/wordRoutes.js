import express from 'express';
import Word from '../models/Word.js';

const router = express.Router();

// Barcha so‘zlarni olish
router.get('/', async (req, res) => {
  try {
    const words = await Word.find().populate('category dictionary');
    res.json(words);
  } catch (error) {
    res.status(500).json({ message: 'Serverda xatolik', error });
  }
});

// Yangi so‘z qo‘shish
router.post('/', async (req, res) => {
  try {
    const newWord = await Word.create(req.body);
    res.status(201).json(newWord);
  } catch (error) {
    res.status(400).json({ message: 'Yaratishda xatolik', error });
  }
});

export default router;
