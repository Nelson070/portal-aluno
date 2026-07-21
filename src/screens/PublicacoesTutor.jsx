import React, { useState } from 'react';
import axios from 'axios';
import { Video, FileText, Plus, Trash2 } from 'lucide-react';

// Função para sanitizar e remover acentos/caracteres especiais do nome do arquivo
const sanitizeFileName = (fileName) => {
  return fileName
    .normalize('NFD') // Decompõe caracteres acentuados (ex: á -> a + ´)
    .replace(/[\u0300-\u036f]/g, '') // Remove os acentos
    .replace(/[^a-zA-Z0-9.-]/g, '_'); // Substitui caracteres especiais por _
};

export default function PublicacoesTutor({
  conteudosPublicados,
  setConteudosPublicados,
  modulosUnicos
}) {
  const [modulo, setModulo] = useState('');
  const [novoModulo, setNovoModulo] = useState('');
  const [titulo, setTitulo] = useState('');
  const [tipo, setTipo] = useState('Videoaula / Live gravada');
  const [videoUrl, setVideoUrl] = useState('');
  const [arquivo, setArquivo] = useState(null);
  const [loading, setLoading] = useState(false);

  // URL do Backend no Render em Produção
  const API_URL = import.meta.env.VITE_API_URL || 'https://comando-mental-backend.onrender.com/api';

  const handlePublicar = async (e) => {
    e.preventDefault();
    const moduloFinal = modulo === 'NOVO' ? novoModulo.trim() : modulo;

    if (!moduloFinal || !titulo.trim()) {
      return alert("Preencha o módulo e o título do conteúdo!");
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('modulo', moduloFinal);
      formData.append('titulo', titulo.trim());
      formData.append('tipo', tipo);
      formData.append('video_url', videoUrl.trim());

      if (arquivo) {
        // Higieniza o nome do arquivo antes de enviar para o backend/Supabase
        const cleanName = sanitizeFileName(arquivo.name);
        const arquivoLimpo = new File([arquivo], cleanName, { type: arquivo.type });
        formData.append('arquivo', arquivoLimpo);
      }

      const response = await axios.post(`${API_URL}/conteudos`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setConteudosPublicados([response.data, ...conteudosPublicados]);
      setTitulo('');
      setVideoUrl('');
      setArquivo(null);
      alert("Conteúdo publicado com sucesso!");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Erro ao publicar conteúdo.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeletar = async (id) => {
    if (!confirm("Deseja realmente remover este conteúdo da grade?")) return;

    try {
      await axios.delete(`${API_URL}/conteudos/${id}`);
      setConteudosPublicados(conteudosPublicados.filter(c => c.id !== id));
      alert("Conteúdo removido!");
    } catch (error) {
      alert("Erro ao remover conteúdo.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-1">Publicar Aulas e Materiais</h3>
        <p className="text-xs text-slate-500 mb-6">Adicione videoaulas via link do YouTube e anexe PDFs de apoio para os alunos.</p>

        <form onSubmit={handlePublicar} className="space-y-4 max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Módulo</label>
              <select
                value={modulo}
                onChange={(e) => setModulo(e.target.value)}
                className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none"
                required
              >
                <option value="">Selecione um módulo...</option>
                {modulosUnicos.map((m, i) => (
                  <option key={i} value={m}>{m}</option>
                ))}
                <option value="NOVO">+ Criar Novo Módulo...</option>
              </select>
            </div>

            {modulo === 'NOVO' && (
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nome do Novo Módulo</label>
                <input
                  type="text"
                  value={novoModulo}
                  onChange={(e) => setNovoModulo(e.target.value)}
                  placeholder="Ex: Módulo 01 - Direito Penal"
                  className="w-full p-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
                  required
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Título da Publicação</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ex: Aula 01 - Inquérito Policial"
              className="w-full p-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Tipo de Conteúdo</label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="w-full p-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none"
            >
              <option>Videoaula / Live gravada</option>
              <option>Material em PDF / Apostila</option>
              <option>Link Externo / Questões</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Link do Vídeo no YouTube (Não Listado)</label>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="Ex: https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              className="w-full p-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Anexar PDF de Apoio (Opcional - máx 50MB)</label>
            <input
              type="file"
              onChange={(e) => setArquivo(e.target.files[0])}
              className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-colors shadow-md disabled:opacity-50"
          >
            {loading ? 'Publicando...' : '+ Liberar Conteúdo na Grade'}
          </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h4 className="font-bold text-slate-800 text-base mb-4">Grade de Conteúdos Liberados</h4>
        <div className="space-y-3">
          {conteudosPublicados.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                {item.tipo.includes('Video') ? <Video className="text-blue-600 shrink-0" size={20} /> : <FileText className="text-emerald-600 shrink-0" size={20} />}
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400">{item.modulo}</span>
                  <p className="text-sm font-bold text-slate-800">{item.titulo}</p>
                  {item.video_url && <p className="text-xs text-blue-500 font-mono truncate max-w-xs">{item.video_url}</p>}
                </div>
              </div>
              <button onClick={() => handleDeletar(item.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          {conteudosPublicados.length === 0 && (
            <p className="text-xs text-slate-400 text-center py-4">Nenhum conteúdo publicado até o momento.</p>
          )}
        </div>
      </div>
    </div>
  );
}