import React, { useState } from 'react';
import { TrendingUp, Sparkles, Edit3, Save, Copy, Check, Code } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';
import MermaidViewer from '../MermaidViewer';

export default function ProgressionDesigner({ project, onUpdateProject }) {
  const progression = project.progression || {};
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(progression);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const generated = GameArchitectEngine.generateProgression(null, project);
    setForm(generated);
    onUpdateProject(prev => ({ ...prev, progression: generated }));
  };

  const handleSave = () => {
    onUpdateProject(prev => ({ ...prev, progression: form }));
    setIsEditing(false);
  };

  const handleCopyMarkdown = () => {
    const md = `### 📈 [Progression Designer] Güçlenme Eğrisi
* **Güçlenme Vektörleri:**
${(form.vectors || []).map(v => `  * ${v}`).join('\n')}
* **Early Game:** ${form.earlyGame || ''}
* **Mid Game:** ${form.midGame || ''}
* **Late Game:** ${form.lateGame || ''}
* **Kilit Açma Milestoneları:**
${(form.milestones || []).map(m => `  * ${m}`).join('\n')}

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
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 08</span>
            <span>&bull;</span>
            <span>Dünya & İlerleme</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>📈</span> Progression Designer
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Oyuncunun güçlenme eğrisini kurgular: Güçlenme Vektörleri, Early/Mid/Late Game Eğrisi, Kilit Açma Milestoneları ve Mermaid.js akış şeması.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleGenerate}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-lg shadow-emerald-600/25"
          >
            <Sparkles size={14} />
            <span>İlerlemeyi Yeniden Kurgula</span>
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
                setForm(progression);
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

      {/* Visual Live Mermaid Progression Flow */}
      <MermaidViewer
        chartCode={isEditing ? form.mermaid : (progression.mermaid || `graph LR\n  A[Progression Bulunamadı]`)}
        title="Güçlenme & Milestone Akış Şeması"
      />

      {/* Progression Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Vectors */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-2">
            Güçlenme Vektörleri (Vectors)
          </label>
          {isEditing ? (
            <textarea
              value={(form.vectors || []).join('\n')}
              onChange={(e) => setForm({ ...form, vectors: e.target.value.split('\n') })}
              rows={4}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          ) : (
            <ul className="space-y-2">
              {(progression.vectors || []).map((v, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Milestones */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <label className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-2">
            Kilit Açma Milestoneları
          </label>
          {isEditing ? (
            <textarea
              value={(form.milestones || []).join('\n')}
              onChange={(e) => setForm({ ...form, milestones: e.target.value.split('\n') })}
              rows={4}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          ) : (
            <ul className="space-y-2">
              {(progression.milestones || []).map((m, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span className="font-mono text-xs">{m}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Early, Mid, Late Game */}
        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
            <span className="text-xs font-bold text-violet-400 uppercase tracking-wider block mb-2">
              🌱 Early Game
            </span>
            {isEditing ? (
              <textarea
                value={form.earlyGame || ''}
                onChange={(e) => setForm({ ...form, earlyGame: e.target.value })}
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
              />
            ) : (
              <p className="text-xs text-slate-300 leading-relaxed">{progression.earlyGame}</p>
            )}
          </div>

          <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-2">
              ⚡ Mid Game
            </span>
            {isEditing ? (
              <textarea
                value={form.midGame || ''}
                onChange={(e) => setForm({ ...form, midGame: e.target.value })}
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
              />
            ) : (
              <p className="text-xs text-slate-300 leading-relaxed">{progression.midGame}</p>
            )}
          </div>

          <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-2">
              🔥 Late Game / Endgame
            </span>
            {isEditing ? (
              <textarea
                value={form.lateGame || ''}
                onChange={(e) => setForm({ ...form, lateGame: e.target.value })}
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-xs text-slate-200"
              />
            ) : (
              <p className="text-xs text-slate-300 leading-relaxed">{progression.lateGame}</p>
            )}
          </div>
        </div>

        {/* Code Editor */}
        {isEditing && (
          <div className="md:col-span-2 p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
            <div className="flex items-center space-x-2 mb-2">
              <Code size={16} className="text-emerald-400" />
              <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                Mermaid.js graph LR Kodu
              </label>
            </div>
            <textarea
              value={form.mermaid || ''}
              onChange={(e) => setForm({ ...form, mermaid: e.target.value })}
              rows={8}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-emerald-300 font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>
        )}
      </div>
    </div>
  );
}
