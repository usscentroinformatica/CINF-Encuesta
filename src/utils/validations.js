import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  usuario: yup
    .string()
    .required('El usuario es requerido')
    .min(3, 'El usuario debe tener al menos 3 caracteres')
    .max(50, 'El usuario no puede tener más de 50 caracteres')
    .matches(/^[a-zA-Z0-9._]+$/, 'El usuario solo puede contener letras, números, puntos y guiones bajos')
});

export const encuestaSchema = yup.object().shape({
  p1: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria'),
  p2: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria'),
  p3: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria'),
  p4: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria'),
  p5: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria'),
  p6: yup.number().min(1, 'Requerido').max(5).required('Esta pregunta es obligatoria')
});