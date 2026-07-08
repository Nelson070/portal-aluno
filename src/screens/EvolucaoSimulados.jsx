import React from 'react';
import { TrendingUp, Award, Target, Plus } from 'lucide-react';

export default function EvolucaoSimulados({ role, alunoDados, inputNovaNota, setInputNovaNota, onLancarSimulado }) {
  const isTutor = role === 'tutor';
  const notas = alunoDados?.simulados || [];
  
  // Cálculos de Performance
  const ultimaNota = notas.length > 0 ? notas[notas.length - 1] : 0;
  const mediaNotas = notas.length > 0 ? Math.round(notas.reduce((a, b) => a + b, 0) / notas.length) : 0;
  const melhorNota = notas.length > 0 ? Math.max(...notas) : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* CARD DE METRICAS CHAVE */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><Target size={20}/></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Último Rendimento</p>
            <p className="text-xl font-black text-slate-800">{ultimaNota}% de acertos</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl"><TrendingUp size={20}/></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Média Geral</p>
            <p className="text-xl font-black text-slate-800">{mediaNotas}% de acertos</p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl"><Award size={20}/></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Melhor Marcação</p>
            <p className="text-xl font-black text-slate-800">{melhorNota}% de acertos</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* GRÁFICO DE BARRAS EM TAILWIND CSS */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-slate-800 text-sm mb-1">Histórico de Evolução Continuada</h4>
            <p className="text-xs text-slate-400 mb-6">Gráfico reativo mostrando a porcentagem de acertos em cada simulado geral aplicado.</p>
          </div>

          {notas.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-12">Nenhum dado lançado para este perfil.</p>
          ) : (
            <div className="h-48 flex items-end justify-between gap-4 pt-4 px-2 border-b border-slate-200 relative">
              {/* Linhas de marcação de fundo */}
              <div className="absolute left-0 right-0 top-0 border-t border-slate-100 text-[10px] text-slate-300 pt-0.5 pointer-events-none">100%</div>
              <div className="absolute left-0 right-0 top-24 border-t border-dashed border-slate-100 text-[10px] text-slate-300 pt-0.5 pointer-events-none">50%</div>

              {/* Renderização das Barras */}
              {notas.map((nota, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative z-10">
                  <div className="text-xs font-black text-blue-700 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-6 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100 shadow-sm">{nota}%</div>
                  <div 
                    className="w-full bg-gradient-to-t from-blue-600 to-indigo-500 rounded-t-lg transition-all duration-500 hover:from-blue-500 hover:to-indigo-400 shadow-sm cursor-pointer"
                    style={{ height: `${nota * 1.5}px` }} // Fator de escala visual para caber no container
                  />
                  <span className="text-[11px] font-bold text-slate-400 whitespace-nowrap">Simulado 0{idx + 1}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CONTROLE SE FOR O TUTOR ENTRAR COM DADOS */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
          <h4 className="font-bold text-slate-800 text-base mb-1">Ações de Evolução</h4>
          {isTutor ? (
            <div className="space-y-4 mt-4">
              <p className="text-xs text-slate-500">Insira a porcentagem de acertos que o recruta obteve no último simulado geral para atualizar o gráfico dele.</p>
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Porcentagem de Acertos</label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={inputNovaNota}
                    onChange={(e) => setInputNovaNota(e.target.value)}
                    placeholder="Ex: 85" 
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" 
                  />
                  <span className="absolute right-3 top-3 font-bold text-slate-400 text-sm">%</span>
                </div>
              </div>
              <button 
                type="button" 
                onClick={() => onLancarSimulado(alunoDados.id)}
                className="w-full py-2.5 bg-blue-600 text-white font-bold text-sm rounded-xl hover:bg-blue-700 flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Plus size={16}/> Alimentar Desempenho
              </button>
            </div>
          ) : (
            <div className="mt-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100 text-xs text-emerald-800 space-y-2">
              <p className="font-bold">⚡ Foco total no edital!</p>
              <p className="leading-relaxed">Sua linha de rendimento está em ascensão. Continue batendo as missões diárias para cravar acima de 80% na prova real.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}