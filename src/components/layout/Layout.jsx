import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
  const { estudiante, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-primary-600 rounded-lg p-2"><User className="w-5 h-5 text-white" /></div>
              <div><h1 className="text-xl font-bold text-gray-900">Encuesta Estudiantil</h1>{estudiante && <p className="text-sm text-gray-600">{estudiante.nombre}</p>}</div>
            </div>
            {estudiante && <button onClick={handleLogout} className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"><LogOut className="w-4 h-4 mr-2" /> Cerrar sesión</button>}
          </div>
        </div>
      </header>
      <main className="py-8">{children}</main>
      <footer className="bg-white border-t border-gray-200 mt-auto"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4"><p className="text-center text-sm text-gray-500">© 2024 Sistema de Encuesta de Evaluación Docente</p></div></footer>
    </div>
  );
};

export default Layout;