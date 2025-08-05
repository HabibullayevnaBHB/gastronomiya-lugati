// App.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/Layout';
import WordsTable from './components/WordsTable';
import Dictionary from './components/pages/Dictionary';
import Sections from './components/pages/Sections';
import Categories from './components/pages/Categories'; 
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/pages/Login';

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/words" replace />} />
        <Route path="dictionary" element={<Dictionary />} />
        <Route path="sections" element={<Sections />} />
        <Route path="categories" element={<Categories />} />
        <Route path="words" element={<WordsTable />} />
      </Route>
    </Routes>
  );
}
