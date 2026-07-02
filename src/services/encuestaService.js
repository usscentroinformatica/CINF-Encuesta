import { encuestaApi } from '../api/encuestaApi';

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
  },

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