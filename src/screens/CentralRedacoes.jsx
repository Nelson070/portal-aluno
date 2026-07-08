import React, { useState } from 'react';
import { FileText, CheckCircle, Clock, Send, Star, MessageSquare, ClipboardList } from 'lucide-react';

export default function CentralRedacoes({ 
  role, 
  redacoes, 
  handleEnviarRedacao, 
  inputTemaSelecionado, 
  setInputTemaSelecionado, 
  inputArquivoNome, 
  setInputArquivoNome,
  handleSalvarCorrecao,
  currentAlunoId
}) {
  const isTutor = role === 'tutor';

  // Estados locais para controlar qual redação o tutor está corrigindo no formulário
  const [redacaoParaCorrigir, setRedacaoParaCorrigir] = useState(null);
  const [notaInput, setNotaInput] = useState('');
  const [feedbackInput, setFeedbackInput] = useState('');

  const temasDisponiveis = [
    'A Crise do Sistema Penitenciário Brasileiro',
    'O papel das Polícias Militares na Segurança Pública',
    'Segurança Pública no Século XXI: Tecnologia e Desafios'
  ];

  // --- VISÃO DO TUTOR (MESA DE CORREÇÃO) ---
  if (isTutor) {
    return (
      <div className="space-y-6 animate-in fade-in duration-200">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <ClipboardList className="text-blue-600" size={20} /> Mesa de Correção de Redações
          </h3>
          <p className="text-xs text-slate-500 mt-1">Avalie os textos enviados pelos alunos da mentoria, dê notas e forneça feedbacks construtivos.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Listagem de Envio dos Alunos */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2 overflow-hidden">
            <h4 className="font-bold text-slate-700 text-sm mb-4">Filas de Redações Recebidas</h4>
            <div className="space-y-3">
              {redacoes.map((red) => (
                <div key={red.id} className="p-4 border border-slate-100 bg-slate-50/50 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg shrink-0 ${red.status === 'Corrigido' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      <FileText size={20} />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm">{red.alunoNome}</h5>
                      <p className="text-xs font-semibold text-slate-600 mt-0.5">{red.tema}</p>
                      <p className="text-[11px] font-mono text-slate-400 mt-1">Arquivo: {red.arquivo}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${red.status === 'Corrigido' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                      {red.status === 'Corrigido' ? <CheckCircle size={12}/> : <Clock size={12}/>} {red.status}
                    </span>
                    
                    {red.status === 'Aguardando Correção' ? (
                      <button 
                        onClick={() => {
                          setRedacaoParaCorrigir(red);
                          setNotaInput('');
                          setFeedbackInput('');
                        }}
                        className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded-lg shadow-sm"
                      >
                        Avaliar
                      </button>
                    ) : (
                      <div className="text-right">
                        <p className="text-sm font-black text-emerald-700">Nota: {red.nota}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form de Lançamento de Notas */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
            <h4 className="font-bold text-slate-800 text-base mb-1">Avaliação do Tutor</h4>
            {redacaoParaCorrigir ? (
              <div className="space-y-4 mt-4 animate-in fade-in duration-150">
                <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl text-xs">
                  <p className="font-bold text-blue-800">Recruta: {redacaoParaCorrigir.alunoNome}</p>
                  <p className="text-slate-600 mt-1 truncate">Tema: {redacaoParaCorrigir.tema}</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nota (0 a 10)</label>
                  <input type="text" value={notaInput} onChange={(e) => setNotaInput(e.target.value)} placeholder="Ex: 8.5" className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Feedback Corretivo</label>
                  <textarea rows="4" value={feedbackInput} onChange={(e) => setFeedbackInput(e.target.value)} placeholder="Aponte os erros gramaticais e acertos..." className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none"></textarea>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setRedacaoParaCorrigir(null)} className="flex-1 py-2 bg-slate-100 text-slate-700 font-semibold rounded-xl text-sm text-center">Cancelar</button>
                  <button 
                    onClick={() => {
                      handleSalvarCorrecao(redacaoParaCorrigir.id, notaInput, feedbackInput);
                      setRedacaoParaCorrigir(null);
                    }}
                    className="flex-1 py-2 bg-blue-600 text-white font-semibold rounded-xl text-sm"
                  >
                    Publicar Nota
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400 mt-4 text-center py-6 border-2 border-dashed border-slate-100 rounded-xl">Selecione uma redação da fila para lançar os dados de correção.</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --- VISÃO DO ALUNO (ENTREGA E HISTÓRICO DE NOTAS) ---
  const minhasRedacoes = redacoes.filter(r => r.alunoId === currentAlunoId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
      {/* Formulário de Envio Simulado */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
        <h3 className="text-lg font-bold text-slate-800 mb-1 flex items-center gap-2">
          <Send className="text-emerald-600" size={18} /> Enviar Redação
        </h3>
        <p className="text-xs text-slate-500 mb-4">Escolha o tema correspondente à semana e envie o seu texto para correção do Sgt. Silva.</p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Tema da Redação</label>
            <select value={inputTemaSelecionado} onChange={(e) => setInputTemaSelecionado(e.target.value)} className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm bg-white font-medium">
              {temasDisponiveis.map((t, idx) => <option key={idx} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Simular Anexo de Arquivo</label>
            <input type="text" value={inputArquivoNome} onChange={(e) => setInputArquivoNome(e.target.value)} placeholder="Ex: redacao_tema_semana.pdf" className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <button type="button" onClick={handleEnviarRedacao} className="w-full py-2.5 bg-emerald-600 text-white font-bold text-sm rounded-xl hover:bg-emerald-700 shadow-md transition-colors uppercase tracking-wider">
            Submeter para Avaliação
          </button>
        </div>
      </div>

      {/* Histórico do Aluno com Notas e Feedbacks Reais */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
        <h3 className="text-lg font-bold text-slate-800 border-b pb-2 mb-4">Minhas Redações Entregues</h3>
        {minhasRedacoes.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">Nenhuma redação enviada por você até o momento.</p>
        ) : (
          <div className="space-y-4">
            {minhasRedacoes.map((red) => (
              <div key={red.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50/30 space-y-3">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{red.tema}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5">Arquivo: {red.arquivo}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${red.status === 'Corrigido' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                    {red.status}
                  </span>
                </div>

                {red.status === 'Corrigido' && (
                  <div className="bg-white p-3.5 border border-slate-100 rounded-xl space-y-2 animate-in slide-in-from-top-2 duration-150">
                    <div className="flex items-center gap-1 text-emerald-700 text-sm font-black">
                      <Star size={14} fill="currentColor" /> Nota Final: {red.nota} / 10
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed flex items-start gap-1.5 pt-1 border-t border-slate-50">
                      <MessageSquare size={14} className="text-slate-400 mt-0.5 shrink-0" />
                      <span><strong className="text-slate-700">Anotações da Banca:</strong> {red.feedback}</span>
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}