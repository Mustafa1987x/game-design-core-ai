import React, { useState } from 'react';
import { Coins, Sparkles, Plus, Trash2, Edit3, Save, Copy, Check, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function EconomyDesigner({ project, onUpdateProject }) {
  const economy = project.economy || {};
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(economy);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const generated = GameArchitectEngine.generateEconomy(null, project);
    setForm(generated);
    onUpdateProject(prev => ({ ...prev, economy: generated }));
  };

  const handleSave = () => {
    onUpdateProject(prev => ({ ...prev, economy: form }));
    setIsEditing(false);
  };

  const handleCopyMarkdown = () => {
    const md = `### 💰 [Economy Designer] Ekonomi Döngüsü
* **Para Birimleri & Kaynaklar:**
${(form.currencies || []).map(c => `  * **${c.name}** (${c.type}): ${c.desc}`).join('\n')}
* **Kaynak Havuzları (Sources):** ${form.sources || ''}
* **Kaynak Muslukları (Sinks):** ${form.sinks || ''}
* **Fiyatlandırma & Enflasyon Dengesi:** ${form.balanceStrategy || ''}
* **Crafting & Takas Akışı:** ${form.craftingFlow || ''}`;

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
            <span>Modül 09</span>
            <span>&bull;</span>
            <span>Dünya & İlerleme</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>💰</span> Economy Designer
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Oyun içi kaynak ve para döngüsünü (Economy Loop) tasarlar: Para Birimleri, Kaynak Havuzları (Sources), Kaynak Muslukları (Sinks), Enflasyon Dengesi ve Crafting.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleGenerate}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-lg shadow-emerald-600/25"
          >
            <Sparkles size={14} />
            <span>Ekonomiyi Yeniden Kurgula</span>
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
                setForm(economy);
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

      {/* Currencies Grid */}
      <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
        <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-3">
          Para Birimleri & Temel Kaynaklar
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(economy.currencies || []).map((cur, idx) => (
            <div key={idx} className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl">
              <span className="font-bold text-white text-sm block mb-1">{cur.name}</span>
              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-950/80 text-amber-300 border border-amber-800/60 mb-2">
                {cur.type}
              </span>
              <p className="text-xs text-slate-400 leading-relaxed">{cur.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sources vs Sinks Flow Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sources (Havuzlar) */}
        <div className="p-6 bg-slate-900/50 border border-emerald-950/80 rounded-2xl">
          <div className="flex items-center space-x-2 mb-3">
            <ArrowDownCircle className="text-emerald-400" size={18} />
            <h3 className="text-sm font-bold text-emerald-300 uppercase tracking-wider">
              Kaynak Havuzları / Girdiler (Sources & Inflows)
            </h3>
          </div>
          {isEditing ? (
            <textarea
              value={form.sources || ''}
              onChange={(e) => setForm({ ...form, sources: e.target.value })}
              rows={4}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          ) : (
            <p className="text-sm text-slate-300 leading-relaxed">{economy.sources}</p>
          )}
        </div>

        {/* Sinks (Musluklar / Giderler) */}
        <div className="p-6 bg-slate-900/50 border border-rose-950/80 rounded-2xl">
          <div className="flex items-center space-x-2 mb-3">
            <ArrowUpCircle className="text-rose-400" size={18} />
            <h3 className="text-sm font-bold text-rose-300 uppercase tracking-wider">
              Kaynak Muslukları / Çıkışlar (Sinks & Outflows)
            </h3>
          </div>
          {isEditing ? (
            <textarea
              value={form.sinks || ''}
              onChange={(e) => setForm({ ...form, sinks: e.target.value })}
              rows={4}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-rose-500"
            />
          ) : (
            <p className="text-sm text-slate-300 leading-relaxed">{economy.sinks}</p>
          )}
        </div>

        {/* Inflation & Balance Strategy */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
            Fiyatlandırma & Enflasyon Önleme Stratejisi
          </h3>
          {isEditing ? (
            <textarea
              value={form.balanceStrategy || ''}
              onChange={(e) => setForm({ ...form, balanceStrategy: e.target.value })}
              rows={3}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          ) : (
            <p className="text-sm text-slate-300 leading-relaxed">{economy.balanceStrategy}</p>
          )}
        </div>

        {/* Crafting & Trade Flow */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <h3 className="text-xs font-bold text-violet-400 uppercase tracking-wider mb-2">
            Crafting, Reçeteler & Takas Akışı
          </h3>
          {isEditing ? (
            <textarea
              value={form.craftingFlow || ''}
              onChange={(e) => setForm({ ...form, craftingFlow: e.target.value })}
              rows={3}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-violet-500"
            />
          ) : (
            <p className="text-sm text-slate-300 leading-relaxed">{economy.craftingFlow}</p>
          )}
        </div>
      </div>
    </div>
  );
}
