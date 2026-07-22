import React, { useState } from 'react';
import { FolderHeart, Video, FileText, Download, PlayCircle, X } from 'lucide-react';

// Função para extrair o ID do YouTube e gerar o link do iFrame
const getYouTubeEmbedUrl = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11)
    ? `https://www.youtube.com/embed/${match[2]}?autoplay=1&rel=0`
    : null;
};

export default function AulasAluno({ modulosUnicos, conteudosPublicados }) {
  // Estado local para controlar o Modal de Vídeo
  const [videoAtivo, setVideoAtivo] = useState(null);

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
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-3.5 flex items-center gap-2">
            <FolderHeart className="text-emerald-600" size={20} />
            <h4 className="font-bold text-slate-700 text-sm uppercase tracking-wider">{moduloNome}</h4>
          </div>

          <div className="divide-y divide-slate-100">
            {conteudosPublicados.filter(c => c.modulo === moduloNome).map((aula, i) => {
              
              const ehVideo = aula.tipo?.toLowerCase().includes('video') || !!aula.video_url;
              const urlDoArquivo = aula.arquivo_url || aula.pdf_url || aula.url || aula.arquivo || aula.anexo_url || aula.anexourl;
              const nomeDoArquivo = aula.anexo_nome || aula.anexonome || aula.anexoNome || 
                (urlDoArquivo ? decodeURIComponent(urlDoArquivo.split('/').pop().split('?')[0]).replace(/^material-\d+-/, '') : 'Material de Apoio.pdf');

              return (
                <div key={i} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-start gap-3.5">
                    <div className={`p-2.5 rounded-xl shrink-0 ${ehVideo ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                      {ehVideo ? <Video size={20} /> : <FileText size={20} />}
                    </div>
                    
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm sm:text-base leading-snug">{aula.titulo}</h5>
                      <p className="text-xs text-slate-400 font-medium">Tipo: {aula.tipo || (ehVideo ? 'Videoaula' : 'Material PDF')}</p>
                      
                      {urlDoArquivo && (
                        <div className="mt-2.5">
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs">
                            <FileText className="text-red-400 shrink-0" size={16} />
                            <span className="text-slate-600 truncate max-w-[220px] font-medium">{nomeDoArquivo}</span>
                            <a
                              href={urlDoArquivo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-600 hover:text-emerald-700 font-bold flex items-center gap-1 ml-1 transition-colors"
                            >
                              Baixar
                              <Download size={13} />
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* BOTÃO ASSISTIR - AGORA ABRE O MODAL */}
                  {ehVideo && aula.video_url && (
                    <button 
                      onClick={() => {
                        const embedUrl = getYouTubeEmbedUrl(aula.video_url);
                        if (embedUrl) {
                          setVideoAtivo({ titulo: aula.titulo, url: embedUrl });
                        } else {
                          alert("Link do YouTube inválido.");
                        }
                      }}
                      className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl shadow-sm self-start sm:self-center shrink-0 transition-transform active:scale-95 flex items-center gap-1.5"
                    >
                      <PlayCircle size={16} />
                      Assistir Aula
                    </button>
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

      {/* --- MODAL DE VÍDEO FLUTUANTE --- */}
      {videoAtivo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-black w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl relative border border-slate-800 flex flex-col">
            
            {/* Cabeçalho do Modal */}
            <div className="flex items-center justify-between p-4 bg-slate-900 absolute top-0 w-full z-10 transition-opacity hover:opacity-100 opacity-0 md:opacity-100">
              <h3 className="text-white font-bold truncate pr-4">{videoAtivo.titulo}</h3>
              <button 
                onClick={() => setVideoAtivo(null)}
                className="p-1.5 bg-slate-800 hover:bg-red-500 text-slate-300 hover:text-white rounded-lg transition-colors shrink-0"
              >
                <X size={20} />
              </button>
            </div>

            {/* iFrame do YouTube */}
            <div className="w-full aspect-video bg-black pt-12 md:pt-0">
              <iframe
                src={videoAtivo.url}
                title={videoAtivo.titulo}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}