import React, { useState } from 'react';
import { Plus, ShieldAlert, Key, UserCheck, Calendar } from 'lucide-react';
import EvolucaoSimulados from './EvolucaoSimulados'; // Importação essencial para renderizar o gráfico

export default function CronogramaTutor({
  alunos,
  setAlunos,
  cronogramas,
  setCronogramas,
  selectedAlunoId,
  setSelectedAlunoId,
  inputNovaNotaSimulado,     // Recebendo o estado do App.jsx
  setInputNovaNotaSimulado,  // Recebendo a função do App.jsx
  handleLancarSimulado       // Recebendo a função de submit do App.jsx
}) {
  // Estados para criação de novos usuários (alunos)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [novoNome, setNovoNome] = useState('');
  const [novoUsuario, setNovoUsuario] = useState('');
  const [novaSenha, setNovaSenha] = useState('');

  // Estados para edição de cronograma individual
  const [diaSelecionado, setDiaSelecionado] = useState('Segunda-feira');
  const [materiaInput, setMateriaInput] = useState('');
  const [metaInput, setMetaInput] = useState('');

  // Função para o Tutor criar um Usuário de Aluno real
  const handleCriarUsuario = () => {
    if (!novoNome || !novoUsuario || !novaSenha) {
      alert("Preencha todas as credenciais do novo recruta!");
      return;
    }

    const novoId = novoUsuario.trim().toLowerCase();

    // Adiciona na lista de usuários ativos
    setAlunos([
      ...alunos,
      { id: novoId, nome: novoNome, usuario: novoId, senha: novaSenha, status: 'Ativo' }
    ]);

    // Inicializa o banco de cronograma vazio para esse usuário
    setCronogramas({
      ...cronogramas,
      [novoId]: [
        { dia: 'Segunda-feira', materia: 'A definir', meta: 'Nenhuma meta lançada.', concluida: false },
        { dia: 'Terça-feira', materia: 'A definir', meta: 'Nenhuma meta lançada.', concluida: false },
        { dia: 'Quarta-feira', materia: 'A definir', meta: 'Nenhuma meta lançada.', concluida: false },
        { dia: 'Quinta-feira', materia: 'A definir', meta: 'Nenhuma missão lançada.', concluida: false },
        { dia: 'Sexta-feira', materia: 'A definir', meta: 'Nenhuma missão lançada.', concluida: false },
        { dia: 'Sábado', materia: 'A definir', meta: 'Nenhuma missão lançada.', concluida: false },
        { dia: 'Domingo', materia: 'A definir', meta: 'Nenhuma missão lançada.', concluida: false },
      ]
    });

    // Limpa os campos e fecha o modal
    setNovoNome(''); setNovoUsuario(''); setNovaSenha('');
    setIsModalOpen(false);
    alert("Usuário e esqueleto de cronograma gerados com sucesso!");
  };

  // Função para salvar a meta diretamente no usuário selecionado
  const handleAtualizarMeta = () => {
    if (!materiaInput || !metaInput) return alert("Insira a matéria e as missões do dia!");

    const roteiroAtualizado = cronogramas[selectedAlunoId].map(item => {
      if (item.dia === diaSelecionado) {
        return { ...item, materia: materiaInput, meta: metaInput };
      }
      return item;
    });

    setCronogramas({
      ...cronogramas,
      [selectedAlunoId]: roteiroAtualizado
    });

    setMateriaInput(''); setMetaInput('');
    alert("Roteiro do dia salvo na conta do aluno!");
  };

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

        {/* Tabela Real de Usuários */}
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
                // Cálculo dinâmico da porcentagem de metas cumpridas
                const totalMetas = cronogramas[aluno.id]?.length || 7;
                const concluidas = cronogramas[aluno.id]?.filter(m => m.concluida).length || 0;
                const porcentagem = Math.round((concluidas / totalMetas) * 100);

                return (
                  <tr key={aluno.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 pl-4 font-semibold text-slate-800">{aluno.nome}</td>
                    <td className="p-3 font-mono text-xs text-blue-600 font-bold">{aluno.usuario || aluno.id}</td>
                    
                    {/* Barra de Progresso Reativa */}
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
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* SEÇÃO 2: GERENCIADOR DE CRONOGRAMA VINCULADO OU USUÁRIO ATIVO */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Painel de Cadastro */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
          <h4 className="font-bold text-slate-800 text-base mb-1">Lançar Missões Diárias</h4>
          <p className="text-xs text-slate-500 mb-4">Editando a conta de: <span className="font-bold text-blue-600">{alunos.find(a => a.id === selectedAlunoId)?.nome}</span></p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Dia Selecionado</label>
              <select value={diaSelecionado} onChange={(e) => setDiaSelecionado(e.target.value)} className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white font-medium">
                <option>Segunda-feira</option><option>Terça-feira</option><option>Quarta-feira</option><option>Quinta-feira</option><option>Sexta-feira</option><option>Sábado</option><option>Domingo</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Matéria / Tópico</label>
              <input type="text" value={materiaInput} onChange={(e) => setMateriaInput(e.target.value)} placeholder="Ex: Legislação Extravagante" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Roteiro de Estudos (Meta)</label>
              <textarea rows="3" value={metaInput} onChange={(e) => setMetaInput(e.target.value)} placeholder="Ex: Resolver 40 questões da banca..." className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"></textarea>
            </div>
            <button type="button" onClick={handleAtualizarMeta} className="w-full py-2.5 bg-blue-600 text-white font-bold text-sm rounded-xl shadow-sm hover:bg-blue-700 transition-colors">
              Vincular Meta ao Usuário
            </button>
          </div>
        </div>

        {/* Listagem em Tempo Real do Aluno Ativo */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
          <h4 className="font-bold text-slate-800 text-base border-b pb-2 mb-4 flex items-center gap-2">
            <Calendar size={18} className="text-blue-600" /> 
            Roteiro Atual da Conta: <span className="text-blue-600">{alunos.find(a => a.id === selectedAlunoId)?.nome}</span>
          </h4>
          <div className="space-y-4">
            {cronogramas[selectedAlunoId]?.map((item, index) => (
              <div key={index} className="flex border-b border-slate-50 pb-3 last:border-none gap-4">
                <div className="w-32 shrink-0 font-bold text-sm text-slate-400">{item.dia}</div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{item.materia}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{item.meta}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* ÁREA DE ACOMPANHAMENTO GRÁFICO NA MESA DO TUTOR           */}
      {/* ======================================================== */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
          📊 Evolução Gráfica de: <span className="text-blue-600">{alunos.find(a => a.id === selectedAlunoId)?.nome}</span>
        </h3>
        <EvolucaoSimulados 
          role="tutor"
          alunoDados={alunos.find(a => a.id === selectedAlunoId)}
          inputNovaNota={inputNovaNotaSimulado}
          setInputNovaNota={setInputNovaNotaSimulado}
          onLancarSimulado={handleLancarSimulado}
        />
      </div>

      {/* MODAL DE CRIAÇÃO DE CREDENCIAIS (REAL) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-slate-800 mb-1">Gerar Novo Acesso</h3>
            <p className="text-xs text-slate-400 mb-4">Esses dados serão usados pelo aluno na tela de login dele.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nome do Aluno</label>
                <input type="text" value={novoNome} onChange={(e) => setNovoNome(e.target.value)} placeholder="Ex: Roberto Alves" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Usuário (Login de entrada)</label>
                <input type="text" value={novoUsuario} onChange={(e) => setNovoUsuario(e.target.value)} placeholder="Ex: roberto.pm" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none font-mono" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Senha Provisória</label>
                <input type="text" value={novaSenha} onChange={(e) => setNovaSenha(e.target.value)} placeholder="Ex: pmma2026" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none font-mono" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setIsModalOpen(false)} className="flex-1 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl text-sm">Cancelar</button>
                <button onClick={handleCriarUsuario} className="flex-1 py-2 bg-blue-600 text-white font-semibold rounded-xl text-sm">Salvar Credenciais</button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}