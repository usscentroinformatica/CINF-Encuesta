export const CONSTANTS = {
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
};