import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Award, Medal, Plus, Send, ExternalLink, FileText, X, UserCheck, Trash2 } from 'lucide-react'; // 🚀 Trash2 importado

export default function EvolucaoSimulados({ role, alunoDados }) {
  const API_URL = import.meta.env.VITE_API_URL || 'https://comando-mental-backend.onrender.com/api';

  const [simulados, setSimulados] = useState([]);
  const [selectedSimuladoId, setSelectedSimuladoId] = useState('');
  const [ranking, setRanking] = useState([]);
  const [listaAlunos, setListaAlunos] = useState([]);

  // Form do Tutor (Criar Simulado)
  const [novoTitulo, setNovoTitulo] = useState('');
  const [novoLink, setNovoLink] = useState('');

  // Form do Tutor (Lançar/Corrigir Nota de Aluno Especifico)
  const [alunoSelecionadoTutor, setAlunoSelecionadoTutor] = useState('');
  const [notaTutor, setNotaTutor] = useState('');
  const [acertosTutor, setAcertosTutor] = useState('');

  // Form do Aluno (Enviar Resultado)
  const [notaAluno, setNotaAluno] = useState('');
  const [acertos, setAcertos] = useState('');
  const [totalQuestoes, setTotalQuestoes] = useState('60');

  // Modal para exibir Google Forms / PDF incorporado
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);

  useEffect(() => {
    carregarSimulados();
    if (role === 'tutor') {
      carregarListaAlunos();
    }
  }, [role]);

  useEffect(() => {
    if (selectedSimuladoId) {
      carregarRanking(selectedSimuladoId);
    } else {
      setRanking([]); // Limpa o ranking se não tiver simulado selecionado
    }
  }, [selectedSimuladoId]);

  const carregarSimulados = async () => {
    try {
      const res = await axios.get(`${API_URL}/simulados-semanais`);
      setSimulados(res.data);
      if (res.data.length > 0) {
        setSelectedSimuladoId(res.data[0].id);
      }
    } catch (err) {
      console.error("Erro ao buscar simulados:", err);
    }
  };

  const carregarListaAlunos = async () => {
    try {
      const res = await axios.get(`${API_URL}/alunos`);
      setListaAlunos(res.data);
      if (res.data.length > 0) setAlunoSelecionadoTutor(res.data[0].id);
    } catch (err) {
      console.error("Erro ao carregar lista de alunos:", err);
    }
  };

  const carregarRanking = async (simuladoId) => {
    try {
      const res = await axios.get(`${API_URL}/simulados-semanais/${simuladoId}/ranking`);
      setRanking(res.data);
    } catch (err) {
      console.error("Erro ao carregar ranking:", err);
    }
  };

  const handleCriarSimulado = async (e) => {
    e.preventDefault();
    if (!novoTitulo.trim()) return alert("Insira o título do simulado!");

    try {
      const res = await axios.post(`${API_URL}/simulados-semanais`, {
        titulo: novoTitulo.trim(),
        link_prova: novoLink.trim()
      });

      setSimulados([res.data, ...simulados]);
      setSelectedSimuladoId(res.data.id);
      setNovoTitulo('');
      setNovoLink('');
      alert("Novo Simulado Semanal liberado com sucesso!");
    } catch (err) {
      alert("Erro ao criar o simulado.");
    }
  };

  // 🚀 NOVA FUNÇÃO: Excluir Simulado
  const handleExcluirSimulado = async () => {
    if (!selectedSimuladoId) return;
    const simuladoAtual = simulados.find(s => s.id === selectedSimuladoId);
    
    const confirmar = window.confirm(`⚠️ TEM CERTEZA que deseja excluir permanentemente o "${simuladoAtual?.titulo}"?\nIsso apagará este simulado e todo o ranking associado a ele.`);
    if (!confirmar) return;

    try {
      await axios.delete(`${API_URL}/simulados-semanais/${selectedSimuladoId}`);
      
      const novaLista = simulados.filter(s => s.id !== selectedSimuladoId);
      setSimulados(novaLista);
      
      if (novaLista.length > 0) {
        setSelectedSimuladoId(novaLista[0].id);
      } else {
        setSelectedSimuladoId('');
      }
      
      alert("Simulado removido com sucesso!");
    } catch (err) {
      console.error("Erro ao excluir simulado:", err);
      alert("Erro ao excluir o simulado.");
    }
  };

  const handleTutorLancarNota = async (e) => {
    e.preventDefault();
    if (!selectedSimuladoId) return alert("Selecione um simulado!");
    if (!alunoSelecionadoTutor) return alert("Selecione o aluno!");
    if (!notaTutor) return alert("Preencha a nota!");

    const alunoObj = listaAlunos.find(a => a.id === alunoSelecionadoTutor);

    try {
      await axios.post(`${API_URL}/simulados-semanais/submeter`, {
        simulado_id: selectedSimuladoId,
        aluno_id: alunoSelecionadoTutor,
        aluno_nome: alunoObj?.nome || 'Recruta',
        nota: parseFloat(notaTutor),
        questoes_acertadas: parseInt(acertosTutor) || 0,
        total_questoes: parseInt(totalQuestoes) || 60
      });

      alert(`Nota do recruta ${alunoObj?.nome} lançada/corrigida no ranking!`);
      setNotaTutor('');
      setAcertosTutor('');
      carregarRanking(selectedSimuladoId);
    } catch (err) {
      alert("Erro ao lançar nota no ranking.");
    }
  };

  const handleSubmeterResultado = async (e) => {
    e.preventDefault();
    if (!selectedSimuladoId) return alert("Selecione um simulado!");
    if (!notaAluno) return alert("Preencha sua nota!");

    try {
      await axios.post(`${API_URL}/simulados-semanais/submeter`, {
        simulado_id: selectedSimuladoId,
        aluno_id: alunoDados?.id,
        aluno_nome: alunoDados?.nome || 'Recruta',
        nota: parseFloat(notaAluno),
        questoes_acertadas: parseInt(acertos) || 0,
        total_questoes: parseInt(totalQuestoes) || 60
      });

      alert("Resultado publicado! Veja sua posição no ranking.");
      setNotaAluno('');
      setAcertos('');
      carregarRanking(selectedSimuladoId);
    } catch (err) {
      alert("Erro ao enviar resultado.");
    }
  };

  const simuladoAtivo = simulados.find(s => s.id === selectedSimuladoId);

  const getEmbedFormUrl = (url) => {
    if (!url) return '';
    if (url.includes('docs.google.com/forms')) {
      return url.includes('embedded=true') ? url : `${url}?embedded=true`;
    }
    return url;
  };

  return (
    <div className="space-y-6">

      {/* 🚀 PAINEL DO TUTOR: CRIAR SIMULADO */}
      {role === 'tutor' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-1 flex items-center gap-2">
            <Plus className="text-blue-600" size={20} /> Liberar Novo Simulado Semanal
          </h3>
          <p className="text-xs text-slate-500 mb-4">Cadastre o título e o link do Google Forms ou PDF da prova.</p>

          <form onSubmit={handleCriarSimulado} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              value={novoTitulo}
              onChange={(e) => setNovoTitulo(e.target.value)}
              placeholder="Ex: Simulado 01 - PMMA 2026"
              className="px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
              required
            />
            <input
              type="url"
              value={novoLink}
              onChange={(e) => setNovoLink(e.target.value)}
              placeholder="Link do Google Forms ou PDF"
              className="px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-2.5 rounded-xl transition-colors shadow"
            >
              Publicar Simulado
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* COLUNA ESQUERDA: SELEÇÃO, FORMS E LANÇAMENTO DE NOTAS */}
        <div className="space-y-6">

          {/* CARD DE SELEÇÃO DE PROVA */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-800 text-base mb-3">Simulado Selecionado</h4>

            {/* 🚀 CAIXA DE SELEÇÃO + BOTÃO DE EXCLUIR */}
            <div className="flex gap-2 mb-4">
              <select
                value={selectedSimuladoId}
                onChange={(e) => setSelectedSimuladoId(e.target.value)}
                className="flex-1 p-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 bg-slate-50 focus:outline-none"
              >
                {simulados.map((s) => (
                  <option key={s.id} value={s.id}>{s.titulo}</option>
                ))}
                {simulados.length === 0 && <option value="">Nenhum simulado disponível</option>}
              </select>

              {role === 'tutor' && selectedSimuladoId && (
                <button
                  onClick={handleExcluirSimulado}
                  className="p-2.5 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border border-red-200 rounded-xl transition-colors shrink-0 flex items-center justify-center"
                  title="Excluir Simulado"
                >
                  <Trash2 size={18} />
                </button>
              )}
            </div>

            {/* BOTAO PARA ABRIR SIMULADO INCORPORADO OU EXTERNO */}
            {simuladoAtivo?.link_prova && (
              <button
                type="button"
                onClick={() => setIsFormModalOpen(true)}
                className="w-full py-2.5 px-4 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-colors mb-2"
              >
                <FileText size={16} /> Responder Simulado no Portal
              </button>
            )}
          </div>

          {/* 🎯 CORREÇÃO / LANÇAMENTO DE NOTA DIRETO PELO TUTOR */}
          {role === 'tutor' && selectedSimuladoId && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h4 className="font-bold text-slate-800 text-sm mb-1 flex items-center gap-2">
                <UserCheck className="text-blue-600" size={18} /> Lançar / Corrigir Nota do Aluno
              </h4>
              <p className="text-[11px] text-slate-400 mb-4">Escolha um recruta e defina a pontuação final no ranking.</p>

              <form onSubmit={handleTutorLancarNota} className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Recruta</label>
                  <select
                    value={alunoSelecionadoTutor}
                    onChange={(e) => setAlunoSelecionadoTutor(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl text-xs bg-white font-semibold"
                  >
                    {listaAlunos.map(a => (
                      <option key={a.id} value={a.id}>{a.nome} ({a.usuario})</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Nota Final</label>
                    <input
                      type="number"
                      step="0.1"
                      value={notaTutor}
                      onChange={(e) => setNotaTutor(e.target.value)}
                      placeholder="Ex: 85.0"
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs font-bold"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Acertos</label>
                    <input
                      type="number"
                      value={acertosTutor}
                      onChange={(e) => setAcertosTutor(e.target.value)}
                      placeholder="Ex: 50"
                      className="w-full px-2.5 py-1.5 border border-slate-200 rounded-xl text-xs"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow transition-colors"
                >
                  Salvar Nota no Ranking
                </button>
              </form>
            </div>
          )}

          {/* FORMULÁRIO DO ALUNO PARA SUBMETER NOTA */}
          {role !== 'tutor' && selectedSimuladoId && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <form onSubmit={handleSubmeterResultado} className="space-y-4">
                <h5 className="font-bold text-slate-800 text-sm flex items-center gap-1.5">
                  <Send size={16} className="text-blue-600" /> Registrar Meus Acertos
                </h5>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nota Final (0 a 100)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={notaAluno}
                    onChange={(e) => setNotaAluno(e.target.value)}
                    placeholder="Ex: 82.5"
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none font-bold text-slate-800"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Acertos</label>
                    <input
                      type="number"
                      value={acertos}
                      onChange={(e) => setAcertos(e.target.value)}
                      placeholder="Ex: 48"
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Total Questões</label>
                    <input
                      type="number"
                      value={totalQuestoes}
                      onChange={(e) => setTotalQuestoes(e.target.value)}
                      placeholder="60"
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition-colors shadow"
                >
                  Submeter para o Ranking
                </button>
              </form>
            </div>
          )}

        </div>

        {/* 🏆 TABELA DE RANKING GERAL */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h4 className="font-bold text-slate-800 text-base flex items-center gap-2">
              <Trophy className="text-amber-500" size={22} />
              Ranking Geral do Simulado
            </h4>
            <span className="text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full">
              {ranking.length} Recrutas Ranqueados
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase">
                  <th className="p-3 text-center w-16">Posição</th>
                  <th className="p-3">Nome do Recruta</th>
                  <th className="p-3 text-center">Acertos</th>
                  <th className="p-3 text-right pr-4">Nota Final</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {ranking.map((res, index) => {
                  const posicao = index + 1;
                  return (
                    <tr 
                      key={res.id} 
                      className={`transition-colors ${
                        res.aluno_id === alunoDados?.id ? 'bg-blue-50/70 font-bold' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="p-3 text-center font-bold">
                        {posicao === 1 && <Trophy className="inline text-amber-500" size={20} />}
                        {posicao === 2 && <Medal className="inline text-slate-400" size={20} />}
                        {posicao === 3 && <Award className="inline text-amber-700" size={20} />}
                        {posicao > 3 && <span className="text-slate-400">#{posicao}</span>}
                      </td>
                      <td className="p-3 font-semibold text-slate-800 flex items-center gap-2">
                        {res.aluno_nome}
                        {res.aluno_id === alunoDados?.id && (
                          <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded-full uppercase">Você</span>
                        )}
                      </td>
                      <td className="p-3 text-center text-xs text-slate-500 font-mono">
                        {res.questoes_acertadas || '-'}/{res.total_questoes || '-'}
                      </td>
                      <td className="p-3 text-right pr-4 font-mono font-black text-blue-600 text-base">
                        {parseFloat(res.nota).toFixed(1)}
                      </td>
                    </tr>
                  );
                })}

                {ranking.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-xs text-slate-400 text-center py-8">
                      Nenhum resultado registrado para este simulado até o momento.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* 📄 MODAL COM O GOOGLE FORMS OU PROVA INCORPORADA */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6">
          <div className="bg-white rounded-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="p-4 bg-slate-900 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2">
                <FileText className="text-blue-400" size={20} />
                <h3 className="font-bold text-sm sm:text-base">{simuladoAtivo?.titulo}</h3>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={simuladoAtivo?.link_prova}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-blue-400 hover:underline flex items-center gap-1"
                >
                  Abrir em nova aba <ExternalLink size={14} />
                </a>
                <button
                  onClick={() => setIsFormModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 relative">
              <iframe
                src={getEmbedFormUrl(simuladoAtivo?.link_prova)}
                title="Simulado"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}