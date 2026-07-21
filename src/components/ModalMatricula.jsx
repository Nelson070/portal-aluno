import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function ModalMatricula({ 
  isOpen, 
  onClose, 
  inputNome, 
  setInputNome, 
  onConfirm 
}) {
  // Criando estados locais apenas para o Login e a Senha que o banco exige
  const [inputUsuario, setInputUsuario] = useState('');
  const [inputSenha, setInputSenha] = useState('');

  if (!isOpen) return null;

  const handleSubmeter = () => {
    if (!inputNome.trim() || !inputUsuario.trim() || !inputSenha.trim()) {
      return alert('Preencha todos os campos para matricular o recruta!');
    }

    // Passa o objeto completo com os dados para a função do componente Pai tratar
    onConfirm({
      nome: inputNome.trim(),
      usuario: inputUsuario.trim().toLowerCase(),
      senha: inputSenha
    });

    // Limpa os campos locais após o envio
    setInputUsuario('');
    setInputSenha('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-150">
        
        {/* Cabeçalho do Modal */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-800">Matricular Aluno na Mentoria</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X size={20} />
          </button>
        </div>

        {/* Campos de Entrada */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block">Nome do Aluno</label>
            <input 
              type="text" 
              value={inputNome} 
              onChange={(e) => setInputNome(e.target.value)} 
              placeholder="Nome Completo do Candidato" 
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" 
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block">Usuário de Acesso (Login)</label>
            <input 
              type="text" 
              value={inputUsuario} 
              onChange={(e) => setInputUsuario(e.target.value)} 
              placeholder="Ex: nelson.infra" 
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" 
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 mb-1 block">Senha Inicial</label>
            <input 
              type="password" 
              value={inputSenha} 
              onChange={(e) => setInputSenha(e.target.value)} 
              placeholder="Digite a senha do recruta" 
              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" 
            />
          </div>

          {/* Botões de Ação */}
          <div className="flex gap-2 pt-2">
            <button 
              onClick={onClose} 
              className="flex-1 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl text-sm hover:bg-slate-200 transition-colors"
            >
              Cancelar
            </button>
            <button 
              onClick={handleSubmeter} 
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