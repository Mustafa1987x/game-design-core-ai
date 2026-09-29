import React, { useState } from 'react';
import { Flame, Sparkles, Plus, Trash2, Edit3, Save, Copy, Check, ShieldAlert, Award, Swords } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function BossDesigner({ project, onUpdateProject }) {
  const bosses = project.bosses || [];
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(null);
  const [newBossName, setNewBossName] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleAddNew = () => {
    const generated = GameArchitectEngine.generateBoss(newBossName || 'Yeni Boss Karşılaşması', project);
    const updated = [generated, ...bosses];
    onUpdateProject(prev => ({ ...prev, bosses: updated }));
    setNewBossName('');
  };

  const handleDelete = (id) => {
    const updated = bosses.filter(b => b.id !== id);
    onUpdateProject(prev => ({ ...prev, bosses: updated }));
    if (editingId === id) setEditingId(null);
  };

  const handleStartEdit = (b) => {
    setEditingId(b.id);
    setForm(JSON.parse(JSON.stringify(b)));
  };

  const handleSaveEdit = () => {
    const updated = bosses.map(b => b.id === form.id ? form : b);
    onUpdateProject(prev => ({ ...prev, bosses: updated }));
    setEditingId(null);
  };

  const handleCopy = (b) => {
    const text = `### 👹 [Boss Designer] ${b.name}
* **Konsept:** ${b.concept}
* **Arena Yapısı:** ${b.arena}
* **Fazlar & Geçiş Koşulları:**
${b.phases.map(p => `  * **${p.phaseNum}:** ${p.description} (Geçiş: ${p.transition})`).join('\n')}
* **Saldırı Seti:**
${b.attackSet.map(a => `  * **${a.name}:** ${a.pattern} (Cooldown: ${a.cooldown}, Telegraf: ${a.telegraph})`).join('\n')}
* **Counter / Telegraf Mekanikleri:** ${b.counterMechanics}
* **Ödüller:** ${b.rewards}`;

    navigator.clipboard.writeText(text);
    setCopiedId(b.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 06</span>
            <span>&bull;</span>
            <span>Mekanik & Sistemler</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>👹</span> Boss Designer
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Dengeli ve akılda kalıcı Boss savaşları tasarlar: Arena Yapısı, Çoklu Fazlar (Phases), Saldırı Paternleri, Telegraf/Counter dinamikleri ve Ödüller.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newBossName}
            onChange={(e) => setNewBossName(e.target.value)}
            placeholder="Boss adı veya fikri..."
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 w-52 focus:outline-none focus:border-cyan-500"
          />
          <button
            onClick={handleAddNew}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold transition shadow-lg shadow-rose-600/25 whitespace-nowrap"
          >
            <Sparkles size={14} />
            <span>Boss Tasarla</span>
          </button>
        </div>
      </div>

      {/* Bosses Cards */}
      <div className="space-y-6">
        {bosses.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl">
            <Flame className="mx-auto text-slate-600 mb-2" size={32} />
            <p className="text-sm text-slate-400">Henüz bir Boss karşılaşması tasarlanmadı.</p>
            <button
              onClick={handleAddNew}
              className="mt-3 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-500"
            >
              İlk Boss'u Oluştur
            </button>
          </div>
        ) : (
          bosses.map((boss) => {
            const isEditing = editingId === boss.id;
            return (
              <div
                key={boss.id}
                className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl hover:border-slate-700 transition"
              >
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Boss Adı</label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white font-bold text-base"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Arena Yapısı</label>
                        <input
                          type="text"
                          value={form.arena}
                          onChange={(e) => setForm({ ...form, arena: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Konsept & Görsel Kimlik</label>
                      <textarea
                        value={form.concept}
                        onChange={(e) => setForm({ ...form, concept: e.target.value })}
                        rows={2}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Counter / Telegraf Mekanikleri</label>
                      <textarea
                        value={form.counterMechanics}
                        onChange={(e) => setForm({ ...form, counterMechanics: e.target.value })}
                        rows={2}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Ödüller</label>
                      <input
                        type="text"
                        value={form.rewards}
                        onChange={(e) => setForm({ ...form, rewards: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-400 text-xs hover:text-white"
                      >
                        İptal
                      </button>
                      <button
                        onClick={handleSaveEdit}
                        className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500"
                      >
                        <Save size={13} />
                        <span>Kaydet</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="p-2 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-400">
                          <Flame size={20} />
                        </span>
                        <div>
                          <h3 className="text-xl font-bold text-white">{boss.name}</h3>
                          <p className="text-xs text-slate-400 italic mt-0.5">{boss.concept}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleCopy(boss)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
                          title="Kopyala"
                        >
                          {copiedId === boss.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                        </button>
                        <button
                          onClick={() => handleStartEdit(boss)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                          title="Düzenle"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(boss.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                          title="Sil"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Arena Structure */}
                    <div className="mt-4 p-3.5 bg-slate-950/70 rounded-xl border border-slate-800/80 text-xs">
                      <span className="font-semibold text-cyan-400 block mb-1">🏟️ Arena Yapısı:</span>
                      <span className="text-slate-300">{boss.arena}</span>
                    </div>

                    {/* Phases Breakdown */}
                    <div className="mt-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-rose-400 block mb-2">
                        Dövüş Fazları (Phases & Transitions)
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {boss.phases.map((phase, pIdx) => (
                          <div key={pIdx} className="p-3.5 bg-slate-950/80 rounded-xl border border-rose-950/80 hover:border-rose-800/50 transition">
                            <span className="text-xs font-bold text-rose-300 block mb-1">{phase.phaseNum}</span>
                            <p className="text-xs text-slate-300 mb-2 leading-relaxed">{phase.description}</p>
                            <div className="text-[11px] text-amber-400/90 font-mono bg-amber-950/20 p-1.5 rounded border border-amber-900/30">
                              ⚡ {phase.transition}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Attack Set */}
                    <div className="mt-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-2">
                        Saldırı Seti & Telegraflar
                      </span>
                      <div className="space-y-2">
                        {boss.attackSet.map((atk, aIdx) => (
                          <div key={aIdx} className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between text-xs gap-2">
                            <div>
                              <span className="font-bold text-white mr-2">{atk.name}:</span>
                              <span className="text-slate-300">{atk.pattern}</span>
                            </div>
                            <div className="flex items-center space-x-3 shrink-0">
                              <span className="px-2 py-0.5 rounded bg-slate-800 text-amber-400 font-mono text-[11px]">
                                CD: {atk.cooldown}
                              </span>
                              <span className="text-slate-400 italic text-[11px]">
                                👁️ {atk.telegraph}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Counter & Rewards */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3.5 bg-emerald-950/30 border border-emerald-900/40 rounded-xl">
                        <span className="font-bold text-emerald-400 block mb-1">🛡️ Counter Mekanikleri:</span>
                        <span className="text-slate-300">{boss.counterMechanics}</span>
                      </div>
                      <div className="p-3.5 bg-amber-950/30 border border-amber-900/40 rounded-xl">
                        <span className="font-bold text-amber-400 block mb-1">🎁 Boss Ödülleri & Drop:</span>
                        <span className="text-slate-300">{boss.rewards}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
