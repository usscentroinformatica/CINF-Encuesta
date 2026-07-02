import React, { useState } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import toast from 'react-hot-toast';

const PLANTILLAS_PREDEFINIDAS = {
  clasica: {
    nombre: 'Clásica',
    titulo: '📚 ENCUESTA DE SATISFACCIÓN DOCENTE',
    subtitulo: 'Evaluación 2026',
    colorPrimario: '#1a237e',
    colorSecundario: '#0d47a1',
    colorFondo: '#f5f5f5',
    preguntas: [
      { id: 'p1', texto: '¿El docente cumple con el horario establecido?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p2', texto: '¿Explica los temas con claridad?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p3', texto: '¿Relaciona teoría con práctica?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p4', texto: '¿Fomenta la participación?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p5', texto: '¿Responde oportunamente los correos?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p6', texto: 'Calificación general del curso', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] }
    ]
  },
  moderna: {
    nombre: 'Moderna',
    titulo: '🌟 EVALUACIÓN DOCENTE',
    subtitulo: 'Semestre 2026-I',
    colorPrimario: '#e91e63',
    colorSecundario: '#9c27b0',
    colorFondo: '#fafafa',
    preguntas: [
      { id: 'p1', texto: 'Puntualidad y asistencia del docente', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p2', texto: 'Claridad en la comunicación', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p3', texto: 'Aplicación práctica de los contenidos', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p4', texto: 'Interacción y participación en clase', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p5', texto: 'Disponibilidad para consultas', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p6', texto: 'Recomendarías este curso', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] }
    ]
  },
  minimalista: {
    nombre: 'Minimalista',
    titulo: 'EVALUACIÓN DOCENTE',
    subtitulo: '2026',
    colorPrimario: '#2c3e50',
    colorSecundario: '#34495e',
    colorFondo: '#ffffff',
    preguntas: [
      { id: 'p1', texto: 'Cumplimiento del horario', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p2', texto: 'Calidad de la enseñanza', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p3', texto: 'Materiales y recursos', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p4', texto: 'Ambiente de aprendizaje', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p5', texto: 'Atención a estudiantes', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p6', texto: 'Satisfacción general', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] }
    ]
  },
  naturaleza: {
    nombre: 'Naturaleza',
    titulo: '🌿 EVALUACIÓN DOCENTE',
    subtitulo: 'Semestre 2026-I',
    colorPrimario: '#2e7d32',
    colorSecundario: '#43a047',
    colorFondo: '#e8f5e9',
    preguntas: [
      { id: 'p1', texto: '¿El docente llega puntual a clases?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p2', texto: '¿Explica con claridad los temas?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p3', texto: '¿Relaciona teoría con práctica?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p4', texto: '¿Motiva la participación activa?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p5', texto: '¿Responde a consultas por correo?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p6', texto: '¿Cómo calificas el curso en general?', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] }
    ]
  },
  mixta: {
    nombre: 'Mixta (Ejemplo)',
    titulo: '📊 ENCUESTA MIXTA',
    subtitulo: 'Evaluación 2026',
    colorPrimario: '#f57c00',
    colorSecundario: '#ff9800',
    colorFondo: '#fff3e0',
    preguntas: [
      { id: 'p1', texto: '¿Cómo calificas la puntualidad del docente?', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] },
      { id: 'p2', texto: '¿El docente explica con claridad?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p3', texto: '¿Cómo calificas la relación teoría-práctica?', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] },
      { id: 'p4', texto: '¿El docente fomenta la participación?', tipo: 'frecuencia', opciones: ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'] },
      { id: 'p5', texto: '¿Cómo calificas la atención a consultas?', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] },
      { id: 'p6', texto: 'Calificación general del curso', tipo: 'numerica', opciones: ['1', '2', '3', '4', '5'] }
    ]
  }
};

const GestionPlantillas = () => {
  const { config, cambiarPlantilla } = useConfig();
  const [plantillaActiva, setPlantillaActiva] = useState(config.plantillaActiva || 'default');
  const [aplicando, setAplicando] = useState(false);

  const aplicarPlantilla = async (nombre) => {
    const plantilla = PLANTILLAS_PREDEFINIDAS[nombre];
    if (!plantilla) return;

    setAplicando(true);
    try {
      await cambiarPlantilla({ ...plantilla, nombre });
      setPlantillaActiva(nombre);
      toast.success(`✅ Plantilla "${plantilla.nombre}" aplicada correctamente`);
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      console.error('Error aplicando plantilla:', error);
      toast.error('Error al aplicar la plantilla');
    } finally {
      setAplicando(false);
    }
  };

  const contarTipos = (preguntas) => {
    if (!preguntas) return { frecuencia: 0, numerica: 0 };
    return {
      frecuencia: preguntas.filter(p => p.tipo === 'frecuencia').length,
      numerica: preguntas.filter(p => p.tipo === 'numerica').length
    };
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Gestión de Plantillas</h2>
        <span className="text-sm text-gray-500">Plantilla activa: <strong>{plantillaActiva}</strong></span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(PLANTILLAS_PREDEFINIDAS).map(([key, plantilla]) => {
          const tipos = contarTipos(plantilla.preguntas);
          return (
            <div
              key={key}
              className={`
                border rounded-lg p-6 cursor-pointer transition-all
                ${plantillaActiva === key ? 'border-primary-500 ring-2 ring-primary-200 shadow-lg' : 'border-gray-200 hover:border-gray-300 hover:shadow-md'}
              `}
              onClick={() => aplicarPlantilla(key)}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{plantilla.nombre}</h3>
                {plantillaActiva === key && (
                  <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">✅ Activa</span>
                )}
              </div>

              <div className="flex gap-2 mb-3">
                <div className="w-6 h-6 rounded-full border" style={{ backgroundColor: plantilla.colorPrimario }} title="Color primario" />
                <div className="w-6 h-6 rounded-full border" style={{ backgroundColor: plantilla.colorSecundario }} title="Color secundario" />
                <div className="w-6 h-6 rounded-full border" style={{ backgroundColor: plantilla.colorFondo }} title="Color de fondo" />
              </div>

              <div className="space-y-2">
                <p className="text-sm text-gray-600 line-clamp-2">{plantilla.titulo}</p>
                <div className="flex gap-3 text-xs text-gray-400">
                  <span>📝 {plantilla.preguntas?.length || 0} preguntas</span>
                  <span>🔄 {tipos.frecuencia} frecuencia</span>
                  <span>⭐ {tipos.numerica} numéricas</span>
                </div>
              </div>

              <button
                className={`
                  mt-4 w-full py-2 rounded-lg transition-colors
                  ${plantillaActiva === key ? 'bg-primary-600 text-white cursor-default' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}
                  ${aplicando && 'opacity-50 cursor-not-allowed'}
                `}
                onClick={(e) => {
                  e.stopPropagation();
                  if (plantillaActiva !== key) aplicarPlantilla(key);
                }}
                disabled={aplicando || plantillaActiva === key}
              >
                {aplicando ? 'Aplicando...' : plantillaActiva === key ? '✅ Activa' : '📱 Aplicar'}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-700">
          💡 Las plantillas pueden tener preguntas de dos tipos:
          <span className="block mt-1">
            <span className="inline-block px-2 py-0.5 bg-blue-100 rounded mr-2">🔄 Frecuencia</span>
            <span className="inline-block px-2 py-0.5 bg-blue-100 rounded">⭐ Numérica (1-5)</span>
          </span>
        </p>
      </div>
    </div>
  );
};

export default GestionPlantillas;