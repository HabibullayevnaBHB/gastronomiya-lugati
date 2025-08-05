import React, { useState } from 'react';

type SectionType = {
  id: number;
  name: string;
  categoryCount: number;
  wordCount: number;
};

const initialSections: SectionType[] = [
  { id: 1, name: 'Taomlar', categoryCount: 3, wordCount: 87 },
  { id: 2, name: 'Mevalar', categoryCount: 1, wordCount: 32 },
  { id: 3, name: 'Sabzavotlar', categoryCount: 1, wordCount: 28 },
  { id: 4, name: 'Sut va sut mahsulotlari', categoryCount: 1, wordCount: 19 },
  { id: 5, name: 'Poliz ekinlari', categoryCount: 1, wordCount: 12 },
  { id: 6, name: 'Degustatsion birliklar', categoryCount: 1, wordCount: 8 },
  { id: 7, name: "Ziravorlar va ko'katlar", categoryCount: 1, wordCount: 23 },
];

const Sections = () => {
  const [sections, setSections] = useState<SectionType[]>(initialSections);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editSection, setEditSection] = useState<SectionType | null>(null);
  const [newSectionName, setNewSectionName] = useState('');
  const [newCategoryCount, setNewCategoryCount] = useState<number>(0);
  const [newWordCount, setNewWordCount] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState('');

  // Yangi bo‘lim qo‘shish
  const handleAddSection = () => {
    if (!newSectionName.trim()) return;

    const nextId =
      sections.length > 0 ? Math.max(...sections.map((s) => s.id)) + 1 : 1;

    const newSection: SectionType = {
      id: nextId,
      name: newSectionName.trim(),
      categoryCount: newCategoryCount,
      wordCount: newWordCount,
    };

    setSections([...sections, newSection]);
    setNewSectionName('');
    setNewCategoryCount(0);
    setNewWordCount(0);
    setIsAddModalOpen(false);
  };

  // Bo‘limni o‘chirish
  const handleDelete = (id: number) => {
    setSections(sections.filter((s) => s.id !== id));
  };

  // Tahrirni saqlash
  const handleEditSave = () => {
    if (!editSection || !editSection.name.trim()) return;

    setSections(
      sections.map((s) => (s.id === editSection.id ? editSection : s))
    );
    setEditSection(null);
    setIsEditModalOpen(false);
  };

  // Qidiruv bo‘yicha filtr
  const filteredSections = sections.filter((section) =>
    section.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">Bo‘limlar</h1>

      <input
        type="text"
        placeholder="Qidiruv..."
        className="w-full p-2 mb-6 border rounded"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="p-6 bg-white rounded-lg shadow">
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 text-white bg-black rounded-md"
          >
            Yangi bo‘lim qo‘shish
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSections.map((section) => (
            <div key={section.id} className="overflow-hidden border rounded-lg">
              <div className="p-4 bg-gray-100">
                <h3 className="text-lg font-bold">{section.name}</h3>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Kategoriyalar:</span>
                  <span className="font-medium">{section.categoryCount}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">So‘zlar:</span>
                  <span className="font-medium">{section.wordCount}</span>
                </div>
                <div className="flex justify-end mt-4">
                  <button
                    onClick={() => {
                      setEditSection(section);
                      setIsEditModalOpen(true);
                    }}
                    className="mr-3 text-blue-600 hover:text-blue-800"
                  >
                    Tahrirlash
                  </button>
                  <button
                    onClick={() => handleDelete(section.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    O‘chirish
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredSections.length === 0 && (
            <p className="text-center text-gray-500 col-span-full">
              Hech qanday bo‘lim topilmadi.
            </p>
          )}
        </div>
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded w-[400px] shadow-lg">
            <h2 className="mb-4 text-lg font-bold">Yangi bo‘lim qo‘shish</h2>

            <input
              type="text"
              placeholder="Bo‘lim nomi"
              className="w-full p-2 mb-4 border rounded"
              value={newSectionName}
              onChange={(e) => setNewSectionName(e.target.value)}
              autoFocus
            />

            <input
              type="number"
              placeholder="Kategoriyalar soni"
              className="w-full p-2 mb-4 border rounded"
              value={newCategoryCount}
              onChange={(e) => setNewCategoryCount(Number(e.target.value))}
              min={0}
            />

            <input
              type="number"
              placeholder="So‘zlar soni"
              className="w-full p-2 mb-4 border rounded"
              value={newWordCount}
              onChange={(e) => setNewWordCount(Number(e.target.value))}
              min={0}
            />

            <div className="flex justify-end space-x-3">
              <button
                onClick={handleAddSection}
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

      {/* Edit Modal */}
      {isEditModalOpen && editSection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white p-6 rounded w-[400px] shadow-lg">
            <h2 className="mb-4 text-lg font-bold">Bo‘limni tahrirlash</h2>
            <input
              type="text"
              placeholder="Bo‘lim nomi"
              className="w-full p-2 mb-4 border rounded"
              value={editSection.name}
              onChange={(e) =>
                setEditSection({ ...editSection, name: e.target.value })
              }
              autoFocus
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={handleEditSave}
                className="px-4 py-2 text-white bg-green-600 rounded"
              >
                Saqlash
              </button>
              <button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditSection(null);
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

export default Sections;
