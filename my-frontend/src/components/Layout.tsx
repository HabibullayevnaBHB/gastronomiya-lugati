import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { Outlet } from 'react-router-dom';
import { useLayout } from '../context/LayoutContext';

const Layout = () => {
  const { isCompact } = useLayout(); // ⬅️ Qo‘shish kerak

  return (
    <div className={`flex w-full h-screen bg-gray-100 ${isCompact ? 'flex-row-reverse' : ''}`}>
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 p-4 overflow-y-auto bg-white">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
