import Category from '../models/categoryModel.js';
import Section from '../models/sectionModel.js';

// 🔧 Yangi kategoriya qo‘shish
export const createCategory = async (req, res) => {
  try {
    const { name, sectionId } = req.body;

    // 1. Yangi kategoriya yaratish
    const category = new Category({ name, section: sectionId });
    const savedCategory = await category.save();

    // 2. Tegishli section ichida categoryCount ni +1 qilish
    await Section.findByIdAndUpdate(sectionId, {
      $inc: { categoryCount: 1 },
    });

    res.status(201).json(savedCategory);
  } catch (error) {
    res.status(500).json({ message: 'Kategoriya yaratishda xatolik', error: error.message });
  }
};

// 🔍 Barcha kategoriyalarni olish
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().populate('section'); // agar kerak bo‘lsa
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Kategoriyalarni olishda xatolik', error: error.message });
  }
};
