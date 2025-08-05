import express from 'express';
import Category from '../models/Category.js';

const router = express.Router();

// GET: barcha kategoriyalar
router.get('/', async (req, res) => {
  const categories = await Category.find();
  const formatted = categories.map(cat => ({
    id: cat._id, // MUHIM: frontendga "id" sifatida yuboriladi
    name: cat.name,
    section: cat.section,
    wordCount: cat.wordCount,
  }));
  res.json(formatted);
});

// POST: yangi kategoriya qo‘shish
router.post('/categories', async (req, res) => {
  const { name, section, wordCount } = req.body;
  const newCategory = new Category({ name, section, wordCount });
  await newCategory.save();
  res.status(201).json({
    id: newCategory._id,
    name: newCategory.name,
    section: newCategory.section,
    wordCount: newCategory.wordCount
  });
});

export default router;
