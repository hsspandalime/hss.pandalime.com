import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login'; // Import Login
import AdminDashboard from './pages/AdminDashboard';

import SubjectPage from './pages/SubjectPage';
import WatchPage from './pages/WatchPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LandingPage />} />
          <Route path="login" element={<Login />} />
          <Route path="secret-admin" element={<AdminDashboard />} />
          
          {/* NEW ROUTES */}
          <Route path="subject/:id" element={<SubjectPage />} />
          <Route path="watch/:chapterId" element={<WatchPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;