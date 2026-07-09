import React, { useState } from 'react';
import { Plus, Video, FileText, FolderPlus, Trash2 } from 'lucide-react';

export default function PublicacoesTutor({ conteudosPublicados, setConteudosPublicados, modulosUnicos }) {
  const [moduloInput, setModuloInput] = useState('');
  const [moduloSelecionado, setModuloSelecionado] = useState(modulosUnicos[0] || 'Novo Módulo');
  const [criarNovoModulo, setCriarNovoModulo] = useState(false);
  
  const [tituloInput, setTituloInput] = useState('');
  const [tipoInput, setTipoInput] = useState('Videoaula');
  const [anexoInput, setAnexoInput] = useState('');

  const handlePublicarConteudo = (e) => {
    e.preventDefault();
    if (!tituloInput.trim()) return alert("Insira o título da aula/material!");

    const escopoModulo = criarNovoModulo ? moduloInput.trim() : moduloSelecionado;
    if (!escopoModulo) return alert("Defina ou selecione um módulo válido!");

    const novoConteudo = {
      modulo: escopoModulo.startsWith('Módulo') ? escopoModulo : `Módulo - ${escopoModulo}`,
      titulo: tituloInput.trim(),
      tipo: tipoInput,
      anexoNome: anexoInput.trim() || null
    };

    setConteudosPublicados([...conteudosPublicados, novoConteudo]);
    
    // Limpa campos
    setTituloInput('');
    setAnexoInput('');
    alert("Conteúdo publicado com sucesso e disponível na área dos alunos!");
  };

  const handleRemoverConteudo = (index) => {
    if (confirm("Deseja remover este conteúdo publicado?")) {
      const novaLista = conteudosPublicados.filter((_, idx) => idx !== index);
      setConteudosPublicados(novaLista);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* FORMULÁRIO DE CADASTRO */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-fit">
          <h3 className="text-base font-black text-slate-800 uppercase tracking-tight mb-1">Publicar Conteúdo</h3>
          <p className="text-xs text-slate-400 mb-4">Adicione videoaulas e materiais em PDF diretamente nos módulos de estudo.</p>
          
          <form onSubmit={handlePublicarConteudo} className="space-y-4">
            {/* Seletor de Módulo */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-slate-600 uppercase">Módulo</label>
                <button 
                  type="button" 
                  onClick={() => setCriarNovoModulo(!criarNovoModulo)} 
                  className="text-[11px] font-bold text-blue-600 hover:underline"
                >
                  {criarNovoModulo ? "Selecionar Existente" : "+ Criar Novo Módulo"}
                </button>
              </div>

              {criarNovoModulo ? (
                <input 
                  type="text" 
                  value={moduloInput}
                  onChange={(e) => setModuloInput(e.target.value)}
                  placeholder="Ex: Módulo 03 - Direito Penal"
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                  required
                />
              ) : (
                <select 
                  value={moduloSelecionado} 
                  onChange={(e) => setModuloSelecionado(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none font-medium"
                >
                  {modulosUnicos.map((mod, i) => (
                    <option key={i} value={mod}>{mod}</option>
                  ))}
                  {modulosUnicos.length === 0 && <option value="Módulo 01 - Geral">Módulo 01 - Geral</option>}
                </select>
              )}
            </div>

            {/* Título da Aula */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Título da Publicação</label>
              <input 
                type="text" 
                value={tituloInput}
                onChange={(e) => setTituloInput(e.target.value)}
                placeholder="Ex: Aula 02 - Inquérito Policial Militar"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                required
              />
            </div>

            {/* Tipo de Mídia */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Tipo de Conteúdo</label>
              <select 
                value={tipoInput} 
                onChange={(e) => setTipoInput(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none font-medium"
              >
                <option value="Videoaula">📹 Videoaula / Live gravada</option>
                <option value="Material em PDF">📄 Material de Apoio (PDF / Link)</option>
              </select>
            </div>

            {/* Nome do Anexo opcional */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nome do Anexo (Opcional)</label>
              <input 
                type="text" 
                value={anexoInput}
                onChange={(e) => setAnexoInput(e.target.value)}
                placeholder="Ex: resumo_aula_02.pdf"
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none font-mono text-xs"
              />
            </div>

            <button 
              type="submit" 
              className="w-full py-2.5 bg-blue-600 text-white font-bold text-sm rounded-xl hover:bg-blue-700 flex items-center justify-center gap-1.5 shadow-sm transition-transform active:scale-95"
            >
              <Plus size={16}/> Liberar Conteúdo
            </button>
          </form>
        </div>

        {/* LISTAGEM DOS CONTEÚDOS ATUAIS */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm lg:col-span-2">
          <h3 className="text-base font-black text-slate-800 uppercase tracking-tight mb-1">Materiais e Aulas Ativas</h3>
          <p className="text-xs text-slate-400 mb-6">Esta é a grade de aulas que os recrutas estão assistindo no painel deles.</p>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {conteudosPublicados.map((conteudo, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100/70 transition-colors">
                <div className="flex items-start gap-3">
                  <div className={`p-2.5 rounded-lg shrink-0 ${conteudo.tipo === 'Videoaula' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                    {conteudo.tipo === 'Videoaula' ? <Video size={18}/> : <FileText size={18}/>}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 bg-white border px-1.5 py-0.5 rounded uppercase">{conteudo.modulo}</span>
                    <h4 className="text-sm font-bold text-slate-800 mt-1">{conteudo.titulo}</h4>
                    {conteudo.anexoNome && (
                      <p className="text-xs text-slate-500 font-mono mt-0.5">📂 Anexo: {conteudo.anexoNome}</p>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => handleRemoverConteudo(index)}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  title="Remover Aula"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            {conteudosPublicados.length === 0 && (
              <p className="text-xs text-slate-400 text-center py-12">Nenhum conteúdo publicado ainda.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
