import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useConfig } from '../../contexts/ConfigContext';
import { encuestaService } from '../../services/encuestaService';
import toast from 'react-hot-toast';
import LoadingSpinner from '../common/LoadingSpinner';
import { Send, Star, CheckCircle, User, BookOpen, GraduationCap, Users, UserCircle } from 'lucide-react';

const EncuestaForm = () => {
  const { estudiante, usuario } = useAuth();
  const { config } = useConfig();
  const navigate = useNavigate();
  const [respuestas, setRespuestas] = useState({});
  const [enviando, setEnviando] = useState(false);
  const [errores, setErrores] = useState({});

  // OBTENER PREGUNTAS DE LA CONFIGURACIÓN
  const preguntas = config.preguntas || [
    { id: 'p1', texto: '¿El docente inicia sus clases puntualmente y cumple con el horario establecido?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p2', texto: '¿Explica los temas de manera clara y comprensible?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p3', texto: '¿Relaciona la teoría con ejemplos o aplicaciones prácticas que facilitan el aprendizaje?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p4', texto: '¿Promueve la participación y el intercambio de ideas durante la clase?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p5', texto: '¿Con qué frecuencia tu docente responde los correos electrónicos que le envías?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
    { id: 'p6', texto: 'Si tuvieras que calificar el curso en general, ¿Cuántas estrellas le darías?', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] }
  ];

  const colores = {
    primario: config.colorPrimario || '#5a2290',
    secundario: config.colorSecundario || '#63ed12',
    fondo: config.colorFondo || '#f5f5f5'
  };

  const handleChange = (preguntaId, valor) => {
    setRespuestas({ ...respuestas, [preguntaId]: valor });
    if (errores[preguntaId]) setErrores({ ...errores, [preguntaId]: null });
  };

  // 👈 FUNCIÓN PARA OBTENER EL VALOR SEGÚN EL TIPO
  const obtenerValorParaGuardar = (pregunta, valor) => {
    // Si es numérica, convertir a número
    if (pregunta.tipo === 'numerica') {
      return Number(valor);
    }
    // Si es frecuencia, devolver el texto original
    return valor;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validar todas las preguntas
    const nuevosErrores = {};
    let hasError = false;
    preguntas.forEach((p) => {
      if (!respuestas[p.id] || respuestas[p.id] === '') {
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
      const data = { usuario };
      
      preguntas.forEach((p) => {
        const valor = respuestas[p.id];
        // 👈 GUARDAR SEGÚN EL TIPO
        data[p.id] = obtenerValorParaGuardar(p, valor);
      });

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
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="text-gray-600 mt-4">Cargando datos del estudiante...</p>
        </div>
      </div>
    );
  }

  const progreso = preguntas.filter(p => respuestas[p.id] && respuestas[p.id] !== '').length;
  const total = preguntas.length;
  const porcentaje = Math.round((progreso / total) * 100);

  return (
    <div className="min-h-screen" style={{ backgroundColor: colores.fondo || '#f5f5f5', fontFamily: 'Roboto, Arial, sans-serif' }}>
      {/* HEADER - USS CON IMAGEN */}
      <header className="bg-white border-b-4" style={{ borderBottomColor: colores.secundario || '#63ed12', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <div className="max-w-[680px] mx-auto px-4 py-6 flex justify-center">
          <img 
            src="/assets/uss.png" 
            alt="Universidad Señor de Sipán" 
            className="h-16 w-auto object-contain"
            onError={(e) => {
              // Fallback si no carga la imagen
              e.target.style.display = 'none';
              const parent = e.target.parentElement;
              const fallback = document.createElement('div');
              fallback.className = 'flex items-center gap-3';
              fallback.innerHTML = `
                <div class="w-14 h-14 rounded-lg flex items-center justify-center text-white text-2xl font-bold shadow-md" style="background-color: ${colores.primario}">USS</div>
                <div class="text-left">
                  <div class="text-xl font-bold tracking-tight" style="color: ${colores.primario}">UNIVERSIDAD</div>
                  <div class="text-lg font-bold tracking-tight" style="color: ${colores.primario}">SEÑOR DE SIPÁN</div>
                </div>
              `;
              parent.appendChild(fallback);
            }}
          />
        </div>
      </header>

      {/* MAIN CONTENT - IGUAL QUE ANTES */}
      <main className="py-8 px-4 flex justify-center">
        <div className="w-full max-w-[680px] bg-white rounded-lg shadow-md overflow-hidden">
          {/* ENCABEZADO DEL FORMULARIO */}
          <div className="text-center py-8 px-6" style={{ backgroundColor: colores.primario }}>
            <h1 className="text-2xl sm:text-3xl font-normal text-white">
              {config.titulo || 'ENCUESTA DE SATISFACCIÓN DOCENTE'}
            </h1>
            <div className="mt-2 text-base font-medium text-white/90">
              {config.subtitulo || '2026 JUNIO'}
            </div>
            <div className="mt-1 text-sm text-white/80">
              {config.descripcion || 'Tu participación es anónima y confidencial.'}
            </div>
          </div>

          {/* CUERPO DEL FORMULARIO */}
          <div className="px-6 sm:px-12 py-8">
            {/* BARRA DE PROGRESO */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progreso de la encuesta</span>
                <span><strong>{progreso}/{total}</strong> respondidas</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${porcentaje}%`, backgroundColor: colores.secundario }}
                />
              </div>
            </div>

            {/* INFORMACIÓN DEL ESTUDIANTE */}
            <div className="border border-gray-200 rounded-xl p-6 mb-8" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)' }}>
              <h3 className="text-lg font-semibold mb-4" style={{ color: colores.primario }}>
                📋 Información del Estudiante
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: `${colores.secundario}20` }}>
                  <User className="w-5 h-5" style={{ color: colores.secundario }} />
                  <div><strong style={{ color: colores.secundario }}>Estudiante:</strong> <span className="font-medium">{estudiante.nombre}</span></div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: `${colores.primario}15` }}>
                  <BookOpen className="w-5 h-5" style={{ color: colores.primario }} />
                  <div><strong style={{ color: colores.primario }}>Plan de Estudio:</strong> <span className="font-medium">{estudiante.planEstudio || 'No especificado'}</span></div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: `${colores.primario}15` }}>
                  <GraduationCap className="w-5 h-5" style={{ color: colores.primario }} />
                  <div><strong style={{ color: colores.primario }}>Curso:</strong> <span className="font-medium">{estudiante.curso}</span></div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: `${colores.secundario}20` }}>
                  <Users className="w-5 h-5" style={{ color: colores.secundario }} />
                  <div><strong style={{ color: colores.secundario }}>PEAD:</strong> <span className="font-medium">{estudiante.pead}</span></div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg md:col-span-2" style={{ backgroundColor: `${colores.primario}15` }}>
                  <UserCircle className="w-5 h-5" style={{ color: colores.primario }} />
                  <div><strong style={{ color: colores.primario }}>Docente:</strong> <span className="font-medium">{estudiante.docente}</span></div>
                </div>
              </div>
            </div>

            {/* PREGUNTAS */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {preguntas.map((pregunta, index) => {
                const isNumerica = pregunta.tipo === 'numerica';
                const opciones = pregunta.opciones || (isNumerica ? ['1', '2', '3', '4', '5'] : ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre']);
                const respondida = respuestas[pregunta.id] && respuestas[pregunta.id] !== '';
                
                return (
                  <div 
                    key={pregunta.id}
                    className="rounded-xl border p-5 transition-all"
                    style={{ 
                      borderColor: respondida ? colores.secundario : '#e5e7eb',
                      borderWidth: respondida ? '2px' : '1px',
                      backgroundColor: respondida ? `${colores.secundario}08` : 'white'
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <span 
                        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                        style={{ backgroundColor: respondida ? colores.secundario : colores.primario }}
                      >
                        {String.fromCharCode(65 + index)}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <label className="text-sm font-medium text-gray-700">{pregunta.texto}</label>
                          <span className="text-red-500">*</span>
                          {respondida && <CheckCircle className="w-4 h-4 text-green-500" />}
                        </div>
                        
                        {errores[pregunta.id] && (
                          <p className="text-xs text-red-600 mb-2">{errores[pregunta.id]}</p>
                        )}
                        
                        <div className="flex flex-wrap gap-2">
                          {opciones.map((opcion) => {
                            const isSelected = respuestas[pregunta.id] === opcion;
                            
                            if (isNumerica) {
                              return (
                                <label
                                  key={opcion}
                                  className={`
                                    relative flex flex-col items-center cursor-pointer transition-all p-2 rounded-lg
                                    ${isSelected ? 'scale-110' : 'hover:scale-105'}
                                  `}
                                  style={{
                                    backgroundColor: isSelected ? `${colores.primario}15` : 'transparent',
                                    border: isSelected ? `2px solid ${colores.secundario}` : '2px solid transparent'
                                  }}
                                >
                                  <input
                                    type="radio"
                                    name={pregunta.id}
                                    value={opcion}
                                    checked={isSelected}
                                    onChange={() => handleChange(pregunta.id, opcion)}
                                    className="sr-only"
                                  />
                                  <Star 
                                    className="w-8 h-8 transition-all"
                                    style={{ 
                                      color: isSelected ? '#FFD700' : '#d1d5db',
                                      fill: isSelected ? '#FFD700' : 'none',
                                      filter: isSelected ? 'drop-shadow(0 0 4px gold)' : 'none'
                                    }}
                                  />
                                  <span className="text-xs font-medium mt-1" style={{ color: isSelected ? colores.primario : '#9ca3af' }}>
                                    {opcion}
                                  </span>
                                </label>
                              );
                            } else {
                              return (
                                <label
                                  key={opcion}
                                  className={`
                                    px-4 py-2 rounded-full cursor-pointer transition-all text-sm font-medium
                                    ${isSelected ? 'text-white shadow-md scale-105' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}
                                  `}
                                  style={{ backgroundColor: isSelected ? colores.primario : undefined }}
                                >
                                  <input
                                    type="radio"
                                    name={pregunta.id}
                                    value={opcion}
                                    checked={isSelected}
                                    onChange={() => handleChange(pregunta.id, opcion)}
                                    className="sr-only"
                                  />
                                  {opcion}
                                </label>
                              );
                            }
                          })}
                        </div>
                        
                        {isNumerica && (
                          <div className="flex justify-between text-xs text-gray-400 mt-3 px-1">
                            <span>1 - Muy insatisfecho</span>
                            <span>5 - Muy satisfecho</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* BOTONES */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('¿Limpiar todas las respuestas?')) {
                      setRespuestas({});
                      setErrores({});
                    }
                  }}
                  disabled={enviando}
                  className="px-6 py-2 rounded-lg text-sm font-medium transition-colors"
                  style={{
                    color: enviando ? '#ccc' : colores.primario,
                    border: `1px solid ${enviando ? '#ccc' : colores.primario}`,
                    backgroundColor: 'transparent',
                    cursor: enviando ? 'not-allowed' : 'pointer'
                  }}
                >
                  Limpiar formulario
                </button>
                
                <button
                  type="submit"
                  disabled={enviando || progreso < total}
                  className="px-8 py-3 rounded-lg text-sm font-medium transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: (enviando || progreso < total) ? '#f1f3f4' : colores.primario,
                    color: (enviando || progreso < total) ? '#9aa0a6' : 'white',
                    boxShadow: (enviando || progreso < total) ? 'none' : '0 2px 8px rgba(0,0,0,0.15)'
                  }}
                  onMouseEnter={(e) => {
                    if (!enviando && progreso >= total) {
                      e.currentTarget.style.backgroundColor = colores.secundario;
                      e.currentTarget.style.color = '#000';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!enviando && progreso >= total) {
                      e.currentTarget.style.backgroundColor = colores.primario;
                      e.currentTarget.style.color = 'white';
                    }
                  }}
                >
                  {enviando ? (
                    <><LoadingSpinner size="sm" /> Enviando...</>
                  ) : (
                    <><Send className="w-4 h-4" /> Enviar encuesta</>
                  )}
                </button>
              </div>

              {progreso < total && !Object.keys(errores).length && (
                <div className="mt-4 p-3 bg-yellow-50 text-yellow-700 rounded-lg text-sm text-center border border-yellow-200">
                  ⚠️ Completa todas las preguntas para poder enviar la encuesta
                </div>
              )}
            </form>
          </div>

          <footer className="bg-gray-50 border-t border-gray-200 px-6 py-5 text-center text-xs text-gray-500 leading-relaxed">
            Nunca envíes contraseñas a través de Formularios de Google.<br />
            Este formulario se creó en el Centro de Informática de la Universidad Señor de Sipán.
          </footer>
        </div>
      </main>

      <div className="text-center py-4 text-gray-500 text-sm">
        Google Formularios
      </div>
    </div>
  );
};

export default EncuestaForm;