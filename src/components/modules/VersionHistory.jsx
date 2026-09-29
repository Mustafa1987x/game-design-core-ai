import React, { useState } from 'react';
import { History, Plus, Sparkles, Copy, Check, Tag, GitCommit, Calendar, User } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function VersionHistory({ project, onUpdateProject }) {
  const versions = project.versionHistory || [];
  const [copied, setCopied] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newVersion, setNewVersion] = useState({
    version: 'v1.3.0',
    date: new Date().toISOString().split('T')[0],
    author: 'Game Design Core AI',
    added: '',
    changed: '',
    deprecated: '',
    fixed: ''
  });

  const handleAddEntry = () => {
    const entry = {
      version: newVersion.version,
      date: newVersion.date,
      author: newVersion.author,
      added: newVersion.added ? newVersion.added.split('\n').filter(Boolean) : [],
      changed: newVersion.changed ? newVersion.changed.split('\n').filter(Boolean) : [],
      deprecated: newVersion.deprecated ? newVersion.deprecated.split('\n').filter(Boolean) : [],
      fixed: newVersion.fixed ? newVersion.fixed.split('\n').filter(Boolean) : []
    };

    const updated = [entry, ...versions];
    onUpdateProject(prev => ({ ...prev, versionHistory: updated, version: newVersion.version }));
    setIsAdding(false);
  };

  const handleGenerateEntry = () => {
    const generated = GameArchitectEngine.generateVersionEntry('Otomatik Changelog', project);
    const updated = [generated, ...versions];
    onUpdateProject(prev => ({ ...prev, versionHistory: updated, version: generated.version }));
  };

  const handleCopyMarkdown = () => {
    const md = `### 🗂️ [Version History] Changelog
${versions.map(v => `#### ${v.version} — ${v.date} (${v.author})
* **Added (Eklenenler):**
${(v.added || []).map(a => `  * ${a}`).join('\n')}
* **Changed (Değiştirilenler):**
${(v.changed || []).map(c => `  * ${c}`).join('\n')}
* **Deprecated (Kaldırılanlar):**
${(v.deprecated || []).map(d => `  * ${d}`).join('\n')}
* **Fixed (Düzeltilenler):**
${(v.fixed || []).map(f => `  * ${f}`).join('\n')}`).join('\n\n')}`;

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 17</span>
            <span>&bull;</span>
            <span>Üretim & Yönetim</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🗂️</span> Version History & Changelog
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Yapılan değişiklikleri takip edip SemVer standartlarında Changelog oluşturur: Added, Changed, Deprecated ve Fixed kayıtları.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleGenerateEntry}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            <Sparkles size={14} className="text-rose-400" />
            <span>AI Changelog Oluştur</span>
          </button>
          <button
            onClick={handleCopyMarkdown}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>{copied ? 'Kopyalandı' : 'Changelog Kopyala'}</span>
          </button>
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shadow-lg shadow-rose-600/20"
          >
            <Plus size={14} />
            <span>Sürüm Ekle</span>
          </button>
        </div>
      </div>

      {/* Manual Entry Form */}
      {isAdding && (
        <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Yeni Sürüm Kaydı Gir</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">Versiyon No</label>
              <input
                type="text"
                value={newVersion.version}
                onChange={(e) => setNewVersion({ ...newVersion, version: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs font-mono"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">Tarih</label>
              <input
                type="date"
                value={newVersion.date}
                onChange={(e) => setNewVersion({ ...newVersion, date: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-400 block mb-1">Mimar / Yazar</label>
              <input
                type="text"
                value={newVersion.author}
                onChange={(e) => setNewVersion({ ...newVersion, author: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-emerald-400 block mb-1">Eklenenler (Added - Satır satır)</label>
              <textarea
                value={newVersion.added}
                onChange={(e) => setNewVersion({ ...newVersion, added: e.target.value })}
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-cyan-400 block mb-1">Değiştirilenler (Changed - Satır satır)</label>
              <textarea
                value={newVersion.changed}
                onChange={(e) => setNewVersion({ ...newVersion, changed: e.target.value })}
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-amber-400 block mb-1">Kaldırılanlar (Deprecated)</label>
              <textarea
                value={newVersion.deprecated}
                onChange={(e) => setNewVersion({ ...newVersion, deprecated: e.target.value })}
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-rose-400 block mb-1">Düzeltilenler (Fixed)</label>
              <textarea
                value={newVersion.fixed}
                onChange={(e) => setNewVersion({ ...newVersion, fixed: e.target.value })}
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-xs"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              onClick={() => setIsAdding(false)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-400 text-xs hover:text-white"
            >
              Vazgeç
            </button>
            <button
              onClick={handleAddEntry}
              className="px-4 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500"
            >
              Kaydı Kaydet
            </button>
          </div>
        </div>
      )}

      {/* Version Timeline */}
      <div className="space-y-4">
        {versions.map((ver, idx) => (
          <div key={idx} className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl relative pl-8">
            <div className="absolute left-3 top-7 bottom-0 w-0.5 bg-slate-800"></div>
            <div className="absolute left-1.5 top-6 w-3.5 h-3.5 rounded-full bg-cyan-400 ring-4 ring-slate-950"></div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
              <div className="flex items-center space-x-3">
                <span className="text-lg font-black text-white font-mono">{ver.version}</span>
                <span className="flex items-center space-x-1 text-xs text-slate-400">
                  <Calendar size={13} />
                  <span>{ver.date}</span>
                </span>
              </div>
              <div className="flex items-center space-x-1 text-xs text-slate-500">
                <User size={13} />
                <span>{ver.author}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mt-3">
              {ver.added && ver.added.length > 0 && (
                <div className="p-3 bg-emerald-950/20 border border-emerald-900/40 rounded-xl">
                  <span className="font-bold text-emerald-400 block mb-1">✨ Eklenenler (Added):</span>
                  <ul className="space-y-1 text-slate-300">
                    {ver.added.map((a, i) => <li key={i}>&bull; {a}</li>)}
                  </ul>
                </div>
              )}

              {ver.changed && ver.changed.length > 0 && (
                <div className="p-3 bg-cyan-950/20 border border-cyan-900/40 rounded-xl">
                  <span className="font-bold text-cyan-400 block mb-1">🔄 Değiştirilenler (Changed):</span>
                  <ul className="space-y-1 text-slate-300">
                    {ver.changed.map((c, i) => <li key={i}>&bull; {c}</li>)}
                  </ul>
                </div>
              )}

              {ver.deprecated && ver.deprecated.length > 0 && (
                <div className="p-3 bg-amber-950/20 border border-amber-900/40 rounded-xl">
                  <span className="font-bold text-amber-400 block mb-1">⚠️ Kaldırılanlar (Deprecated):</span>
                  <ul className="space-y-1 text-slate-300">
                    {ver.deprecated.map((d, i) => <li key={i}>&bull; {d}</li>)}
                  </ul>
                </div>
              )}

              {ver.fixed && ver.fixed.length > 0 && (
                <div className="p-3 bg-rose-950/20 border border-rose-900/40 rounded-xl">
                  <span className="font-bold text-rose-400 block mb-1">🛠️ Düzeltilenler (Fixed):</span>
                  <ul className="space-y-1 text-slate-300">
                    {ver.fixed.map((f, i) => <li key={i}>&bull; {f}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
