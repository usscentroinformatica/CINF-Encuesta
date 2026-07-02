import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============================================
// CONTENIDO DE ARCHIVOS
// ============================================

const archivos = {
  // ========================================
  // ARCHIVOS DE LA RAÍZ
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

  '.env': `VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/TU_ID_AQUI/exec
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
3. Configurar el ID de la hoja de cálculo en Apps Script

## 🏃 Ejecución
\`\`\`bash
npm run dev
\`\`\`

## 📦 Construcción
\`\`\`bash
npm run build
\`\`\`

## 📁 Estructura del Proyecto
\`\`\`
src/
├── api/           # Configuración de API
├── components/    # Componentes React
├── contexts/      # Contextos (Auth)
├── hooks/         # Hooks personalizados
├── pages/         # Páginas de la aplicación
├── services/      # Servicios de negocio
├── styles/        # Estilos globales
└── utils/         # Utilidades y constantes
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
- Lucide Icons

## 📝 Licencia
MIT`,

  // ========================================
  // ARCHIVOS SRC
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
  
  .btn-secondary {
    @apply w-full flex justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors;
  }
  
  .input-field {
    @apply mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm;
  }
  
  .card {
    @apply bg-white rounded-lg shadow-md p-6;
  }
  
  .label {
    @apply block text-sm font-medium text-gray-700;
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

  'src/App.jsx': `import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import EncuestaPage from './pages/EncuestaPage';
import GraciasPage from './pages/GraciasPage';

function App() {
  return (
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
        params: {
          accion: 'verificarEstudiante',
          usuario: usuario.trim().toLowerCase()
        },
        timeout: 10000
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
        timeout: 15000
      });

      return response.data;
    } catch (error) {
      console.error('Error en guardarEncuesta:', error);
      throw new Error(error.response?.data?.mensaje || 'Error al guardar la encuesta');
    }
  },

  testConexion: async () => {
    try {
      const response = await axios.get(API_URL, {
        params: { accion: 'testConexion' },
        timeout: 5000
      });
      return response.data;
    } catch (error) {
      console.error('Error en testConexion:', error);
      return { exito: false, mensaje: 'No se pudo conectar con el servidor' };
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
        return {
          success: false,
          message: response.mensaje,
          completado: response.completado || false
        };
      }
      
      return {
        success: true,
        message: response.mensaje,
        estudiante: response.estudiante,
        indiceFila: response.indiceFila
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Error al verificar el estudiante'
      };
    }
  },

  enviarEncuesta: async (data) => {
    try {
      const response = await encuestaApi.guardarEncuesta(data);
      return {
        success: response.exito,
        message: response.mensaje
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || 'Error al enviar la encuesta'
      };
    }
  },

  verificarConexion: async () => {
    try {
      const response = await encuestaApi.testConexion();
      return response;
    } catch (error) {
      return {
        exito: false,
        mensaje: 'No se pudo conectar con el servidor'
      };
    }
  }
};`,

  // ========================================
  // CONTEXTS
  // ========================================
  'src/contexts/AuthContext.jsx': `import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [estudiante, setEstudiante] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarSesion = () => {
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
    };

    cargarSesion();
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
    <AuthContext.Provider value={{
      estudiante,
      usuario,
      isAuthenticated,
      loading,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};`,

  // ========================================
  // HOOKS
  // ========================================
  'src/hooks/useAuth.js': `import { useAuth } from '../contexts/AuthContext';
export { useAuth };`,

  // ========================================
  // UTILS
  // ========================================
  'src/utils/constants.js': `export const CONSTANTS = {
  APP_NAME: import.meta.env.VITE_APP_TITLE || 'Encuesta de Evaluación Docente',
  INSTITUTION_EMAIL: import.meta.env.VITE_INSTITUTION_EMAIL || 'uss.edu.pe',
  
  ESTADOS: {
    PENDIENTE: 'Pendiente',
    RESPONDIDO: 'Respondido'
  },
  
  ESCALA: {
    MIN: 1,
    MAX: 5,
    OPCIONES: [
      { value: 1, label: 'Muy malo' },
      { value: 2, label: 'Malo' },
      { value: 3, label: 'Regular' },
      { value: 4, label: 'Bueno' },
      { value: 5, label: 'Excelente' }
    ]
  },
  
  PREGUNTAS: [
    { id: 'p1', texto: 'Puntualidad del docente' },
    { id: 'p2', texto: 'Claridad en la exposición de los temas' },
    { id: 'p3', texto: 'Relación entre teoría y práctica' },
    { id: 'p4', texto: 'Participación y dinámica en clase' },
    { id: 'p5', texto: 'Respuesta oportuna a consultas por correo' },
    { id: 'p6', texto: 'Calificación general del curso' }
  ]
};`,

  'src/utils/validations.js': `import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  usuario: yup
    .string()
    .required('El usuario es requerido')
    .min(3, 'El usuario debe tener al menos 3 caracteres')
    .max(50, 'El usuario no puede tener más de 50 caracteres')
    .matches(/^[a-zA-Z0-9._]+$/, 'El usuario solo puede contener letras, números, puntos y guiones bajos')
});

export const encuestaSchema = yup.object().shape({
  p1: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria'),
  p2: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria'),
  p3: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria'),
  p4: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria'),
  p5: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria'),
  p6: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria')
});`,

  // ========================================
  // STYLES
  // ========================================
  'src/styles/globals.css': `:root {
  --primary: #2563eb;
  --primary-dark: #1d4ed8;
  --primary-light: #60a5fa;
}

.shadow-card {
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f3f4f6;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #9ca3af;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #6b7280;
}`,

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
          toast.info(result.message);
          setTimeout(() => navigate('/gracias'), 2000);
        } else {
          toast.error(result.message);
        }
      }
    } catch (error) {
      toast.error('Error al conectar con el servidor');
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Encuesta de Evaluación Docente
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sistema de evaluación para estudiantes
          </p>
        </div>
        
        <div className="card">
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
                  className="input-field rounded-r-none"
                  placeholder="mmujicamiguelan"
                  value={usuario}
                  onChange={(e) => setUsuario(e.target.value)}
                  disabled={cargando}
                  autoFocus
                />
                <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                  @uss.edu.pe
                </span>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                Ingresa solo la primera parte de tu correo (antes del @)
              </p>
            </div>

            <div>
              <button type="submit" disabled={cargando} className="btn-primary">
                {cargando ? (
                  <div className="flex items-center justify-center">
                    <LoadingSpinner size="sm" />
                    <span className="ml-2">Verificando...</span>
                  </div>
                ) : (
                  'Ingresar'
                )}
              </button>
            </div>
          </form>
        </div>
        
        <div className="text-center text-xs text-gray-500">
          <p>© 2024 Sistema de Encuesta Estudiantil</p>
        </div>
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
        <Users className="w-5 h-5 mr-2 text-primary-600" />
        Datos del Estudiante
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campos.map((campo, index) => (
          <div key={index} className="flex items-start space-x-3">
            <campo.icon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                {campo.label}
              </p>
              <p className="text-sm font-medium text-gray-900 truncate">
                {campo.value || 'No especificado'}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Estado de la encuesta</span>
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
            Pendiente
          </span>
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
          <label className="block text-sm font-medium text-gray-700">
            {texto}
            <span className="text-red-500 ml-1">*</span>
          </label>
          {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
        
        <div className="flex items-center space-x-1 sm:space-x-2">
          <span className="text-xs text-gray-500 mr-1">1</span>
          {opciones.map((opcion) => (
            <label
              key={opcion}
              className={\`
                relative inline-flex items-center justify-center
                w-9 h-9 sm:w-10 sm:h-10
                rounded-full cursor-pointer transition-all
                \${value === opcion 
                  ? 'bg-primary-600 text-white shadow-md scale-110' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              \`}
            >
              <input
                type="radio"
                name={id}
                value={opcion}
                checked={value === opcion}
                onChange={() => onChange(opcion)}
                className="sr-only"
              />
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
    if (errores[preguntaId]) {
      setErrores({ ...errores, [preguntaId]: null });
    }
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

    if (hasError) {
      setErrores(nuevosErrores);
      toast.error('Por favor responde todas las preguntas');
      return;
    }

    setEnviando(true);
    try {
      const data = { usuario, ...respuestas };
      const result = await encuestaService.enviarEncuesta(data);
      
      if (result.success) {
        toast.success(result.message);
        navigate('/gracias');
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error('Error al enviar la encuesta');
      console.error(error);
    } finally {
      setEnviando(false);
    }
  };

  if (!estudiante) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-600">No hay datos del estudiante. Por favor, inicia sesión.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">
          Encuesta de Evaluación Docente
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          Evalúa a tu docente de manera honesta y objetiva
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <DatosEstudiante estudiante={estudiante} />

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-700">
            Preguntas de Evaluación
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Califica del 1 al 5, donde 1 es la calificación más baja y 5 la más alta
          </p>
          
          {PREGUNTAS.map((pregunta) => (
            <PreguntaItem
              key={pregunta.id}
              id={pregunta.id}
              texto={pregunta.texto}
              value={respuestas[pregunta.id] || null}
              onChange={(valor) => handleChange(pregunta.id, valor)}
              error={errores[pregunta.id]}
            />
          ))}
        </div>

        <div className="pt-4">
          <button type="submit" disabled={enviando} className="btn-primary flex items-center justify-center">
            {enviando ? (
              <>
                <LoadingSpinner size="sm" />
                <span className="ml-2">Enviando encuesta...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Enviar Encuesta
              </>
            )}
          </button>
          <p className="mt-2 text-xs text-gray-500 text-center">
            * Todos los campos son obligatorios
          </p>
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
  const sizes = {
    sm: 'w-5 h-5',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className={\`flex items-center justify-center \${className}\`}>
      <div
        className={\`\${sizes[size]} border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin\`}
        role="status"
        aria-label="Cargando"
      />
    </div>
  );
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
        <div className="flex-shrink-0">
          <Icon className={\`h-5 w-5 \${config.iconColor}\`} aria-hidden="true" />
        </div>
        <div className="ml-3 flex-1">
          {title && <h3 className={\`text-sm font-medium \${config.textColor}\`}>{title}</h3>}
          {message && <div className={\`text-sm \${config.textColor} mt-1\`}><p>{message}</p></div>}
        </div>
        {onClose && (
          <div className="ml-auto pl-3">
            <button onClick={onClose} className="inline-flex rounded-md p-1.5 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
              <span className="sr-only">Cerrar</span>
              <XCircle className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </button>
          </div>
        )}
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

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-primary-600 rounded-lg p-2">
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Encuesta Estudiantil</h1>
                {estudiante && <p className="text-sm text-gray-600">{estudiante.nombre}</p>}
              </div>
            </div>
            
            {estudiante && (
              <button onClick={handleLogout} className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors">
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar sesión
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="py-8">{children}</main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500">
            © 2024 Sistema de Encuesta de Evaluación Docente
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;`,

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

const EncuestaPage = () => (
  <Layout>
    <EncuestaForm />
  </Layout>
);

export default EncuestaPage;`,

  'src/pages/GraciasPage.jsx': `import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { CheckCircle, Home } from 'lucide-react';

const GraciasPage = () => {
  const { estudiante, logout } = useAuth();
  const navigate = useNavigate();

  const handleInicio = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 rounded-full p-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ¡Encuesta Completada!
          </h2>
          
          <p className="text-gray-600 mb-2">
            Muchas gracias por tu participación
          </p>
          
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
            <p className="text-sm text-gray-500">
              Tus respuestas han sido registradas exitosamente
            </p>
            <button
              onClick={handleInicio}
              className="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
            >
              <Home className="w-5 h-5 mr-2" />
              Volver al inicio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraciasPage;`
};

// ============================================
// GENERADOR PRINCIPAL
// ============================================

function generarProyecto() {
  const basePath = process.cwd();
  
  console.log(`\n🚀 Generando proyecto en: ${basePath}`);
  console.log('📋 Creando estructura...\n');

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
    'src/services',
    'src/styles',
    'src/utils'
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
    
    // Asegurar que la carpeta existe
    if (!fs.existsSync(carpetaDestino)) {
      fs.mkdirSync(carpetaDestino, { recursive: true });
    }
    
    // Crear el archivo (sobrescribir si existe)
    fs.writeFileSync(rutaCompleta, contenido, 'utf8');
    console.log(`📄 Creando archivo: ${rutaArchivo}`);
  }

  console.log('\n✅ ¡Proyecto generado exitosamente!');
  console.log('\n📋 Siguientes pasos:');
  console.log('   1. npm install');
  console.log('   2. Configurar .env con la URL del Web App');
  console.log('   3. npm run dev');
  console.log('\n🔧 Recuerda:');
  console.log('   - Configurar SPREADSHEET_ID en Apps Script');
  console.log('   - Desplegar el Web App de Google Apps Script');
  console.log('   - Actualizar la URL en .env');
}

// ============================================
// EJECUTAR
// ============================================

try {
  generarProyecto();
} catch (error) {
  console.error('❌ Error al generar el proyecto:', error.message);
  console.error(error.stack);
}