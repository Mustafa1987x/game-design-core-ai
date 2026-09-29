import React, { useState } from 'react';
import { Cog, Plus, Trash2, Edit3, Save, Sparkles, Check, Copy } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function MechanicBuilder({ project, onUpdateProject }) {
  const mechanics = project.mechanics || [];
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(null);
  const [newName, setNewName] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleAddNew = () => {
    const generated = GameArchitectEngine.generateMechanic(newName || 'Yeni Mekanik', project);
    const updated = [generated, ...mechanics];
    onUpdateProject(prev => ({ ...prev, mechanics: updated }));
    setNewName('');
  };

  const handleDelete = (id) => {
    const updated = mechanics.filter(m => m.id !== id);
    onUpdateProject(prev => ({ ...prev, mechanics: updated }));
    if (editingId === id) setEditingId(null);
  };

  const handleStartEdit = (m) => {
    setEditingId(m.id);
    setForm({ ...m });
  };

  const handleSaveEdit = () => {
    const updated = mechanics.map(m => m.id === form.id ? form : m);
    onUpdateProject(prev => ({ ...prev, mechanics: updated }));
    setEditingId(null);
  };

  const handleCopy = (m) => {
    const text = `### ⚙️ Mekanik: ${m.name}
* **Türü:** ${m.type}
* **Input (Girdi):** ${m.input}
* **Output / Feedback (Sistem Tepkisi):** ${m.output}
* **Cooldown / Sınırlamalar:** ${m.cooldown}
* **Mekanik Etkileşimleri:** ${m.interactions}`;

    navigator.clipboard.writeText(text);
    setCopiedId(m.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 03</span>
            <span>&bull;</span>
            <span>Mekanik & Sistemler</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>⚙️</span> Mechanic Builder
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Temel ve ileri oynanış mekaniklerini detaylandırır: Girdi, Sistem Tepkisi (Feedback), Cooldown, Kısıtlamalar ve Mekanik Etkileşimleri.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Mekanik adı veya fikri..."
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 w-48 focus:outline-none focus:border-cyan-500"
          />
          <button
            onClick={handleAddNew}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition shadow-lg shadow-cyan-600/20 whitespace-nowrap"
          >
            <Sparkles size={14} />
            <span>Mekanik Üret</span>
          </button>
        </div>
      </div>

      {/* Mechanics List */}
      <div className="space-y-4">
        {mechanics.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl">
            <Cog className="mx-auto text-slate-600 mb-2" size={32} />
            <p className="text-sm text-slate-400">Henüz bir mekanik tanımlanmadı.</p>
            <button
              onClick={handleAddNew}
              className="mt-3 px-4 py-2 rounded-xl bg-cyan-600 text-white text-xs font-bold hover:bg-cyan-500"
            >
              İlk Mekaniği Oluştur
            </button>
          </div>
        ) : (
          mechanics.map((m) => {
            const isEditing = editingId === m.id;
            return (
              <div
                key={m.id}
                className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl hover:border-slate-700 transition"
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2">
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Mekanik Adı</label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Tür</label>
                        <select
                          value={form.type}
                          onChange={(e) => setForm({ ...form, type: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-sm"
                        >
                          <option value="Core">Core (Çekirdek)</option>
                          <option value="Secondary">Secondary (İkincil)</option>
                          <option value="Passive">Passive (Pasif)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Input (Girdi)</label>
                      <input
                        type="text"
                        value={form.input}
                        onChange={(e) => setForm({ ...form, input: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm font-mono"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Output / Feedback (Sistem Tepkisi)</label>
                      <textarea
                        value={form.output}
                        onChange={(e) => setForm({ ...form, output: e.target.value })}
                        rows={2}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Cooldown / Sınırlamalar</label>
                        <input
                          type="text"
                          value={form.cooldown}
                          onChange={(e) => setForm({ ...form, cooldown: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Mekanik Etkileşimleri</label>
                        <input
                          type="text"
                          value={form.interactions}
                          onChange={(e) => setForm({ ...form, interactions: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                        />
                      </div>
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
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold uppercase tracking-wider ${
                          m.type === 'Core'
                            ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-800/60'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}>
                          {m.type}
                        </span>
                        <h3 className="text-lg font-bold text-white">{m.name}</h3>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleCopy(m)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
                          title="Kopyala"
                        >
                          {copiedId === m.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                        </button>
                        <button
                          onClick={() => handleStartEdit(m)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                          title="Düzenle"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(m.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                          title="Sil"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
                        <span className="font-semibold text-cyan-400 block mb-1">🎮 Input (Girdi):</span>
                        <span className="text-slate-200 font-mono">{m.input}</span>
                      </div>
                      <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
                        <span className="font-semibold text-amber-400 block mb-1">⏱️ Cooldown / Kısıtlama:</span>
                        <span className="text-slate-200">{m.cooldown}</span>
                      </div>
                      <div className="md:col-span-2 p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
                        <span className="font-semibold text-emerald-400 block mb-1">💥 Output & Feedback (Sistem Tepkisi):</span>
                        <span className="text-slate-300 leading-relaxed">{m.output}</span>
                      </div>
                      <div className="md:col-span-2 p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
                        <span className="font-semibold text-violet-400 block mb-1">🔗 Mekanik Etkileşimleri:</span>
                        <span className="text-slate-300 leading-relaxed">{m.interactions}</span>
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
