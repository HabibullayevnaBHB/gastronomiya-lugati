import express from 'express';
import Section from '../models/sectionModel.js';

const router = express.Router();

// GET
router.get('/', async (req, res) => {
  const sections = await Section.find();
  res.json(sections);
});

// POST
router.post('/', async (req, res) => {
  const section = new Section(req.body);
  await section.save();
  res.status(201).json(section);
});

// DELETE
router.delete('/:id', async (req, res) => {
  await Section.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

export default router;
