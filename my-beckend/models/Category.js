import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: String,
  sectionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Section' },
  wordCount: { type: Number, default: 0 },
});

const Category = mongoose.model('Category', categorySchema);
export default Category;
