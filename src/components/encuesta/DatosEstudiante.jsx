import React from 'react';
import { User, Mail, BookOpen, GraduationCap, Users, UserCircle } from 'lucide-react';

const DatosEstudiante = ({ estudiante }) => {
  if (!estudiante) return null;
  const campos = [
    { icon: Mail, label: 'Correo', value: estudiante.correo },
    { icon: User, label: 'Nombre completo', value: estudiante.nombre },
    { icon: BookOpen, label: 'Plan de estudio', value: estudiante.planEstudio },
    { icon: GraduationCap, label: 'Curso', value: estudiante.curso },
    { icon: Users, label: 'PEAD', value: estudiante.pead },
    { icon: UserCircle, label: 'Docente', value: estudiante.docente }
  ];

  return (
    <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
        <Users className="w-5 h-5 mr-2 text-primary-600" /> Datos del Estudiante
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {campos.map((campo, index) => (
          <div key={index} className="flex items-start space-x-3">
            <campo.icon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 uppercase tracking-wider">{campo.label}</p>
              <p className="text-sm font-medium text-gray-900 truncate">{campo.value || 'No especificado'}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Estado de la encuesta</span>
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">Pendiente</span>
        </div>
      </div>
    </div>
  );
};

export default DatosEstudiante;