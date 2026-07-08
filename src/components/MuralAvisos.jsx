import React, { useState } from 'react';
import { Megaphone, Trash2, Clock, User } from 'lucide-react';

export default function MuralAvisos({ role, avisos, setAvisos }) {
  const [novoAviso, setNovoAviso] = useState('');
  const [categoria, setCategoria] = useState('Geral');

  const handlePublicar = () => {
    if (!novoAviso.trim()) return alert('Digite o conteúdo do aviso!');

    const novo = {
      id: Date.now(),
      texto: novoAviso,
      categoria: categoria,
      data: new Date().toLocaleDateString('pt-BR'),
      autor: 'Tutor'
    };

    setAvisos([novo, ...avisos]);
    setNovoAviso('');
    alert('Aviso publicado no mural dos alunos!');
  };

  const handleDeletar = (id) => {
    if (confirm('Deseja remover este aviso do mural?')) {
      setAvisos(avisos.filter(a => a.id !== id));
    }
  };

  // Cores dinâmicas por categoria
  const getBadgeColor = (cat) => {
    switch (cat) {
      case 'Urgente': return 'bg-red-50 text-red-700 border-red-100';
      case 'Simulado': return 'bg-amber-50 text-amber-700 border-amber-100';
      default: return 'bg-blue-50 text-blue-700 border-blue-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* AREA DO TUTOR: Criar Aviso */}
      {role === 'tutor' && (
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <h4 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
            <Megaphone size={16} className="text-blue-600" /> Soltar Novo Comunicado
          </h4>
          <div className="space-y-3">
            <div className="flex gap-2">
              <select 
                value={categoria} 
                onChange={(e) => setCategoria(e.target.value)}
                className="px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold bg-white"
              >
                <option value="Geral">📢 Geral</option>
                <option value="Urgente">🚨 Urgente</option>
                <option value="Simulado">📝 Simulado</option>
              </select>
              <input 
                type="text"
                value={novoAviso}
                onChange={(e) => setNovoAviso(e.target.value)}
                placeholder="Ex: Próximo simulado geral agendado para domingo às 08h..."
                className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button 
              onClick={handlePublicar}
              className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
            >
              Publicar no Mural
            </button>
          </div>
        </div>
      )}

      {/* LISTAGEM DOS AVISOS (Comum para os dois) */}
      <div className="space-y-3">
        {avisos.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-4">Nenhum aviso ou instrução no mural por enquanto.</p>
        ) : (
          avisos.map((aviso) => (
            <div key={aviso.id} className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md transition-shadow flex justify-between items-start gap-4 animate-in fade-in-50 duration-200">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getBadgeColor(aviso.categoria)}`}>
                    {aviso.categoria.toUpperCase()}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1">
                    <Clock size={12} /> {aviso.data}
                  </span>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
                    <User size={12} /> Por: {aviso.autor}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-700 leading-relaxed">{aviso.texto}</p>
              </div>

              {role === 'tutor' && (
                <button 
                  onClick={() => handleDeletar(aviso.id)}
                  className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-50 transition-colors shrink-0"
                  title="Apagar Aviso"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}