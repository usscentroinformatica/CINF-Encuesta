import React, { useState } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import toast from 'react-hot-toast';
import { GripVertical, Plus, Trash2, RefreshCw } from 'lucide-react';

const GestionPreguntas = () => {
  const { config, actualizarPreguntas } = useConfig();
  const [preguntas, setPreguntas] = useState(config.preguntas || []);
  const [nuevaPregunta, setNuevaPregunta] = useState('');
  const [nuevoTipo, setNuevoTipo] = useState('frecuencia');
  const [editando, setEditando] = useState(false);

  // 👈 FUNCIÓN PARA CAMBIAR TIPO DE PREGUNTA
  const cambiarTipoPregunta = (index, nuevoTipo) => {
    const nuevas = [...preguntas];
    const pregunta = nuevas[index];
    
    // Actualizar tipo
    pregunta.tipo = nuevoTipo;
    
    // Actualizar opciones según el tipo
    if (nuevoTipo === 'numerica') {
      pregunta.opciones = ['1', '2', '3', '4', '5'];
    } else {
      pregunta.opciones = ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'];
    }
    
    setPreguntas(nuevas);
    toast.info(`Tipo cambiado a ${nuevoTipo === 'numerica' ? 'Numérica ⭐' : 'Frecuencia 🔄'}`);
  };

  const agregarPregunta = () => {
    if (nuevaPregunta.trim()) {
      const opciones = nuevoTipo === 'numerica' 
        ? ['1', '2', '3', '4', '5']
        : ['Nunca', 'Rara vez', 'A veces', 'Frecuentemente', 'Siempre'];
      
      setPreguntas([
        ...preguntas,
        {
          id: `p${preguntas.length + 1}`,
          texto: nuevaPregunta.trim(),
          tipo: nuevoTipo,
          opciones: opciones
        }
      ]);
      setNuevaPregunta('');
      toast.success('✅ Pregunta agregada');
    }
  };

  const eliminarPregunta = (index) => {
    if (window.confirm('¿Eliminar esta pregunta?')) {
      setPreguntas(preguntas.filter((_, i) => i !== index));
      toast.success('🗑️ Pregunta eliminada');
    }
  };

  const actualizarTextoPregunta = (index, valor) => {
    const nuevas = [...preguntas];
    nuevas[index].texto = valor;
    setPreguntas(nuevas);
  };

  const guardarCambios = async () => {
    setEditando(true);
    try {
      // Validar que todas las preguntas tengan texto
      const preguntasVacias = preguntas.some(p => !p.texto || p.texto.trim() === '');
      if (preguntasVacias) {
        toast.error('❌ Todas las preguntas deben tener texto');
        setEditando(false);
        return;
      }
      
      // Asignar IDs correctos
      const preguntasConId = preguntas.map((p, i) => ({
        ...p,
        id: `p${i + 1}`
      }));
      
      const success = await actualizarPreguntas(preguntasConId);
      if (success) {
        toast.success('✅ Preguntas guardadas exitosamente');
        // Recargar la página para ver los cambios
        setTimeout(() => window.location.reload(), 1000);
      } else {
        toast.error('❌ Error al guardar las preguntas');
      }
    } catch (error) {
      console.error('Error guardando preguntas:', error);
      toast.error('❌ Error al guardar');
    } finally {
      setEditando(false);
    }
  };

  // Contar tipos de preguntas
  const tiposCount = preguntas.reduce((acc, p) => {
    acc[p.tipo || 'frecuencia'] = (acc[p.tipo || 'frecuencia'] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Editor de Preguntas</h2>
          <p className="text-sm text-gray-500 mt-1">
            {preguntas.length} preguntas totales · 
            {tiposCount.frecuencia || 0} frecuencia · 
            {tiposCount.numerica || 0} numéricas
          </p>
        </div>
        <button 
          onClick={guardarCambios} 
          disabled={editando}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {editando ? (
            <><RefreshCw className="w-4 h-4 animate-spin" /> Guardando...</>
          ) : (
            '💾 Guardar Cambios'
          )}
        </button>
      </div>

      {/* LISTA DE PREGUNTAS */}
      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {preguntas.map((pregunta, index) => (
          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <GripVertical className="w-5 h-5 text-gray-400 cursor-move" />
            <span className="text-sm font-medium text-gray-500 w-8">{index + 1}.</span>
            
            <input
              type="text"
              value={pregunta.texto}
              onChange={(e) => actualizarTextoPregunta(index, e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-primary-500 focus:ring-primary-500 text-sm"
              placeholder="Escribe la pregunta..."
            />
            
            {/* 👈 SELECTOR DE TIPO - CORREGIDO */}
            <select
              value={pregunta.tipo || 'frecuencia'}
              onChange={(e) => {
                const nuevoTipo = e.target.value;
                cambiarTipoPregunta(index, nuevoTipo);
              }}
              className="px-3 py-2 border border-gray-200 rounded-lg focus:border-primary-500 focus:ring-primary-500 text-sm min-w-[130px]"
            >
              <option value="frecuencia">🔄 Frecuencia</option>
              <option value="numerica">⭐ Numérica</option>
            </select>
            
            <span className="text-xs text-gray-400 min-w-[60px]">
              {pregunta.opciones?.length || 5} opciones
            </span>
            
            <button
              onClick={() => eliminarPregunta(index)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* AGREGAR NUEVA PREGUNTA */}
      <div className="flex gap-3 mt-4 pt-4 border-t border-gray-200">
        <input
          type="text"
          value={nuevaPregunta}
          onChange={(e) => setNuevaPregunta(e.target.value)}
          placeholder="Nueva pregunta..."
          className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:border-primary-500 focus:ring-primary-500"
          onKeyPress={(e) => e.key === 'Enter' && agregarPregunta()}
        />
        <select
          value={nuevoTipo}
          onChange={(e) => setNuevoTipo(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg focus:border-primary-500 focus:ring-primary-500 text-sm min-w-[130px]"
        >
          <option value="frecuencia">🔄 Frecuencia</option>
          <option value="numerica">⭐ Numérica</option>
        </select>
        <button
          onClick={agregarPregunta}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Agregar
        </button>
      </div>

      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-700">
          💡 <strong>Tipos de preguntas:</strong>
          <span className="block mt-1 text-xs">
            🔄 <strong>Frecuencia</strong>: Nunca, Rara vez, A veces, Frecuentemente, Siempre (se guardan como texto)
            <br />
            ⭐ <strong>Numérica</strong>: 1, 2, 3, 4, 5 (se guardan como números)
          </span>
        </p>
      </div>
    </div>
  );
};

export default GestionPreguntas;