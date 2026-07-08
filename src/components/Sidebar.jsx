import React from 'react';
import { X, LayoutDashboard, Users, Calendar, FilePlus, CheckSquare, BookOpen } from 'lucide-react';

export default function Sidebar({ 
  sidebarOpen, 
  setSidebarOpen, 
  role, 
  handleRoleChange, 
  activeTab, 
  setActiveTab, 
  logoImg,
  themeColor,
  themeHover,
  themeActive
}) {
  const isTutor = role === 'tutor';

  const tutorMenu = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { icon: <Users size={20} />, label: 'Alunos da Mentoria', tabTarget: 'Turmas' },
    { icon: <Calendar size={20} />, label: 'Cronograma por Aluno', tabTarget: 'Cronograma' },
    { icon: <FilePlus size={20} />, label: 'Publicações' },
    { icon: <CheckSquare size={20} />, label: 'Correção' },
  ];

  const alunoMenu = [
    { icon: <LayoutDashboard size={20} />, label: 'Início' },
    { icon: <Calendar size={20} />, label: 'Meu Cronograma Individual', tabTarget: 'Cronograma Semanal' },
    { icon: <BookOpen size={20} />, label: 'Aulas e Materiais' },
    { icon: <CheckSquare size={20} />, label: 'Minhas Atividades' },
  ];

  const currentMenu = isTutor ? tutorMenu : alunoMenu;

  return (
    <aside className={`fixed inset-y-0 left-0 z-20 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
      <div>
        {/* LOGO */}
        <div className="h-20 flex items-center justify-between px-4 border-b border-slate-800 bg-slate-900 text-white">
          <div className="flex items-center gap-3 font-bold text-lg">
            <img src={logoImg} alt="Comando Mental" className="h-12 w-12 rounded-xl object-cover border border-slate-700 shadow-md" />
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-black tracking-wider text-slate-100 uppercase">Comando Mental</span>
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Mentoria Online</span>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-md text-slate-400 hover:bg-slate-800"><X size={20} /></button>
        </div>

        {/* ALTERNADOR DE VISÃO */}
        <div className="p-4 mx-4 my-3 bg-slate-100 rounded-xl flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Mudar Visão:</span>
          <button onClick={() => handleRoleChange(isTutor ? 'aluno' : 'tutor')} className={`text-xs font-bold px-3 py-1.5 rounded shadow-sm text-white transition-colors ${themeColor}`}>
            {isTutor ? 'Ir p/ Aluno' : 'Ir p/ Tutor'}
          </button>
        </div>

        {/* NAVEGAÇÃO INTERNA */}
        <nav className="px-4 space-y-1 overflow-y-auto">
          <p className="text-[11px] font-bold text-slate-400 uppercase px-2 mb-2">{isTutor ? 'Portal do Tutor' : 'Portal do Aluno'}</p>
          {currentMenu.map((item, index) => {
            const targetTab = item.tabTarget || item.label;
            const isSelected = activeTab === targetTab;

            return (
              <button
                key={index}
                onClick={() => setActiveTab(targetTab)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-slate-600 ${themeHover} ${isSelected ? themeActive : ''}`}
              >
                {item.icon} {item.label}
              </button>
            );
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-slate-100 text-center">
        <p className="text-xs text-slate-400 font-medium">v2.0.0 Projeto Estruturado</p>
      </div>
    </aside>
  );
}