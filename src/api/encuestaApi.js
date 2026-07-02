import axios from 'axios';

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
  },

  // 👈 NUEVA FUNCIÓN: Crear hoja de cálculo
  crearHojaCalculo: async (datos) => {
    try {
      const formData = new FormData();
      formData.append('accion', 'crearHojaCalculo');
      formData.append('nombre', datos.nombre || '');
      formData.append('titulo', datos.titulo || '');
      formData.append('subtitulo', datos.subtitulo || '');
      formData.append('hojaBase', datos.hojaBase || 'BaseUnificada');
      formData.append('hojaRespuestas', datos.hojaRespuestas || 'Respuestas');
      formData.append('preguntas', JSON.stringify(datos.preguntas || []));

      const response = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 60000
      });

      return response.data;
    } catch (error) {
      console.error('Error en crearHojaCalculo:', error);
      throw new Error(error.response?.data?.mensaje || 'Error al crear la hoja de cálculo');
    }
  }
};