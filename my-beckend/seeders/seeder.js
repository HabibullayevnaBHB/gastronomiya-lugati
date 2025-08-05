const mongoose = require('mongoose');

const GastronomySchema = new mongoose.Schema({
  word: String,
  definition: String,
  type: String, // 'zamonaviy' yoki 'tarixiy'
  author: String,
  image: String
});

const GastronomyWord = mongoose.model('GastronomyWord', GastronomySchema);

const words = [
  // === Muallif: Shohruh Jo'rayev ===
  {
		_id:"1",
    word: 'Sous',
    definition: 'Ovqatni yanada mazali qilish uchun ishlatiladigan suyuq ziravor.',
    type: 'zamonaviy',
    author: 'Shohruh Jo‘rayev',
    image: 'https://example.com/images/sous.jpg'
  },
  {
		_id:"2",
    word: 'Risotto',
    definition: 'Italiya oshxonasiga mansub guruchdan tayyorlangan taom.',
    type: 'zamonaviy',
    author: 'Shohruh Jo‘rayev',
    image: 'https://example.com/images/risotto.jpg'
  },
  {
		_id:"3",
    word: 'Fondue',
    definition: 'Shveytsariyaga xos eritilgan pishloqdan tayyorlanadigan taom.',
    type: 'zamonaviy',
    author: 'Shohruh Jo‘rayev',
    image: 'https://example.com/images/fondue.jpg'
  },
  {
		_id:"4",
    word: 'Karamelizatsiya',
    definition: 'Shakarni qovurib karamel holatiga keltirish jarayoni.',
    type: 'zamonaviy',
    author: 'Shohruh Jo‘rayev',
    image: 'https://example.com/images/karamelizatsiya.jpg'
  },
  {
		_id:"5",
    word: 'Molekulyar gastronomiya',
    definition: 'Ovqat tayyorlashda ilmiy yondashuvlar qo‘llaniladigan yo‘nalish.',
    type: 'zamonaviy',
    author: 'Shohruh Jo‘rayev',
    image: 'https://example.com/images/molekulyar.jpg'
  },

  // === Muallif: Dilrabo Ahmedova ===
  {
		_id:"6",
    word: 'Dasturxon',
    definition: 'Oziq-ovqatlar qo‘yiladigan maxsus mato yoki yer to‘shaladigan joy.',
    type: 'tarixiy',
    author: 'Dilrabo Ahmedova',
    image: 'https://example.com/images/dasturxon.jpg'
  },
  {
		_id:"7",
    word: 'Tandir',
    definition: 'An’anaviy o‘zbek noni pishiriladigan g‘ishtdan yasalgan pech.',
    type: 'tarixiy',
    author: 'Dilrabo Ahmedova',
    image: 'https://example.com/images/tandir.jpg'
  },
  {
		_id:"8",
    word: 'Osh',
    definition: 'O‘zbek milliy palov taomi.',
    type: 'tarixiy',
    author: 'Dilrabo Ahmedova',
    image: 'https://example.com/images/osh.jpg'
  },
  {
		_id:"9",
    word: 'Qozon',
    definition: 'Taom pishirish uchun mo‘ljallangan katta temir idish.',
    type: 'tarixiy',
    author: 'Dilrabo Ahmedova',
    image: 'https://example.com/images/qozon.jpg'
  },
  {
		_id:"10",
    word: 'Kofta',
    definition: 'Mol yoki qo‘y go‘shtidan tayyorlanadigan mayda to‘plar shaklidagi taom.',
    type: 'tarixiy',
    author: 'Dilrabo Ahmedova',
    image: 'https://example.com/images/kofta.jpg'
  },

  // === Muallif: Aziza Yo‘ldosheva ===
  {
		_id:"11",
    word: 'Ratatuy',
    definition: 'Fransuzcha sabzavotli pishiriladigan taom.',
    type: 'zamonaviy',
    author: 'Aziza Yo‘ldosheva',
    image: 'https://example.com/images/ratatuy.jpg'
  },
  {
		_id:"12",
    word: 'Avokado tosti',
    definition: 'Avokado bilan bezatilgan zamonaviy nonushta turi.',
    type: 'zamonaviy',
    author: 'Aziza Yo‘ldosheva',
    image: 'https://example.com/images/avokado.jpg'
  },
  {
		_id:"13",
    word: 'Smuzilar',
    definition: 'Meva va sabzavotli ichimliklar kokteyli.',
    type: 'zamonaviy',
    author: 'Aziza Yo‘ldosheva',
    image: 'https://example.com/images/smoothie.jpg'
  },
  {
		_id:"14",
    word: 'Buddha bowl',
    definition: 'Salomatlik uchun foydali aralashma ovqatlar majmuasi.',
    type: 'zamonaviy',
    author: 'Aziza Yo‘ldosheva',
    image: 'https://example.com/images/buddha.jpg'
  },
  {
		_id:"15",
    word: 'Qahva',
    definition: 'Kofeinli ichimlik, ertalab ichish odatiy hisoblanadi.',
    type: 'zamonaviy',
    author: 'Aziza Yo‘ldosheva',
    image: 'https://example.com/images/coffee.jpg'
  },

  // === Muallif: Behruz Mirzaev ===
  {
		_id:"16",
    word: 'Choy',
    definition: 'Sharq xalqlari ichimligi, ko‘p yillik an’anaviy ichimlik.',
    type: 'tarixiy',
    author: 'Behruz Mirzaev',
    image: 'https://example.com/images/choy.jpg'
  },
  {
		_id:"17",
    word: 'Sharbat',
    definition: 'An’anaviy o‘simlik va mevalardan tayyorlanadigan ichimlik.',
    type: 'tarixiy',
    author: 'Behruz Mirzaev',
    image: 'https://example.com/images/sharbat.jpg'
  },
  {
		_id:"18",
    word: 'Halva',
    definition: 'Qandolat mahsuloti, o‘zbek oshxonasiga xos shirinlik turi.',
    type: 'tarixiy',
    author: 'Behruz Mirzaev',
    image: 'https://example.com/images/halva.jpg'
  },
  {
		_id:"19",
    word: 'Suvli lag‘mon',
    definition: 'Qo‘l bilan cho‘zilgan lag‘mon suvda qaynatib pishiriladi.',
    type: 'tarixiy',
    author: 'Behruz Mirzaev',
    image: 'https://example.com/images/lagmon.jpg'
  },
  {
		_id:"20",
    word: 'Sumalak',
    definition: 'Navro‘z bayramida tayyorlanadigan qadimiy taom.',
    type: 'tarixiy',
    author: 'Behruz Mirzaev',
    image: 'https://example.com/images/sumalak.jpg'
  },

  // === Muallif: Jasur Qodirov ===
  {
		_id:"21",
    word: 'BBQ',
    definition: 'Barbekyu uslubida go‘sht pishirish.',
    type: 'zamonaviy',
    author: 'Jasur Qodirov',
    image: 'https://example.com/images/bbq.jpg'
  },
  {
		_id:"22",
    word: 'Sushi',
    definition: 'Yapon oshxonasiga xos baliqli taom.',
    type: 'zamonaviy',
    author: 'Jasur Qodirov',
    image: 'https://example.com/images/sushi.jpg'
  },
  {
		_id:"23",
    word: 'Tempura',
    definition: 'Yengil qovurilgan dengiz mahsulotlari yoki sabzavotlar.',
    type: 'zamonaviy',
    author: 'Jasur Qodirov',
    image: 'https://example.com/images/tempura.jpg'
  },
  {
		_id:"24",
    word: 'Nachos',
    definition: 'Meksikaga xos yengil gazaklar, odatda pishloq bilan.',
    type: 'zamonaviy',
    author: 'Jasur Qodirov',
    image: 'https://example.com/images/nachos.jpg'
  },
  {
		_id:"25",
    word: 'Burger',
    definition: 'Go‘shtli bo‘lak va non orasida taqdim etiladigan zamonaviy taom.',
    type: 'zamonaviy',
    author: 'Jasur Qodirov',
    image: 'https://example.com/images/burger.jpg'
  }
];

mongoose.connect('mongodb://localhost:27017/gastronomiyaDB')
  .then(() => {
    return GastronomyWord.insertMany(words);
  })
  .then(() => {
    console.log('Maʼlumotlar muvaffaqiyatli qo‘shildi!');
    mongoose.connection.close();
  })
  .catch((error) => {
    console.error('Xatolik:', error);
  });
