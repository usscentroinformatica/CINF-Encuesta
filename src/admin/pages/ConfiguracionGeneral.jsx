import React, { useState } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import toast from 'react-hot-toast';

const ConfiguracionGeneral = () => {
  const { config, guardarConfig } = useConfig();
  const [formData, setFormData] = useState({
    titulo: config.titulo || '',
    subtitulo: config.subtitulo || '',
    descripcion: config.descripcion || '',
    dominioCorreo: config.dominioCorreo || '@uss.edu.pe',
    spreadsheetId: config.spreadsheetId || '',
    hojaBase: config.hojaBase || 'BaseUnificada',
    hojaRespuestas: config.hojaRespuestas || 'Respuestas'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await guardarConfig(formData);
    toast.success(success ? 'Configuración guardada exitosamente' : 'Error al guardar');
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-semibold mb-6">Configuración General</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div><label className="block text-sm font-medium text-gray-700">Título</label><input type="text" name="titulo" value={formData.titulo} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
          <div><label className="block text-sm font-medium text-gray-700">Subtítulo</label><input type="text" name="subtitulo" value={formData.subtitulo} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
        </div>
        <div><label className="block text-sm font-medium text-gray-700">Descripción</label><textarea name="descripcion" rows="3" value={formData.descripcion} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
        <div className="border-t pt-6"><h3 className="text-lg font-medium mb-4">Configuración de Google Sheets</h3>
          <div className="grid grid-cols-3 gap-6">
            <div><label className="block text-sm font-medium text-gray-700">Spreadsheet ID</label><input type="text" name="spreadsheetId" value={formData.spreadsheetId} onChange={handleChange} placeholder="ID de la hoja" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
            <div><label className="block text-sm font-medium text-gray-700">Hoja Base</label><input type="text" name="hojaBase" value={formData.hojaBase} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
            <div><label className="block text-sm font-medium text-gray-700">Hoja Respuestas</label><input type="text" name="hojaRespuestas" value={formData.hojaRespuestas} onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
          </div>
        </div>
        <div><label className="block text-sm font-medium text-gray-700">Dominio de Correo</label><input type="text" name="dominioCorreo" value={formData.dominioCorreo} onChange={handleChange} className="mt-1 block w-64 rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" /></div>
        <div className="flex justify-end"><button type="submit" className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">Guardar Configuración</button></div>
      </form>
    </div>
  );
};

export default ConfiguracionGeneral;