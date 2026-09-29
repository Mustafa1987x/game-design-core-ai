import React, { useState } from 'react';
import { Puzzle, Sparkles, Plus, Trash2, Edit3, Save, Copy, Check } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function SystemBuilder({ project, onUpdateProject }) {
  const systems = project.systems || [];
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(null);
  const [newSystemName, setNewSystemName] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleAddNew = () => {
    const generated = GameArchitectEngine.generateSystem(newSystemName || 'Yeni Sistem', project);
    const updated = [generated, ...systems];
    onUpdateProject(prev => ({ ...prev, systems: updated }));
    setNewSystemName('');
  };

  const handleDelete = (id) => {
    const updated = systems.filter(s => s.id !== id);
    onUpdateProject(prev => ({ ...prev, systems: updated }));
    if (editingId === id) setEditingId(null);
  };

  const handleStartEdit = (sys) => {
    setEditingId(sys.id);
    setForm({ ...sys });
  };

  const handleSaveEdit = () => {
    const updated = systems.map(s => s.id === form.id ? form : s);
    onUpdateProject(prev => ({ ...prev, systems: updated }));
    setEditingId(null);
  };

  const handleCopy = (sys) => {
    const text = `### 🧩 [System Builder] ${sys.name}
* **Sistemin Amacı:** ${sys.purpose}
* **Mantıksal Kurallar:** ${sys.rules}
* **Veri / UI Gereksinimleri:** ${sys.requirements}
* **Alt Bileşenler:** ${sys.subcomponents}`;

    navigator.clipboard.writeText(text);
    setCopiedId(sys.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 05</span>
            <span>&bull;</span>
            <span>Mekanik & Sistemler</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🧩</span> System Builder
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Ana oyun sistemlerini (Combat, Inventory, Progression, Dialogue vb.) kurgular: Amaç, Mantıksal Kurallar, Veri/UI Gereksinimleri ve Alt Bileşenler.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newSystemName}
            onChange={(e) => setNewSystemName(e.target.value)}
            placeholder="Sistem adı (Örn: Stamina Sistemi)..."
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 w-52 focus:outline-none focus:border-cyan-500"
          />
          <button
            onClick={handleAddNew}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition shadow-lg shadow-cyan-600/20 whitespace-nowrap"
          >
            <Sparkles size={14} />
            <span>Sistem Kurgula</span>
          </button>
        </div>
      </div>

      {/* Systems List */}
      <div className="space-y-4">
        {systems.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl">
            <Puzzle className="mx-auto text-slate-600 mb-2" size={32} />
            <p className="text-sm text-slate-400">Henüz bir sistem tanımlanmadı.</p>
            <button
              onClick={handleAddNew}
              className="mt-3 px-4 py-2 rounded-xl bg-cyan-600 text-white text-xs font-bold hover:bg-cyan-500"
            >
              İlk Sistemi Kurgula
            </button>
          </div>
        ) : (
          systems.map((sys) => {
            const isEditing = editingId === sys.id;
            return (
              <div
                key={sys.id}
                className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl hover:border-slate-700 transition"
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Sistem Adı</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white font-bold text-base"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Sistemin Amacı</label>
                      <textarea
                        value={form.purpose}
                        onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                        rows={2}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Mantıksal Kurallar</label>
                      <textarea
                        value={form.rules}
                        onChange={(e) => setForm({ ...form, rules: e.target.value })}
                        rows={3}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Veri / UI Gereksinimleri</label>
                        <textarea
                          value={form.requirements}
                          onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                          rows={2}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Alt Bileşenler (Hitbox, Damage Types vb.)</label>
                        <textarea
                          value={form.subcomponents}
                          onChange={(e) => setForm({ ...form, subcomponents: e.target.value })}
                          rows={2}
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
                      <div className="flex items-center space-x-2">
                        <span className="p-1.5 rounded-lg bg-cyan-950 border border-cyan-800/80 text-cyan-400">
                          <Puzzle size={16} />
                        </span>
                        <h3 className="text-lg font-bold text-white">{sys.name}</h3>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleCopy(sys)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
                          title="Kopyala"
                        >
                          {copiedId === sys.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                        </button>
                        <button
                          onClick={() => handleStartEdit(sys)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                          title="Düzenle"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(sys.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                          title="Sil"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 mt-2 italic leading-relaxed">{sys.purpose}</p>

                    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
                        <span className="font-semibold text-cyan-400 block mb-1">📜 Mantıksal Kurallar:</span>
                        <span className="text-slate-300 leading-relaxed">{sys.rules}</span>
                      </div>
                      <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
                        <span className="font-semibold text-amber-400 block mb-1">🖥️ Veri / UI Gereksinimleri:</span>
                        <span className="text-slate-300 leading-relaxed">{sys.requirements}</span>
                      </div>
                      <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80">
                        <span className="font-semibold text-emerald-400 block mb-1">⚙️ Alt Bileşenler:</span>
                        <span className="text-slate-300 leading-relaxed">{sys.subcomponents}</span>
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
