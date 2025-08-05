import axios from 'axios';
import React, { useEffect, useState } from 'react';

interface Dictionary {
  _id: string;
  name: string;
  description: string;
  wordCount: number;
  author: string;
  details: string;
}

interface DictionaryCardProps {
  dictionary: Dictionary;
  onEdit: (d: Dictionary) => void;
  onDelete: (id: string) => void;
}

const DictionaryCard: React.FC<DictionaryCardProps> = ({ dictionary, onEdit, onDelete }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="relative p-4 bg-white border rounded-lg cursor-pointer hover:shadow-md">
      <h3 className="text-lg font-bold">{dictionary.name}</h3>
      <p className="mt-2 text-sm text-gray-600">{dictionary.description}</p>

      {showDetails && (
        <div className="mt-4 space-y-2 text-sm text-gray-700">
          <p><strong>Muallif:</strong> {dictionary.author}</p>
          <p><strong>So'zlar soni:</strong> {dictionary.wordCount}</p>
          <p className="whitespace-pre-line">{dictionary.details}</p>
        </div>
      )}

      <div className="flex items-center justify-between mt-4" onClick={e => e.stopPropagation()}>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="px-3 py-1 text-sm text-blue-600 border border-blue-600 rounded hover:text-blue-800"
        >
          {showDetails ? 'Yopish' : 'Batafsil'}
        </button>

        <div className="space-x-2">
          <button
            onClick={() => onEdit(dictionary)}
            className="px-3 py-1 text-sm text-green-600 border border-green-600 rounded hover:text-green-800"
            title="Tahrirlash"
          >
            Tahrirlash
          </button>
          <button
            onClick={() => onDelete(dictionary._id)}
            className="px-3 py-1 text-sm text-red-600 border border-red-600 rounded hover:text-red-800"
            title="O'chirish"
          >
            O'chirish
          </button>
        </div>
      </div>
    </div>
  );
};

const Dictionary = () => {
  const [dictionariesState, setDictionariesState] = useState<Dictionary[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newDictionaryName, setNewDictionaryName] = useState('');
  const [newDictionaryDescription, setNewDictionaryDescription] = useState('');
  const [newDictionaryWordCount, setNewDictionaryWordCount] = useState('');
  const [newDictionaryAuthor, setNewDictionaryAuthor] = useState('');
  const [newDictionaryDetails, setNewDictionaryDetails] = useState('');
  const [editDictionary, setEditDictionary] = useState<Dictionary | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const filteredDictionaries = dictionariesState.filter((dict) =>
    dict.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    axios.get('http://localhost:7072/api/dictionaries')
      .then(res => setDictionariesState(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleAddDictionary = async () => {
    const newDict = {
      name: newDictionaryName,
      description: newDictionaryDescription,
      author: newDictionaryAuthor,
      wordCount: Number(newDictionaryWordCount),
      details: newDictionaryDetails,
    };

    try {
      const res = await axios.post('http://localhost:7072/api/dictionaries', newDict);
      setDictionariesState([...dictionariesState, res.data]);
      setNewDictionaryName('');
      setNewDictionaryDescription('');
      setNewDictionaryWordCount('');
      setNewDictionaryAuthor('');
      setNewDictionaryDetails('');
      setIsAddModalOpen(false);
    } catch (err) {
      console.error("Saqlashda xatolik:", err);
    }
  };

  const handleDeleteDictionary = async (id: string) => {
    try {
      await axios.delete(`http://localhost:7072/api/dictionaries/${id}`);
      setDictionariesState(dictionariesState.filter((d) => d._id !== id));
    } catch (err) {
      console.error("O'chirishda xatolik:", err);
    }
  };

  const openEditModal = (dictionary: Dictionary) => {
    setEditDictionary(dictionary);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async () => {
    if (!editDictionary || !editDictionary.name.trim()) return;
    try {
      const res = await axios.put(`http://localhost:7072/api/dictionaries/${editDictionary._id}`, editDictionary);
      setDictionariesState(
        dictionariesState.map((d) =>
          d._id === editDictionary._id ? res.data : d
        )
      );
      setEditDictionary(null);
      setIsEditModalOpen(false);
    } catch (err) {
      console.error("Tahrirlashda xatolik:", err);
    }
  };

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Lug'atlar</h1>
      <input
        type="text"
        placeholder="Qidiruv..."
        className="w-full p-2 mb-4 border rounded"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2 text-white bg-black rounded-md"
        >
          Yangi lug'at qo'shish
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredDictionaries.length > 0 ? (
          filteredDictionaries.map((dictionary) => (
            <DictionaryCard
              key={dictionary._id}
              dictionary={dictionary}
              onEdit={openEditModal}
              onDelete={handleDeleteDictionary}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            Hech qanday lug'at topilmadi.
          </p>
        )}
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="bg-white p-6 rounded w-[450px] shadow-lg max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-bold">Yangi lug'at qo'shish</h2>
            <input
              type="text"
              placeholder="Lug'at nomi"
              className="w-full p-2 mb-3 border rounded"
              value={newDictionaryName}
              onChange={(e) => setNewDictionaryName(e.target.value)}
              autoFocus
            />
            <input
              type="text"
              placeholder="Tavsif (ixtiyoriy)"
              className="w-full p-2 mb-3 border rounded"
              value={newDictionaryDescription}
              onChange={(e) => setNewDictionaryDescription(e.target.value)}
            />
            <input
              type="text"
              placeholder="Muallif (ixtiyoriy)"
              className="w-full p-2 mb-3 border rounded"
              value={newDictionaryAuthor}
              onChange={(e) => setNewDictionaryAuthor(e.target.value)}
            />
            <input
              type="number"
              placeholder="So'zlar soni"
              className="w-full p-2 mb-3 border rounded"
              value={newDictionaryWordCount}
              onChange={(e) => setNewDictionaryWordCount(e.target.value)}
              min={0}
            />
            <textarea
              placeholder="Qo'shimcha ma'lumot (ixtiyoriy)"
              className="w-full p-2 mb-4 border rounded resize-y"
              value={newDictionaryDetails}
              onChange={(e) => setNewDictionaryDetails(e.target.value)}
              rows={4}
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={handleAddDictionary}
                className="px-4 py-2 text-white bg-blue-600 rounded"
              >
                Qo'shish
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

      {/* Edit Modal */}
      {isEditModalOpen && editDictionary && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => {
            setIsEditModalOpen(false);
            setEditDictionary(null);
          }}
        >
          <div
            className="bg-white p-6 rounded w-[450px] shadow-lg max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-bold">Lug'atni tahrirlash</h2>
            <input
              type="text"
              placeholder="Lug'at nomi"
              className="w-full p-2 mb-3 border rounded"
              value={editDictionary.name}
              onChange={(e) =>
                setEditDictionary({ ...editDictionary, name: e.target.value })
              }
              autoFocus
            />
            <input
              type="text"
              placeholder="Tavsif"
              className="w-full p-2 mb-3 border rounded"
              value={editDictionary.description}
              onChange={(e) =>
                setEditDictionary({ ...editDictionary, description: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Muallif"
              className="w-full p-2 mb-3 border rounded"
              value={editDictionary.author}
              onChange={(e) =>
                setEditDictionary({ ...editDictionary, author: e.target.value })
              }
            />
            <input
              type="number"
              placeholder="So'zlar soni"
              className="w-full p-2 mb-4 border rounded"
              value={editDictionary.wordCount}
              onChange={(e) =>
                setEditDictionary({ ...editDictionary, wordCount: Number(e.target.value) })
              }
              min={0}
            />
            <textarea
              placeholder="Qo'shimcha ma'lumot"
              className="w-full p-2 mb-4 border rounded resize-y"
              value={editDictionary.details}
              onChange={(e) =>
                setEditDictionary({ ...editDictionary, details: e.target.value })
              }
              rows={4}
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={handleSaveEdit}
                className="px-4 py-2 text-white bg-green-600 rounded"
              >
                Saqlash
              </button>
              <button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditDictionary(null);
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

export default Dictionary;
