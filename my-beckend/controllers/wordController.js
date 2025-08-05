const Word = require('../models/wordModel');

// Yangi so‘z qo‘shish
exports.addWord = async (req, res) => {
  try {
    const word = await Word.create(req.body);
    res.status(201).json(word);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Barcha so‘zlarni olish
exports.getWords = async (req, res) => {
  try {
    const words = await Word.find();
    res.status(200).json(words);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// So‘zlarni turi bo‘yicha ajratish
exports.getWordsByType = async (req, res) => {
  try {
    const type = req.params.type; // zamonaviy yoki tarixiy
    const words = await Word.find({ type });
    res.status(200).json(words);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
