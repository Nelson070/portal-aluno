import React from 'react';
import { Menu } from 'lucide-react';

export default function Header({ setSidebarOpen, activeTab }) {
  // Ajusta o nome visual de abas que possuem ID interno diferente
  const getHeaderTitle = () => {
    if (activeTab === 'Turmas') return 'Alunos da Mentoria';
    if (activeTab === 'Cronograma') return 'Cronograma por Aluno';
    if (activeTab === 'Cronograma Semanal') return 'Meu Cronograma Individual';
    return activeTab;
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        {/* Botão Hambúrguer que só aparece no Mobile */}
        <button 
          onClick={() => setSidebarOpen(true)} 
          className="lg:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100"
        >
          <Menu size={24} />
        </button>
        
        {/* Título Dinâmico da Tela */}
        <h2 className="text-xl font-semibold text-slate-800">
          {getHeaderTitle()}
        </h2>
      </div>
    </header>
  );
}