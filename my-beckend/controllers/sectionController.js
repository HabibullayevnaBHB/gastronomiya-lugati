import Section from '../models/sectionModel.js';
import Category from '../models/categoryModel.js'; // agar categoryCount dinamik bo‘lsa
import Word from '../models/wordModel.js';         // agar wordCount dinamik bo‘lsa

// GET all sections
export const getSections = async (req, res) => {
  try {
    const sections = await Section.find();
    res.json(sections);
  } catch (error) {
    res.status(500).json({ message: 'Xatolik bo‘ldi' });
  }
};

// POST: yangi section yaratish
export const createSection = async (req, res) => {
  try {
    const { name } = req.body;

    // categoryCount va wordCount ni dinamik aniqlash (agar kerak bo‘lsa)
    const categoryCount = await Category.countDocuments({ section: name });
    const wordCount = await Word.countDocuments({ section: name });

    const newSection = new Section({
      name,
      categoryCount,
      wordCount,
    });

    const saved = await newSection.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error('Section yaratishda xatolik:', error.message);
    res.status(500).json({ message: 'Yaratishda xatolik' });
  }
};

// PUT: tahrirlash
export const updateSection = async (req, res) => {
  try {
    const { name } = req.body;
    const updated = await Section.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Tahrirlashda xatolik' });
  }
};

// DELETE
export const deleteSection = async (req, res) => {
  try {
    await Section.findByIdAndDelete(req.params.id);
    res.json({ message: 'O‘chirildi' });
  } catch (error) {
    res.status(500).json({ message: 'O‘chirishda xatolik' });
  }
};
