import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  LogOut, Home, Settings, FileText, Edit3, Palette, 
  FileSpreadsheet, Copy 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// 👈 MENÚ LIMPIO - SOLO OPCIONES ÚTILES
const menuItems = [
  { id: 'general', label: '⚙️ Configuración General', icon: Settings },
  { id: 'plantillas', label: '📄 Gestión de Plantillas', icon: FileText },
  { id: 'preguntas', label: '✏️ Editor de Preguntas', icon: Edit3 },
  { id: 'colores', label: '🎨 Personalización Visual', icon: Palette },
  { id: 'crearHoja', label: '📊 Crear Hoja de Cálculo', icon: FileSpreadsheet },
  { id: 'copia', label: '📋 Copiar Plantilla', icon: Copy },
];

const SidebarAdmin = ({ seccionActiva, onSeccionChange }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="w-64 bg-white shadow-lg min-h-screen p-4 flex flex-col">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-primary-600">Admin Panel</h2>
        <p className="text-sm text-gray-500">Gestión de encuestas</p>
      </div>
      
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSeccionChange(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all text-sm font-medium
                ${seccionActiva === item.id 
                  ? 'bg-primary-50 text-primary-600 shadow-sm' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="border-t border-gray-200 pt-4 mt-4">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors text-sm font-medium"
        >
          <Home className="w-5 h-5" />
          <span>Ir al inicio</span>
        </button>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
        >
          <LogOut className="w-5 h-5" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </div>
  );
};

export default SidebarAdmin;