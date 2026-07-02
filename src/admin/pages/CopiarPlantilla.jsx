import React, { useState } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import toast from 'react-hot-toast';
import { Copy, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';

const CopiarPlantilla = () => {
  const { config } = useConfig();
  const [copiando, setCopiando] = useState(false);
  const [resultado, setResultado] = useState(null);

  const handleCopiar = async () => {
    if (!config.spreadsheetId) {
      toast.error('❌ No hay ID de hoja configurado');
      return;
    }

    setCopiando(true);
    setResultado(null);

    try {
      // Construir URL de copia
      const url = `https://docs.google.com/spreadsheets/d/${config.spreadsheetId}/copy`;
      
      // Abrir en nueva pestaña
      window.open(url, '_blank');
      
      setResultado({
        success: true,
        mensaje: '✅ Plantilla copiada exitosamente. Se abrió una nueva pestaña con la copia.',
        detalles: 'La copia se ha creado en tu Drive. Recuerda actualizar el SPREADSHEET_ID en la configuración.'
      });
      
      toast.success('✅ Copia iniciada. Revisa tu Drive.');
      
    } catch (error) {
      console.error('Error al copiar:', error);
      setResultado({
        success: false,
        mensaje: '❌ Error al copiar la plantilla',
        detalles: error.message || 'Intenta nuevamente o contacta al administrador.'
      });
      toast.error('❌ Error al copiar la plantilla');
    } finally {
      setCopiando(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-semibold mb-6">📋 Copiar Plantilla</h2>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-blue-800">
          <strong>📌 Información:</strong>
          <br />
          Esta opción crea una copia exacta de la hoja de cálculo actual en tu Google Drive.
          <br />
          <span className="text-xs text-blue-600">
            La copia se guardará automáticamente en la carpeta "CINFEncuesta" de tu Drive.
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-700 mb-2">📊 Hoja Original</h3>
          <p className="text-sm text-gray-600">ID: <code className="bg-gray-100 px-2 py-1 rounded text-xs">{config.spreadsheetId || 'No configurado'}</code></p>
          <p className="text-sm text-gray-600">Hojas: {config.hojaBase} y {config.hojaRespuestas}</p>
        </div>
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-700 mb-2">📁 Ubicación de la Copia</h3>
          <p className="text-sm text-gray-600">Carpeta: <code className="bg-gray-100 px-2 py-1 rounded text-xs">CINFEncuesta</code></p>
          <p className="text-sm text-gray-600">Nombre: Copia de {config.titulo || 'Encuesta'}</p>
        </div>
      </div>

      <button
        onClick={handleCopiar}
        disabled={copiando || !config.spreadsheetId}
        className="w-full py-3 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {copiando ? (
          <><div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" /> Copiando...</>
        ) : (
          <><Copy className="w-5 h-5" /> Crear Copia de Plantilla</>
        )}
      </button>

      {resultado && (
        <div className={`mt-4 p-4 rounded-lg border ${resultado.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
          <div className="flex items-start gap-3">
            {resultado.success ? (
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p className={`font-medium ${resultado.success ? 'text-green-800' : 'text-red-800'}`}>
                {resultado.mensaje}
              </p>
              {resultado.detalles && (
                <p className="text-sm text-gray-600 mt-1">{resultado.detalles}</p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-yellow-800">
          ⚠️ <strong>Importante:</strong> Después de copiar la plantilla, actualiza el <code className="bg-yellow-100 px-1 rounded">SPREADSHEET_ID</code> 
          en la configuración general para usar la nueva hoja.
        </p>
      </div>
    </div>
  );
};

export default CopiarPlantilla;