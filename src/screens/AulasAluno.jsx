import React from 'react';
import { FolderHeart, Video, File, Download, FileText } from 'lucide-react';

export default function AulasAluno({ modulosUnicos, conteudosPublicados, setCurrentVideoTitle, setIsVideoModalOpen }) {
  
  // GARANTIA: Se o modulosUnicos vier vazio do componente pai por atraso de requisição, 
  // nós extraímos os módulos direto da lista de conteúdos ativos em tempo real para não sumir a tela!
  const modulosFinais = modulosUnicos && modulosUnicos.length > 0 
    ? modulosUnicos 
    : [...new Set(conteudosPublicados.map(c => c.modulo))];

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      <div>
        <h3 className="text-xl font-bold text-slate-800">Módulos e Conteúdos Liberados</h3>
        <p className="text-sm text-slate-500 mt-0.5">Assista às videoaulas e faça o download dos materiais anexados.</p>
      </div>

      {modulosFinais.map((moduloNome, idx) => (
        <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Header do Módulo */}
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-3.5 flex items-center gap-2">
            <FolderHeart className="text-emerald-600" size={20} />
            <h4 className="font-bold text-slate-700 text-sm uppercase tracking-wider">{moduloNome}</h4>
          </div>

          {/* Lista de Aulas */}
          <div className="divide-y divide-slate-100">
            {conteudosPublicados.filter(c => c.modulo === moduloNome).map((aula, i) => {
              // Tratamento para ler qualquer variação de nome de anexo vinda do Postgres
              const nomeDoAnexo = aula.anexo_nome || aula.anexonome || aula.anexoNome;
              const linkDoAnexo = aula.anexo_url || aula.anexourl;

              return (
                <div key={i} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-start gap-3.5">
                    <div className={`p-2 rounded-lg mt-0.5 ${aula.tipo === 'Videoaula' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                      {aula.tipo === 'Videoaula' ? <Video size={18} /> : <FileText size={18} />}
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm sm:text-base">{aula.titulo}</h5>
                      <p className="text-xs text-slate-400 mt-0.5">Tipo: {aula.tipo}</p>
                      
                      {/* Área de Anexo Dinâmica e Clicável */}
                      {nomeDoAnexo && nomeDoAnexo !== 'Sem anexo' && (
                        <div className="mt-2 inline-flex items-center gap-1.5 bg-slate-100 text-slate-600 rounded-md px-2 py-1 text-xs border border-slate-200">
                          <File size={12} className="text-red-500" />
                          <span className="font-medium truncate max-w-[180px] sm:max-w-xs">{nomeDoAnexo}</span>
                          
                          {linkDoAnexo ? (
                            <a 
                              href={linkDoAnexo} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-emerald-600 font-bold hover:underline ml-1 inline-flex items-center gap-0.5"
                            >
                              Baixar <Download size={10} />
                            </a>
                          ) : (
                            <span className="text-slate-400 italic ml-1">(Sem link)</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Só exibe o botão de Assistir se for realmente uma Videoaula */}
                  {aula.tipo === 'Videoaula' ? (
                    <button 
                      onClick={() => {
                        setCurrentVideoTitle(aula.titulo);
                        setIsVideoModalOpen(true);
                      }}
                      className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl shadow-sm self-start sm:self-center shrink-0 transition-transform active:scale-95"
                    >
                      Assistir Aula
                    </button>
                  ) : (
                    // Se for material de apoio, o botão principal da direita vira o download do arquivo
                    linkDoAnexo && (
                      <a 
                        href={linkDoAnexo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl shadow-sm self-start sm:self-center shrink-0 flex items-center gap-1 transition-transform active:scale-95"
                      >
                        <Download size={12} /> Acessar Material
                      </a>
                    )
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {conteudosPublicados.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-200">
          <p className="text-sm text-slate-400">Nenhum conteúdo ou módulo liberado pelos tutores até o momento.</p>
        </div>
      )}
    </div>
  );
}