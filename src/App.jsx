import React, { useState, useEffect } from 'react';
import axios from 'axios';
import logoImg from './assets/logo.png';
import CronogramaTutor from './screens/CronogramaTutor';
import AulasAluno from './screens/AulasAluno';
import CentralRedacoes from './screens/CentralRedacoes';
import EvolucaoSimulados from './screens/EvolucaoSimulados';
import PublicacoesTutor from './screens/PublicacoesTutor';
import MuralAvisos from './components/MuralAvisos';

import { 
  LayoutDashboard, Users, FilePlus, CheckSquare, 
  BookOpen, Menu, X, Video, Megaphone, Calendar, LogOut, Lock, User, Trophy
} from 'lucide-react';

const API_URL = 'https://comando-mental-backend.onrender.com/api';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); 
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [alunos, setAlunos] = useState([]);
  const [cronogramas, setCronogramas] = useState({});
  const [selectedAlunoId, setSelectedAlunoId] = useState('');
  const [conteudosPublicados, setConteudosPublicados] = useState([]);
  const [redacoes, setRedacoes] = useState([]);
  const [avisos, setAvisos] = useState([]);

  const [inputTemaSelecionado, setInputTemaSelecionado] = useState('A Crise do Sistema Penitenciário Brasileiro');
  const [inputArquivoNome, setInputArquivoNome] = useState('');
  const [inputNovaNotaSimulado, setInputNovaNotaSimulado] = useState('');

  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideoTitle, setCurrentVideoTitle] = useState('');

  useEffect(() => {
    fetchAvisos();
    fetchConteudos();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      if (currentUser?.role === 'tutor') {
        fetchDadosTutor();
      } else {
        fetchDadosAluno();
      }
    }
  }, [isAuthenticated, currentUser]);

  const fetchAvisos = async () => {
    try {
      const response = await axios.get(`${API_URL}/avisos`);
      setAvisos(response.data);
    } catch (error) {
      console.error("Erro ao buscar avisos:", error);
    }
  };

  const fetchConteudos = async () => {
    try {
      const response = await axios.get(`${API_URL}/conteudos`);
      setConteudosPublicados(response.data);
    } catch (error) {
      console.error("Erro ao buscar conteúdos:", error);
    }
  };

  const fetchDadosTutor = async () => {
    try {
      const resAlunos = await axios.get(`${API_URL}/alunos`);
      setAlunos(resAlunos.data);
      if (resAlunos.data.length > 0) setSelectedAlunoId(resAlunos.data[0].id);

      const resRedacoes = await axios.get(`${API_URL}/redacoes`);
      setRedacoes(resRedacoes.data);
    } catch (error) {
      console.error("Erro ao carregar dados do tutor:", error);
    }
  };

  const fetchDadosAluno = async () => {
    try {
      const resCronograma = await axios.get(`${API_URL}/cronogramas/${currentUser.id}`);
      setCronogramas(prev => ({ ...prev, [currentUser.id]: resCronograma.data }));

      const resRedacoes = await axios.get(`${API_URL}/redacoes/${currentUser.id}`);
      setRedacoes(resRedacoes.data);
    } catch (error) {
      console.error("Erro ao carregar dados do aluno:", error);
    }
  };

  const handleCadastrarAluno = async (dadosNovoAluno) => {
    try {
      const response = await axios.post(`${API_URL}/auth/cadastro-aluno`, dadosNovoAluno);
      setAlunos([...alunos, response.data]);
      if (alunos.length === 0) {
        setSelectedAlunoId(response.data.id);
      }
      alert("Recruta matriculado com sucesso no Supabase!");
    } catch (error) {
      console.error("Erro ao cadastrar aluno:", error);
      alert(error.response?.data?.error || "Erro ao matricular o aluno no servidor.");
    }
  };

  const handleToggleMeta = async (alunoId, dia) => {
    try {
      const metaAtual = cronogramas[alunoId]?.find(item => item.dia === dia);
      if (!metaAtual) return;

      const novoStatus = !metaAtual.concluida; 
      
      await axios.put(`${API_URL}/cronogramas/${alunoId}/toggle`, { dia, concluida: novoStatus });

      setCronogramas({
        ...cronogramas,
        [alunoId]: cronogramas[alunoId].map(item => 
          item.dia === dia ? { ...item, concluida: novoStatus } : item
        )
      });
    } catch (error) {
      alert("Erro ao atualizar o status da meta no servidor.");
    }
  };

  const handleLancarSimulado = async (alunoId) => {
    const notaNum = parseInt(inputNovaNotaSimulado);
    if (isNaN(notaNum) || notaNum < 0 || notaNum > 100) {
      return alert("Insira uma nota válida entre 0 e 100!");
    }

    try {
      await axios.post(`${API_URL}/simulados`, { aluno_id: alunoId, nota: notaNum });
      
      setAlunos(alunos.map(aluno => {
        if (aluno.id === alunoId) {
          return { ...aluno, simulados: [...(aluno.simulados || []), notaNum] };
        }
        return aluno;
      }));

      setInputNovaNotaSimulado('');
      alert("Nota do Simulado integrada ao banco com sucesso!");
    } catch (error) {
      alert("Erro ao salvar a nota do simulado.");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const username = loginUsername.trim().toLowerCase();
    const password = loginPassword;

    try {
      const response = await axios.post(`${API_URL}/auth/login`, { usuario: username, senha: password });
      
      if (response.data && response.data.id) {
        const user = response.data;
        setCurrentUser(user);
        setIsAuthenticated(true);
        setActiveTab(user.role === 'tutor' ? 'Dashboard' : 'Início');
      } else {
        alert('Usuário ou senha incorretos!');
      }
    } catch (error) {
      console.error(error);
      if (error.response && error.response.status === 401) {
        alert('Usuário ou senha incorretos! Verifique os dados.');
      } else {
        alert('Falha na autenticação. Verifique se o backend está online.');
      }
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setLoginUsername('');
    setLoginPassword('');
  };

  const handleEnviarRedacao = async (arquivoObjeto) => {
    if (!arquivoObjeto) return alert("Por favor, selecione um arquivo válido no seu computador!");

    try {
      const formData = new FormData();
      formData.append('alunoId', currentUser.id);
      formData.append('alunoNome', currentUser.nome);
      formData.append('tema', inputTemaSelecionado);
      formData.append('arquivo', arquivoObjeto);

      const response = await axios.post(`${API_URL}/redacoes`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setRedacoes([response.data, ...redacoes]);
      setInputArquivoNome('');
      alert("Redação submetida com sucesso! O arquivo foi enviado diretamente para a nuvem do Supabase.");
    } catch (error) {
      console.error("Erro ao enviar redação:", error);
      alert(error.response?.data?.error || "Erro ao efetuar o upload do arquivo para o servidor.");
    }
  };

  const handleSalvarCorrecao = async (id, nota, feedback) => {
    try {
      await axios.put(`${API_URL}/redacoes/${id}/correcao`, { nota, feedback });
      
      setRedacoes(redacoes.map(red => 
        red.id === id ? { ...red, status: 'Corrigido', nota, feedback } : red
      ));
      alert("Avaliação publicada com sucesso!");
    } catch (error) {
      alert("Erro ao salvar correção.");
    }
  };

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

  const isTutor = currentUser?.role === 'tutor';
  const menuItens = isTutor ? [
    { label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'Gerenciar Alunos', icon: <Users size={20} />, tabTarget: 'DashboardTutor' },
    { label: 'Banca de Redação', icon: <FilePlus size={20} />, tabTarget: 'CentralRedacoes' },
    { label: 'Simulados & Ranking', icon: <Trophy size={20} />, tabTarget: 'EvolucaoSimulados' }, // <-- NOVA ABA DO TUTOR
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
      
      <aside className={`fixed inset-y-0 left-0 z-20 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0`}>
        <div>
          <div className="h-20 flex items-center justify-between px-4 border-b border-slate-800 bg-slate-900 text-white">
            <div className="flex items-center gap-3 font-bold text-lg">
              <img src={logoImg} alt="Comando Mental" className="h-12 w-12 rounded-xl object-cover border border-slate-700 shadow-md" />
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-black tracking-wider text-slate-100 uppercase">Comando Mental</span>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Carreiras Policiais</span>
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

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-md text-slate-600 hover:bg-slate-100"><Menu size={24} /></button>
            <h2 className="text-xl font-semibold text-slate-800">
              {activeTab === 'DashboardTutor' ? 'Gerenciar Alunos' : activeTab === 'CentralRedacoes' ? (isTutor ? 'Banca de Redação' : 'Minhas Redações') : activeTab === 'EvolucaoSimulados' ? (isTutor ? 'Simulados & Ranking' : 'Desempenho Geral') : activeTab}
            </h2>
          </div>
          <div className="text-sm font-medium text-slate-600">Olá, <span className="font-bold text-slate-800">{currentUser?.nome}</span></div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">

            {isTutor && activeTab === 'Dashboard' && (
              <div className="space-y-6">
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

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-base font-bold text-slate-800 mb-2">📢 Mural Informativo do Comando</h3>
                  <p className="text-xs text-slate-400 mb-4">Publique ou remova avisos rápidos visíveis instantaneamente para todos os alunos logados.</p>
                  <MuralAvisos role="tutor" avisos={avisos} setAvisos={setAvisos} />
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
                onCadastrarAluno={handleCadastrarAluno}
              />
            )}

            {isTutor && activeTab === 'Publicações' && (
              <PublicacoesTutor 
                conteudosPublicados={conteudosPublicados}
                setConteudosPublicados={setConteudosPublicados}
                modulosUnicos={modulosUnicos}
              />
            )}

            {!isTutor && activeTab === 'Início' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-6 rounded-2xl shadow-md border border-slate-700">
                  <h3 className="text-xl font-black uppercase tracking-tight">Status do Recruta: {currentUser?.nome}</h3>
                  <p className="text-xs text-slate-400 mt-1">Sua conta está activa. Siga as ordens do cronograma diário ao lado.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-base font-bold text-slate-800 mb-1 flex items-center gap-2">
                    <Megaphone size={18} className="text-blue-600 animate-bounce" /> 
                    Quartel General: Ordens e Avisos do Dia
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">Fique por dentro das atualizações e prazos importantes emitidos pela mentoria.</p>
                  <MuralAvisos role="aluno" avisos={avisos} setAvisos={setAvisos} />
                </div>
              </div>
            )}

            {!isTutor && activeTab === 'Cronograma Semanal' && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-4xl mx-auto animate-in fade-in duration-200">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Seu Roteiro de Estudos Individualizado</h3>
                <div className="relative border-l-2 border-slate-100 ml-4 pl-6 space-y-6">
                  {(cronogramas[currentUser?.id] || []).map((item, index) => (
                    <div key={index} className="relative">
                      <div className={`absolute -left-[31px] top-1 w-4 h-4 rounded-full border-2 border-white transition-colors duration-300 ${item.concluida ? 'bg-emerald-500' : 'bg-blue-600'}`} />
                      
                      <div className={`p-4 rounded-xl border transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${item.concluida ? 'bg-emerald-50/40 border-emerald-100 opacity-75 shadow-inner' : 'bg-slate-50/80 border-slate-100 shadow-sm'}`}>
                        <div>
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{item.dia}</span>
                          <h4 className={`text-base font-bold mt-0.5 transition-all ${item.concluida ? 'text-emerald-800 line-through' : 'text-slate-800'}`}>{item.materia}</h4>
                          <p className={`text-sm mt-1 transition-all ${item.concluida ? 'text-emerald-600/90' : 'text-slate-600'}`}>{item.meta}</p>
                        </div>

                        <button 
                          onClick={() => handleToggleMeta(currentUser?.id, item.dia)}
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

            {activeTab === 'CentralRedacoes' && (
              <CentralRedacoes 
                role={currentUser?.role}
                redacoes={redacoes}
                handleEnviarRedacao={handleEnviarRedacao}
                inputTemaSelecionado={inputTemaSelecionado}
                setInputTemaSelecionado={setInputTemaSelecionado}
                inputArquivoNome={inputArquivoNome}
                setInputArquivoNome={setInputArquivoNome}
                handleSalvarCorrecao={handleSalvarCorrecao}
                currentAlunoId={currentUser?.id}
              />
            )}

            {activeTab === 'EvolucaoSimulados' && (
              <EvolucaoSimulados 
                role={currentUser?.role}
                alunoDados={currentUser}
                inputNovaNota={inputNovaNotaSimulado}
                setInputNovaNota={setInputNovaNotaSimulado}
                onLancarSimulado={handleLancarSimulado}
              />
            )}

          </div>
        </main>
      </div>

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