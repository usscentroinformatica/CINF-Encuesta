import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ConfigProvider } from './contexts/ConfigContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { AdminRoute } from './components/auth/AdminRoute';
import LoginPage from './pages/LoginPage';
import EncuestaPage from './pages/EncuestaPage';
import GraciasPage from './pages/GraciasPage';
import DashboardAdmin from './admin/pages/DashboardAdmin';
import './index.css';

function App() {
  return (
    <ConfigProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <Routes>
              <Route path="/" element={<Navigate to="/login" />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/encuesta" element={<ProtectedRoute><EncuestaPage /></ProtectedRoute>} />
              <Route path="/gracias" element={<ProtectedRoute><GraciasPage /></ProtectedRoute>} />
              <Route path="/admin/*" element={<AdminRoute><DashboardAdmin /></AdminRoute>} />
            </Routes>
            <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
          </div>
        </Router>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;