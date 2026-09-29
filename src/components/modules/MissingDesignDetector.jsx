import React, { useState } from 'react';
import { AlertTriangle, Sparkles, Plus, Trash2, Edit3, Save, Copy, Check, ShieldAlert } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function MissingDesignDetector({ project, onUpdateProject }) {
  const missingDesign = project.missingDesign || [];
  const [copied, setCopied] = useState(false);

  const handleRunDetector = () => {
    const gaps = GameArchitectEngine.detectMissingDesign(project);
    onUpdateProject(prev => ({ ...prev, missingDesign: gaps }));
  };

  const handleCopy = () => {
    const md = `### 🕳️ [Missing Design Detector] Tasarım Boşlukları Raporu
${missingDesign.map(g => `* **Eksik Alan:** ${g.area}\n  * **Yaratabileceği Problem:** ${g.problem}\n  * **Çözüm / Ekleme Önerisi:** ${g.solution}`).join('\n\n')}`;

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 13</span>
            <span>&bull;</span>
            <span>Denge & Tasarım QA</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🕳️</span> Missing Design Detector
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            GDD'deki eksik veya unutulmuş tasarım boşluklarını bulur: Eksik Alan, Yaratabileceği Problem ve Çözüm/Ekleme Önerisi.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>{copied ? 'Kopyalandı' : 'Raporu Kopyala'}</span>
          </button>
          <button
            onClick={handleRunDetector}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition shadow-lg shadow-amber-600/20 whitespace-nowrap"
          >
            <Sparkles size={14} />
            <span>Boşlukları Tara</span>
          </button>
        </div>
      </div>

      {/* Gaps List */}
      <div className="space-y-4">
        {missingDesign.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl">
            <ShieldAlert className="mx-auto text-slate-600 mb-2" size={32} />
            <p className="text-sm text-slate-400">Henüz boşluk analizi yapılmadı.</p>
            <button
              onClick={handleRunDetector}
              className="mt-3 px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold hover:bg-amber-500"
            >
              GDD Boşluklarını Tara
            </button>
          </div>
        ) : (
          missingDesign.map((gap, idx) => (
            <div
              key={gap.id || idx}
              className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl hover:border-amber-800/40 transition"
            >
              <div className="flex items-center space-x-2 mb-3">
                <span className="p-1.5 rounded-lg bg-amber-950 border border-amber-800/80 text-amber-400">
                  <AlertTriangle size={16} />
                </span>
                <h3 className="text-base font-bold text-white">{gap.area}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 bg-rose-950/20 border border-rose-900/40 rounded-xl">
                  <span className="font-bold text-rose-400 block mb-1">⚠️ Yaratabileceği Problem:</span>
                  <p className="text-slate-300 leading-relaxed">{gap.problem}</p>
                </div>
                <div className="p-3.5 bg-emerald-950/20 border border-emerald-900/40 rounded-xl">
                  <span className="font-bold text-emerald-400 block mb-1">💡 Çözüm / Ekleme Önerisi:</span>
                  <p className="text-slate-300 leading-relaxed">{gap.solution}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
