import React from 'react';
import { FolderHeart, Video, File, Download } from 'lucide-react';

export default function AulasAluno({ modulosUnicos, conteudosPublicados, setCurrentVideoTitle, setIsVideoModalOpen }) {
  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      <div>
        <h3 className="text-xl font-bold text-slate-800">Módulos e Conteúdos Liberados</h3>
        <p className="text-sm text-slate-500 mt-0.5">Assista às videoaulas e faça o download dos materiais anexados.</p>
      </div>

      {modulosUnicos.map((moduloNome, idx) => (
        <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Header do Módulo */}
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-3.5 flex items-center gap-2">
            <FolderHeart className="text-emerald-600" size={20} />
            <h4 className="font-bold text-slate-700 text-sm uppercase tracking-wider">{moduloNome}</h4>
          </div>

          {/* Lista de Aulas */}
          <div className="divide-y divide-slate-100">
            {conteudosPublicados.filter(c => c.modulo === moduloNome).map((aula, i) => (
              <div key={i} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-start gap-3.5">
                  <div className="p-2 bg-emerald-100 text-emerald-700 rounded-lg mt-0.5">
                    <Video size={18} />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-sm sm:text-base">{aula.titulo}</h5>
                    <p className="text-xs text-slate-400 mt-0.5">Tipo: {aula.tipo}</p>
                    
                    {aula.anexoNome && aula.anexoNome !== 'Sem anexo' && (
                      <div className="mt-2 inline-flex items-center gap-1.5 bg-slate-100 text-slate-600 rounded-md px-2 py-1 text-xs border border-slate-200">
                        <File size={12} className="text-red-500" />
                        <span className="font-medium">{aula.anexoNome}</span>
                        <a href="#" onClick={(e) => e.preventDefault()} className="text-emerald-600 font-bold hover:underline ml-1 inline-flex items-center gap-0.5">
                          Baixar <Download size={10} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setCurrentVideoTitle(aula.titulo);
                    setIsVideoModalOpen(true);
                  }}
                  className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl shadow-sm self-start sm:self-center shrink-0"
                >
                  Assistir Aula
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}