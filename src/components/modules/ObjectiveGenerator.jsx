import React, { useState } from 'react';
import { Target, Sparkles, Plus, Trash2, Edit3, Save, Copy, Check, CheckSquare, AlertCircle } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function ObjectiveGenerator({ project, onUpdateProject }) {
  const objectives = project.objectives || [];
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleAddNew = () => {
    const generated = GameArchitectEngine.generateObjective(newTitle || 'Yeni Görev', project);
    const updated = [generated, ...objectives];
    onUpdateProject(prev => ({ ...prev, objectives: updated }));
    setNewTitle('');
  };

  const handleDelete = (id) => {
    const updated = objectives.filter(o => o.id !== id);
    onUpdateProject(prev => ({ ...prev, objectives: updated }));
    if (editingId === id) setEditingId(null);
  };

  const handleStartEdit = (obj) => {
    setEditingId(obj.id);
    setForm(JSON.parse(JSON.stringify(obj)));
  };

  const handleSaveEdit = () => {
    const updated = objectives.map(o => o.id === form.id ? form : o);
    onUpdateProject(prev => ({ ...prev, objectives: updated }));
    setEditingId(null);
  };

  const handleCopy = (obj) => {
    const text = `### 🎯 [Objective Generator] ${obj.title} (${obj.type})
* **Verici / Başlangıç Şartı:** ${obj.giver} — ${obj.startCondition}
* **Ana Hedefler:**
${obj.primaryObjectives.map(p => `  * [ ] ${p}`).join('\n')}
* **İkincil Hedefler:**
${obj.secondaryObjectives.map(s => `  * [ ] ${s}`).join('\n')}
* **Ödüller:** ${obj.rewards}
* **Başarısızlık Koşulları:** ${obj.failureConditions}`;

    navigator.clipboard.writeText(text);
    setCopiedId(obj.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 10</span>
            <span>&bull;</span>
            <span>Dünya & İlerleme</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🎯</span> Objective Generator
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Dinamik ve kurgusal görevler üretir: Görev Adı, Verici/Başlangıç Şartı, Ana & İkincil Hedefler, Ödüller ve Başarısızlık Koşulları.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Görev adı veya fikri..."
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 w-52 focus:outline-none focus:border-emerald-500"
          />
          <button
            onClick={handleAddNew}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-lg shadow-emerald-600/20 whitespace-nowrap"
          >
            <Sparkles size={14} />
            <span>Görev Üret</span>
          </button>
        </div>
      </div>

      {/* Objectives List */}
      <div className="space-y-4">
        {objectives.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl">
            <Target className="mx-auto text-slate-600 mb-2" size={32} />
            <p className="text-sm text-slate-400">Henüz bir görev tasarlanmadı.</p>
            <button
              onClick={handleAddNew}
              className="mt-3 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500"
            >
              İlk Görevi Oluştur
            </button>
          </div>
        ) : (
          objectives.map((obj) => {
            const isEditing = editingId === obj.id;
            return (
              <div
                key={obj.id}
                className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl hover:border-slate-700 transition"
              >
                {isEditing ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Görev Başlığı</label>
                        <input
                          type="text"
                          value={form.title}
                          onChange={(e) => setForm({ ...form, title: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white font-bold text-base"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Görev Türü</label>
                        <input
                          type="text"
                          value={form.type}
                          onChange={(e) => setForm({ ...form, type: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Görev Verici (NPC / Sistem)</label>
                        <input
                          type="text"
                          value={form.giver}
                          onChange={(e) => setForm({ ...form, giver: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Başlangıç Şartı</label>
                        <input
                          type="text"
                          value={form.startCondition}
                          onChange={(e) => setForm({ ...form, startCondition: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Ana Hedefler (Satır Satır)</label>
                        <textarea
                          value={form.primaryObjectives.join('\n')}
                          onChange={(e) => setForm({ ...form, primaryObjectives: e.target.value.split('\n') })}
                          rows={3}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">İkincil Hedefler (Opsiyonel)</label>
                        <textarea
                          value={form.secondaryObjectives.join('\n')}
                          onChange={(e) => setForm({ ...form, secondaryObjectives: e.target.value.split('\n') })}
                          rows={3}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-xs font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Ödüller</label>
                        <input
                          type="text"
                          value={form.rewards}
                          onChange={(e) => setForm({ ...form, rewards: e.target.value })}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-400 block mb-1">Başarısızlık Koşulları</label>
                        <input
                          type="text"
                          value={form.failureConditions}
                          onChange={(e) => setForm({ ...form, failureConditions: e.target.value })}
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
                          <Target size={20} />
                        </span>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="text-xl font-bold text-white">{obj.title}</h3>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-cyan-300 border border-slate-700">
                              {obj.type}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">
                            <span className="text-slate-500">Verici:</span> {obj.giver} &bull; <span className="text-slate-500">Şart:</span> {obj.startCondition}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handleCopy(obj)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition"
                          title="Kopyala"
                        >
                          {copiedId === obj.id ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                        </button>
                        <button
                          onClick={() => handleStartEdit(obj)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                          title="Düzenle"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(obj.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                          title="Sil"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Objectives Breakdown */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      {/* Primary Objectives */}
                      <div className="p-3.5 bg-slate-950/70 rounded-xl border border-slate-800">
                        <span className="font-bold text-emerald-400 block mb-2">⭐ Ana Hedefler (Primary):</span>
                        <ul className="space-y-1.5">
                          {obj.primaryObjectives.map((po, idx) => (
                            <li key={idx} className="flex items-center space-x-2 text-slate-300">
                              <CheckSquare size={13} className="text-emerald-400 shrink-0" />
                              <span>{po}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Secondary Objectives */}
                      <div className="p-3.5 bg-slate-950/70 rounded-xl border border-slate-800">
                        <span className="font-bold text-cyan-400 block mb-2">✨ İkincil / Opsiyonel Hedefler:</span>
                        <ul className="space-y-1.5">
                          {obj.secondaryObjectives.map((so, idx) => (
                            <li key={idx} className="flex items-center space-x-2 text-slate-300">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>
                              <span>{so}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Rewards */}
                      <div className="p-3.5 bg-amber-950/20 border border-amber-900/40 rounded-xl">
                        <span className="font-bold text-amber-400 block mb-1">🎁 Görev Ödülleri:</span>
                        <span className="text-slate-300">{obj.rewards}</span>
                      </div>

                      {/* Failure Conditions */}
                      <div className="p-3.5 bg-rose-950/20 border border-rose-900/40 rounded-xl">
                        <span className="font-bold text-rose-400 block mb-1">⚠️ Başarısızlık Koşulları:</span>
                        <span className="text-slate-300">{obj.failureConditions}</span>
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
