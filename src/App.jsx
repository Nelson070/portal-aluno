import React, { useState } from 'react';
import { 
  LayoutDashboard, Users, FilePlus, CheckSquare, 
  FileText, BarChart2, Bell, User, GraduationCap, 
  BookOpen, Folder, Menu, X, Upload, File, Plus, Download, ExternalLink, Video, Megaphone
} from 'lucide-react';

export default function App() {
  const [role, setRole] = useState('tutor'); 
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Dashboard');
  
  // Estados para os Modais Interativos (O toque de mestre para a apresentação)
  const [isTurmaModalOpen, setIsTurmaModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const isTutor = role === 'tutor';
  const themeColor = isTutor ? 'bg-blue-600' : 'bg-emerald-600';
  const themeText = isTutor ? 'text-blue-600' : 'text-emerald-600';
  const themeHover = isTutor ? 'hover:bg-blue-50' : 'hover:bg-emerald-50';
  const themeActive = isTutor ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700';

  const tutorMenu = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { icon: <Users size={20} />, label: 'Turmas' },
    { icon: <FilePlus size={20} />, label: 'Publicações' },
    { icon: <CheckSquare size={20} />, label: 'Correção' },
  ];

  const alunoMenu = [
    { icon: <LayoutDashboard size={20} />, label: 'Início' },
    { icon: <BookOpen size={20} />, label: 'Aulas e Materiais' },
    { icon: <CheckSquare size={20} />, label: 'Minhas Atividades' },
  ];

  const currentMenu = isTutor ? tutorMenu : alunoMenu;

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setActiveTab(newRole === 'tutor' ? 'Dashboard' : 'Início');
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans antialiased overflow-hidden">
      
      {/* SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-20 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        <div>
          <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-lg">
              <GraduationCap className={themeText} size={28} />
              <span>Mentoria PM</span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-md text-slate-500 hover:bg-slate-100">
              <X size={20} />
            </button>
          </div>

          <div className="p-4 mx-4 my-3 bg-slate-100 rounded-xl flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Mudar Visão:</span>
            <button 
              onClick={() => handleRoleChange(isTutor ? 'aluno' : 'tutor')}
              className={`text-xs font-bold px-3 py-1.5 rounded shadow-sm text-white transition-colors ${themeColor}`}
            >
              {isTutor ? 'Ir p/ Aluno' : 'Ir p/ Tutor'}
            </button>
          </div>

          <nav className="px-4 space-y-1 overflow-y-auto">
            <p className="text-[11px] font-bold text-slate-400 uppercase px-2 mb-2">
              {isTutor ? 'Portal do Tutor' : 'Portal do Aluno'}
            </p>
            {currentMenu.map((item, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(item.label)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-slate-600 ${themeHover} ${activeTab === item.label ? themeActive : ''}`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <div className="p-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400 font-medium">v1.2.0 Protótipo Completo</p>
        </div>
      </aside>

      {/* ÁREA PRINCIPAL */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* HEADER SUPERIOR */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100">
              <Menu size={24} />
            </button>
            <h2 className="text-xl font-semibold text-slate-800">{activeTab}</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-800">{isTutor ? 'Sgt. Silva (Tutor)' : 'Lucas Alencar (Aluno)'}</p>
                <p className="text-xs text-slate-500">{isTutor ? 'Administrador' : 'Turma Alfa - PMMA'}</p>
              </div>
              <div className={`h-10 w-10 rounded-full text-white flex items-center justify-center font-bold shadow-md ${themeColor}`}>
                {isTutor ? 'S' : 'L'}
              </div>
            </div>
          </div>
        </header>

        {/* CONTEÚDO DINÂMICO */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            
            {/* ==================== TELAS DO TUTOR ==================== */}
            {isTutor && activeTab === 'Dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500 font-medium">Total de Alunos</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">48</p>
                    <span className="text-xs text-emerald-600 font-medium">↑ 12% este mês</span>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500 font-medium">Turmas Ativas</p>
                    <p className="text-3xl font-bold text-slate-800 mt-1">2</p>
                    <span className="text-xs text-slate-400">Alfa e Bravo</span>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500 font-medium">Aguardando Correção</p>
                    <p className="text-3xl font-bold text-amber-600 mt-1">14</p>
                    <span className="text-xs text-amber-600 font-medium">Redações/Simulados</span>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <p className="text-sm text-slate-500 font-medium">Média Geral da Mentoria</p>
                    <p className="text-3xl font-bold text-blue-600 mt-1">74.5%</p>
                    <span className="text-xs text-slate-400">Último Simulado</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
                    <h3 className="font-bold text-slate-800 text-lg mb-4">Envios Recentes de Alunos</h3>
                    <div className="space-y-4">
                      {['Carlos Eduardo', 'Fernanda Lima', 'Roberto Alves'].map((aluno, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">{aluno[0]}</div>
                            <div>
                              <p className="text-sm font-semibold text-slate-700">{aluno}</p>
                              <p className="text-xs text-slate-400">Redação - Tema: Segurança Pública e Cidadania</p>
                            </div>
                          </div>
                          <button onClick={() => setActiveTab('Correção')} className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-blue-700">
                            Corrigir
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 text-lg mb-4">Quadro de Avisos</h3>
                    <div className="space-y-3">
                      <div className="p-3 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl">
                        <p className="text-xs font-bold text-amber-800">Simulado CFO Próximo Domingo</p>
                        <p className="text-xs text-amber-700 mt-0.5">Início pontual às 13h, padrão banca FGV.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {isTutor && activeTab === 'Turmas' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">Minhas Turmas Ativas</h3>
                    <p className="text-sm text-slate-500">Controle e visão geral de desempenho por grupo.</p>
                  </div>
                  {/* Evento para abrir o Modal */}
                  <button onClick={() => setIsTurmaModalOpen(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 shadow-md transition-transform active:scale-95">
                    <Plus size={18} /> Criar Nova Turma
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                      <h4 className="text-xl font-bold">Turma Alfa - PMMA</h4>
                      <p className="text-blue-100 text-xs mt-1">Foco: Soldado Combatente</p>
                    </div>
                    <div className="p-6 grid grid-cols-3 gap-4 text-center">
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <p className="text-xs text-slate-500 font-medium">Alunos</p>
                        <p className="text-lg font-bold text-slate-800 mt-0.5">28</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <p className="text-xs text-slate-500 font-medium">Aulas</p>
                        <p className="text-lg font-bold text-slate-800 mt-0.5">14</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <p className="text-xs text-slate-500 font-medium">Simulados</p>
                        <p className="text-lg font-bold text-slate-800 mt-0.5">5</p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 flex gap-2">
                      <button className="flex-1 text-center bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2 rounded-lg">Gerenciar Alunos</button>
                      <button onClick={() => setActiveTab('Publicações')} className="flex-1 text-center bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold py-2 rounded-lg">Publicar Conteúdo</button>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-700 to-slate-800 text-white">
                      <h4 className="text-xl font-bold">Turma Bravo - PMTO</h4>
                      <p className="text-slate-200 text-xs mt-1">Foco: Curso de Formação de Oficiais</p>
                    </div>
                    <div className="p-6 grid grid-cols-3 gap-4 text-center">
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <p className="text-xs text-slate-500 font-medium">Alunos</p>
                        <p className="text-lg font-bold text-slate-800 mt-0.5">20</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <p className="text-xs text-slate-500 font-medium">Aulas</p>
                        <p className="text-lg font-bold text-slate-800 mt-0.5">8</p>
                      </div>
                      <div className="bg-slate-50 p-3 rounded-xl">
                        <p className="text-xs text-slate-500 font-medium">Simulados</p>
                        <p className="text-lg font-bold text-slate-800 mt-0.5">3</p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 flex gap-2">
                      <button className="flex-1 text-center bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2 rounded-lg">Gerenciar Alunos</button>
                      <button onClick={() => setActiveTab('Publicações')} className="flex-1 text-center bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold py-2 rounded-lg">Publicar Conteúdo</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {isTutor && activeTab === 'Publicações' && (
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm max-w-3xl mx-auto">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-800">Publicar Novo Conteúdo</h3>
                  <p className="text-sm text-slate-500 mt-1">Insira vídeos, PDFs ou avisos na área do aluno.</p>
                </div>
                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Título do Conteúdo</label>
                    <input type="text" placeholder="Ex: Aula 04 - Direito Penal Militar" className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"/>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Tipo de Conteúdo</label>
                      <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
                        <option>Videoaula (MP4)</option>
                        <option>Material de Apoio (PDF, DOC)</option>
                        <option>Atividade / Redação</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Destinatário</label>
                      <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white">
                        <option>Turma Alfa - PMMA</option>
                        <option>Turma Bravo - PMTO</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Upload</label>
                    <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center flex flex-col items-center">
                      <Upload className="text-slate-400 mb-2" size={32} />
                      <p className="text-sm font-semibold text-slate-700">Arraste ou anexe o arquivo</p>
                      <p className="text-xs text-slate-400 mt-1">Suporta PDF, MP4, ZIP</p>
                    </div>
                  </div>
                  <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md">Publicar Conteúdo</button>
                </form>
              </div>
            )}

            {isTutor && activeTab === 'Correção' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-4xl mx-auto">
                <div className="border-b border-slate-100 pb-4 mb-6">
                  <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full">Aguardando Avaliação</span>
                  <h3 className="text-xl font-bold text-slate-800 mt-2">Redação: Segurança Pública no Século XXI</h3>
                  <p className="text-sm text-slate-500">Enviado por: Carlos Eduardo • Turma Alfa</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2 bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <File className="text-red-500" size={32} />
                      <div>
                        <p className="text-sm font-semibold text-slate-700">redacao_carlos_final.pdf</p>
                        <p className="text-xs text-slate-400">PDF • 2.4 MB</p>
                      </div>
                    </div>
                    <button className="p-2 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-600">
                      <Download size={18} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Nota (0 a 10)</label>
                      <input type="number" placeholder="9.5" className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm"/>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Feedback / Erros Cometidos</label>
                      <textarea rows="3" placeholder="Excelente coesão..." className="w-full px-4 py-2 rounded-xl border border-slate-200 text-sm"></textarea>
                    </div>
                    <button className="w-full py-2 bg-blue-600 text-white font-bold rounded-xl text-sm hover:bg-blue-700">Enviar Correção</button>
                  </div>
                </div>
              </div>
            )}


            {/* ==================== TELAS DO ALUNO ==================== */}
            {!isTutor && activeTab === 'Início' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-md">
                  <h3 className="text-2xl font-bold">Fala, Recruta Lucas!</h3>
                  <p className="text-emerald-100 text-sm mt-1">Faltam 84 dias para a prova da PM-MA. Mantenha a disciplina!</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm md:col-span-2">
                    <h4 className="font-bold text-slate-800 mb-3">Quadro de Avisos do Instrutor</h4>
                    <div className="p-4 bg-emerald-50 rounded-xl border-l-4 border-emerald-500 flex items-start gap-3">
                      <Megaphone className="text-emerald-600 shrink-0 mt-0.5" size={20} />
                      <div>
                        <p className="text-xs font-bold text-emerald-800">⚠️ ATENÇÃO - Cronograma Semanal Liberado</p>
                        <p className="text-xs text-emerald-700 mt-1">As metas de leitura da semana e o simulado de sábado já estão disponíveis.</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
                    <h4 className="font-bold text-slate-800 text-sm mb-2">Seu Desempenho</h4>
                    <div className="w-20 h-20 rounded-full border-4 border-emerald-500 flex items-center justify-center mx-auto my-3">
                      <span className="text-xl font-bold text-slate-800">82%</span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">Acima da média da turma (71%  )</p>
                  </div>
                </div>
              </div>
            )}

            {/* AULAS E MATERIAIS COM OS ÍCONES DA SUA LEGENDA */}
            {!isTutor && activeTab === 'Aulas e Materiais' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-800">Conteúdos Liberados</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Card 1: Aula (Ícone Azul) */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-4 shadow-sm">
                    <div className="p-3 bg-blue-500 text-white rounded-xl shadow-md">
                      <Video size={24} />
                    </div>
                    <div className="flex-1">
                      <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded uppercase">Aula</span>
                      <h4 className="font-bold text-slate-800 text-base mt-1">Aula 01 - Inquérito Policial Militar</h4>
                      <p className="text-slate-500 text-xs mt-0.5">MP4 • Gravada pelo Sgt. Silva</p>
                      {/* Abre modal de vídeo */}
                      <button onClick={() => setIsVideoModalOpen(true)} className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600 font-bold hover:underline">
                        Assistir Aula <ExternalLink size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Card 2: Material (Ícone Vermelho) */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-4 shadow-sm">
                    <div className="p-3 bg-red-500 text-white rounded-xl shadow-md">
                      <FileText size={24} />
                    </div>
                    <div className="flex-1">
                      <span className="text-[10px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded uppercase">Material</span>
                      <h4 className="font-bold text-slate-800 text-base mt-1">Resumo Esquematizado - Direito Constitucional</h4>
                      <p className="text-slate-500 text-xs mt-0.5">PDF • 4.8 MB</p>
                      <a href="#" className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-600 font-bold hover:underline">
                        Baixar Arquivo <Download size={14} />
                      </a>
                    </div>
                  </div>

                  {/* Card 3: Simulado (Ícone Laranja) */}
                  <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-start gap-4 shadow-sm">
                    <div className="p-3 bg-orange-500 text-white rounded-xl shadow-md">
                      <BarChart2 size={24} />
                    </div>
                    <div className="flex-1">
                      <span className="text-[10px] font-bold bg-orange-100 text-orange-700 px-2 py-0.5 rounded uppercase">Simulado</span>
                      <h4 className="font-bold text-slate-800 text-base mt-1">Simulado Geral 02 - Padrão FGV</h4>
                      <p className="text-slate-500 text-xs mt-0.5">60 Questões • Tempo Limite: 4h</p>
                      <button onClick={() => setActiveTab('Minhas Atividades')} className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600 font-bold hover:underline">
                        Acessar Simulado <ExternalLink size={14} />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {!isTutor && activeTab === 'Minhas Atividades' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h3 className="font-bold text-slate-800 text-lg">Minhas Entregas</h3>
                  <p className="text-sm text-slate-500">Acompanhe os prazos e notas dadas pelo tutor.</p>
                </div>
                <div className="divide-y divide-slate-100">
                  <div className="p-4 flex justify-between items-center bg-slate-50/50">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">Redação - Tema: Segurança e Cidadania</h4>
                      <p className="text-xs text-slate-400">Prazo: Expirado</p>
                    </div>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full">Nota: 9.5</span>
                  </div>
                  <div className="p-4 flex justify-between items-center">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">Simulado Mensal Geral 02</h4>
                      <p className="text-xs text-slate-400">Prazo: Restam 3 dias</p>
                    </div>
                    <button className="bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-emerald-700 shadow">
                      Responder
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>

      {/* ==================== INTERACTION MODALS (Efeito UAU) ==================== */}
      
      {/* MODAL 1: CRIAR TURMA */}
      {isTurmaModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">Criar Nova Turma</h3>
              <button onClick={() => setIsTurmaModalOpen(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nome da Turma</label>
                <input type="text" placeholder="Ex: Turma Charlie - PMCE" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Foco / Cargo</label>
                <input type="text" placeholder="Ex: Oficial / Soldado" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setIsTurmaModalOpen(false)} className="flex-1 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl text-sm hover:bg-slate-200">Cancelar</button>
                <button onClick={() => setIsTurmaModalOpen(false)} className="flex-1 py-2 bg-blue-600 text-white font-semibold rounded-xl text-sm hover:bg-blue-700">Salvar Turma</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: ASSISTIR AULA */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-800 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center p-4 bg-slate-800 text-white">
              <h3 className="font-bold text-sm">Reproduzindo: Aula 01 - Inquérito Policial Militar</h3>
              <button onClick={() => setIsVideoModalOpen(false)} className="text-slate-400 hover:text-white p-1 rounded-lg">
                <X size={20} />
              </button>
            </div>
            {/* Player Simulado */}
            <div className="aspect-video bg-black flex flex-col items-center justify-center text-slate-500 p-6 text-center">
              <Video size={48} className="text-slate-700 mb-2 animate-pulse" />
              <p className="text-sm text-slate-400 font-medium">Aqui abriria o Streaming de Vídeo integrado (Vimeo/YouTube/Drive)</p>
              <p className="text-xs text-slate-600 mt-1">Interface de alta fidelidade simulada com sucesso.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}