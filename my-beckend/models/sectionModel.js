import mongoose from 'mongoose';

const sectionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  categoryCount: { type: Number, default: 0 },
  wordCount: { type: Number, default: 0 },
});

const Section = mongoose.model('Section', sectionSchema);
export default Section;
