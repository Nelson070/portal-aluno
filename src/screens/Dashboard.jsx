import React from 'react';

export default function Dashboard({ totalAlunos, totalAulas }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-in fade-in duration-200">
      <h3 className="text-lg font-bold text-slate-800">Visão Geral da Mentoria</h3>
      <p className="text-xs text-slate-500 mt-1">Estatísticas de desempenho e controle de acessos ativos do Comando Mental.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Credenciais Ativas</p>
          <p className="text-2xl font-black text-slate-800 mt-1">{totalAlunos} Recrutas com Acesso</p>
          <span className="text-[11px] text-emerald-600 font-medium mt-1 block">● Contas operacionais</span>
        </div>
        
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Aulas Disponíveis</p>
          <p className="text-2xl font-black text-blue-600 mt-1">{totalAulas} Aulas Liberadas</p>
          <span className="text-[11px] text-slate-400 font-medium mt-1 block">Divididas por módulos estruturados</span>
        </div>
      </div>
    </div>
  );
}