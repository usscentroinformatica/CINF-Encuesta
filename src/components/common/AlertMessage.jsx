import React from 'react';
import { CheckCircle, AlertCircle, Info, XCircle } from 'lucide-react';

const AlertMessage = ({ type, title, message, onClose }) => {
  const types = {
    success: { icon: CheckCircle, bgColor: 'bg-green-50', borderColor: 'border-green-400', textColor: 'text-green-800', iconColor: 'text-green-400' },
    error: { icon: XCircle, bgColor: 'bg-red-50', borderColor: 'border-red-400', textColor: 'text-red-800', iconColor: 'text-red-400' },
    warning: { icon: AlertCircle, bgColor: 'bg-yellow-50', borderColor: 'border-yellow-400', textColor: 'text-yellow-800', iconColor: 'text-yellow-400' },
    info: { icon: Info, bgColor: 'bg-blue-50', borderColor: 'border-blue-400', textColor: 'text-blue-800', iconColor: 'text-blue-400' }
  };
  const config = types[type] || types.info;
  const Icon = config.icon;
  return (
    <div className={`rounded-md border ${config.bgColor} ${config.borderColor} p-4`}>
      <div className="flex">
        <div className="flex-shrink-0"><Icon className={`h-5 w-5 ${config.iconColor}`} aria-hidden="true" /></div>
        <div className="ml-3 flex-1">
          {title && <h3 className={`text-sm font-medium ${config.textColor}`}>{title}</h3>}
          {message && <div className={`text-sm ${config.textColor} mt-1`}><p>{message}</p></div>}
        </div>
        {onClose && <div className="ml-auto pl-3"><button onClick={onClose} className="inline-flex rounded-md p-1.5 hover:bg-gray-100"><XCircle className="h-5 w-5 text-gray-400" /></button></div>}
      </div>
    </div>
  );
};

export default AlertMessage;