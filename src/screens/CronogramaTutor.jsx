import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Edit, Trash2 } from 'lucide-react'; // 🚀 Trash2 adicionado aqui
import axios from 'axios'; 
import EvolucaoSimulados from './EvolucaoSimulados';

// Lista padrão de dias da semana
const DIAS_DA_SEMANA = [
  'Segunda-feira', 'Terça-feira', 'Quarta-feira', 
  'Quinta-feira', 'Sexta-feira', 'Sábado', 'Domingo'
];

export default function CronogramaTutor({
  alunos = [],
  setAlunos,
  cronogramas = {},
  setCronogramas,
  selectedAlunoId,
  setSelectedAlunoId,
  inputNovaNotaSimulado,     
  setInputNovaNotaSimulado,  
  handleLancarSimulado,      
  onCadastrarAluno           
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [novoNome, setNovoNome] = useState('');
  const [novoUsuario, setNovoUsuario] = useState('');
  const [novaSenha, setNovaSenha] = useState('');

  const [modalEditarOpen, setModalEditarOpen] = useState(false);
  const [alunoEditando, setAlunoEditando] = useState(null);
  const [editUsuario, setEditUsuario] = useState('');
  const [editSenha, setEditSenha] = useState('');

  const [diaSelecionado, setDiaSelecionado] = useState('Segunda-feira');
  const [materiaInput, setMateriaInput] = useState('');
  const [metaInput, setMetaInput] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'https://comando-mental-backend.onrender.com/api';

  useEffect(() => {
    if (selectedAlunoId) {
      carregarCronogramaAluno(selectedAlunoId);
    }
  }, [selectedAlunoId]);

  const carregarCronogramaAluno = async (alunoId) => {
    try {
      const response = await axios.get(`${API_URL}/cronogramas/${alunoId}`);
      setCronogramas(prev => ({
        ...prev,
        [alunoId]: response.data
      }));
    } catch (error) {
      console.error("Erro ao carregar cronograma no tutor:", error);
    }
  };

  const handleCriarUsuario = async () => {
    if (!novoNome.trim() || !novoUsuario.trim() || !novaSenha.trim()) {
      alert("Preencha todas as credenciais do novo recruta!");
      return;
    }

    await onCadastrarAluno({
      nome: novoNome.trim(),
      usuario: novoUsuario.trim().toLowerCase(),
      senha: novaSenha
    });

    setNovoNome(''); 
    setNovoUsuario(''); 
    setNovaSenha('');
    setIsModalOpen(false);
  };

  const handleSalvarEdicao = async (e) => {
    e.preventDefault();
    if (!editUsuario.trim() || !editSenha.trim()) {
      return alert("Preencha o usuário e a nova senha.");
    }

    try {
      const response = await axios.put(`${API_URL}/alunos/${alunoEditando.id}`, {
        usuario: editUsuario,
        senha: editSenha,
      });

      setAlunos(alunos.map(aluno => 
        aluno.id === alunoEditando.id ? response.data : aluno
      ));

      alert("Credenciais atualizadas com sucesso!");
      setModalEditarOpen(false);
    } catch (error) {
      console.error("Erro ao atualizar credenciais:", error);
      alert(error.response?.data?.error || "Erro ao atualizar aluno.");
    }
  };

  // 🚀 NOVA FUNÇÃO: Excluir Aluno
  const handleExcluirAluno = async (id, nome) => {
    const confirmar = window.confirm(`⚠️ TEM CERTEZA que deseja excluir o recruta ${nome}?\nTodos os dados dele serão apagados e ele perderá o acesso ao portal.`);
    if (!confirmar) return;

    try {
      await axios.delete(`${API_URL}/alunos/${id}`);
      
      // Remove da lista na tela
      setAlunos(alunos.filter(aluno => aluno.id !== id));
      
      // Se o aluno que estava selecionado para metas for apagado, limpa a seleção
      if (selectedAlunoId === id) {
        setSelectedAlunoId(null);
      }
      
      alert("Recruta excluído com sucesso!");
    } catch (error) {
      console.error("Erro ao excluir aluno:", error);
      alert("Erro ao excluir o aluno. Tente novamente.");
    }
  };

  const handleAtualizarMeta = async () => {
    if (!selectedAlunoId) return alert("Selecione um recruta na tabela acima primeiro!");
    if (!materiaInput.trim() || !metaInput.trim()) return alert("Insira a matéria e as missões do dia!");

    try {
      await axios.put(`${API_URL}/cronogramas/${selectedAlunoId}/atualizar`, {
        dia_semana: diaSelecionado,
        materia: materiaInput.trim(),
        meta: metaInput.trim()
      });

      alert(`Roteiro de ${diaSelecionado} salvo com sucesso!`);
      await carregarCronogramaAluno(selectedAlunoId);
      setMateriaInput(''); 
      setMetaInput('');
    } catch (error) {
      console.error("Erro ao atualizar o cronograma:", error);
      alert(error.response?.data?.error || "Erro ao conectar com o servidor para salvar a meta.");
    }
  };

  const obterRoteiroCompleto = () => {
    const roteiroDoAluno = cronogramas[selectedAlunoId] || [];
    return DIAS_DA_SEMANA.map(dia => {
      const tarefa = roteiroDoAluno.find(t => (t.dia_semana || t.dia) === dia);
      return {
        dia,
        materia: (tarefa?.materia && tarefa.materia !== 'A definir') ? tarefa.materia : 'Nenhuma matéria definida',
        meta: (tarefa?.meta && tarefa.meta !== 'Nenhuma meta lançada.') ? tarefa.meta : 'Sem missões ou roteiros vinculados para este dia.'
      };
    });
  };

  const roteiroParaExibir = selectedAlunoId ? obterRoteiroCompleto() : [];
  const alunoSelecionadoObj = alunos.find(a => a.id === selectedAlunoId);

  return (
    <div className="space-y-6">
      
      {/* SEÇÃO 1: CENTRAL DE GERENCIAMENTO DE USUÁRIOS */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Gerenciamento de Acessos</h3>
            <p className="text-xs text-slate-500">Crie os usuários e gerencie as senhas que os alunos usarão para logar no portal.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white font-bold text-sm px-4 py-2.5 rounded-xl hover:bg-blue-700 transition-transform active:scale-95 self-start"
          >
            <Plus size={16} /> Criar Credenciais de Aluno
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                <th className="p-3 pl-4">Nome do Recruta</th>
                <th className="p-3">Usuário / Login</th>
                <th className="p-3">Progresso Semanal</th>
                <th className="p-3 pr-4 text-right">Direcionamento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {alunos.map((aluno) => {
                const totalMetas = cronogramas[aluno.id]?.length || 7;
                const concluidas = cronogramas[aluno.id]?.filter(m => m.concluida).length || 0;
                const porcentagem = Math.round((concluidas / totalMetas) * 100);

                return (
                  <tr key={aluno.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 pl-4 font-semibold text-slate-800">{aluno.nome}</td>
                    <td className="p-3 font-mono text-xs text-blue-600 font-bold">{aluno.usuario || aluno.id}</td>
                    
                    <td className="p-3 min-w-[140px]">
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-slate-200 h-2 rounded-full overflow-hidden shrink-0">
                          <div 
                            className="bg-emerald-500 h-full transition-all duration-500 ease-out" 
                            style={{ width: `${porcentagem}%` }} 
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-500">{porcentagem}%</span>
                      </div>
                    </td>

                    <td className="p-3 pr-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* 🚀 BOTÃO DE EXCLUIR */}
                        <button
                          onClick={() => handleExcluirAluno(aluno.id, aluno.nome)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Excluir Aluno"
                        >
                          <Trash2 size={18} />
                        </button>

                        {/* BOTÃO DE EDITAR */}
                        <button
                          onClick={() => {
                            setAlunoEditando(aluno);
                            setEditUsuario(aluno.usuario || '');
                            setEditSenha(''); 
                            setModalEditarOpen(true);
                          }}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Editar Credenciais do Aluno"
                        >
                          <Edit size={18} />
                        </button>

                        {/* BOTÃO DE CONFIGURAR METAS */}
                        <button 
                          onClick={() => setSelectedAlunoId(aluno.id)}
                          className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-all ${
                            selectedAlunoId === aluno.id 
                              ? 'bg-blue-50 text-blue-700 border-blue-200' 
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          Configurar Metas
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
          <h4 className="font-bold text-slate-800 text-base mb-1">Lançar Missões Diárias</h4>
          <p className="text-xs text-slate-500 mb-4">
            Editando a conta de: <span className="font-bold text-blue-600">{alunoSelecionadoObj?.nome || 'Selecione um recruta'}</span>
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Dia Selecionado</label>
              <select 
                value={diaSelecionado} 
                onChange={(e) => setDiaSelecionado(e.target.value)} 
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white font-medium focus:outline-none"
              >
                {DIAS_DA_SEMANA.map(dia => <option key={dia} value={dia}>{dia}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Matéria / Tópico</label>
              <input 
                type="text" 
                value={materiaInput} 
                onChange={(e) => setMateriaInput(e.target.value)} 
                placeholder="Ex: Legislação Extravagante" 
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Roteiro de Estudos (Meta)</label>
              <textarea 
                rows="3" 
                value={metaInput} 
                onChange={(e) => setMetaInput(e.target.value)} 
                placeholder="Ex: Resolver 40 questões da banca..." 
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              />
            </div>
            <button 
              type="button" 
              onClick={handleAtualizarMeta} 
              className="w-full py-2.5 bg-blue-600 text-white font-bold text-sm rounded-xl shadow-sm hover:bg-blue-700 transition-colors"
            >
              Vincular Meta ao Usuário
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
          <h4 className="font-bold text-slate-800 text-base border-b pb-2 mb-4 flex items-center gap-2">
            <Calendar size={18} className="text-blue-600" /> 
            Roteiro Atual da Conta: <span className="text-blue-600">{alunoSelecionadoObj?.nome || 'Nenhum selecionado'}</span>
          </h4>
          <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
            {selectedAlunoId && roteiroParaExibir.map((item, index) => (
              <div key={index} className="flex border-b border-slate-50 pb-3 last:border-none gap-4 items-start">
                <div className="w-32 shrink-0 font-bold text-xs text-slate-400 bg-slate-50 p-2 rounded-lg text-center">{item.dia}</div>
                <div className="flex-1">
                  <p className={`text-sm font-bold ${item.materia === 'Nenhuma matéria definida' ? 'text-slate-400 italic' : 'text-slate-800'}`}>
                    {item.materia}
                  </p>
                  <p className={`text-xs mt-0.5 ${item.materia === 'Nenhuma matéria definida' ? 'text-slate-400' : 'text-slate-600'}`}>
                    {item.meta}
                  </p>
                </div>
              </div>
            ))}
            {!selectedAlunoId && (
              <p className="text-xs text-slate-400 text-center py-6">
                Selecione um aluno acima clicando em "Configurar Metas" para inspecionar os roteiros.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
          📊 Evolução Gráfica de: <span className="text-blue-600">{alunoSelecionadoObj?.nome || 'Nenhum selecionado'}</span>
        </h3>
        <EvolucaoSimulados 
          role="tutor"
          alunoDados={alunoSelecionadoObj}
          inputNovaNota={inputNovaNotaSimulado}
          setInputNovaNota={setInputNovaNotaSimulado}
          onLancarSimulado={handleLancarSimulado}
        />
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-slate-800 mb-1">Gerar Novo Acesso</h3>
            <p className="text-xs text-slate-400 mb-4">Esses dados serão usados pelo aluno na tela de login dele.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nome do Aluno</label>
                <input 
                  type="text" 
                  value={novoNome} 
                  onChange={(e) => setNovoNome(e.target.value)} 
                  placeholder="Ex: Roberto Alves" 
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Usuário (Login de entrada)</label>
                <input 
                  type="text" 
                  value={novoUsuario} 
                  onChange={(e) => setNovoUsuario(e.target.value)} 
                  placeholder="Ex: roberto.pm" 
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none font-mono" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Senha Provisória</label>
                <input 
                  type="text" 
                  value={novaSenha} 
                  onChange={(e) => setNovaSenha(e.target.value)} 
                  placeholder="Ex: pmma2026" 
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none font-mono" 
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)} 
                  className="flex-1 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl text-sm hover:bg-slate-200 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="button" 
                  onClick={handleCriarUsuario} 
                  className="flex-1 py-2 bg-blue-600 text-white font-semibold rounded-xl text-sm hover:bg-blue-700 transition-colors"
                >
                  Salvar Credenciais
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {modalEditarOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-slate-800 mb-1">Editar Credenciais</h3>
            <p className="text-xs text-slate-500 mb-5">
              Alterando dados do recruta: <strong className="text-slate-700">{alunoEditando?.nome}</strong>
            </p>

            <form onSubmit={handleSalvarEdicao} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Novo Usuário / Login</label>
                <input
                  type="text"
                  value={editUsuario}
                  onChange={(e) => setEditUsuario(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nova Senha</label>
                <input
                  type="text"
                  value={editSenha}
                  onChange={(e) => setEditSenha(e.target.value)}
                  placeholder="Digite a nova senha..."
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalEditarOpen(false)}
                  className="flex-1 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl text-sm hover:bg-slate-200 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-blue-600 text-white font-semibold rounded-xl text-sm hover:bg-blue-700 shadow-sm transition-colors"
                >
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}