import mongoose from 'mongoose';

const dictionarySchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  author: String,
  wordCount: Number,
  details: String,
});

export default mongoose.model('Dictionary', dictionarySchema);
