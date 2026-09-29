import React, { useState } from 'react';
import { Sparkles, Edit3, Save, Copy, Check, ExternalLink, Lightbulb } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function ConceptBuilder({ project, onUpdateProject }) {
  const concept = project.concept || {};
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(concept);
  const [pitchInput, setPitchInput] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const newConcept = GameArchitectEngine.generateConcept(pitchInput || form.title, project);
    setForm(newConcept);
    onUpdateProject(prev => ({ ...prev, concept: newConcept }));
  };

  const handleSave = () => {
    onUpdateProject(prev => ({ ...prev, concept: form }));
    setIsEditing(false);
  };

  const handleCopyMarkdown = () => {
    const md = `## 🧠 Game Concept: ${form.title || 'Adsız'}
* **Slogan:** "${form.slogan || ''}"
* **Tür / Alt Türler:** ${form.genre || ''} (${form.subgenres || ''})
* **Kamera & Görsel Stil:** ${form.camera || ''} | ${form.visualStyle || ''}
* **Platformlar:** ${form.platforms || ''}
* **Hedef Kitle (Bartle Tipi):** ${form.bartleType || ''}
* **Temalar:** ${form.themes || ''}
* **Referans Oyunlar:** ${form.references || ''}
* **USP (Benzersiz Satan Özellik):** ${form.usp || ''}`;

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Module Title Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-violet-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 01</span>
            <span>&bull;</span>
            <span>Vizyon & Konsept</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🧠</span> Game Concept Builder
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Temel oyun fikrini analiz edip konsept belgesi çıkarır: Slogan, tür, görsel stil, hedef kitle (Bartle), referanslar ve USP.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyMarkdown}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>{copied ? 'Kopyalandı' : 'Markdown Kopyala'}</span>
          </button>
          {isEditing ? (
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition shadow-lg shadow-emerald-600/20"
            >
              <Save size={14} />
              <span>Kaydet</span>
            </button>
          ) : (
            <button
              onClick={() => {
                setForm(concept);
                setIsEditing(true);
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold transition shadow-lg shadow-violet-600/20"
            >
              <Edit3 size={14} />
              <span>Düzenle</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick AI Synthesis Bar */}
      <div className="p-4 bg-slate-900/60 border border-slate-800/80 rounded-xl flex flex-col md:flex-row items-center gap-3">
        <div className="flex-1 w-full">
          <input
            type="text"
            value={pitchInput}
            onChange={(e) => setPitchInput(e.target.value)}
            placeholder="Bir oyun fikri veya anahtar kelimeler girin (Örn: Zaman geri sarma mekanikli karanlık roguelite soulslike)..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 transition"
          />
        </div>
        <button
          onClick={handleGenerate}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-wider transition shadow-lg shadow-violet-600/25 whitespace-nowrap"
        >
          <Sparkles size={15} />
          <span>Konsept Sentezle</span>
        </button>
      </div>

      {/* Concept Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Working Title & Slogan */}
        <div className="md:col-span-2 p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <label className="text-xs font-bold text-violet-400 uppercase tracking-wider block mb-1">
            Çalışma Adı & Slogan
          </label>
          {isEditing ? (
            <div className="space-y-2 mt-2">
              <input
                type="text"
                value={form.title || ''}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white font-bold text-lg"
                placeholder="Oyun Adı..."
              />
              <input
                type="text"
                value={form.slogan || ''}
                onChange={(e) => setForm({ ...form, slogan: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-300 italic text-sm"
                placeholder="Çarpıcı Slogan..."
              />
            </div>
          ) : (
            <div>
              <h3 className="text-2xl font-black text-white">{concept.title || 'Başlık Tanımlanmadı'}</h3>
              <p className="text-sm text-slate-400 italic mt-1">"{concept.slogan || 'Slogan tanımlanmadı'}"</p>
            </div>
          )}
        </div>

        {/* Genre & Subgenres */}
        <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <label className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            Tür & Alt Türler
          </label>
          {isEditing ? (
            <div className="space-y-2 mt-2">
              <input
                type="text"
                value={form.genre || ''}
                onChange={(e) => setForm({ ...form, genre: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-sm"
                placeholder="Ana Tür (Örn: Action RPG)"
              />
              <input
                type="text"
                value={form.subgenres || ''}
                onChange={(e) => setForm({ ...form, subgenres: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-300 text-sm"
                placeholder="Alt Türler (Örn: Hack & Slash, Zaman Manipülasyonu)"
              />
            </div>
          ) : (
            <div className="mt-1">
              <div className="text-base font-semibold text-slate-200">{concept.genre || '-'}</div>
              <div className="text-xs text-slate-400 mt-1">{concept.subgenres || '-'}</div>
            </div>
          )}
        </div>

        {/* Camera & Visual Style */}
        <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <label className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            Kamera & Görsel Stil
          </label>
          {isEditing ? (
            <div className="space-y-2 mt-2">
              <input
                type="text"
                value={form.camera || ''}
                onChange={(e) => setForm({ ...form, camera: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-sm"
                placeholder="Kamera Açısı..."
              />
              <textarea
                value={form.visualStyle || ''}
                onChange={(e) => setForm({ ...form, visualStyle: e.target.value })}
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-300 text-sm"
                placeholder="Sanat Yönetimi & Görsel Kimlik..."
              />
            </div>
          ) : (
            <div className="mt-1">
              <div className="text-base font-semibold text-slate-200">{concept.camera || '-'}</div>
              <div className="text-xs text-slate-400 mt-1">{concept.visualStyle || '-'}</div>
            </div>
          )}
        </div>

        {/* Target Audience & Bartle Type */}
        <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <label className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            Hedef Kitle (Bartle Taksonomisi)
          </label>
          {isEditing ? (
            <textarea
              value={form.bartleType || ''}
              onChange={(e) => setForm({ ...form, bartleType: e.target.value })}
              rows={3}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-200 text-sm mt-2"
              placeholder="Achiever, Explorer, Socializer, Killer oranları..."
            />
          ) : (
            <div className="mt-1 text-sm text-slate-300 leading-relaxed">
              {concept.bartleType || '-'}
            </div>
          )}
        </div>

        {/* Platforms & Target Hardware */}
        <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            Hedef Platformlar
          </label>
          {isEditing ? (
            <input
              type="text"
              value={form.platforms || ''}
              onChange={(e) => setForm({ ...form, platforms: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-sm mt-2"
              placeholder="PC, PS5, Xbox Series X..."
            />
          ) : (
            <div className="mt-1 text-sm font-semibold text-slate-200">
              {concept.platforms || '-'}
            </div>
          )}
        </div>

        {/* Themes & Game References */}
        <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <label className="text-xs font-bold text-rose-400 uppercase tracking-wider block mb-1">
            Temalar & Referans Oyunlar
          </label>
          {isEditing ? (
            <div className="space-y-2 mt-2">
              <input
                type="text"
                value={form.themes || ''}
                onChange={(e) => setForm({ ...form, themes: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white text-sm"
                placeholder="Temalar..."
              />
              <input
                type="text"
                value={form.references || ''}
                onChange={(e) => setForm({ ...form, references: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-300 text-sm"
                placeholder="Referans Oyunlar (Örn: Sekiro, Hades)..."
              />
            </div>
          ) : (
            <div className="mt-1 space-y-2">
              <div>
                <span className="text-xs text-slate-500 font-medium">Temalar: </span>
                <span className="text-sm text-slate-300">{concept.themes || '-'}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 font-medium">Referanslar: </span>
                <span className="text-sm text-cyan-400 font-mono">{concept.references || '-'}</span>
              </div>
            </div>
          )}
        </div>

        {/* Unique Selling Proposition (USP) */}
        <div className="md:col-span-2 p-6 bg-gradient-to-r from-violet-950/40 via-purple-950/20 to-slate-900/60 border border-violet-800/40 rounded-2xl shadow-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Lightbulb className="text-amber-400" size={18} />
            <label className="text-xs font-black text-violet-300 uppercase tracking-wider">
              USP — Benzersiz Satan Özellik (Unique Selling Proposition)
            </label>
          </div>
          {isEditing ? (
            <textarea
              value={form.usp || ''}
              onChange={(e) => setForm({ ...form, usp: e.target.value })}
              rows={3}
              className="w-full bg-slate-950 border border-violet-800/60 rounded-xl p-3 text-white text-sm mt-1 focus:outline-none focus:border-cyan-400"
              placeholder="Oyunu pazardaki rakiplerinden ayıran o tek benzersiz çekirdek mekanik..."
            />
          ) : (
            <p className="text-sm md:text-base text-slate-100 font-medium leading-relaxed pl-1">
              {concept.usp || 'USP tanımlanmadı.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
