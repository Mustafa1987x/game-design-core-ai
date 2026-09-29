import React, { useState } from 'react';
import { GitFork, Sparkles, Edit3, Save, Copy, Check, Code } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';
import MermaidViewer from '../MermaidViewer';

export default function MechanicDependency({ project, onUpdateProject }) {
  const dependency = project.dependency || {};
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(dependency);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const generated = GameArchitectEngine.generateDependency(null, project);
    setForm(generated);
    onUpdateProject(prev => ({ ...prev, dependency: generated }));
  };

  const handleSave = () => {
    onUpdateProject(prev => ({ ...prev, dependency: form }));
    setIsEditing(false);
  };

  const handleCopyMarkdown = () => {
    const md = `### 🔗 [Mechanic Dependency] Bağımlılık Haritası
* **Bağlantı Haritası:** ${form.mapSummary || ''}
* **Bağımlılık Listesi:**
${(form.dependencyList || []).map(d => `  * ${d}`).join('\n')}

\`\`\`mermaid
${form.mermaid || ''}
\`\`\``;

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 04</span>
            <span>&bull;</span>
            <span>Mekanik & Sistemler</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🔗</span> Mechanic Dependency
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Mekanikler arası bağımlılıkları çıkarır: Bağlantı Haritası, Bağımlılık Listesi ve dinamik `graph TD` Mermaid.js akış diyagramı.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleGenerate}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition shadow-lg shadow-cyan-600/25"
          >
            <Sparkles size={14} />
            <span>Haritayı Yeniden Çıkar</span>
          </button>
          <button
            onClick={handleCopyMarkdown}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>{copied ? 'Kopyalandı' : 'Raporu Kopyala'}</span>
          </button>
          {isEditing ? (
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
            >
              <Save size={14} />
              <span>Kaydet</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setForm(dependency);
                setIsEditing(true);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition border border-slate-700"
            >
              <Edit3 size={14} />
              <span>Düzenle</span>
            </button>
          )}
        </div>
      </div>

      {/* Visual Live Mermaid Diagram */}
      <MermaidViewer
        chartCode={isEditing ? form.mermaid : (dependency.mermaid || `graph TD\n  A[Mekanik Bulunamadı]`)}
        title="Mekanik Bağımlılık Şeması (graph TD)"
      />

      {/* Dependency Details & List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Map Summary */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <label className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-2">
            Bağlantı Haritası Özeti
          </label>
          {isEditing ? (
            <textarea
              value={form.mapSummary || ''}
              onChange={(e) => setForm({ ...form, mapSummary: e.target.value })}
              rows={4}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          ) : (
            <p className="text-sm text-slate-300 leading-relaxed">
              {dependency.mapSummary || 'Özet hazırlanmadı.'}
            </p>
          )}
        </div>

        {/* Dependency List */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <label className="text-xs font-bold text-violet-400 uppercase tracking-wider block mb-2">
            Bağımlılık Zinciri Listesi
          </label>
          {isEditing ? (
            <textarea
              value={(form.dependencyList || []).join('\n')}
              onChange={(e) => setForm({ ...form, dependencyList: e.target.value.split('\n') })}
              rows={5}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 font-mono focus:outline-none focus:border-violet-500"
              placeholder="Her satıra bir bağımlılık (A -> B)..."
            />
          ) : (
            <ul className="space-y-2">
              {(dependency.dependencyList || []).map((dep, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span className="font-mono text-xs">{dep}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Direct Mermaid Code Editor if in Edit Mode */}
        {isEditing && (
          <div className="md:col-span-2 p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
            <div className="flex items-center space-x-2 mb-2">
              <Code size={16} className="text-cyan-400" />
              <label className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                Mermaid.js graph TD Kodu
              </label>
            </div>
            <textarea
              value={form.mermaid || ''}
              onChange={(e) => setForm({ ...form, mermaid: e.target.value })}
              rows={8}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-cyan-300 font-mono focus:outline-none focus:border-cyan-500"
            />
          </div>
        )}
      </div>
    </div>
  );
}
