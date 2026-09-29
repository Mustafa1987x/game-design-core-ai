import React, { useState } from 'react';
import { Map, Sparkles, Plus, Trash2, Edit3, Save, Copy, Check, Eye } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function LevelDesigner({ project, onUpdateProject }) {
  const levels = project.levels || [];
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(null);
  const [newLevelName, setNewLevelName] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleAddNew = () => {
    const generated = GameArchitectEngine.generateLevel(newLevelName || 'Yeni Bölüm', project);
    const updated = [generated, ...levels];
    onUpdateProject(prev => ({ ...prev, levels: updated }));
    setNewLevelName('');
  };

  const handleDelete = (id) => {
    const updated = levels.filter(l => l.id !== id);
    onUpdateProject(prev => ({ ...prev, levels: updated }));
    if (editingId === id) setEditingId(null);
  };

  const handleStartEdit = (lvl) => {
    setEditingId(lvl.id);
    setForm(JSON.parse(JSON.stringify(lvl)));
  };

  const handleSaveEdit = () => {
    const updated = levels.map(l => l.id === form.id ? form : l);
    onUpdateProject(prev => ({ ...prev, levels: updated }));
    setEditingId(null);
  };

  const handleCopy = (lvl) => {
    const text = `### 🗺️ [Level Designer] ${lvl.name}
* **Bölüm Amacı:** ${lvl.purpose}
* **Alanlar (Zones/Rooms):**
${lvl.zones.map(z => `  * **${z.zoneName}** (${z.type}): ${z.desc}`).join('\n')}
* **Karşılaşmalar:** ${lvl.encounters}
* **Checkpoint & Pacing Eğrisi:** ${lvl.pacingCurve}
* **Gizli Alanlar ve Ödüller:** ${lvl.secrets}`;

    navigator.clipboard.writeText(text);
    setCopiedId(lvl.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 07</span>
            <span>&bull;</span>
            <span>Dünya & İlerleme</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🗺️</span> Level Designer
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Adım adım bölüm akışı ve pacing oluşturur: Bölüm Amacı, Alanlar (Zones), Karşılaşmalar (Encounters), Checkpoint Eğrisi ve Gizli Alanlar.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newLevelName}
            onChange={(e) => setNewLevelName(e.target.value)}
            placeholder="Bölüm adı veya teması..."
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 w-52 focus:outline-none focus:border-emerald-500"
          />
          <button
            onClick={handleAddNew}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-lg shadow-emerald-600/20 whitespace-nowrap"
          >
            <Sparkles size={14} />
            <span>Bölüm Oluştur</span>
          </button>
        </div>
      </div>

      {/* Levels List */}
      <div className="space-y-4">
        {levels.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl">
            <Map className="mx-auto text-slate-600 mb-2" size={32} />
            <p className="text-sm text-slate-400">Henüz bir bölüm akışı tasarlanmadı.</p>
            <button
              onClick={handleAddNew}
              className="mt-3 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500"
            >
              İlk Bölümü Oluştur
            </button>
          </div>
        ) : (
          levels.map((lvl) => {
            const isEditing = editingId === lvl.id;
            return (
              <div
                key={lvl.id}
                className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl hover:border-slate-700 transition"
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Bölüm Adı</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white font-bold text-base"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Bölüm Amacı</label>
                      <textarea
                        value={form.purpose}
                        onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                        rows={2}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-400 block mb-1">Karşılaşmalar (Encounters)</label>
                      <textarea
                        value={form.encounters}
                        onChange={(e) => setForm({ ...form, encounters: e.target.value })}
                        rows={2}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Checkpoint & Pacing Eğrisi</label>
                        <textarea
                          value={form.pacingCurve}
                          onChange={(e) => setForm({ ...form, pacingCurve: e.target.value })}
                          rows={2}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Gizli Alanlar ve Ödüller</label>
                        <textarea
                          value={form.secrets}
                          onChange={(e) => setForm({ ...form, secrets: e.target.value })}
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
                      <div className="flex items-center space-x-3">
                        <span className="p-2 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-400">
                          <Map size={20} />
                        </span>
                        <div>
                          <h3 className="text-xl font-bold text-white">{lvl.name}</h3>
                          <p className="text-xs text-slate-400 italic mt-0.5">{lvl.purpose}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleCopy(lvl)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition"
                          title="Kopyala"
                        >
                          {copiedId === lvl.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                        </button>
                        <button
                          onClick={() => handleStartEdit(lvl)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                          title="Düzenle"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(lvl.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                          title="Sil"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Zones Sequence */}
                    <div className="mt-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-2">
                        Alanlar & Odalar (Zones & Flow)
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {lvl.zones.map((zone, zIdx) => (
                          <div key={zIdx} className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800">
                            <span className="text-xs font-bold text-slate-200 block mb-1">{zone.zoneName}</span>
                            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800/60 mb-2">
                              {zone.type}
                            </span>
                            <p className="text-xs text-slate-400 leading-relaxed">{zone.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Encounters & Pacing */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
                        <span className="font-bold text-cyan-400 block mb-1">⚔️ Karşılaşmalar (Encounters):</span>
                        <span className="text-slate-300 leading-relaxed">{lvl.encounters}</span>
                      </div>
                      <div className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
                        <span className="font-bold text-amber-400 block mb-1">📈 Checkpoint & Pacing Eğrisi:</span>
                        <span className="text-slate-300 leading-relaxed">{lvl.pacingCurve}</span>
                      </div>
                      <div className="md:col-span-2 p-3.5 bg-purple-950/20 rounded-xl border border-purple-900/40">
                        <span className="font-bold text-purple-300 block mb-1">💎 Gizli Alanlar ve Ödüller:</span>
                        <span className="text-slate-300">{lvl.secrets}</span>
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
