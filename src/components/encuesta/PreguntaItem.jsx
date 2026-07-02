import React from 'react';

const PreguntaItem = ({ id, texto, value, onChange, error, colorPrimario }) => {
  const opciones = [1, 2, 3, 4, 5];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:border-primary-300 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
        <div className="mb-3 sm:mb-0 sm:mr-4 flex-1">
          <label className="block text-sm font-medium text-gray-700">{texto}<span className="text-red-500 ml-1">*</span></label>
          {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
        </div>
        <div className="flex items-center space-x-1 sm:space-x-2">
          <span className="text-xs text-gray-500 mr-1">1</span>
          {opciones.map((opcion) => (
            <label key={opcion} className={`relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full cursor-pointer transition-all ${value === opcion ? 'text-white shadow-md scale-110' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`} style={{ backgroundColor: value === opcion ? colorPrimario : undefined }}>
              <input type="radio" name={id} value={opcion} checked={value === opcion} onChange={() => onChange(opcion)} className="sr-only" />
              <span className="text-sm font-medium">{opcion}</span>
            </label>
          ))}
          <span className="text-xs text-gray-500 ml-1">5</span>
        </div>
      </div>
    </div>
  );
};

export default PreguntaItem;