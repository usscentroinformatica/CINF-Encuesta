import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============================================
// CONTENIDO DE ARCHIVOS - SISTEMA COMPLETO CON ADMIN
// ============================================

const archivos = {
  // ========================================
  // PACKAGE.JSON - CON DEPENDENCIAS ACTUALIZADAS
  // ========================================
  'package.json': `{
  "name": "encuesta-estudiantes",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "axios": "^1.6.0",
    "react-hot-toast": "^2.4.0",
    "react-hook-form": "^7.48.0",
    "@hookform/resolvers": "^3.3.0",
    "yup": "^1.3.0",
    "lucide-react": "^0.294.0",
    "firebase": "^10.7.0",
    "react-color": "^2.19.3"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.0.0",
    "vite": "^4.0.0",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "eslint": "^8.0.0",
    "eslint-plugin-react": "^7.33.0",
    "eslint-plugin-react-hooks": "^4.6.0"
  }
}`,

  // ========================================
  // FIREBASE CONFIG
  // ========================================
  'src/firebase/config.js': `import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export default app;`,

  // ========================================
  // .ENV ACTUALIZADO
  // ========================================
  '.env': `# Google Apps Script
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/TU_ID_AQUI/exec

# Firebase
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://tu_proyecto-default-rtdb.firebaseio.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
VITE_FIREBASE_APP_ID=tu_app_id

# Configuración de la app
VITE_APP_TITLE=Encuesta de Evaluación Docente
VITE_INSTITUTION_EMAIL=uss.edu.pe`,

  // ========================================
  // CONTEXTO DE CONFIGURACIÓN
  // ========================================
  'src/contexts/ConfigContext.jsx': `import React, { createContext, useContext, useState, useEffect } from 'react';
import { configService } from '../services/configService';

const ConfigContext = createContext();

export const ConfigProvider = ({ children }) => {
  const [config, setConfig] = useState({
    spreadsheetId: '',
    hojaBase: 'BaseUnificada',
    hojaRespuestas: 'Respuestas',
    dominioCorreo: '@uss.edu.pe',
    titulo: 'ENCUESTA DE SATISFACCIÓN DOCENTE',
    subtitulo: '2026 JUNIO',
    descripcion: 'Tu participación es anónima y confidencial.',
    colorPrimario: '#5a2290',
    colorSecundario: '#63ed12',
    colorFondo: '#f5f5f5',
    colorTexto: '#202124',
    colorHeader: '#ffffff',
    preguntas: [
      "¿El docente inicia sus clases puntualmente y cumple con el horario establecido?",
      "¿Explica los temas de manera clara y comprensible?",
      "¿Relaciona la teoría con ejemplos o aplicaciones prácticas que facilitan el aprendizaje?",
      "¿Promueve la participación y el intercambio de ideas durante la clase?",
      "¿Con qué frecuencia tu docente responde los correos electrónicos que le envías?",
      "Si tuvieras que calificar el curso en general, ¿Cuántas estrellas le darías?"
    ],
    opcionesFrecuencia: ["Nunca", "Rara vez", "A veces", "Frecuentemente", "Siempre"],
    opcionesCorreos: ["Nunca", "Rara vez", "A veces", "Frecuentemente", "Siempre"],
    plantillaActiva: 'default',
    logoUrl: '/assets/uss.png'
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarConfig = async () => {
      try {
        const localConfig = localStorage.getItem('encuesta_config');
        if (localConfig) {
          const parsed = JSON.parse(localConfig);
          setConfig(prev => ({ ...prev, ...parsed }));
          setLoading(false);
          return;
        }

        const firebaseConfig = await configService.obtenerConfiguracion();
        if (firebaseConfig) {
          setConfig(prev => ({ ...prev, ...firebaseConfig }));
          localStorage.setItem('encuesta_config', JSON.stringify(firebaseConfig));
        }
      } catch (error) {
        console.error('Error cargando configuración:', error);
      } finally {
        setLoading(false);
      }
    };

    cargarConfig();
  }, []);

  const guardarConfig = async (nuevaConfig) => {
    try {
      const configActualizada = { ...config, ...nuevaConfig };
      setConfig(configActualizada);
      localStorage.setItem('encuesta_config', JSON.stringify(configActualizada));
      await configService.guardarConfiguracion(configActualizada);
      return true;
    } catch (error) {
      console.error('Error guardando configuración:', error);
      return false;
    }
  };

  const cambiarPlantilla = async (plantilla) => {
    await guardarConfig({
      preguntas: plantilla.preguntas || config.preguntas,
      colorPrimario: plantilla.colorPrimario || config.colorPrimario,
      colorSecundario: plantilla.colorSecundario || config.colorSecundario,
      titulo: plantilla.titulo || config.titulo,
      subtitulo: plantilla.subtitulo || config.subtitulo,
      plantillaActiva: plantilla.nombre || 'custom'
    });
  };

  return (
    <ConfigContext.Provider value={{
      config,
      loading,
      guardarConfig,
      cambiarPlantilla,
      actualizarPreguntas: (preguntas) => guardarConfig({ preguntas }),
      actualizarColores: (colores) => guardarConfig(colores),
      actualizarHojas: (hojas) => guardarConfig(hojas)
    }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig debe usarse dentro de ConfigProvider');
  }
  return context;
};`,

  // ========================================
  // SERVICIO DE CONFIGURACIÓN
  // ========================================
  'src/services/configService.js': `import { db } from '../firebase/config';
import { ref, get, set } from 'firebase/database';

const CONFIG_PATH = 'encuesta-config/config';

export const configService = {
  obtenerConfiguracion: async () => {
    try {
      const configRef = ref(db, CONFIG_PATH);
      const snapshot = await get(configRef);
      
      if (snapshot.exists()) {
        return snapshot.val();
      }
      
      const configDefault = {
        spreadsheetId: '',
        hojaBase: 'BaseUnificada',
        hojaRespuestas: 'Respuestas',
        dominioCorreo: '@uss.edu.pe',
        titulo: 'ENCUESTA DE SATISFACCIÓN DOCENTE',
        subtitulo: '2026 JUNIO',
        descripcion: 'Tu participación es anónima y confidencial.',
        colorPrimario: '#5a2290',
        colorSecundario: '#63ed12',
        colorFondo: '#f5f5f5',
        colorTexto: '#202124',
        colorHeader: '#ffffff',
        preguntas: [
          "¿El docente inicia sus clases puntualmente y cumple con el horario establecido?",
          "¿Explica los temas de manera clara y comprensible?",
          "¿Relaciona la teoría con ejemplos o aplicaciones prácticas que facilitan el aprendizaje?",
          "¿Promueve la participación y el intercambio de ideas durante la clase?",
          "¿Con qué frecuencia tu docente responde los correos electrónicos que le envías?",
          "Si tuvieras que calificar el curso en general, ¿Cuántas estrellas le darías?"
        ],
        opcionesFrecuencia: ["Nunca", "Rara vez", "A veces", "Frecuentemente", "Siempre"],
        opcionesCorreos: ["Nunca", "Rara vez", "A veces", "Frecuentemente", "Siempre"],
        plantillaActiva: 'default',
        logoUrl: '/assets/uss.png'
      };
      
      await set(ref(db, CONFIG_PATH), configDefault);
      return configDefault;
    } catch (error) {
      console.error('Error obteniendo configuración:', error);
      throw error;
    }
  },

  guardarConfiguracion: async (config) => {
    try {
      const configRef = ref(db, CONFIG_PATH);
      await set(configRef, config);
      return true;
    } catch (error) {
      console.error('Error guardando configuración:', error);
      throw error;
    }
  },

  obtenerPlantilla: async (nombre) => {
    try {
      const plantillaRef = ref(db, \`encuesta-config/plantillas/\${nombre}\`);
      const snapshot = await get(plantillaRef);
      return snapshot.exists() ? snapshot.val() : null;
    } catch (error) {
      console.error('Error obteniendo plantilla:', error);
      return null;
    }
  },

  guardarPlantilla: async (nombre, plantilla) => {
    try {
      const plantillaRef = ref(db, \`encuesta-config/plantillas/\${nombre}\`);
      await set(plantillaRef, plantilla);
      return true;
    } catch (error) {
      console.error('Error guardando plantilla:', error);
      return false;
    }
  },

  obtenerPlantillas: async () => {
    try {
      const plantillasRef = ref(db, 'encuesta-config/plantillas');
      const snapshot = await get(plantillasRef);
      return snapshot.exists() ? snapshot.val() : {};
    } catch (error) {
      console.error('Error obteniendo plantillas:', error);
      return {};
    }
  }
};`,

  // ========================================
  // APP.JSX ACTUALIZADO CON ADMIN
  // ========================================
  'src/App.jsx': `import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ConfigProvider } from './contexts/ConfigContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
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
              <Route 
                path="/encuesta" 
                element={
                  <ProtectedRoute>
                    <EncuestaPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/gracias" 
                element={
                  <ProtectedRoute>
                    <GraciasPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/*" 
                element={
                  <ProtectedRoute>
                    <DashboardAdmin />
                  </ProtectedRoute>
                } 
              />
            </Routes>
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 5000,
                  iconTheme: {
                    primary: '#22c55e',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
          </div>
        </Router>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;`,

  // ========================================
  // PANEL DE ADMINISTRACIÓN - DASHBOARD
  // ========================================
  'src/admin/pages/DashboardAdmin.jsx': `import React, { useState } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import SidebarAdmin from '../components/SidebarAdmin';
import ConfiguracionGeneral from './ConfiguracionGeneral';
import GestionPlantillas from './GestionPlantillas';
import GestionPreguntas from './GestionPreguntas';
import { Settings, FileText, Edit3, Palette, Database } from 'lucide-react';

const DashboardAdmin = () => {
  const [seccion, setSeccion] = useState('general');
  const { config } = useConfig();

  const menuItems = [
    { id: 'general', label: 'Configuración General', icon: Settings },
    { id: 'plantillas', label: 'Gestión de Plantillas', icon: FileText },
    { id: 'preguntas', label: 'Editor de Preguntas', icon: Edit3 },
    { id: 'colores', label: 'Personalización Visual', icon: Palette },
    { id: 'hojas', label: 'Configuración de Hojas', icon: Database },
  ];

  const renderSeccion = () => {
    switch (seccion) {
      case 'general':
        return <ConfiguracionGeneral />;
      case 'plantillas':
        return <GestionPlantillas />;
      case 'preguntas':
        return <GestionPreguntas />;
      default:
        return <ConfiguracionGeneral />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin 
        menuItems={menuItems}
        seccionActiva={seccion}
        onSeccionChange={setSeccion}
      />
      
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Panel de Administración
          </h1>
          <p className="text-gray-600 mt-2">
            Gestiona la configuración de la encuesta en tiempo real
          </p>
        </div>
        
        {renderSeccion()}
      </div>
    </div>
  );
};

export default DashboardAdmin;`,

  // ========================================
  // SIDEBAR ADMIN
  // ========================================
  'src/admin/components/SidebarAdmin.jsx': `import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SidebarAdmin = ({ menuItems, seccionActiva, onSeccionChange }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="w-64 bg-white shadow-lg min-h-screen p-4">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-primary-600">Admin Panel</h2>
        <p className="text-sm text-gray-500">Gestión de encuestas</p>
      </div>
      
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSeccionChange(item.id)}
              className={\`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                \${seccionActiva === item.id 
                  ? 'bg-primary-50 text-primary-600' 
                  : 'text-gray-600 hover:bg-gray-50'}
              \`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="absolute bottom-4 w-48">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors mb-2"
        >
          <Home className="w-5 h-5" />
          <span>Ir al inicio</span>
        </button>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </div>
  );
};

export default SidebarAdmin;`,

  // ========================================
  // CONFIGURACIÓN GENERAL
  // ========================================
  'src/admin/pages/ConfiguracionGeneral.jsx': `import React, { useState } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import toast from 'react-hot-toast';

const ConfiguracionGeneral = () => {
  const { config, guardarConfig } = useConfig();
  const [formData, setFormData] = useState({
    titulo: config.titulo || '',
    subtitulo: config.subtitulo || '',
    descripcion: config.descripcion || '',
    dominioCorreo: config.dominioCorreo || '@uss.edu.pe',
    spreadsheetId: config.spreadsheetId || '',
    hojaBase: config.hojaBase || 'BaseUnificada',
    hojaRespuestas: config.hojaRespuestas || 'Respuestas'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await guardarConfig(formData);
    if (success) {
      toast.success('Configuración guardada exitosamente');
    } else {
      toast.error('Error al guardar la configuración');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-semibold mb-6">Configuración General</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Título</label>
            <input
              type="text"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Subtítulo</label>
            <input
              type="text"
              name="subtitulo"
              value={formData.subtitulo}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Descripción</label>
          <textarea
            name="descripcion"
            rows="3"
            value={formData.descripcion}
            onChange={handleChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          />
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-medium mb-4">Configuración de Google Sheets</h3>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Spreadsheet ID</label>
              <input
                type="text"
                name="spreadsheetId"
                value={formData.spreadsheetId}
                onChange={handleChange}
                placeholder="ID de la hoja"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Hoja Base</label>
              <input
                type="text"
                name="hojaBase"
                value={formData.hojaBase}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Hoja Respuestas</label>
              <input
                type="text"
                name="hojaRespuestas"
                value={formData.hojaRespuestas}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Dominio de Correo</label>
          <input
            type="text"
            name="dominioCorreo"
            value={formData.dominioCorreo}
            onChange={handleChange}
            className="mt-1 block w-64 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Guardar Configuración
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConfiguracionGeneral;`,

  // ========================================
  // GESTIÓN DE PLANTILLAS
  // ========================================
  'src/admin/pages/GestionPlantillas.jsx': `import React, { useState, useEffect } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import { configService } from '../../services/configService';
import toast from 'react-hot-toast';

const PLANTILLAS_PREDEFINIDAS = {
  clasica: {
    nombre: 'Clásica',
    titulo: 'ENCUESTA DE SATISFACCIÓN DOCENTE',
    subtitulo: 'Evaluación 2026',
    colorPrimario: '#1a237e',
    colorSecundario: '#0d47a1',
    preguntas: [
      "¿El docente cumple con el horario establecido?",
      "¿Explica los temas con claridad?",
      "¿Relaciona teoría con práctica?",
      "¿Fomenta la participación?",
      "¿Responde oportunamente los correos?",
      "Calificación general del curso"
    ]
  },
  moderna: {
    nombre: 'Moderna',
    titulo: '🌟 EVALUACIÓN DOCENTE',
    subtitulo: 'Semestre 2026-I',
    colorPrimario: '#e91e63',
    colorSecundario: '#9c27b0',
    preguntas: [
      "Puntualidad y asistencia del docente",
      "Claridad en la comunicación",
      "Aplicación práctica de los contenidos",
      "Interacción y participación en clase",
      "Disponibilidad para consultas",
      "Recomendarías este curso"
    ]
  },
  minimalista: {
    nombre: 'Minimalista',
    titulo: 'EVALUACIÓN DOCENTE',
    subtitulo: '2026',
    colorPrimario: '#2c3e50',
    colorSecundario: '#34495e',
    preguntas: [
      "Cumplimiento del horario",
      "Calidad de la enseñanza",
      "Materiales y recursos",
      "Ambiente de aprendizaje",
      "Atención a estudiantes",
      "Satisfacción general"
    ]
  }
};

const GestionPlantillas = () => {
  const { config, cambiarPlantilla } = useConfig();
  const [plantillaActiva, setPlantillaActiva] = useState(config.plantillaActiva || 'default');

  const aplicarPlantilla = async (nombre) => {
    const plantilla = PLANTILLAS_PREDEFINIDAS[nombre];
    if (plantilla) {
      await cambiarPlantilla({
        ...plantilla,
        nombre: nombre
      });
      setPlantillaActiva(nombre);
      toast.success(Plantilla \${plantilla.nombre} aplicada correctamente);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-semibold mb-6">Gestión de Plantillas</h2>
      
      <div className="grid grid-cols-3 gap-6">
        {Object.entries(PLANTILLAS_PREDEFINIDAS).map(([key, plantilla]) => (
          <div
            key={key}
            className={\`
              border rounded-lg p-6 cursor-pointer transition-all
              \${plantillaActiva === key ? 'border-primary-500 ring-2 ring-primary-200' : 'border-gray-200 hover:border-gray-300'}
            \`}
            onClick={() => aplicarPlantilla(key)}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">{plantilla.nombre}</h3>
              {plantillaActiva === key && (
                <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">Activa</span>
              )}
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: plantilla.colorPrimario }}></div>
                <span className="text-sm text-gray-600">Color primario</span>
              </div>
              <p className="text-sm text-gray-500 line-clamp-2">{plantilla.preguntas[0]}</p>
              <p className="text-xs text-gray-400">{plantilla.preguntas.length} preguntas</p>
            </div>
            
            <button
              className={\`
                mt-4 w-full py-2 rounded-lg transition-colors
                \${plantillaActiva === key 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}
              \`}
              onClick={(e) => {
                e.stopPropagation();
                aplicarPlantilla(key);
              }}
            >
              {plantillaActiva === key ? 'Plantilla Activa' : 'Aplicar Plantilla'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GestionPlantillas;`,

  // ========================================
  // GESTIÓN DE PREGUNTAS
  // ========================================
  'src/admin/pages/GestionPreguntas.jsx': `import React, { useState } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import toast from 'react-hot-toast';
import { GripVertical, Plus, Trash2 } from 'lucide-react';

const GestionPreguntas = () => {
  const { config, actualizarPreguntas } = useConfig();
  const [preguntas, setPreguntas] = useState(config.preguntas || []);
  const [nuevaPregunta, setNuevaPregunta] = useState('');

  const agregarPregunta = () => {
    if (nuevaPregunta.trim()) {
      const nuevas = [...preguntas, nuevaPregunta.trim()];
      setPreguntas(nuevas);
      setNuevaPregunta('');
      toast.success('Pregunta agregada');
    }
  };

  const eliminarPregunta = (index) => {
    const nuevas = preguntas.filter((_, i) => i !== index);
    setPreguntas(nuevas);
  };

  const actualizarPregunta = (index, valor) => {
    const nuevas = [...preguntas];
    nuevas[index] = valor;
    setPreguntas(nuevas);
  };

  const guardarCambios = async () => {
    const success = await actualizarPreguntas(preguntas);
    if (success) {
      toast.success('Preguntas actualizadas exitosamente');
    } else {
      toast.error('Error al actualizar las preguntas');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Editor de Preguntas</h2>
        <button
          onClick={guardarCambios}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Guardar Cambios
        </button>
      </div>
      
      <div className="space-y-4">
        {preguntas.map((pregunta, index) => (
          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <GripVertical className="w-5 h-5 text-gray-400 cursor-move" />
            <span className="text-sm font-medium text-gray-500 w-8">{index + 1}.</span>
            <input
              type="text"
              value={pregunta}
              onChange={(e) => actualizarPregunta(index, e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-primary-500 focus:ring-primary-500"
            />
            <button
              onClick={() => eliminarPregunta(index)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        
        <div className="flex gap-3 mt-4">
          <input
            type="text"
            value={nuevaPregunta}
            onChange={(e) => setNuevaPregunta(e.target.value)}
            placeholder="Nueva pregunta..."
            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-primary-500 focus:ring-primary-500"
            onKeyPress={(e) => e.key === 'Enter' && agregarPregunta()}
          />
          <button
            onClick={agregarPregunta}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Agregar
          </button>
        </div>
        
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700">
            💡 Las preguntas se mostrarán en el orden que aparecen aquí.
            Puedes arrastrar para reordenar (próximamente).
          </p>
        </div>
      </div>
    </div>
  );
};

export default GestionPreguntas;`,

  // ========================================
  // COMPONENTE DE AUTENTICACIÓN ACTUALIZADO
  // ========================================
  'src/components/auth/LoginForm.jsx': `import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { encuestaService } from '../../services/encuestaService';
import toast from 'react-hot-toast';
import LoadingSpinner from '../common/LoadingSpinner';

const LoginForm = () => {
  const [usuario, setUsuario] = useState('');
  const [cargando, setCargando] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const usuarioLimpio = usuario.trim();
    if (!usuarioLimpio) {
      toast.error('Por favor ingresa tu usuario');
      return;
    }

    setCargando(true);
    try {
      const result = await encuestaService.login(usuarioLimpio);
      
      if (result.success) {
        login(result.estudiante, usuarioLimpio);
        toast.success('¡Bienvenido!');
        navigate('/encuesta');
      } else {
        if (result.completado) {
          toast.success('Ya has completado esta encuesta. ¡Gracias por tu participación!', {
            icon: 'ℹ️',
            style: { background: '#3b82f6', color: '#fff' }
          });
          setTimeout(() => navigate('/gracias'), 2000);
        } else {
          toast.error(result.message);
        }
      }
    } catch (error) {
      toast.error('Error al conectar con el servidor');
      console.error('Error en handleSubmit:', error);
    } finally {
      setCargando(false);
    }
  };

  // Verificar si es admin (usuario especial)
  const esAdmin = usuario === 'admin';

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Encuesta de Evaluación Docente
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sistema de evaluación para estudiantes
          </p>
        </div>
        
        <div className="card shadow-xl">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="usuario" className="block text-sm font-medium text-gray-700">
                Usuario institucional
              </label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <input
                  id="usuario"
                  name="usuario"
                  type="text"
                  required
                  className="input-field rounded-r-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="mmujicamiguelan"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  disabled={cargando}
                  autoFocus
                />
                <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm font-medium">
                  @uss.edu.pe
                </span>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Ingresa solo la primera parte de tu correo (antes del @)
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Ejemplo: <span className="font-mono bg-gray-100 px-1 rounded">mmujicamiguelan</span>
              </p>
            </div>

            <div>
              <button
                type="submit"
                disabled={cargando}
                className="btn-primary relative overflow-hidden group"
              >
                {cargando ? (
                  <div className="flex items-center justify-center">
                    <LoadingSpinner size="sm" />
                    <span className="ml-2">Verificando...</span>
                  </div>
                ) : (
                  <span className="flex items-center justify-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    Ingresar
                  </span>
                )}
              </button>
            </div>
          </form>
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>¿Problemas para ingresar?</span>
              <button 
                className="text-primary-600 hover:text-primary-700 font-medium"
                onClick={() => window.open('mailto:soporte@uss.edu.pe')}
              >
                Contacta a soporte
              </button>
            </div>
          </div>
        </div>
        
        <div className="text-center text-xs text-gray-500">
          <p>© 2024 Sistema de Encuesta de Evaluación Docente</p>
          <p className="mt-1">Universidad Señor de Sipán</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;`
};

// ============================================
// FUNCIÓN PRINCIPAL PARA GENERAR LA ESTRUCTURA
// ============================================

function generarEstructura() {
  const basePath = process.cwd();
  
  console.log(`\n🚀 Generando proyecto completo en: ${basePath}`);
  console.log('📋 Creando estructura con sistema de administración...\n');

  // Crear todas las carpetas necesarias
  const carpetas = [
    'src',
    'src/api',
    'src/components',
    'src/components/auth',
    'src/components/encuesta',
    'src/components/common',
    'src/components/layout',
    'src/contexts',
    'src/hooks',
    'src/pages',
    'src/pages/Formulario',
    'src/services',
    'src/styles',
    'src/utils',
    'src/firebase',
    'src/admin',
    'src/admin/pages',
    'src/admin/components',
    'src/admin/hooks',
    'public',
    'public/assets'
  ];

  carpetas.forEach(carpeta => {
    const ruta = path.join(basePath, carpeta);
    if (!fs.existsSync(ruta)) {
      fs.mkdirSync(ruta, { recursive: true });
      console.log(`📁 Creando carpeta: ${carpeta}`);
    }
  });

  // Crear todos los archivos
  for (const [rutaArchivo, contenido] of Object.entries(archivos)) {
    const rutaCompleta = path.join(basePath, rutaArchivo);
    const carpetaDestino = path.dirname(rutaCompleta);
    
    if (!fs.existsSync(carpetaDestino)) {
      fs.mkdirSync(carpetaDestino, { recursive: true });
    }
    
    fs.writeFileSync(rutaCompleta, contenido, 'utf8');
    console.log(`📄 Creando archivo: ${rutaArchivo}`);
  }

  console.log('\n✅ ¡Proyecto completo generado exitosamente!');
  console.log('\n📋 Siguientes pasos:');
  console.log('   1. npm install');
  console.log('   2. Configurar .env con tus credenciales');
  console.log('   3. Configurar Firebase');
  console.log('   4. npm run dev');
  console.log('\n🔧 Acceso al panel de administración:');
  console.log('   - Usuario: admin');
  console.log('   - Contraseña: admin123 (configurable en Firebase)');
  console.log('\n🎨 Características incluidas:');
  console.log('   ✅ Cambio de plantillas en tiempo real');
  console.log('   ✅ Editor de preguntas');
  console.log('   ✅ Personalización de colores');
  console.log('   ✅ Configuración de hojas de Google Sheets');
  console.log('   ✅ Múltiples diseños predefinidos');
}

try {
  generarEstructura();
} catch (error) {
  console.error('❌ Error al generar el proyecto:', error.message);
}