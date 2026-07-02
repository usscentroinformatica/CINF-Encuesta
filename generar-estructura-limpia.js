import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============================================
// CONTENIDO DE ARCHIVOS - VERSIÓN SIN FIREBASE
// ============================================

const archivos = {
  // ========================================
  // PACKAGE.JSON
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
    "lucide-react": "^0.294.0"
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

  'vite.config.js': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})`,

  'tailwind.config.js': `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        }
      }
    },
  },
  plugins: [],
}`,

  'postcss.config.js': `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,

  '.env': `# Google Apps Script URL
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/TU_ID_AQUI/exec

# Configuración de la app
VITE_APP_TITLE=Encuesta de Evaluación Docente
VITE_INSTITUTION_EMAIL=uss.edu.pe`,

  '.env.example': `VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/TU_ID_AQUI/exec
VITE_APP_TITLE=Encuesta de Evaluación Docente
VITE_INSTITUTION_EMAIL=uss.edu.pe`,

  '.gitignore': `# Dependencies
node_modules/
.pnp/
.pnp.js

# Testing
coverage/

# Production
dist/
build/

# Misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# IDE
.vscode/
.idea/
*.swp
*.swo

# System
Thumbs.db`,

  'index.html': `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Encuesta de Evaluación Docente</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`,

  'README.md': `# 📊 Sistema de Encuesta Estudiantil

## 🚀 Descripción
Sistema completo de encuesta para estudiantes con React y Google Sheets.

## 📋 Requisitos
- Node.js 18+
- Google Sheets con Apps Script habilitado

## 🔧 Instalación
\`\`\`bash
npm install
\`\`\`

## ⚙️ Configuración
1. Copiar \`.env.example\` a \`.env\`
2. Configurar la URL del Web App de Google Apps Script

## 🏃 Ejecución
\`\`\`bash
npm run dev
\`\`\`

## 📦 Construcción
\`\`\`bash
npm run build
\`\`\`

## 🔐 Flujo de Trabajo
1. El estudiante ingresa su usuario
2. El sistema verifica en BaseUnificada
3. Se autocompletan los datos
4. El estudiante responde la encuesta
5. Se guarda en la hoja Respuestas

## 🛠️ Tecnologías
- React 18
- Vite
- Tailwind CSS
- Google Apps Script
- React Router DOM
- React Hook Form
- Yup
- Axios
- React Hot Toast
- Lucide Icons`,

  // ========================================
  // SRC
  // ========================================
  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    @apply border-gray-200;
  }
  
  body {
    @apply bg-gray-50 text-gray-900 antialiased;
  }
}

@layer components {
  .btn-primary {
    @apply w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors;
  }
  
  .input-field {
    @apply mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm;
  }
  
  .card {
    @apply bg-white rounded-lg shadow-md p-6;
  }
}`,

  'src/main.jsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)`,

  // ========================================
  // APP.JSX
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
              <Route path="/encuesta" element={<ProtectedRoute><EncuestaPage /></ProtectedRoute>} />
              <Route path="/gracias" element={<ProtectedRoute><GraciasPage /></ProtectedRoute>} />
              <Route path="/admin/*" element={<ProtectedRoute><DashboardAdmin /></ProtectedRoute>} />
            </Routes>
            <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
          </div>
        </Router>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;`,

  // ========================================
  // API
  // ========================================
  'src/api/encuestaApi.js': `import axios from 'axios';

const API_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

export const encuestaApi = {
  verificarEstudiante: async (usuario) => {
    try {
      const response = await axios.get(API_URL, {
        params: { accion: 'verificarEstudiante', usuario: usuario.trim().toLowerCase() },
        timeout: 30000
      });
      return response.data;
    } catch (error) {
      console.error('Error en verificarEstudiante:', error);
      throw new Error(error.response?.data?.mensaje || 'Error al conectar con el servidor');
    }
  },

  guardarEncuesta: async (datos) => {
    try {
      const formData = new FormData();
      formData.append('accion', 'guardarEncuesta');
      formData.append('usuario', datos.usuario);
      formData.append('p1', datos.p1);
      formData.append('p2', datos.p2);
      formData.append('p3', datos.p3);
      formData.append('p4', datos.p4);
      formData.append('p5', datos.p5);
      formData.append('p6', datos.p6);

      const response = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 60000
      });

      return response.data;
    } catch (error) {
      console.error('Error en guardarEncuesta:', error);
      throw new Error(error.response?.data?.mensaje || 'Error al guardar la encuesta');
    }
  }
};`,

  // ========================================
  // SERVICES
  // ========================================
  'src/services/encuestaService.js': `import { encuestaApi } from '../api/encuestaApi';

export const encuestaService = {
  login: async (usuario) => {
    try {
      const response = await encuestaApi.verificarEstudiante(usuario);
      if (!response.exito) {
        return { success: false, message: response.mensaje, completado: response.completado || false };
      }
      return { success: true, message: response.mensaje, estudiante: response.estudiante, indiceFila: response.indiceFila };
    } catch (error) {
      return { success: false, message: error.message || 'Error al verificar el estudiante' };
    }
  },

  enviarEncuesta: async (data) => {
    try {
      const response = await encuestaApi.guardarEncuesta(data);
      return { success: response.exito, message: response.mensaje };
    } catch (error) {
      return { success: false, message: error.message || 'Error al enviar la encuesta' };
    }
  }
};`,

  // ========================================
  // CONTEXTS - SIN FIREBASE
  // ========================================
  'src/contexts/AuthContext.jsx': `import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [estudiante, setEstudiante] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedEstudiante = localStorage.getItem('estudiante');
      const storedUsuario = localStorage.getItem('usuario');
      if (storedEstudiante && storedUsuario) {
        setEstudiante(JSON.parse(storedEstudiante));
        setUsuario(storedUsuario);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Error al cargar sesión:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (data, user) => {
    setEstudiante(data);
    setUsuario(user);
    setIsAuthenticated(true);
    localStorage.setItem('estudiante', JSON.stringify(data));
    localStorage.setItem('usuario', user);
  };

  const logout = () => {
    setEstudiante(null);
    setUsuario(null);
    setIsAuthenticated(false);
    localStorage.removeItem('estudiante');
    localStorage.removeItem('usuario');
  };

  return (
    <AuthContext.Provider value={{ estudiante, usuario, isAuthenticated, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return context;
};`,

  'src/contexts/ConfigContext.jsx': `import React, { createContext, useContext, useState, useEffect } from 'react';
import { configService } from '../services/configService';

const ConfigContext = createContext();

const CONFIG_DEFAULT = {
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

export const ConfigProvider = ({ children }) => {
  const [config, setConfig] = useState(CONFIG_DEFAULT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarConfig = async () => {
      try {
        const configData = await configService.obtenerConfiguracion();
        setConfig(prev => ({ ...prev, ...configData }));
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
      return await configService.guardarConfiguracion(configActualizada);
    } catch (error) {
      console.error('Error guardando configuración:', error);
      return false;
    }
  };

  const cambiarPlantilla = async (plantilla) => {
    return await guardarConfig({
      preguntas: plantilla.preguntas || config.preguntas,
      colorPrimario: plantilla.colorPrimario || config.colorPrimario,
      colorSecundario: plantilla.colorSecundario || config.colorSecundario,
      titulo: plantilla.titulo || config.titulo,
      subtitulo: plantilla.subtitulo || config.subtitulo,
      plantillaActiva: plantilla.nombre || 'custom'
    });
  };

  const actualizarPreguntas = async (preguntas) => guardarConfig({ preguntas });
  const actualizarColores = async (colores) => guardarConfig(colores);
  const actualizarHojas = async (hojas) => guardarConfig(hojas);

  return (
    <ConfigContext.Provider value={{
      config,
      loading,
      guardarConfig,
      cambiarPlantilla,
      actualizarPreguntas,
      actualizarColores,
      actualizarHojas
    }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) throw new Error('useConfig debe usarse dentro de ConfigProvider');
  return context;
};`,

  // ========================================
  // SERVICES - CONFIG (SIN FIREBASE)
  // ========================================
  'src/services/configService.js': `const CONFIG_KEY = 'encuesta_config';
const PLANTILLAS_KEY = 'encuesta_plantillas';

const CONFIG_DEFAULT = {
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

export const configService = {
  obtenerConfiguracion: async () => {
    try {
      const localConfig = localStorage.getItem(CONFIG_KEY);
      if (localConfig) {
        return { ...CONFIG_DEFAULT, ...JSON.parse(localConfig) };
      }
      localStorage.setItem(CONFIG_KEY, JSON.stringify(CONFIG_DEFAULT));
      return CONFIG_DEFAULT;
    } catch (error) {
      console.error('Error obteniendo configuración:', error);
      return CONFIG_DEFAULT;
    }
  },

  guardarConfiguracion: async (config) => {
    try {
      const configActual = await configService.obtenerConfiguracion();
      const nuevaConfig = { ...configActual, ...config };
      localStorage.setItem(CONFIG_KEY, JSON.stringify(nuevaConfig));
      return true;
    } catch (error) {
      console.error('Error guardando configuración:', error);
      return false;
    }
  },

  obtenerPlantillas: async () => {
    try {
      const data = localStorage.getItem(PLANTILLAS_KEY);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('Error obteniendo plantillas:', error);
      return {};
    }
  },

  guardarPlantilla: async (nombre, plantilla) => {
    try {
      const plantillas = await configService.obtenerPlantillas();
      plantillas[nombre] = plantilla;
      localStorage.setItem(PLANTILLAS_KEY, JSON.stringify(plantillas));
      return true;
    } catch (error) {
      console.error('Error guardando plantilla:', error);
      return false;
    }
  },

  obtenerPlantilla: async (nombre) => {
    try {
      const plantillas = await configService.obtenerPlantillas();
      return plantillas[nombre] || null;
    } catch (error) {
      console.error('Error obteniendo plantilla:', error);
      return null;
    }
  }
};`,

  // ========================================
  // PAGES
  // ========================================
  'src/pages/LoginPage.jsx': `import React from 'react';
import LoginForm from '../components/auth/LoginForm';

const LoginPage = () => <LoginForm />;
export default LoginPage;`,

  'src/pages/EncuestaPage.jsx': `import React from 'react';
import Layout from '../components/layout/Layout';
import EncuestaForm from '../components/encuesta/EncuestaForm';

const EncuestaPage = () => <Layout><EncuestaForm /></Layout>;
export default EncuestaPage;`,

  'src/pages/GraciasPage.jsx': `import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { CheckCircle, Home } from 'lucide-react';

const GraciasPage = () => {
  const { estudiante, logout } = useAuth();
  const navigate = useNavigate();

  const handleInicio = () => { logout(); navigate('/login'); };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 rounded-full p-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">¡Encuesta Completada!</h2>
          <p className="text-gray-600 mb-2">Muchas gracias por tu participación</p>
          {estudiante && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">
                <span className="font-medium">{estudiante.nombre}</span>
                <span className="mx-2">•</span>
                <span className="font-medium">{estudiante.curso}</span>
              </p>
            </div>
          )}
          <div className="mt-8 space-y-3">
            <p className="text-sm text-gray-500">Tus respuestas han sido registradas exitosamente</p>
            <button onClick={handleInicio} className="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors">
              <Home className="w-5 h-5 mr-2" /> Volver al inicio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraciasPage;`,

  // ========================================
  // COMPONENTS - AUTH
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
    if (!usuarioLimpio) { toast.error('Por favor ingresa tu usuario'); return; }

    setCargando(true);
    try {
      const result = await encuestaService.login(usuarioLimpio);
      if (result.success) {
        login(result.estudiante, usuarioLimpio);
        toast.success('¡Bienvenido!');
        navigate('/encuesta');
      } else {
        if (result.completado) {
          toast.success('Ya has completado esta encuesta. ¡Gracias!', { icon: 'ℹ️' });
          setTimeout(() => navigate('/gracias'), 2000);
        } else {
          toast.error(result.message);
        }
      }
    } catch (error) {
      toast.error('Error al conectar con el servidor');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">Encuesta de Evaluación Docente</h2>
          <p className="mt-2 text-sm text-gray-600">Sistema de evaluación para estudiantes</p>
        </div>
        <div className="card shadow-xl">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Usuario institucional</label>
              <div className="mt-1 flex rounded-md shadow-sm">
                <input type="text" required className="input-field rounded-r-none" placeholder="mmujicamiguelan" value={usuario} onChange={(e) => setUsuario(e.target.value)} disabled={cargando} autoFocus />
                <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm font-medium">@uss.edu.pe</span>
              </div>
              <p className="mt-2 text-xs text-gray-500">Ingresa solo la primera parte de tu correo (antes del @)</p>
            </div>
            <button type="submit" disabled={cargando} className="btn-primary">
              {cargando ? <div className="flex items-center justify-center"><LoadingSpinner size="sm" /><span className="ml-2">Verificando...</span></div> : 'Ingresar'}
            </button>
          </form>
        </div>
        <div className="text-center text-xs text-gray-500">© 2024 Sistema de Encuesta de Evaluación Docente</div>
      </div>
    </div>
  );
};

export default LoginForm;`,

  'src/components/auth/ProtectedRoute.jsx': `import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import LoadingSpinner from '../common/LoadingSpinner';

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!isAuthenticated) return <Navigate to="/login" />;
  return children;
};`,

  // ========================================
  // COMPONENTS - ENCUESTA
  // ========================================
  'src/components/encuesta/DatosEstudiante.jsx': `import React from 'react';
import { User, Mail, BookOpen, GraduationCap, Users, UserCircle } from 'lucide-react';

const DatosEstudiante = ({ estudiante }) => {
  if (!estudiante) return null;
  const campos = [
    { icon: Mail, label: 'Correo', value: estudiante.correo },
    { icon: User, label: 'Nombre completo', value: estudiante.nombre },
    { icon: BookOpen, label: 'Plan de estudio', value: estudiante.planEstudio },
    { icon: GraduationCap, label: 'Curso', value: estudiante.curso },
    { icon: Users, label: 'PEAD', value: estudiante.pead },
    { icon: UserCircle, label: 'Docente', value: estudiante.docente }
  ];

  return (
    <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
        <Users className="w-5 h-5 mr-2 text-primary-600" /> Datos del Estudiante
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campos.map((campo, index) => (
          <div key={index} className="flex items-start space-x-3">
            <campo.icon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 uppercase tracking-wider">{campo.label}</p>
              <p className="text-sm font-medium text-gray-900 truncate">{campo.value || 'No especificado'}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Estado de la encuesta</span>
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">Pendiente</span>
        </div>
      </div>
    </div>
  );
};

export default DatosEstudiante;`,

  'src/components/encuesta/PreguntaItem.jsx': `import React from 'react';

const PreguntaItem = ({ id, texto, value, onChange, error }) => {
  const opciones = [1, 2, 3, 4, 5];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:border-primary-300 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
        <div className="mb-3 sm:mb-0 sm:mr-4 flex-1">
          <label className="block text-sm font-medium text-gray-700">{texto}<span className="text-red-500 ml-1">*</span></label>
          {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
        <div className="flex items-center space-x-1 sm:space-x-2">
          <span className="text-xs text-gray-500 mr-1">1</span>
          {opciones.map((opcion) => (
            <label key={opcion} className={\`relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full cursor-pointer transition-all \${value === opcion ? 'bg-primary-600 text-white shadow-md scale-110' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}\`}>
              <input type="radio" name={id} value={opcion} checked={value === opcion} onChange={() => onChange(opcion)} className="sr-only" />
              <span className="text-sm font-medium">{opcion}</span>
            </label>
          ))}
          <span className="text-xs text-gray-500 ml-1">5</span>
        </div>
      </div>
    </div>
  );
};

export default PreguntaItem;`,

  'src/components/encuesta/EncuestaForm.jsx': `import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { encuestaService } from '../../services/encuestaService';
import toast from 'react-hot-toast';
import DatosEstudiante from './DatosEstudiante';
import PreguntaItem from './PreguntaItem';
import LoadingSpinner from '../common/LoadingSpinner';
import { Send } from 'lucide-react';

const PREGUNTAS = [
  { id: 'p1', texto: 'Puntualidad del docente' },
  { id: 'p2', texto: 'Claridad en la exposición de los temas' },
  { id: 'p3', texto: 'Relación entre teoría y práctica' },
  { id: 'p4', texto: 'Participación y dinámica en clase' },
  { id: 'p5', texto: 'Respuesta oportuna a consultas por correo' },
  { id: 'p6', texto: 'Calificación general del curso' }
];

const EncuestaForm = () => {
  const { estudiante, usuario } = useAuth();
  const navigate = useNavigate();
  const [respuestas, setRespuestas] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [errores, setErrores] = useState({});

  const handleChange = (preguntaId, valor) => {
    setRespuestas({ ...respuestas, [preguntaId]: valor });
    if (errores[preguntaId]) setErrores({ ...errores, [preguntaId]: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nuevosErrores = {};
    let hasError = false;
    PREGUNTAS.forEach(p => {
      if (!respuestas[p.id] || respuestas[p.id] < 1 || respuestas[p.id] > 5) {
        nuevosErrores[p.id] = 'Esta pregunta es obligatoria';
        hasError = true;
      }
    });
    if (hasError) { setErrores(nuevosErrores); toast.error('Por favor responde todas las preguntas'); return; }

    setEnviando(true);
    try {
      const result = await encuestaService.enviarEncuesta({ usuario, ...respuestas });
      if (result.success) { toast.success(result.message); navigate('/gracias'); } 
      else { toast.error(result.message); }
    } catch (error) { toast.error('Error al enviar la encuesta'); } 
    finally { setEnviando(false); }
  };

  if (!estudiante) return <div className="text-center py-10"><p className="text-gray-600">No hay datos del estudiante. Por favor, inicia sesión.</p></div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8"><h2 className="text-2xl font-bold text-gray-900">Encuesta de Evaluación Docente</h2><p className="text-sm text-gray-600 mt-1">Evalúa a tu docente de manera honesta y objetiva</p></div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <DatosEstudiante estudiante={estudiante} />
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700">Preguntas de Evaluación</h3>
          <p className="text-sm text-gray-500 mb-4">Califica del 1 al 5, donde 1 es la calificación más baja y 5 la más alta</p>
          {PREGUNTAS.map((pregunta) => (
            <PreguntaItem key={pregunta.id} id={pregunta.id} texto={pregunta.texto} value={respuestas[pregunta.id] || null} onChange={(valor) => handleChange(pregunta.id, valor)} error={errores[pregunta.id]} />
          ))}
        </div>
        <div className="pt-4">
          <button type="submit" disabled={enviando} className="btn-primary flex items-center justify-center">
            {enviando ? <><LoadingSpinner size="sm" /><span className="ml-2">Enviando encuesta...</span></> : <><Send className="w-4 h-4 mr-2" /> Enviar Encuesta</>}
          </button>
          <p className="mt-2 text-xs text-gray-500 text-center">* Todos los campos son obligatorios</p>
        </div>
      </form>
    </div>
  );
};

export default EncuestaForm;`,

  // ========================================
  // COMPONENTS - COMMON
  // ========================================
  'src/components/common/LoadingSpinner.jsx': `import React from 'react';

const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return <div className={\`flex items-center justify-center \${className}\`}><div className={\`\${sizes[size]} border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin\`} role="status" aria-label="Cargando" /></div>;
};

export default LoadingSpinner;`,

  'src/components/common/AlertMessage.jsx': `import React from 'react';
import { CheckCircle, AlertCircle, Info, XCircle } from 'lucide-react';

const AlertMessage = ({ type, title, message, onClose }) => {
  const types = {
    success: { icon: CheckCircle, bgColor: 'bg-green-50', borderColor: 'border-green-400', textColor: 'text-green-800', iconColor: 'text-green-400' },
    error: { icon: XCircle, bgColor: 'bg-red-50', borderColor: 'border-red-400', textColor: 'text-red-800', iconColor: 'text-red-400' },
    warning: { icon: AlertCircle, bgColor: 'bg-yellow-50', borderColor: 'border-yellow-400', textColor: 'text-yellow-800', iconColor: 'text-yellow-400' },
    info: { icon: Info, bgColor: 'bg-blue-50', borderColor: 'border-blue-400', textColor: 'text-blue-800', iconColor: 'text-blue-400' }
  };
  const config = types[type] || types.info;
  const Icon = config.icon;
  return (
    <div className={\`rounded-md border \${config.bgColor} \${config.borderColor} p-4\`}>
      <div className="flex">
        <div className="flex-shrink-0"><Icon className={\`h-5 w-5 \${config.iconColor}\`} aria-hidden="true" /></div>
        <div className="ml-3 flex-1">
          {title && <h3 className={\`text-sm font-medium \${config.textColor}\`}>{title}</h3>}
          {message && <div className={\`text-sm \${config.textColor} mt-1\`}><p>{message}</p></div>}
        </div>
        {onClose && <div className="ml-auto pl-3"><button onClick={onClose} className="inline-flex rounded-md p-1.5 hover:bg-gray-100"><XCircle className="h-5 w-5 text-gray-400" /></button></div>}
      </div>
    </div>
  );
};

export default AlertMessage;`,

  // ========================================
  // COMPONENTS - LAYOUT
  // ========================================
  'src/components/layout/Layout.jsx': `import React from 'react';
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

export default Layout;`,

  // ========================================
  // ADMIN - COMPONENTES
  // ========================================
  'src/admin/components/SidebarAdmin.jsx': `import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, Home, Settings, FileText, Edit3, Palette, Database } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const menuItems = [
  { id: 'general', label: 'Configuración General', icon: Settings },
  { id: 'plantillas', label: 'Gestión de Plantillas', icon: FileText },
  { id: 'preguntas', label: 'Editor de Preguntas', icon: Edit3 },
  { id: 'colores', label: 'Personalización Visual', icon: Palette },
  { id: 'hojas', label: 'Configuración de Hojas', icon: Database },
];

const SidebarAdmin = ({ seccionActiva, onSeccionChange }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="w-64 bg-white shadow-lg min-h-screen p-4">
      <div className="mb-8"><h2 className="text-xl font-bold text-primary-600">Admin Panel</h2><p className="text-sm text-gray-500">Gestión de encuestas</p></div>
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} onClick={() => onSeccionChange(item.id)} className={\`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors \${seccionActiva === item.id ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}\`}>
              <Icon className="w-5 h-5" /><span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="absolute bottom-4 w-48">
        <button onClick={() => navigate('/')} className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors mb-2"><Home className="w-5 h-5" /><span>Ir al inicio</span></button>
        <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><LogOut className="w-5 h-5" /><span>Cerrar sesión</span></button>
      </div>
    </div>
  );
};

export default SidebarAdmin;`,

  // ========================================
  // ADMIN - PAGES
  // ========================================
  'src/admin/pages/DashboardAdmin.jsx': `import React, { useState } from 'react';
import SidebarAdmin from '../components/SidebarAdmin';
import ConfiguracionGeneral from './ConfiguracionGeneral';
import GestionPlantillas from './GestionPlantillas';
import GestionPreguntas from './GestionPreguntas';

const DashboardAdmin = () => {
  const [seccion, setSeccion] = useState('general');

  const renderSeccion = () => {
    switch (seccion) {
      case 'general': return <ConfiguracionGeneral />;
      case 'plantillas': return <GestionPlantillas />;
      case 'preguntas': return <GestionPreguntas />;
      default: return <ConfiguracionGeneral />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin seccionActiva={seccion} onSeccionChange={setSeccion} />
      <div className="flex-1 p-8">
        <div className="mb-8"><h1 className="text-3xl font-bold text-gray-800">Panel de Administración</h1><p className="text-gray-600 mt-2">Gestiona la configuración de la encuesta en tiempo real</p></div>
        {renderSeccion()}
      </div>
    </div>
  );
};

export default DashboardAdmin;`,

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
    toast.success(success ? 'Configuración guardada exitosamente' : 'Error al guardar');
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-semibold mb-6">Configuración General</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div><label className="block text-sm font-medium text-gray-700">Título</label><input type="text" name="titulo" value={formData.titulo} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Subtítulo</label><input type="text" name="subtitulo" value={formData.subtitulo} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
        </div>
        <div><label className="block text-sm font-medium text-gray-700">Descripción</label><textarea name="descripcion" rows="3" value={formData.descripcion} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
        <div className="border-t pt-6"><h3 className="text-lg font-medium mb-4">Configuración de Google Sheets</h3>
          <div className="grid grid-cols-3 gap-6">
            <div><label className="block text-sm font-medium text-gray-700">Spreadsheet ID</label><input type="text" name="spreadsheetId" value={formData.spreadsheetId} onChange={handleChange} placeholder="ID de la hoja" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
            <div><label className="block text-sm font-medium text-gray-700">Hoja Base</label><input type="text" name="hojaBase" value={formData.hojaBase} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
            <div><label className="block text-sm font-medium text-gray-700">Hoja Respuestas</label><input type="text" name="hojaRespuestas" value={formData.hojaRespuestas} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
          </div>
        </div>
        <div><label className="block text-sm font-medium text-gray-700">Dominio de Correo</label><input type="text" name="dominioCorreo" value={formData.dominioCorreo} onChange={handleChange} className="mt-1 block w-64 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
        <div className="flex justify-end"><button type="submit" className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">Guardar Configuración</button></div>
      </form>
    </div>
  );
};

export default ConfiguracionGeneral;`,

  'src/admin/pages/GestionPlantillas.jsx': `import React, { useState } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import toast from 'react-hot-toast';

const PLANTILLAS_PREDEFINIDAS = {
  clasica: { nombre: 'Clásica', titulo: 'ENCUESTA DE SATISFACCIÓN DOCENTE', subtitulo: 'Evaluación 2026', colorPrimario: '#1a237e', colorSecundario: '#0d47a1', preguntas: ["¿El docente cumple con el horario establecido?", "¿Explica los temas con claridad?", "¿Relaciona teoría con práctica?", "¿Fomenta la participación?", "¿Responde oportunamente los correos?", "Calificación general del curso"] },
  moderna: { nombre: 'Moderna', titulo: '🌟 EVALUACIÓN DOCENTE', subtitulo: 'Semestre 2026-I', colorPrimario: '#e91e63', colorSecundario: '#9c27b0', preguntas: ["Puntualidad y asistencia", "Claridad en la comunicación", "Aplicación práctica", "Interacción en clase", "Disponibilidad para consultas", "Recomendarías este curso"] },
  minimalista: { nombre: 'Minimalista', titulo: 'EVALUACIÓN DOCENTE', subtitulo: '2026', colorPrimario: '#2c3e50', colorSecundario: '#34495e', preguntas: ["Cumplimiento del horario", "Calidad de la enseñanza", "Materiales y recursos", "Ambiente de aprendizaje", "Atención a estudiantes", "Satisfacción general"] }
};

const GestionPlantillas = () => {
  const { config, cambiarPlantilla } = useConfig();
  const [plantillaActiva, setPlantillaActiva] = useState(config.plantillaActiva || 'default');

  const aplicarPlantilla = async (nombre) => {
    const plantilla = PLANTILLAS_PREDEFINIDAS[nombre];
    if (plantilla) {
      await cambiarPlantilla({ ...plantilla, nombre });
      setPlantillaActiva(nombre);
      toast.success(\`Plantilla \${plantilla.nombre} aplicada correctamente\`);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-semibold mb-6">Gestión de Plantillas</h2>
      <div className="grid grid-cols-3 gap-6">
        {Object.entries(PLANTILLAS_PREDEFINIDAS).map(([key, plantilla]) => (
          <div key={key} className={\`border rounded-lg p-6 cursor-pointer transition-all \${plantillaActiva === key ? 'border-primary-500 ring-2 ring-primary-200' : 'border-gray-200 hover:border-gray-300'}\`} onClick={() => aplicarPlantilla(key)}>
            <div className="flex items-center justify-between mb-4"><h3 className="text-lg font-semibold">{plantilla.nombre}</h3>{plantillaActiva === key && <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">Activa</span>}</div>
            <div className="space-y-2"><div className="flex items-center gap-2"><div className="w-4 h-4 rounded" style={{ backgroundColor: plantilla.colorPrimario }}></div><span className="text-sm text-gray-600">Color primario</span></div><p className="text-sm text-gray-500 line-clamp-2">{plantilla.preguntas[0]}</p><p className="text-xs text-gray-400">{plantilla.preguntas.length} preguntas</p></div>
            <button className={\`mt-4 w-full py-2 rounded-lg transition-colors \${plantillaActiva === key ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}\`} onClick={(e) => { e.stopPropagation(); aplicarPlantilla(key); }}>{plantillaActiva === key ? 'Plantilla Activa' : 'Aplicar Plantilla'}</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GestionPlantillas;`,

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
      setPreguntas([...preguntas, nuevaPregunta.trim()]);
      setNuevaPregunta('');
      toast.success('Pregunta agregada');
    }
  };

  const eliminarPregunta = (index) => {
    setPreguntas(preguntas.filter((_, i) => i !== index));
  };

  const actualizarPregunta = (index, valor) => {
    const nuevas = [...preguntas];
    nuevas[index] = valor;
    setPreguntas(nuevas);
  };

  const guardarCambios = async () => {
    const success = await actualizarPreguntas(preguntas);
    toast.success(success ? 'Preguntas actualizadas exitosamente' : 'Error al actualizar');
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-semibold">Editor de Preguntas</h2><button onClick={guardarCambios} className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">Guardar Cambios</button></div>
      <div className="space-y-4">
        {preguntas.map((pregunta, index) => (
          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <GripVertical className="w-5 h-5 text-gray-400 cursor-move" />
            <span className="text-sm font-medium text-gray-500 w-8">{index + 1}.</span>
            <input type="text" value={pregunta} onChange={(e) => actualizarPregunta(index, e.target.value)} className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-primary-500 focus:ring-primary-500" />
            <button onClick={() => eliminarPregunta(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
        <div className="flex gap-3 mt-4">
          <input type="text" value={nuevaPregunta} onChange={(e) => setNuevaPregunta(e.target.value)} placeholder="Nueva pregunta..." className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-primary-500 focus:ring-primary-500" onKeyPress={(e) => e.key === 'Enter' && agregarPregunta()} />
          <button onClick={agregarPregunta} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"><Plus className="w-4 h-4" /> Agregar</button>
        </div>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg"><p className="text-sm text-blue-700">💡 Las preguntas se mostrarán en el orden que aparecen aquí.</p></div>
      </div>
    </div>
  );
};

export default GestionPreguntas;`
};

// ============================================
// GENERADOR PRINCIPAL
// ============================================

function generarProyecto() {
  const basePath = process.cwd();
  
  console.log(`\n🚀 Generando proyecto en: ${basePath}`);
  console.log('📋 Creando estructura completa (SIN Firebase)...\n');

  // Crear carpetas
  const carpetas = [
    'src', 'src/api', 'src/components', 'src/components/auth',
    'src/components/encuesta', 'src/components/common', 'src/components/layout',
    'src/contexts', 'src/hooks', 'src/pages', 'src/services',
    'src/styles', 'src/utils', 'src/admin', 'src/admin/pages',
    'src/admin/components', 'public', 'public/assets'
  ];

  carpetas.forEach(carpeta => {
    const ruta = path.join(basePath, carpeta);
    if (!fs.existsSync(ruta)) {
      fs.mkdirSync(ruta, { recursive: true });
      console.log(`📁 Creando carpeta: ${carpeta}`);
    }
  });

  // Crear archivos
  for (const [rutaArchivo, contenido] of Object.entries(archivos)) {
    const rutaCompleta = path.join(basePath, rutaArchivo);
    const carpetaDestino = path.dirname(rutaCompleta);
    if (!fs.existsSync(carpetaDestino)) {
      fs.mkdirSync(carpetaDestino, { recursive: true });
    }
    fs.writeFileSync(rutaCompleta, contenido, 'utf8');
    console.log(`📄 Creando archivo: ${rutaArchivo}`);
  }

  console.log('\n✅ ¡Proyecto generado exitosamente!');
  console.log('\n📋 Siguientes pasos:');
  console.log('   1. npm install');
  console.log('   2. Configurar .env con la URL real de Google Apps Script');
  console.log('   3. npm run dev');
  console.log('\n🔑 Acceso admin: usuario "admin" (configurable)');
  console.log('📌 Configuración guardada en localStorage');
}

try {
  generarProyecto();
} catch (error) {
  console.error('❌ Error:', error.message);
}