import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { CheckCircle, Home } from 'lucide-react';

const GraciasPage = () => {
  const { estudiante, logout } = useAuth();
  const navigate = useNavigate();

  const handleInicio = () => { logout(); navigate('/login'); };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 rounded-full p-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">¡Encuesta Completada!</h2>
          <p className="text-gray-600 mb-2">Muchas gracias por tu participación</p>
          {estudiante && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-500">
                <span className="font-medium">{estudiante.nombre}</span>
                <span className="mx-2">•</span>
                <span className="font-medium">{estudiante.curso}</span>
              </p>
            </div>
          )}
          <div className="mt-8 space-y-3">
            <p className="text-sm text-gray-500">Tus respuestas han sido registradas exitosamente</p>
            <button onClick={handleInicio} className="inline-flex items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors">
              <Home className="w-5 h-5 mr-2" /> Volver al inicio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GraciasPage;