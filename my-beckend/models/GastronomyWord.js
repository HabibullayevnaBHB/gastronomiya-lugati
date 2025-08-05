import mongoose from 'mongoose';

const gastronomyWordSchema = new mongoose.Schema({
  word: {
    type: String,
    required: true,
  },
  translation: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    default: 'gastronomy',
  },
});

const GastronomyWord = mongoose.model('GastronomyWord', gastronomyWordSchema);

export default GastronomyWord;
