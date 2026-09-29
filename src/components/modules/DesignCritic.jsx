import React, { useState } from 'react';
import { MessageSquareCheck, Sparkles, Copy, Check, Lightbulb, Smile, Frown, TrendingUp } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function DesignCritic({ project, onUpdateProject }) {
  const critic = project.critic || {
    funFactor: 'Değerlendirilmedi',
    frustrationRisk: 'Değerlendirilmedi',
    learningCurve: 'Değerlendirilmedi',
    recommendations: []
  };
  const [copied, setCopied] = useState(false);

  const handleRunCritique = () => {
    const result = GameArchitectEngine.generateDesignCritique(project);
    onUpdateProject(prev => ({ ...prev, critic: result }));
  };

  const handleCopy = () => {
    const md = `### 🧠 [Design Critic] Eleştirel Tasarım Raporu
* **Fun Factor (Eğlence Değeri):** ${critic.funFactor}
* **Frustrasyon / Sıkıcılık Riski:** ${critic.frustrationRisk}
* **Öğrenme Eğrisi / Karmaşıklık:** ${critic.learningCurve}
* **Alternatif İyileştirme Önerileri:**
${(critic.recommendations || []).map(r => `  * ${r}`).join('\n')}`;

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
            <span>Modül 14</span>
            <span>&bull;</span>
            <span>Denge & Tasarım QA</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🧠</span> Design Critic
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Mekanik ve sistemleri kıdemli bir oyun mimarı gözüyle eleştirir: Fun Factor, Frustrasyon/Sıkıcılık Riski, Öğrenme Eğrisi ve İyileştirme Önerileri.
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
            onClick={handleRunCritique}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition shadow-lg shadow-amber-600/20 whitespace-nowrap"
          >
            <Sparkles size={14} />
            <span>Eleştiriyi Çalıştır</span>
          </button>
        </div>
      </div>

      {/* Critic Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Fun Factor */}
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 mb-2">
              <Smile size={18} />
              <span className="text-xs font-bold uppercase tracking-wider">Fun Factor (Eğlence)</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{critic.funFactor}</p>
          </div>
        </div>

        {/* Frustration Risk */}
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-rose-400 mb-2">
              <Frown size={18} />
              <span className="text-xs font-bold uppercase tracking-wider">Frustrasyon / Sıkıcılık Riski</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{critic.frustrationRisk}</p>
          </div>
        </div>

        {/* Learning Curve */}
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 mb-2">
              <TrendingUp size={18} />
              <span className="text-xs font-bold uppercase tracking-wider">Öğrenme Eğrisi & Bilişsel Yük</span>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{critic.learningCurve}</p>
          </div>
        </div>
      </div>

      {/* Actionable Recommendations */}
      <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl">
        <div className="flex items-center space-x-2 mb-3">
          <Lightbulb className="text-amber-400" size={18} />
          <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider">
            Mimarın Alternatif İyileştirme Önerileri
          </h3>
        </div>
        <div className="space-y-2">
          {(critic.recommendations || []).map((rec, idx) => (
            <div key={idx} className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl flex items-start space-x-3 text-xs">
              <span className="p-1 rounded bg-amber-950 border border-amber-800 text-amber-400 font-bold shrink-0">
                0{idx + 1}
              </span>
              <p className="text-slate-300 leading-relaxed">{rec}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
