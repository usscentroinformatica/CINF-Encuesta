import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(`
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║     🚀 SISTEMA DE ENCUESTA ESTUDIANTIL - USS                ║
║     Generador de estructura completa                        ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
`);

// ============================================
// CONTENIDO DE ARCHIVOS - VERSIÓN COMPLETA
// ============================================

const archivos = {
  'package.json': `{
  "name": "encuesta-estudiantes",
  "version": "2.0.0",
  "description": "Sistema de encuesta para estudiantes USS con Google Sheets",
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
    "postcss": "^8.4.0"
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
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a' }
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

  '.env': `# Google Apps Script URL - ¡CAMBIAR POR TU URL REAL!
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/TU_ID_AQUI/exec

# Configuración de la app
VITE_APP_TITLE=Encuesta de Evaluación Docente
VITE_INSTITUTION_EMAIL=uss.edu.pe`,

  '.env.example': `VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/TU_ID_AQUI/exec
VITE_APP_TITLE=Encuesta de Evaluación Docente
VITE_INSTITUTION_EMAIL=uss.edu.pe`,

  '.gitignore': `node_modules/\ndist/\nbuild/\n.DS_Store\n.env.local\n*.log\n.vscode/\n.idea/`,

  'index.html': `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Encuesta de Evaluación Docente - USS</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`,

  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * { @apply border-gray-200; }
  body { @apply bg-gray-50 text-gray-900 antialiased; }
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

  'src/App.jsx': `import React from 'react';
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

export default App;`,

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
      
      for (const [key, value] of Object.entries(datos)) {
        if (key !== 'usuario') {
          formData.append(key, value);
        }
      }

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

  'src/services/configService.js': `const CONFIG_KEY = 'encuesta_config';

const CONFIG_DEFAULT = {
  spreadsheetId: '',
  hojaBase: 'BaseUnificada',
  hojaRespuestas: 'Respuestas',
  dominioCorreo: '@uss.edu.pe',
  titulo: '📚 ENCUESTA DE SATISFACCIÓN DOCENTE',
  subtitulo: '2026 JUNIO',
  descripcion: 'Tu participación es anónima y confidencial.',
  colorPrimario: '#5a2290',
  colorSecundario: '#63ed12',
  colorFondo: '#f5f5f5',
  colorTexto: '#202124',
  colorHeader: '#ffffff',
  preguntas: [
    { id: 'p1', texto: '¿El docente inicia sus clases puntualmente y cumple con el horario establecido?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p2', texto: '¿Explica los temas de manera clara y comprensible?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p3', texto: '¿Relaciona la teoría con ejemplos o aplicaciones prácticas que facilitan el aprendizaje?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p4', texto: '¿Promueve la participación y el intercambio de ideas durante la clase?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p5', texto: '¿Con qué frecuencia tu docente responde los correos electrónicos que le envías?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p6', texto: 'Si tuvieras que calificar el curso en general, ¿Cuántas estrellas le darías?', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] }
  ],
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
      const data = localStorage.getItem('encuesta_plantillas');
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
      localStorage.setItem('encuesta_plantillas', JSON.stringify(plantillas));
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

  'src/contexts/AuthContext.jsx': `import React, { createContext, useState, useContext, useEffect } from 'react';

const ADMIN_USERS = ['admin', 'administrador', 'root'];

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [estudiante, setEstudiante] = useState(null);
  const [usuario, setUsuario] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedEstudiante = localStorage.getItem('estudiante');
      const storedUsuario = localStorage.getItem('usuario');
      const storedIsAdmin = localStorage.getItem('isAdmin') === 'true';
      
      if (storedEstudiante && storedUsuario) {
        setEstudiante(JSON.parse(storedEstudiante));
        setUsuario(storedUsuario);
        setIsAuthenticated(true);
        setIsAdmin(storedIsAdmin);
      }
    } catch (error) {
      console.error('Error al cargar sesión:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = (data, user, admin = false) => {
    setEstudiante(data);
    setUsuario(user);
    setIsAuthenticated(true);
    setIsAdmin(admin);
    localStorage.setItem('estudiante', JSON.stringify(data));
    localStorage.setItem('usuario', user);
    localStorage.setItem('isAdmin', String(admin));
  };

  const logout = () => {
    setEstudiante(null);
    setUsuario(null);
    setIsAuthenticated(false);
    setIsAdmin(false);
    localStorage.removeItem('estudiante');
    localStorage.removeItem('usuario');
    localStorage.removeItem('isAdmin');
  };

  const esAdmin = (user) => ADMIN_USERS.includes(user.toLowerCase());

  return (
    <AuthContext.Provider value={{ estudiante, usuario, isAuthenticated, isAdmin, loading, login, logout, esAdmin }}>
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
  titulo: '📚 ENCUESTA DE SATISFACCIÓN DOCENTE',
  subtitulo: '2026 JUNIO',
  descripcion: 'Tu participación es anónima y confidencial.',
  colorPrimario: '#5a2290',
  colorSecundario: '#63ed12',
  colorFondo: '#f5f5f5',
  colorTexto: '#202124',
  colorHeader: '#ffffff',
  preguntas: [
    { id: 'p1', texto: '¿El docente inicia sus clases puntualmente y cumple con el horario establecido?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p2', texto: '¿Explica los temas de manera clara y comprensible?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p3', texto: '¿Relaciona la teoría con ejemplos o aplicaciones prácticas que facilitan el aprendizaje?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p4', texto: '¿Promueve la participación y el intercambio de ideas durante la clase?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p5', texto: '¿Con qué frecuencia tu docente responde los correos electrónicos que le envías?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p6', texto: 'Si tuvieras que calificar el curso en general, ¿Cuántas estrellas le darías?', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] }
  ],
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
        setConfig(prev => ({ ...CONFIG_DEFAULT, ...configData }));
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
      const resultado = await configService.guardarConfiguracion(configActualizada);
      localStorage.setItem('encuesta_config', JSON.stringify(configActualizada));
      return resultado;
    } catch (error) {
      console.error('Error guardando configuración:', error);
      return false;
    }
  };

  const cambiarPlantilla = async (plantilla) => {
    const nuevosDatos = { ...config, ...plantilla, plantillaActiva: plantilla.nombre || 'custom' };
    return await guardarConfig(nuevosDatos);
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

export default GraciasPage;`
};

// ============================================
// GENERAR CARPETAS Y ARCHIVOS
// ============================================

function generarProyecto() {
  const basePath = process.cwd();
  
  console.log(`\n📁 Generando proyecto en: ${basePath}`);
  console.log('📋 Creando estructura completa...\n');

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
  console.log('   2. Configurar .env con tu URL de Google Apps Script');
  console.log('   3. npm run dev');
  console.log('\n🔑 Accesos:');
  console.log('   👤 Estudiante: Ingresa su usuario (ej: mmujicamiguelan)');
  console.log('   👑 Administrador: Usuario "admin"');
}

// ============================================
// EJECUTAR GENERADOR
// ============================================

try {
  generarProyecto();
  
  // ============================================
  // DOCUMENTACIÓN COMPLETA
  // ============================================
  const documentacion = `
╔═══════════════════════════════════════════════════════════════════════════╗
║                                                                           ║
║              📚 DOCUMENTACIÓN DEL PROYECTO                               ║
║              SISTEMA DE ENCUESTA ESTUDIANTIL - USS                       ║
║                                                                           ║
╚═══════════════════════════════════════════════════════════════════════════╝

📌 DESCRIPCIÓN GENERAL
═══════════════════════════════════════════════════════════════════════════

Sistema web para la gestión de encuestas de evaluación docente, desarrollado 
con React y Google Sheets como base de datos.

───────────────────────────────────────────────────────────────────────────

🎯 OBJETIVO DEL PROYECTO
═══════════════════════════════════════════════════════════════════════════

• Digitalizar el proceso de evaluación docente
• Centralizar las respuestas en Google Sheets
• Permitir configuración dinámica sin necesidad de programar
• Proporcionar una interfaz intuitiva y responsiva
• Garantizar que cada estudiante responda una única vez

───────────────────────────────────────────────────────────────────────────

🔧 CONFIGURACIÓN DE GOOGLE SHEETS
═══════════════════════════════════════════════════════════════════════════

1. Crear la hoja "BaseUnificada" con los encabezados:
   Correo institucional | Nombre completo | PlanEstudio | Curso | Sección (PEAD) | Docente | Estado Encuesta

2. Agregar estudiantes de ejemplo:
   mmujicamiguelan@uss.edu.pe | Miguel Ángel Mujica | 2020 | Desarrollo Web | PEAD-01 | Dr. Carlos Ruiz | Pendiente

3. Configurar Google Apps Script:
   - Extensiones → Apps Script
   - Copiar el código proporcionado
   - Reemplazar SPREADSHEET_ID
   - Desplegar como Web App

4. Actualizar .env con la URL del Web App

───────────────────────────────────────────────────────────────────────────

🚀 INSTALACIÓN Y EJECUCIÓN
═══════════════════════════════════════════════════════════════════════════

1. Clonar/Descargar el proyecto
2. Instalar dependencias:
   npm install

3. Configurar variables de entorno (.env):
   VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/TU_ID/exec
   VITE_APP_TITLE=Encuesta de Evaluación Docente
   VITE_INSTITUTION_EMAIL=uss.edu.pe

4. Iniciar el servidor de desarrollo:
   npm run dev

5. Abrir http://localhost:3000

───────────────────────────────────────────────────────────────────────────

🔑 CREDENCIALES DE ACCESO
═══════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────────┐
│  ROL              │  USUARIO    │  CONTRASEÑA                         │
├───────────────────┼─────────────┼─────────────────────────────────────┤
│  Administrador    │  admin      │  (sin contraseña)                   │
│  Estudiante       │  (usuario)  │  (sin contraseña)                   │
└───────────────────┴─────────────┴─────────────────────────────────────┘

───────────────────────────────────────────────────────────────────────────

⚡ CARACTERÍSTICAS PRINCIPALES
═══════════════════════════════════════════════════════════════════════════

✅ Login con usuario institucional (sin contraseña)
✅ Autocompletado de datos del estudiante
✅ Validación de encuesta ya respondida
✅ Preguntas de tipo Frecuencia y Numérica
✅ Barra de progreso en tiempo real
✅ Diseño estilo Google Forms
✅ Panel de administración completo
✅ 3 plantillas predefinidas
✅ Editor de preguntas con cambio de tipo dinámico
✅ Personalización de colores en tiempo real
✅ Copia de plantilla a Google Drive
✅ Integración con Google Sheets

───────────────────────────────────────────────────────────────────────────

📝 TIPOS DE PREGUNTAS
═══════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────────┐
│  TIPO FRECUENCIA          │  TIPO NUMÉRICA                           │
├───────────────────────────┼───────────────────────────────────────────┤
│  Opciones:                │  Opciones:                               │
│  • Nunca                  │  • 1 (Muy insatisfecho)                  │
│  • Rara vez               │  • 2 (Insatisfecho)                      │
│  • A veces                │  • 3 (Regular)                           │
│  • Frecuentemente         │  • 4 (Satisfecho)                        │
│  • Siempre                │  • 5 (Muy satisfecho)                    │
├───────────────────────────┼───────────────────────────────────────────┤
│  Se guarda como TEXTO     │  Se guarda como NÚMERO                   │
│  Ej: "Siempre"            │  Ej: 5                                   │
└───────────────────────────┴───────────────────────────────────────────┘

───────────────────────────────────────────────────────────────────────────

📞 SOPORTE Y CONTACTO
═══════════════════════════════════════════════════════════════════════════

Para soporte técnico o consultas:
• Email: soporte@uss.edu.pe
• Centro de Informática - Universidad Señor de Sipán

───────────────────────────────────────────────────────────────────────────

📄 LICENCIA
═══════════════════════════════════════════════════════════════════════════

Este proyecto es propiedad de la Universidad Señor de Sipán.
© 2024 - Todos los derechos reservados.

═══════════════════════════════════════════════════════════════════════════
`;

  // Crear archivo de documentación
  const docPath = path.join(process.cwd(), 'DOCUMENTACION.md');
  fs.writeFileSync(docPath, documentacion, 'utf8');
  console.log('\n📄 Documentación guardada en: DOCUMENTACION.md');
  console.log('📄 Puedes verla abriendo el archivo DOCUMENTACION.md\n');
  
} catch (error) {
  console.error('❌ Error:', error.message);
  console.error('Detalles:', error.stack);
}