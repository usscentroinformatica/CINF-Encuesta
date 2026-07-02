import { encuestaApi } from '../api/encuestaApi';

const CONFIG_KEY = 'encuesta_config';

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
  },

  // 👈 NUEVA FUNCIÓN: Crear hoja de cálculo
  crearHojaCalculo: async (datos) => {
    try {
      const response = await encuestaApi.crearHojaCalculo(datos);
      return response;
    } catch (error) {
      console.error('Error en crearHojaCalculo:', error);
      return {
        exito: false,
        mensaje: error.message || 'Error al crear la hoja de cálculo'
      };
    }
  }
};