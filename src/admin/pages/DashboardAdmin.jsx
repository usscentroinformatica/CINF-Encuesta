import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import SidebarAdmin from '../components/SidebarAdmin';
import ConfiguracionGeneral from './ConfiguracionGeneral';
import GestionPlantillas from './GestionPlantillas';
import GestionPreguntas from './GestionPreguntas';
import CopiarPlantilla from './CopiarPlantilla';
import CrearHoja from './CrearHoja';
import { Shield } from 'lucide-react';

const DashboardAdmin = () => {
  const [seccion, setSeccion] = useState('general');
  const { estudiante } = useAuth();

  const renderSeccion = () => {
    switch (seccion) {
      case 'general':
        return <ConfiguracionGeneral />;
      case 'plantillas':
        return <GestionPlantillas />;
      case 'preguntas':
        return <GestionPreguntas />;
      case 'colores':
        return <ConfiguracionGeneral />;
      case 'hojas':
        return <ConfiguracionGeneral />;
      case 'copia':
        return <CopiarPlantilla />;
      case 'crearHoja':
        return <CrearHoja />;
      default:
        return <ConfiguracionGeneral />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin seccionActiva={seccion} onSeccionChange={setSeccion} />
      <div className="flex-1 p-8 overflow-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-primary-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Panel de Administración
              </h1>
              <p className="text-gray-600 mt-1">
                👋 Bienvenido, <span className="font-semibold">{estudiante?.nombre || 'Administrador'}</span>
              </p>
            </div>
          </div>
          <p className="text-gray-500 text-sm mt-2">
            Gestiona la configuración de la encuesta en tiempo real
          </p>
        </div>
        
        {renderSeccion()}
      </div>
    </div>
  );
};

export default DashboardAdmin;