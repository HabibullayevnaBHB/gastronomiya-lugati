import express from 'express';
import Dictionary from '../models/Dictionary.js';

const router = express.Router();

// 📌 Lug'at qo‘shish
router.post('/', async (req, res) => {
  try {
    const newDict = new Dictionary(req.body);
    const saved = await newDict.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: 'Saqlashda xatolik', error: err.message });
  }
});

// 📌 Lug‘atlarni olish
router.get('/', async (req, res) => {
  try {
    const dictionaries = await Dictionary.find().sort({ createdAt: -1 });
    res.json(dictionaries);
  } catch (err) {
    res.status(500).json({ message: 'Olishda xatolik', error: err.message });
  }
});

// 📌 Lug‘atni o‘chirish
router.delete('/:id', async (req, res) => {
  try {
    await Dictionary.findByIdAndDelete(req.params.id);
    res.json({ message: "Lug‘at o‘chirildi" });
  } catch (err) {
    res.status(500).json({ message: 'O‘chirishda xatolik', error: err.message });
  }
});

// 📌 Tahrirlash (PUT)
router.put('/:id', async (req, res) => {
  try {
    const updated = await Dictionary.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Tahrirlashda xatolik', error: err.message });
  }
});

export default router;
