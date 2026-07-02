import React, { createContext, useContext, useState, useEffect } from 'react';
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
};