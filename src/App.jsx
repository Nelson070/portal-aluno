import React, { useState } from 'react';
import logoImg from './assets/logo.png';
import CronogramaTutor from './screens/CronogramaTutor';
import AulasAluno from './screens/AulasAluno';
import Dashboard from './screens/Dashboard';
import CentralRedacoes from './screens/CentralRedacoes';
import EvolucaoSimulados from './screens/EvolucaoSimulados';
import PublicacoesTutor from './screens/PublicacoesTutor';

import { 
  LayoutDashboard, Users, FilePlus, CheckSquare, 
  BookOpen, Menu, X, Upload, Video, Megaphone, Calendar, LogOut, Lock, User
} from 'lucide-react';

export default function App() {
  // --- ESTADOS DE AUTENTICAÇÃO E SESSÃO ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); 
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Form de Login
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // --- BANCO DE DADOS DE USUÁRIOS COMPARTILHADO (PRODUÇÃO COM HISTÓRICO DE SIMULADOS) ---
  const [alunos, setAlunos] = useState([
    { id: 'lucas', nome: 'Lucas Alencar', usuario: 'lucas', senha: '123', status: 'Focado', simulados: [62, 68, 75, 82] },
    { id: 'carlos', nome: 'Carlos Eduardo', usuario: 'carlos', senha: '123', status: 'Evoluindo', simulados: [55, 60, 64, 75] },
    { id: 'fernanda', nome: 'Fernanda Lima', usuario: 'fernanda', senha: '123', status: 'Excelente', simulados: [78, 82, 85, 88] },
    { id: 'roberto', nome: 'Roberto Alves', usuario: 'roberto', senha: '123', status: 'Alerta', simulados: [50, 48, 58, 64] },
    { id: 'ana', nome: 'Ana Clara', usuario: 'ana', senha: '123', status: 'Constante', simulados: [70, 72, 75, 79] }
  ]);

  // --- BANCO DE DADOS DE CRONOGRAMAS COMPARTILHADO ---
  const [cronogramas, setCronogramas] = useState({
    lucas: [
      { dia: 'Segunda-feira', materia: 'Direito Constitucional (Lucas)', meta: 'Foco em Direitos Individuais (Art. 5º) + 40 questões banca FGV.', concluida: false },
      { dia: 'Terça-feira', materia: 'Língua Portuguesa', meta: 'Interpretação de Texto Avançada e Tipologia Textual.', concluida: false },
      { dia: 'Quarta-feira', materia: 'Direito Penal Militar', meta: 'Crimes contra o serviço militar e o dever militar.', concluida: false },
      { dia: 'Quinta-feira', materia: 'Raciocínio Lógico', meta: 'Revisão de Proposições e início de Equivalências.', concluida: false },
      { dia: 'Sexta-feira', materia: 'História do Maranhão', meta: 'Leitura da Apostila 01 - Período Colonial.', concluida: false },
      { dia: 'Sábado', materia: 'Simulado focado em PM-MA', meta: 'Realizar Simulado Geral 02 na plataforma às 13:00.', concluida: false },
      { dia: 'Domingo', materia: 'Treino de TAF', meta: 'Corrida de 2.400m em pista + barra fixa.', concluida: false },
    ],
    carlos: [
      { dia: 'Segunda-feira', materia: 'Língua Portuguesa (Carlos)', meta: 'Reforço básico: Sintaxe, Oração Coordenada e Subordinada.', concluida: false },
      { dia: 'Terça-feira', materia: 'Direito Constitucional', meta: 'Artigos 1º ao 4º da CF + 20 questões comentadas.', concluida: false },
      { dia: 'Quarta-feira', materia: 'Raciocínio Lógico', meta: 'Negação de Proposições Simples e Compostas.', concluida: false },
      { dia: 'Quinta-feira', materia: 'Direito Penal Militar', meta: 'Conceito de crime militar e aplicação da lei penal militar.', concluida: false },
      { dia: 'Sexta-feira', materia: 'Geografia do Maranhão', meta: 'Clima e relevo do estado - foco no edital.', concluida: false },
      { dia: 'Sábado', materia: 'Simulado Parcial', meta: 'Resolver 30 questões de peso 2 para análise de pontos fracos.', concluida: false },
      { dia: 'Domingo', materia: 'Descanso Total', meta: 'Recuperação mental para iniciar a próxima meta.', concluida: false },
    ],
    fernanda: [
      { dia: 'Segunda-feira', materia: 'Direito Penal Militar (Fernanda)', meta: 'Avançado: Penas principais...', concluida: false },
      { dia: 'Terça-feira', materia: 'Direito Constitucional', meta: 'Organização do Estado...', concluida: false },
      { dia: 'Quarta-feira', materia: 'Língua Portuguesa', meta: 'Crase e Regência...', concluida: false },
      { dia: 'Quinta-feira', materia: 'Raciocínio Lógico', meta: 'Análise Combinatória...', concluida: false },
      { dia: 'Sexta-feira', materia: 'Legislação Institucional', meta: 'Estatuto dos PMs...', concluida: false },
      { dia: 'Sábado', materia: 'Simulado Completo', meta: 'Padrão Oficial...', concluida: false },
      { dia: 'Domingo', materia: 'TAF Avançado', meta: 'Simulado TAF...', concluida: false },
    ],
    roberto: [
      { dia: 'Segunda-feira', materia: 'Raciocínio Lógico (Roberto)', meta: 'Do zero...', concluida: false },
      { dia: 'Terça-feira', materia: 'Língua Portuguesa', meta: 'Ortografia...', concluida: false },
      { dia: 'Quarta-feira', materia: 'Direito Constitucional', meta: 'Direitos Sociais...', concluida: false },
      { dia: 'Quinta-feira', materia: 'Direito Penal Militar', meta: 'Leitura seca...', concluida: false },
      { dia: 'Sexta-feira', materia: 'História Regional', meta: 'Revolta de Beckman...', concluida: false },
      { dia: 'Sábado', materia: 'Revisão de Erros', meta: 'Refazer questões...', concluida: false },
      { dia: 'Domingo', materia: 'Caminhada', meta: 'Cardio leve...', concluida: false },
    ],
    ana: [
      { dia: 'Segunda-feira', materia: 'Língua Portuguesa (Ana)', meta: 'Morfologia...', concluida: false },
      { dia: 'Terça-feira', materia: 'Direito Penal Militar', meta: 'Lugar do crime...', concluida: false },
      { dia: 'Quarta-feira', materia: 'Direito Constitucional', meta: 'Remédios Constitucionais...', concluida: false },
      { dia: 'Quinta-feira', materia: 'Raciocínio Lógico', meta: 'Lógica de argumentação...', concluida: false },
      { dia: 'Sexta-feira', materia: 'Legislação Especial', meta: 'Abuso de autoridade...', concluida: false },
      { dia: 'Sábado', materia: 'Simulado Geral', meta: 'Resolver simulado...', concluida: false },
      { dia: 'Domingo', materia: 'Corrida TAF', meta: 'Corrida de 12min...', concluida: false },
    ]
  });

  const [selectedAlunoId, setSelectedAlunoId] = useState('lucas');

  // Banco de Dados de Módulos
  const [conteudosPublicados, setConteudosPublicados] = useState([
    { modulo: 'Módulo 01 - Introdução e Roteiro', titulo: 'Aula 01 - Como Estudar para a PM (Sgt. Silva)', tipo: 'Videoaula', anexoNome: 'cronograma_vertical_pm.pdf' },
    { modulo: 'Módulo 02 - Direito Constitucional', titulo: 'Aula 01 - Direitos Individuais e Coletivos (Art. 5º)', tipo: 'Videoaula', anexoNome: 'resumo_art5_esquematizado.pdf' },
  ]);

  // --- NOVO BANCO DE DADOS DE REDAÇÕES (ESTADO COMPARTILHADO) ---
  const [redacoes, setRedacoes] = useState([
    { id: 1, alunoId: 'lucas', alunoNome: 'Lucas Alencar', tema: 'A Crise do Sistema Penitenciário Brasileiro', status: 'Corrigido', arquivo: 'redacao_lucas_v1.pdf', nota: '9.2', feedback: 'Excelente introdução e repertório sócio-cultural. Atenção apenas à concordância nominal no 3º parágrafo.' },
    { id: 2, alunoId: 'carlos', alunoNome: 'Carlos Eduardo', tema: 'A Crise do Sistema Penitenciário Brasileiro', status: 'Aguardando Correção', arquivo: 'redacao_carlos_final.pdf', nota: '', feedback: '' }
  ]);

  const [inputTemaSelecionado, setInputTemaSelecionado] = useState('A Crise do Sistema Penitenciário Brasileiro');
  const [inputArquivoNome, setInputArquivoNome] = useState('');
  const [inputNovaNotaSimulado, setInputNovaNotaSimulado] = useState('');

  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideoTitle, setCurrentVideoTitle] = useState('');

  // --- LÓGICA: ALTERNAR STATUS DA META DO ALUNO (CHECKLIST) ---
  const handleToggleMeta = (alunoId, dia) => {
    const cronogramaAlterado = cronogramas[alunoId].map(item => {
      if (item.dia === dia) {
        return { ...item, concluida: !item.concluida };
      }
      return item;
    });

    setCronogramas({
      ...cronogramas,
      [alunoId]: cronogramaAlterado
    });
  };

  // --- LÓGICA: TUTOR LANÇAR NOVA NOTA DE SIMULADO ---
  const handleLancarSimulado = (alunoId) => {
    const notaNum = parseInt(inputNovaNotaSimulado);
    if (isNaN(notaNum) || notaNum < 0 || notaNum > 100) {
      return alert("Insira uma nota válida entre 0 e 100!");
    }

    const alunosAtualizados = alunos.map(aluno => {
      if (aluno.id === alunoId) {
        return {
          ...aluno,
          simulados: [...aluno.simulados, notaNum]
        };
      }
      return aluno;
    });

    setAlunos(alunosAtualizados);
    setInputNovaNotaSimulado('');
    alert("Nota do Simulado integrada ao gráfico de evolução!");
  };

  // --- SISTEMA DE LOGIN AUTENTICADO REAL ---
  const handleLogin = (e) => {
    e.preventDefault();
    const username = loginUsername.trim().toLowerCase();
    const password = loginPassword;

    if (username === 'admin' && password === 'admin123') {
      setCurrentUser({ role: 'tutor', nome: 'Sgt. Silva (Tutor)' });
      setIsAuthenticated(true);
      setActiveTab('Dashboard');
      return;
    }

    const alunoEncontrado = alunos.find(a => a.usuario === username && a.senha === password);
    if (alunoEncontrado) {
      setCurrentUser({ role: 'aluno', ...alunoEncontrado });
      setIsAuthenticated(true);
      setActiveTab('Início');
      return;
    }

    alert('Usuário ou senha incorretos! Verifique as credenciais.');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setLoginUsername('');
    setLoginPassword('');
  };

  // --- FUNÇÕES DA BANCA DE REDAÇÃO ---
  const handleEnviarRedacao = () => {
    if (!inputArquivoNome.trim()) return alert("Insira o nome do arquivo para simular o upload!");

    const novoEnvio = {
      id: Date.now(),
      alunoId: currentUser.id,
      alunoNome: currentUser.nome,
      tema: inputTemaSelecionado,
      status: 'Aguardando Correção',
      arquivo: inputArquivoNome.trim(),
      nota: '',
      feedback: ''
    };

    setRedacoes([novoEnvio, ...redacoes]);
    setInputArquivoNome('');
    alert("Redação submetida com sucesso para a banca do tutor!");
  };

  const handleSalvarCorrecao = (id, nota, feedback) => {
    const redacoesAtualizadas = redacoes.map(red => {
      if (red.id === id) {
        return { ...red, status: 'Corrigido', nota, feedback };
      }
      return red;
    });

    setRedacoes(redacoesAtualizadas);
    alert("Avaliação publicada com sucesso no painel do aluno!");
  };

  // --- CONFIGURAÇÃO DOS MENUS BASEADO NA SESSÃO LOGADA ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl border border-slate-800 flex flex-col items-center">
          <img src={logoImg} alt="Comando Mental" className="h-24 w-24 rounded-2xl object-cover border-2 border-slate-800 shadow-lg mb-4" />
          <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Comando Mental</h2>
          <p className="text-xs text-slate-400 font-bold tracking-widest uppercase mb-6">Portal de Estudos</p>

          <form onSubmit={handleLogin} className="w-full space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Usuário / Login</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400"><User size={16}/></span>
                <input type="text" value={loginUsername} onChange={(e) => setLoginUsername(e.target.value)} placeholder="Seu usuário de acesso" className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none" required />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Senha</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400"><Lock size={16}/></span>
                <input type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Sua senha secreta" className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none" required />
              </div>
            </div>
            <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm shadow-md transition-transform active:scale-95 uppercase tracking-wider">
              Entrar no Portal
            </button>
          </form>
          <p className="text-[10px] text-slate-400 mt-6 text-center font-medium">Suporte Técnico: contato@comandomental.com</p>
        </div>
      </div>
    );
  }

  const isTutor = currentUser.role === 'tutor';
  const menuItens = isTutor ? [
    { label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Gerenciar Alunos', icon: <Users size={20} />, tabTarget: 'DashboardTutor' },
    { label: 'Banca de Redação', icon: <FilePlus size={20} />, tabTarget: 'CentralRedacoes' },
    { label: 'Publicações', icon: <FilePlus size={20} /> },
  ] : [
    { label: 'Início', icon: <LayoutDashboard size={20} /> },
    { label: 'Meu Roteiro', icon: <Calendar size={20} />, tabTarget: 'Cronograma Semanal' },
    { label: 'Desempenho Geral', icon: <CheckSquare size={20} />, tabTarget: 'EvolucaoSimulados' },
    { label: 'Aulas e Materiais', icon: <BookOpen size={20} /> },
    { label: 'Minhas Redações', icon: <FilePlus size={20} />, tabTarget: 'CentralRedacoes' },
  ];

  const modulosUnicos = [...new Set(conteudosPublicados.map(c => c.modulo))];

  return (
    <div className="flex h-screen bg-slate-50 font-sans antialiased overflow-hidden">
      
      {/* SIDEBAR COM SUPORTE A LOGOUT */}
      <aside className={`fixed inset-y-0 left-0 z-20 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        <div>
          <div className="h-20 flex items-center justify-between px-4 border-b border-slate-800 bg-slate-900 text-white">
            <div className="flex items-center gap-3 font-bold text-lg">
              <img src={logoImg} alt="Comando Mental" className="h-12 w-12 rounded-xl object-cover border border-slate-700 shadow-md" />
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-black tracking-wider text-slate-100 uppercase">Comando Mental</span>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Mentoria PM</span>
              </div>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1 rounded-md text-slate-400 hover:bg-slate-800"><X size={20}/></button>
          </div>

          <nav className="px-4 space-y-1 overflow-y-auto mt-6">
            <p className="text-[11px] font-bold text-slate-400 uppercase px-2 mb-2">{isTutor ? 'Painel Administrativo' : 'Área do Aluno'}</p>
            {menuItens.map((item, index) => {
              const target = item.tabTarget || item.label;
              return (
                <button key={index} onClick={() => setActiveTab(target)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === target ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}>
                  {item.icon} {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100">
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-bold text-red-600 hover:bg-red-50 transition-colors">
            <LogOut size={18}/> Sair do Portal
          </button>
        </div>
      </aside>

      {/* PAINEL CENTRAL PRINCIPAL */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100"><Menu size={24} /></button>
            <h2 className="text-xl font-semibold text-slate-800">
              {activeTab === 'DashboardTutor' ? 'Gerenciar Alunos' : activeTab === 'CentralRedacoes' ? (isTutor ? 'Banca de Redação' : 'Minhas Redações') : activeTab === 'EvolucaoSimulados' ? 'Desempenho Geral' : activeTab}
            </h2>
          </div>
          <div className="text-sm font-medium text-slate-600">Olá, <span className="font-bold text-slate-800">{currentUser.nome}</span></div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">

            {/* ==================== SEÇÃO INTERNA DO TUTOR ==================== */}
            {isTutor && activeTab === 'Dashboard' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800">Visão Geral da Mentoria</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-400 font-bold uppercase">Credenciais Ativas</p>
                    <p className="text-2xl font-bold text-slate-800 mt-1">{alunos.length} Recrutas</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-400 font-bold uppercase">Aguardando Correção</p>
                    <p className="text-2xl font-bold text-amber-600 mt-1">
                      {redacoes.filter(r => r.status === 'Aguardando Correção').length} Redações
                    </p>
                  </div>
                </div>
              </div>
            )}

            {isTutor && activeTab === 'DashboardTutor' && (
              <CronogramaTutor 
                alunos={alunos} 
                setAlunos={setAlunos}
                cronogramas={cronogramas} 
                setCronogramas={setCronogramas}
                selectedAlunoId={selectedAlunoId} 
                setSelectedAlunoId={setSelectedAlunoId}
                inputNovaNotaSimulado={inputNovaNotaSimulado}
                setInputNovaNotaSimulado={setInputNovaNotaSimulado}
                handleLancarSimulado={handleLancarSimulado}
              />
            )}

            {isTutor && activeTab === 'Publicações' && (
  <PublicacoesTutor 
    conteudosPublicados={conteudosPublicados}
    setConteudosPublicados={setConteudosPublicados}
    modulosUnicos={modulosUnicos}
  />
)}
            {/* ==================== SEÇÃO INTERNA DO ALUNO ==================== */}
            {!isTutor && activeTab === 'Início' && (
              <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-6 rounded-2xl shadow-md border border-slate-700">
                <h3 className="text-xl font-black uppercase tracking-tight">Status do Recruta: {currentUser.nome}</h3>
                <p className="text-xs text-slate-400 mt-1">Sua conta está ativa. Siga as ordens do cronograma diário ao lado.</p>
              </div>
            )}

            {!isTutor && activeTab === 'Cronograma Semanal' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-4xl mx-auto animate-in fade-in duration-200">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Seu Roteiro de Estudos Individualizado</h3>
                <div className="relative border-l-2 border-slate-100 ml-4 pl-6 space-y-6">
                  {(cronogramas[currentUser.id] || []).map((item, index) => (
                    <div key={index} className="relative">
                      <div className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 border-white transition-colors duration-300 ${item.concluida ? 'bg-emerald-500' : 'bg-blue-600'}`} />
                      
                      <div className={`p-4 rounded-xl border transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${item.concluida ? 'bg-emerald-50/40 border-emerald-100 opacity-75 shadow-inner' : 'bg-slate-50/80 border-slate-100 shadow-sm'}`}>
                        <div>
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.dia}</span>
                          <h4 className={`text-base font-bold mt-0.5 transition-all ${item.concluida ? 'text-emerald-800 line-through' : 'text-slate-800'}`}>{item.materia}</h4>
                          <p className={`text-sm mt-1 transition-all ${item.concluida ? 'text-emerald-600/90' : 'text-slate-600'}`}>{item.meta}</p>
                        </div>

                        <button 
                          onClick={() => handleToggleMeta(currentUser.id, item.dia)}
                          className={`text-xs font-bold px-3.5 py-2 rounded-xl transition-all shadow-sm shrink-0 self-start sm:self-center uppercase tracking-wider active:scale-95 ${
                            item.concluida 
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200' 
                              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {item.concluida ? '✓ Cumprido' : 'Marcar Concluído'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!isTutor && activeTab === 'Aulas e Materiais' && (
              <AulasAluno 
                modulosUnicos={modulosUnicos} conteudosPublicados={conteudosPublicados}
                setCurrentVideoTitle={setCurrentVideoTitle} setIsVideoModalOpen={setIsVideoModalOpen}
              />
            )}

            {/* ==================== TELA COMPARTILHADA DE REDAÇÕES ==================== */}
            {activeTab === 'CentralRedacoes' && (
              <CentralRedacoes 
                role={currentUser.role}
                redacoes={redacoes}
                handleEnviarRedacao={handleEnviarRedacao}
                inputTemaSelecionado={inputTemaSelecionado}
                setInputTemaSelecionado={setInputTemaSelecionado}
                inputArquivoNome={inputArquivoNome}
                setInputArquivoNome={setInputArquivoNome}
                handleSalvarCorrecao={handleSalvarCorrecao}
                currentAlunoId={currentUser.id}
              />
            )}

            {/* ==================== TELA DE GRÁFICO DE RENDIMENTO DO ALUNO ==================== */}
            {activeTab === 'EvolucaoSimulados' && (
              <EvolucaoSimulados 
                role={currentUser.role}
                alunoDados={currentUser?.role === 'aluno' ? alunos.find(a => a.id === currentUser.id) : null}
                inputNovaNota={inputNovaNotaSimulado}
                setInputNovaNota={setInputNovaNotaSimulado}
                onLancarSimulado={handleLancarSimulado}
              />
            )}

          </div>
        </main>
      </div>

      {/* MODAL DO PLAYER DE VÍDEO COMPARTILHADO */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center p-4 bg-slate-800 text-white">
              <h3 className="font-bold text-sm">Reproduzindo: {currentVideoTitle}</h3>
              <button onClick={() => setIsVideoModalOpen(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <div className="aspect-video bg-black flex flex-col items-center justify-center text-slate-500">
              <Video size={48} className="text-blue-500 mb-2" />
              <p className="text-sm">Streaming operacional.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}