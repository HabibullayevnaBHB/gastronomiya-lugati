import React, { useState, useEffect } from 'react';
import initialWords from '../data/words.json';
import categories from '../data/categories.json';

type WordType = {
  id: number;
  word: string;
  category: string;
  section: string;
  dictionary: string;
  status: string;
  image: string;
};

const WordsTable = () => {
  const [words, setWords] = useState<WordType[]>([]);
  const [categoriesList, setCategoriesList] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterDictionary, setFilterDictionary] = useState('');
  const [selectedWordId, setSelectedWordId] = useState<number | null>(null);
  const [modalImage, setModalImage] = useState<string | null>(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editWord, setEditWord] = useState<WordType | null>(null);

  const [newWord, setNewWord] = useState<Omit<WordType, 'id'>>({
    word: '',
    category: '',
    section: '',
    dictionary: '',
    status: 'zamonaviy',
    image: '',
  });

  useEffect(() => {
    const savedWords = localStorage.getItem('words');
    if (savedWords) {
      setWords(JSON.parse(savedWords));
    } else {
      setWords(initialWords);
    }

    const cats = categories.map((s: any) => s.name);
    setCategoriesList(cats);
  }, []);

  const updateLocalStorage = (data: WordType[]) => {
    localStorage.setItem('words', JSON.stringify(data));
  };

  const handleAddWord = () => {
    const newEntry: WordType = { id: Date.now(), ...newWord };
    const updatedWords = [...words, newEntry];
    setWords(updatedWords);
    updateLocalStorage(updatedWords);
    setNewWord({ word: '', category: '', section: '', dictionary: '', status: 'zamonaviy', image: '' });
    setIsAddModalOpen(false);
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>, isNew = false) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Image = reader.result as string;
      if (isNew) {
        setNewWord((prev) => ({ ...prev, image: base64Image }));
      } else if (selectedWordId !== null) {
        const updatedWords = words.map((word) =>
          word.id === selectedWordId ? { ...word, image: base64Image } : word
        );
        setWords(updatedWords);
        updateLocalStorage(updatedWords);
        setModalImage(base64Image);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleEditWord = (word: WordType) => {
    setEditWord(word);
    setIsEditModalOpen(true);
  };

  const handleDeleteWord = (id: number) => {
    const updatedWords = words.filter((w) => w.id !== id);
    setWords(updatedWords);
    updateLocalStorage(updatedWords);
  };

  const handleOpenImageModal = (id: number) => {
    const word = words.find((w) => w.id === id);
    if (word) {
      setSelectedWordId(id);
      setModalImage(word.image);
      setIsImageModalOpen(true);
    }
  };

  const filteredWords = words.filter((word) =>
    word.word.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterCategory === '' || word.category === filterCategory) &&
    (filterStatus === '' || word.status === filterStatus) &&
    (filterDictionary === '' || word.dictionary === filterDictionary)
  );

  return (
    <div className="p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 text-white bg-blue-600 rounded"
        >
          + So‘z qo‘shish
        </button>

        <input
          type="text"
          placeholder="Qidiruv..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 border rounded"
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">Barcha Kategoriyalar</option>
          {categories.map((cat, index) => (
            <option key={index} value={cat.name}>{cat.name}</option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">Barcha Statuslar</option>
          <option value="zamonaviy">Zamonaviy</option>
          <option value="tarqiy">Tarixiy</option>
        </select>

        <select
          value={filterDictionary}
          onChange={(e) => setFilterDictionary(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">Barcha Lug‘atlar</option>
          {[...new Set(words.map((w) => w.dictionary))].map((dict, i) => (
            <option key={i} value={dict}>{dict}</option>
          ))}
        </select>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">So‘z</th>
            <th className="p-2 border">Kategoriya</th>
            <th className="p-2 border">Bo‘lim</th>
            <th className="p-2 border">Lug‘at</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Rasm</th>
            <th className="p-2 border">Amallar</th>
          </tr>
        </thead>
        <tbody>
          {filteredWords.map((word) => (
            <tr key={word.id}>
              <td className="p-2 border">{word.id}</td>
              <td className="p-2 border">{word.word}</td>
              <td className="p-2 border">{word.category}</td>
              <td className="p-2 border">{word.section}</td>
              <td className="p-2 border">{word.dictionary}</td>
              <td className="p-2 border">{word.status}</td>
              <td className="p-2 border">
                {word.image ? (
                  <img
                    src={word.image}
                    alt="So‘z rasmi"
                    className="object-cover w-12 h-12 cursor-pointer"
                    onClick={() => handleOpenImageModal(word.id)}
                  />
                ) : (
                  <button
                    className="text-sm text-blue-600 underline"
                    onClick={() => handleOpenImageModal(word.id)}
                  >
                    + Rasm
                  </button>
                )}
              </td>
              <td className="p-2 border">
                <button
                  onClick={() => handleEditWord(word)}
                  className="px-2 py-1 mr-2 text-white rounded"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDeleteWord(word.id)}
                  className="px-2 py-1 text-white rounded"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for Image Upload */}
      {isImageModalOpen && (
        <div className="fixed top-0 left-0 z-50 flex items-center justify-center w-full h-full bg-black/50">
          <div className="p-4 bg-white rounded shadow-lg w-[300px] text-center">
            <h2 className="mb-2 text-lg font-bold">Rasmni tanlang</h2>
            <input type="file" accept="image/*" onChange={(e) => handleImageChange(e)} />
            {modalImage && (
              <div className="mt-4">
                <img src={modalImage} alt="Yuklangan rasm" className="object-cover w-32 h-32 mx-auto" />
              </div>
            )}
            <button
              onClick={() => setIsImageModalOpen(false)}
              className="px-4 py-2 mt-4 text-white bg-red-600 rounded"
            >
              Yopish
            </button>
          </div>
        </div>
      )}

      {/* Modal for Adding New Word */}
      {isAddModalOpen && (
        <div className="fixed top-0 left-0 z-50 flex items-center justify-center w-full h-full bg-black/50">
          <div className="p-4 bg-white rounded shadow-lg w-[400px]">
            <h2 className="mb-4 text-lg font-bold text-center">Yangi so‘z qo‘shish</h2>

            <input
              name="word"
              value={newWord.word}
              onChange={(e) => setNewWord({ ...newWord, word: e.target.value })}
              placeholder="So‘z"
              className="w-full p-2 mb-2 border rounded"
            />

            <select
              name="category"
              value={newWord.category}
              onChange={(e) => setNewWord({ ...newWord, category: e.target.value })}
              className="w-full p-2 mb-2 border rounded"
            >
              <option value="">Kategoriya</option>
              {categories.map((cat, index) => (
                <option key={index} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>

            {['section', 'dictionary', 'status'].map((field) => (
              <input
                key={field}
                name={field}
                value={(newWord as any)[field]}
                onChange={(e) => setNewWord({ ...newWord, [field]: e.target.value })}
                placeholder={field}
                className="w-full p-2 mb-2 border rounded"
              />
            ))}

            <input type="file" accept="image/*" onChange={(e) => handleImageChange(e, true)} />
            {newWord.image && (
              <img src={newWord.image} alt="Yangi rasm" className="w-24 h-24 mx-auto mt-2" />
            )}

            <div className="flex justify-between mt-4">
              <button onClick={handleAddWord} className="px-4 py-2 text-white bg-green-600 rounded">
                Saqlash
              </button>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 text-white bg-gray-600 rounded"
              >
                Bekor qilish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal for Editing Word */}
      {isEditModalOpen && editWord && (
        <div className="fixed top-0 left-0 z-50 flex items-center justify-center w-full h-full bg-black/50">
          <div className="p-4 bg-white rounded shadow-lg w-[400px]">
            <h2 className="mb-4 text-lg font-bold text-center">So‘zni tahrirlash</h2>

            <input
              value={editWord.word}
              onChange={(e) => setEditWord({ ...editWord, word: e.target.value })}
              className="w-full p-2 mb-2 border rounded"
              placeholder="So‘z"
            />
            <select
              value={editWord.category}
              onChange={(e) => setEditWord({ ...editWord, category: e.target.value })}
              className="w-full p-2 mb-2 border rounded"
            >
              <option value="">Kategoriya</option>
              {categoriesList.map((cat, index) => (
                <option key={index} value={cat}>{cat}</option>
              ))}
            </select>
            {['section', 'dictionary', 'status'].map((field) => (
              <input
                key={field}
                value={(editWord as any)[field]}
                onChange={(e) => setEditWord({ ...editWord, [field]: e.target.value })}
                placeholder={field}
                className="w-full p-2 mb-2 border rounded"
              />
            ))}
            <div className="flex justify-between mt-4">
              <button
                onClick={() => {
                  const updatedWords = words.map((w) => w.id === editWord.id ? editWord : w);
                  setWords(updatedWords);
                  updateLocalStorage(updatedWords);
                  setIsEditModalOpen(false);
                  setEditWord(null);
                }}
                className="px-4 py-2 text-white bg-green-600 rounded"
              >
                Saqlash
              </button>
              <button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditWord(null);
                }}
                className="px-4 py-2 text-white bg-gray-600 rounded"
              >
                Bekor qilish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WordsTable;
