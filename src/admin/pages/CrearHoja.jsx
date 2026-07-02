import React, { useState } from 'react';
import { useConfig } from '../../contexts/ConfigContext';
import { configService } from '../../services/configService';
import toast from 'react-hot-toast';
import { Plus, FileSpreadsheet, FolderOpen, Loader2, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';

const CrearHoja = () => {
  const { config, guardarConfig } = useConfig();
  const [creando, setCreando] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [formData, setFormData] = useState({
    nombre: `Encuesta ${new Date().toLocaleDateString()}`,
    titulo: config.titulo || 'ENCUESTA DE SATISFACCIÓN DOCENTE',
    subtitulo: config.subtitulo || `${new Date().getFullYear()} JUNIO`,
    hojaBase: config.hojaBase || 'BaseUnificada',
    hojaRespuestas: config.hojaRespuestas || 'Respuestas'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCrear = async () => {
    if (!formData.nombre.trim()) {
      toast.error('❌ Ingresa un nombre para la hoja');
      return;
    }

    setCreando(true);
    setResultado(null);

    try {
      const preguntas = config.preguntas || [];
      const nombresPreguntas = preguntas.map((p, i) => `P${i+1}: ${p.texto || ''}`);

      const result = await configService.crearHojaCalculo({
        ...formData,
        preguntas: nombresPreguntas
      });

      if (result.exito) {
        setResultado({
          success: true,
          mensaje: result.mensaje,
          spreadsheetId: result.spreadsheetId,
          spreadsheetUrl: result.spreadsheetUrl,
          config: result.config
        });

        await guardarConfig({
          spreadsheetId: result.spreadsheetId
        });

        toast.success('✅ Hoja de cálculo creada exitosamente');
        
        setTimeout(() => {
          window.open(result.spreadsheetUrl, '_blank');
        }, 2000);
        
      } else {
        setResultado({
          success: false,
          mensaje: result.mensaje
        });
        toast.error('❌ Error al crear la hoja');
      }
    } catch (error) {
      setResultado({
        success: false,
        mensaje: error.message || 'Error al crear la hoja'
      });
      toast.error('❌ Error al crear la hoja');
    } finally {
      setCreando(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center gap-3 mb-6">
        <FileSpreadsheet className="w-8 h-8 text-green-600" />
        <div>
          <h2 className="text-2xl font-semibold">📊 Crear Nueva Hoja de Cálculo</h2>
          <p className="text-sm text-gray-500 mt-1">
            Se creará automáticamente en la carpeta <strong>CINFEncuesta</strong> de tu Google Drive
          </p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2 text-blue-800">
          <FolderOpen className="w-5 h-5" />
          <span className="font-medium">📁 Carpeta destino:</span>
          <span className="font-mono bg-blue-100 px-2 py-0.5 rounded">CINFEncuesta</span>
          <span className="text-sm text-blue-600 ml-2">(Se creará automáticamente si no existe)</span>
        </div>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nombre de la hoja <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
              placeholder="Encuesta 2026-06"
            />
            <p className="mt-1 text-xs text-gray-500">Este nombre se verá en tu Google Drive</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Título de la encuesta
            </label>
            <input
              type="text"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Subtítulo
            </label>
            <input
              type="text"
              name="subtitulo"
              value={formData.subtitulo}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Hoja Base
            </label>
            <input
              type="text"
              name="hojaBase"
              value={formData.hojaBase}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Hoja Respuestas
            </label>
            <input
              type="text"
              name="hojaRespuestas"
              value={formData.hojaRespuestas}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            />
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-600">
            <strong>📝 Preguntas a crear:</strong> {config.preguntas?.length || 0} preguntas
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Las preguntas se tomarán del editor de preguntas actual
          </p>
        </div>

        <button
          type="button"
          onClick={handleCrear}
          disabled={creando}
          className="w-full py-3 px-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg font-medium"
        >
          {creando ? (
            <><Loader2 className="w-6 h-6 animate-spin" /> Creando hoja de cálculo...</>
          ) : (
            <><Plus className="w-6 h-6" /> Crear Hoja de Cálculo</>
          )}
        </button>
      </form>

      {resultado && (
        <div className={`mt-6 p-4 rounded-lg border ${resultado.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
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
              {resultado.success && resultado.spreadsheetId && (
                <div className="mt-2 space-y-1">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">🔑 ID:</span> 
                    <code className="ml-2 bg-gray-100 px-2 py-0.5 rounded text-xs">{resultado.spreadsheetId}</code>
                  </p>
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">🔗 URL:</span>
                    <a 
                      href={resultado.spreadsheetUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="ml-2 text-green-600 hover:underline text-sm flex items-center gap-1"
                    >
                      Abrir hoja en Drive <ExternalLink className="w-3 h-3" />
                    </a>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-yellow-800">
          ⚠️ <strong>Importante:</strong> Después de crear la hoja, el <code className="bg-yellow-100 px-1 rounded">SPREADSHEET_ID</code> 
          se actualizará automáticamente en la configuración. La hoja se creará en la carpeta <strong>CINFEncuesta</strong> de tu Drive.
        </p>
      </div>
    </div>
  );
};

export default CrearHoja;