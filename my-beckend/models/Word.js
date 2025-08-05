import mongoose from 'mongoose';

const wordSchema = new mongoose.Schema({
  word: String,
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  sectionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Section' },
  dictionary: String,
  status: String,
  image: String,
});

const Word = mongoose.model('Word', wordSchema);
export default Word;
