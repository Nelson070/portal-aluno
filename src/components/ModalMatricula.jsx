import React from 'react';
import { X } from 'lucide-react';

export default function ModalMatricula({ 
  isOpen, 
  onClose, 
  inputNome, 
  setInputNome, 
  onConfirm 
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-800">Matricular Aluno na Mentoria</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>
        <div className="space-y-4">
          <input 
            type="text" 
            value={inputNome} 
            onChange={(e) => setInputNome(e.target.value)} 
            placeholder="Nome Completo do Candidato" 
            className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" 
          />
          <div className="flex gap-2">
            <button 
              onClick={onClose} 
              className="flex-1 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl text-sm hover:bg-slate-200 transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={onConfirm} 
              className="flex-1 py-2 bg-blue-600 text-white font-semibold rounded-xl text-sm hover:bg-blue-700 transition-colors"
            >
              Concluir Matrícula
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}