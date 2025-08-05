import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  BookOpenIcon,
  LayersIcon,
  ListIcon,
  FileTextIcon,
  LogOutIcon,
  UtensilsIcon,
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    const confirmed = window.confirm('Tizimdan chiqishni xohlaysizmi?');
    if (confirmed) {
      // Logout logikasi: masalan token yoki foydalanuvchi ma'lumotlarini o'chirish
      localStorage.removeItem('token'); // Agar token bo'lsa
      // navigate orqali login sahifasiga o'tkazamiz
      navigate('/login');
    }
  };

  return (
    <div className="flex flex-col bg-white border-r border-gray-200 w-60">
      <div className="flex flex-col items-center p-4">
        <div className="flex items-center justify-center w-24 h-24 overflow-hidden bg-green-800 rounded-full">
          <UtensilsIcon size={40} className="text-white" />
        </div>
        <h1 className="mt-2 text-lg font-bold text-center">
          Gastronomik Lug'at
        </h1>
      </div>
      <nav className="flex-1 pt-4">
        <SidebarItem
          icon={<BookOpenIcon size={20} />}
          label="Lug'at"
          active={location.pathname === '/dictionary'}
          onClick={() => navigate('/dictionary')}
        />
        <SidebarItem
          icon={<LayersIcon size={20} />}
          label="Bo'limlar"
          active={location.pathname === '/sections'}
          onClick={() => navigate('/sections')}
        />
        <SidebarItem
          icon={<ListIcon size={20} />}
          label="Kategoriyalar"
          active={location.pathname === '/categories'}
          onClick={() => navigate('/categories')}
        />
        <SidebarItem
          icon={<FileTextIcon size={20} />}
          label="So'zlar"
          active={location.pathname === '/words'}
          onClick={() => navigate('/words')}
        />
        <SidebarItem
          icon={<LogOutIcon size={20} />}
          label="Chiqish"
          className="text-red-500"
          onClick={handleLogout}
        />
      </nav>
    </div>
  );
};

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  className?: string;
  onClick?: () => void;
}

const SidebarItem = ({
  icon,
  label,
  active,
  className = '',
  onClick,
}: SidebarItemProps) => {
  return (
    <div
      className={`flex items-center px-4 py-3 hover:bg-gray-100 cursor-pointer ${
        active ? 'bg-gray-100' : ''
      } ${className}`}
      onClick={onClick}
    >
      <span className="mr-3">{icon}</span>
      <span>{label}</span>
    </div>
  );
};

export default Sidebar;
