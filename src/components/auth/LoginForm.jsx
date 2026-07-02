import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useConfig } from '../../contexts/ConfigContext';
import { encuestaService } from '../../services/encuestaService';
import toast from 'react-hot-toast';
import LoadingSpinner from '../common/LoadingSpinner';

const LoginForm = () => {
  const [usuario, setUsuario] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const { login, esAdmin } = useAuth();
  const { config } = useConfig(); // 👈 OBTENER COLORES
  const navigate = useNavigate();

  // 👈 COLORES DESDE LA CONFIGURACIÓN
  const colores = {
    primario: config.colorPrimario || '#5a2290',
    secundario: config.colorSecundario || '#63ed12',
    fondo: config.colorFondo || '#f5f5f5'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const usuarioLimpio = usuario.trim().toLowerCase();
    
    if (!usuarioLimpio) {
      toast.error('Por favor ingresa tu usuario');
      return;
    }

    setCargando(true);
    setError('');

    try {
      if (esAdmin(usuarioLimpio)) {
        const adminData = {
          correo: `${usuarioLimpio}@uss.edu.pe`,
          nombre: 'Administrador del Sistema',
          planEstudio: '',
          curso: '',
          pead: '',
          docente: '',
          estado: 'admin'
        };
        login(adminData, usuarioLimpio, true);
        toast.success('👋 ¡Bienvenido Administrador!');
        navigate('/admin');
        setCargando(false);
        return;
      }

      const result = await encuestaService.login(usuarioLimpio);
      
      if (result.success) {
        login(result.estudiante, usuarioLimpio, false);
        toast.success(`¡Bienvenido ${result.estudiante.nombre}!`);
        navigate('/encuesta');
      } else {
        if (result.completado) {
          toast.success('Ya has completado esta encuesta. ¡Gracias!', {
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

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: colores.fondo || '#f5f5f5' }}>
      {/* HEADER - USS */}
      <header className="bg-white border-b-4" style={{ borderBottomColor: colores.secundario, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <div className="max-w-[680px] mx-auto px-4 sm:px-6 py-8 flex flex-col items-center">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-lg flex items-center justify-center text-white text-2xl font-bold shadow-md" style={{ backgroundColor: colores.primario }}>
              USS
            </div>
            <div className="text-left">
              <div className="text-xl font-bold tracking-tight" style={{ color: colores.primario }}>
                UNIVERSIDAD
              </div>
              <div className="text-lg font-bold tracking-tight" style={{ color: colores.primario }}>
                SEÑOR DE SIPÁN
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1 flex justify-center items-start px-4 py-10">
        <div className="w-full max-w-[680px] bg-white rounded-lg shadow-md overflow-hidden">
          {/* ENCABEZADO DEL FORMULARIO */}
          <div className="text-center py-8 px-6" style={{ backgroundColor: colores.primario }}>
            <h2 className="text-2xl sm:text-3xl font-normal text-white">
              ENCUESTA DE SATISFACCIÓN DOCENTE
            </h2>
            <div className="mt-3 text-base font-medium text-white/90">
              {config.subtitulo || new Date().getFullYear() + ' JUNIO'}
            </div>
            <div className="mt-2 text-sm text-white/80">
              {config.descripcion || 'Tu participación es anónima y confidencial.'}
            </div>
          </div>

          {/* CUERPO */}
          <div className="px-6 sm:px-12 py-8">
            <form onSubmit={handleSubmit}>
              <div className="border border-gray-300 rounded-lg p-6 mb-8 bg-gray-50/50">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Correo institucional <span className="text-red-600">*</span>
                </label>
                <div className="flex items-center border-2 border-gray-300 rounded-md bg-white overflow-hidden focus-within:ring-2 transition-shadow" style={{ focusWithin: { ringColor: colores.primario } }}>
                  <input
                    type="text"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value.toLowerCase())}
                    placeholder="tuusuario"
                    disabled={cargando}
                    className="flex-1 px-4 py-4 text-base bg-transparent border-none outline-none"
                    autoFocus
                  />
                  <span className="px-4 py-4 bg-white border-l border-gray-300 text-gray-500 font-medium text-sm whitespace-nowrap">
                    @uss.edu.pe
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Ingresa solo tu nombre de usuario (sin @). El sistema buscará automáticamente.
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  👑 Usuarios admin: <span className="font-mono bg-gray-100 px-1 rounded">admin</span>
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={cargando || !usuario}
                  className="px-8 py-3 rounded text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: cargando || !usuario ? '#f1f3f4' : colores.primario,
                    color: cargando || !usuario ? '#9aa0a6' : 'white',
                    boxShadow: cargando || !usuario ? 'none' : `0 2px 6px ${colores.primario}66`
                  }}
                  onMouseEnter={(e) => {
                    if (!cargando && usuario) {
                      e.currentTarget.style.backgroundColor = colores.secundario;
                      e.currentTarget.style.color = '#000';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = `0 6px 12px ${colores.secundario}66`;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!cargando && usuario) {
                      e.currentTarget.style.backgroundColor = colores.primario;
                      e.currentTarget.style.color = 'white';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = `0 2px 6px ${colores.primario}66`;
                    }
                  }}
                >
                  {cargando ? (
                    <span className="flex items-center gap-2">
                      <LoadingSpinner size="sm" />
                      Verificando...
                    </span>
                  ) : (
                    'Siguiente'
                  )}
                </button>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm text-center border border-red-200">
                  ⚠️ {error}
                </div>
              )}
            </form>
          </div>

          {/* FOOTER */}
          <footer className="bg-gray-50 border-t border-gray-200 px-6 sm:px-12 py-6 text-center text-xs text-gray-500 leading-relaxed">
            Nunca envíes contraseñas a través de Formularios de Google.<br />
            Este formulario se creó en el Centro de Informática de la Universidad Señor de Sipán.
          </footer>
        </div>
      </main>

      {/* FOOTER GLOBAL */}
      <div className="text-center py-5 text-gray-500 text-sm">
        Google Formularios
      </div>
    </div>
  );
};

export default LoginForm;