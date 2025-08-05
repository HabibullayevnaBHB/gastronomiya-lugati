import React from 'react';
import { LayoutIcon } from 'lucide-react';
import { useLayout } from '../context/LayoutContext';

const Header = () => {
  const { toggleLayout } = useLayout(); // ⬅️ layout almashishni boshqaradi

  return (
    <header className="flex items-center px-4 bg-white border-b shadow h-14">
      <button
        onClick={toggleLayout}
        className="text-gray-700 hover:text-black"
        aria-label="Layoutni almashtirish"
      >
        <LayoutIcon size={20} />
      </button>
    </header>
  );
};

export default Header;
