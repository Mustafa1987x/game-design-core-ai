import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, Sparkles, RefreshCw, ShieldCheck, ArrowRight, Check, Copy } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function ConsistencyChecker({ project, onUpdateProject }) {
  const consistency = project.consistency || {
    status: 'Bilinmiyor',
    score: 90,
    conflicts: [],
    thematicDrift: 'Henüz denetim çalıştırılmadı.'
  };
  const [isAuditing, setIsAuditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRunAudit = () => {
    setIsAuditing(true);
    setTimeout(() => {
      const result = GameArchitectEngine.runConsistencyAudit(project);
      onUpdateProject(prev => ({ ...prev, consistency: result }));
      setIsAuditing(false);
    }, 700);
  };

  const handleCopy = () => {
    const md = `### 🔄 [Consistency Checker] Tutarlılık Raporu
* **Durum:** ${consistency.status} (Skor: ${consistency.score}/100)
* **Tespit Edilen Çelişkiler:**
${(consistency.conflicts || []).map(c => `  * **[${c.severity}] ${c.type}:** ${c.detail}\n    *Çözüm Önerisi:* ${c.solution}`).join('\n')}
* **Tematik Sapma:** ${consistency.thematicDrift}`;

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
            <span>Modül 12</span>
            <span>&bull;</span>
            <span>Denge & Tasarım QA</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🔄</span> Consistency Checker
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Dokümandaki iç mantık çelişkilerini, terminoloji uyumsuzluklarını ve tematik sapmaları tespit eder, çözüm önerileri sunar.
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
            onClick={handleRunAudit}
            disabled={isAuditing}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white text-xs font-bold uppercase tracking-wider transition shadow-lg shadow-amber-600/20 disabled:opacity-50 whitespace-nowrap"
          >
            <RefreshCw size={14} className={isAuditing ? 'animate-spin' : ''} />
            <span>{isAuditing ? 'Denetleniyor...' : 'Tutarlılık Denetimi Başlat'}</span>
          </button>
        </div>
      </div>

      {/* Score Overview Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-amber-950/80 border border-amber-800 text-amber-400">
            <ShieldCheck size={28} />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">GDD Sağlık Skoru</span>
            <div className="text-2xl font-black text-white mt-0.5">
              {consistency.score} <span className="text-xs font-medium text-slate-500">/ 100</span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-cyan-950/80 border border-cyan-800 text-cyan-400">
            <CheckCircle2 size={28} />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Denetim Durumu</span>
            <div className="text-base font-bold text-cyan-300 mt-0.5">{consistency.status}</div>
          </div>
        </div>

        <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-rose-950/80 border border-rose-800 text-rose-400">
            <AlertTriangle size={28} />
          </div>
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Bulunan Çelişki</span>
            <div className="text-2xl font-black text-rose-300 mt-0.5">
              {(consistency.conflicts || []).length}
            </div>
          </div>
        </div>
      </div>

      {/* Conflicts List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
          Tespit Edilen Çelişkiler & Düzeltme Önerileri
        </h3>
        {(consistency.conflicts || []).length === 0 ? (
          <div className="p-6 bg-emerald-950/20 border border-emerald-900/40 rounded-2xl text-center">
            <CheckCircle2 size={32} className="mx-auto text-emerald-400 mb-2" />
            <p className="text-sm font-semibold text-emerald-300">Harika! Dokümanda belirgin bir iç çelişki tespit edilmedi.</p>
            <p className="text-xs text-slate-400 mt-1">Mekanikler, ekonomi ve sistemler birbiriyle uyumlu çalışıyor.</p>
          </div>
        ) : (
          consistency.conflicts.map((conf, idx) => (
            <div key={idx} className="p-5 bg-slate-900/70 border border-slate-800 rounded-2xl">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  conf.severity === 'Yüksek'
                    ? 'bg-rose-950 text-rose-300 border border-rose-800'
                    : 'bg-amber-950 text-amber-300 border border-amber-800'
                }`}>
                  {conf.severity} Öncelik
                </span>
                <span className="text-sm font-bold text-white">{conf.type}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-3">{conf.detail}</p>
              <div className="p-3 bg-emerald-950/30 border border-emerald-900/40 rounded-xl flex items-start space-x-2 text-xs">
                <span className="text-emerald-400 font-bold shrink-0">💡 Çözüm Önerisi:</span>
                <span className="text-slate-300 leading-relaxed">{conf.solution}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Thematic Drift */}
      <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
        <span className="text-xs font-bold text-violet-400 uppercase tracking-wider block mb-1">
          🎨 Tematik Sapma & Ton Analizi
        </span>
        <p className="text-xs text-slate-300 leading-relaxed">{consistency.thematicDrift}</p>
      </div>
    </div>
  );
}
