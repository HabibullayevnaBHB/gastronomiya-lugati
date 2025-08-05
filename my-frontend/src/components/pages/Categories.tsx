import React, { useState } from 'react';

type CategoryType = {
  id: number;
  name: string;
  section: string;
  wordCount: number;
};

const initialCategories: CategoryType[] = [
  { id: 1, name: 'Quyuq va suyuq taomlar', section: 'Taomlar', wordCount: 45 },
  { id: 2, name: 'Mevalar', section: 'Mevalar', wordCount: 32 },
  { id: 3, name: 'Sabzavotlar', section: 'Sabzavotlar', wordCount: 28 },
  { id: 4, name: 'Sut va sut mahsulotlari', section: 'Sut va sut mahsulotlari', wordCount: 19 },
  { id: 5, name: 'Poliz ekinlari', section: 'Poliz ekinlari', wordCount: 12 },
  { id: 6, name: 'Degustatsion birliklar', section: 'Degustatsion birliklar', wordCount: 8 },
  { id: 7, name: "Ziravorlar va ko'katlar", section: "Ziravorlar va ko'katlar", wordCount: 23 },
];

const Categories = () => {
  const [categories, setCategories] = useState<CategoryType[]>(initialCategories);
  const [editCategory, setEditCategory] = useState<CategoryType | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCategory, setNewCategory] = useState<Omit<CategoryType, 'id'>>({
    name: '',
    section: '',
    wordCount: 0,
  });

  const [searchTerm, setSearchTerm] = useState(''); // 🔍 qidiruv

  const handleDelete = (id: number) => {
    const updated = categories.filter((cat) => cat.id !== id);
    setCategories(updated);
  };

  const handleEditSave = () => {
    if (!editCategory) return;
    const updated = categories.map((cat) => (cat.id === editCategory.id ? editCategory : cat));
    setCategories(updated);
    setIsEditModalOpen(false);
    setEditCategory(null);
  };

  
  const handleAddCategory = () => {
    const nextId =
      categories.length > 0 ? Math.max(...categories.map((c) => c.id)) + 1 : 1;

    const newEntry: CategoryType = { id: nextId, ...newCategory };
    setCategories([...categories, newEntry]);
    setNewCategory({ name: '', section: '', wordCount: 0 });
    setIsAddModalOpen(false);
  };

  const filteredCategories = categories.filter(
    (cat) =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.section.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Kategoriyalar</h1>

      {/* 🔍 Qidiruv maydoni */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="🔍Qidirish..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      <div className="p-6 bg-white rounded-lg shadow">
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 text-white bg-black rounded-md"
          >
            Yangi kategoriya qo'shish
          </button>
        </div>

        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">ID</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Nomi</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Bo'lim</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">So'zlar soni</th>
              <th className="px-6 py-3 text-xs font-medium text-left text-gray-500 uppercase">Amallar</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredCategories.map((category) => (
              <tr key={category.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-500">{category.id}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{category.name}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{category.section}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{category.wordCount}</td>
                <td className="px-6 py-4 text-sm">
                  <button
                    className="mr-3 text-blue-600 hover:text-blue-800"
                    onClick={() => {
                      setEditCategory(category);
                      setIsEditModalOpen(true);
                    }}
                  >
                    Tahrirlash
                  </button>
                  <button
                    className="text-red-600 hover:text-red-800"
                    onClick={() => handleDelete(category.id)}
                  >
                    O'chirish
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && editCategory && (
        <div className="fixed top-0 left-0 z-50 flex items-center justify-center w-full h-full bg-black/50">
          <div className="bg-white p-6 rounded w-[400px] shadow-lg">
            <h2 className="mb-4 text-lg font-bold">Kategoriya tahrirlash</h2>

            <input
              className="w-full p-2 mb-2 border rounded"
              placeholder="Kategoriya nomi"
              value={editCategory.name}
              onChange={(e) =>
                setEditCategory({ ...editCategory, name: e.target.value })
              }
            />
            <input
              className="w-full p-2 mb-2 border rounded"
              placeholder="Bo'lim"
              value={editCategory.section}
              onChange={(e) =>
                setEditCategory({ ...editCategory, section: e.target.value })
              }
            />
            <input
              type="number"
              className="w-full p-2 mb-4 border rounded"
              placeholder="So'zlar soni"
              value={editCategory.wordCount}
              onChange={(e) =>
                setEditCategory({ ...editCategory, wordCount: +e.target.value })
              }
            />

            <div className="flex justify-between">
              <button
                onClick={handleEditSave}
                className="px-4 py-2 text-white bg-green-600 rounded"
              >
                Saqlash
              </button>
              <button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditCategory(null);
                }}
                className="px-4 py-2 text-white bg-gray-600 rounded"
              >
                Bekor qilish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed top-0 left-0 z-50 flex items-center justify-center w-full h-full bg-black/50">
          <div className="bg-white p-6 rounded w-[400px] shadow-lg">
            <h2 className="mb-4 text-lg font-bold">Yangi kategoriya qo'shish</h2>

            <input
              className="w-full p-2 mb-2 border rounded"
              placeholder="Kategoriya nomi"
              value={newCategory.name}
              onChange={(e) =>
                setNewCategory({ ...newCategory, name: e.target.value })
              }
            />
            <input
              className="w-full p-2 mb-2 border rounded"
              placeholder="Bo'lim"
              value={newCategory.section}
              onChange={(e) =>
                setNewCategory({ ...newCategory, section: e.target.value })
              }
            />
            <input
              type="number"
              className="w-full p-2 mb-4 border rounded"
              placeholder="So'zlar soni"
              value={newCategory.wordCount}
              onChange={(e) =>
                setNewCategory({ ...newCategory, wordCount: +e.target.value })
              }
            />

            <div className="flex justify-between">
              <button
                onClick={handleAddCategory}
                className="px-4 py-2 text-white bg-blue-600 rounded"
              >
                Qo‘shish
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
    </div>
  );
};

export default Categories;
