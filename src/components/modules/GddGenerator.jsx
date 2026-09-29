import React, { useState } from 'react';
import { BookOpen, Sparkles, Edit3, Save, Copy, Check, FileDown, Layers } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function GddGenerator({ project, onUpdateProject, onOpenWordEditor }) {
  const gdd = project.gdd || {};
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(gdd);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    const newGdd = GameArchitectEngine.generateGDD(project.concept?.title, project);
    setForm(newGdd);
    onUpdateProject(prev => ({ ...prev, gdd: newGdd }));
  };

  const handleSave = () => {
    onUpdateProject(prev => ({ ...prev, gdd: form }));
    setIsEditing(false);
  };

  const handleCopy = () => {
    const md = `# 📖 Game Design Document: ${project.concept?.title || 'Proje'}

## 1. Executive Summary
${form.executiveSummary || ''}

## 2. Core Game Loop
${form.coreLoop || ''}

## 3. Mechanics Overview
${form.mechanicsOverview || ''}

## 4. Worldbuilding & Narrative Setting
${form.worldbuilding || ''}

## 5. Art & Audio Direction
${form.artAudioDirection || ''}

## 6. Technical Scope & Architecture
${form.technicalScope || ''}`;

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-violet-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 02</span>
            <span>&bull;</span>
            <span>Vizyon & Konsept</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>📖</span> GDD Generator
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Girilen verilerden bütüncül bir Game Design Document taslağı üretir: Executive Summary, Core Loop, Mechanics, Worldbuilding, Art/Audio ve Technical Scope.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onOpenWordEditor && (
            <button
              onClick={onOpenWordEditor}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-800 text-cyan-300 text-xs font-semibold transition"
            >
              <FileDown size={14} />
              <span>Word & PDF Görünümü</span>
            </button>
          )}
          <button
            onClick={handleGenerate}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold transition shadow-lg shadow-violet-600/25"
          >
            <Sparkles size={14} />
            <span>GDD'yi Yeniden Üret</span>
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>{copied ? 'Kopyalandı' : 'Markdown Kopyala'}</span>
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
                setForm(gdd);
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

      {/* GDD Sections */}
      <div className="space-y-4">
        {/* 1. Executive Summary */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <div className="flex items-center space-x-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-violet-400"></span>
            <h3 className="text-base font-bold text-slate-100">1. Executive Summary</h3>
          </div>
          {isEditing ? (
            <textarea
              value={form.executiveSummary || ''}
              onChange={(e) => setForm({ ...form, executiveSummary: e.target.value })}
              rows={4}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-violet-500"
            />
          ) : (
            <p className="text-sm text-slate-300 leading-relaxed">{gdd.executiveSummary || 'Yönetici özeti oluşturulmadı.'}</p>
          )}
        </div>

        {/* 2. Core Game Loop */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <div className="flex items-center space-x-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <h3 className="text-base font-bold text-slate-100">2. Core Loop (Çekirdek Döngü)</h3>
          </div>
          {isEditing ? (
            <textarea
              value={form.coreLoop || ''}
              onChange={(e) => setForm({ ...form, coreLoop: e.target.value })}
              rows={3}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
            />
          ) : (
            <div className="p-4 bg-slate-950/70 border border-slate-800/80 rounded-xl text-sm font-mono text-cyan-300">
              {gdd.coreLoop || 'Çekirdek döngü oluşturulmadı.'}
            </div>
          )}
        </div>

        {/* 3. Mechanics Overview */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <div className="flex items-center space-x-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <h3 className="text-base font-bold text-slate-100">3. Mechanics Overview (Mekanik Özeti)</h3>
          </div>
          {isEditing ? (
            <textarea
              value={form.mechanicsOverview || ''}
              onChange={(e) => setForm({ ...form, mechanicsOverview: e.target.value })}
              rows={4}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
            />
          ) : (
            <p className="text-sm text-slate-300 leading-relaxed">{gdd.mechanicsOverview || 'Mekanik özeti oluşturulmadı.'}</p>
          )}
        </div>

        {/* 4. Worldbuilding & Narrative */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <div className="flex items-center space-x-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            <h3 className="text-base font-bold text-slate-100">4. Worldbuilding & Lore</h3>
          </div>
          {isEditing ? (
            <textarea
              value={form.worldbuilding || ''}
              onChange={(e) => setForm({ ...form, worldbuilding: e.target.value })}
              rows={4}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-amber-500"
            />
          ) : (
            <p className="text-sm text-slate-300 leading-relaxed">{gdd.worldbuilding || 'Evren kurgusu oluşturulmadı.'}</p>
          )}
        </div>

        {/* 5. Art & Audio Direction & 6. Technical Scope */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
            <div className="flex items-center space-x-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-rose-400"></span>
              <h3 className="text-base font-bold text-slate-100">5. Art & Audio Direction</h3>
            </div>
            {isEditing ? (
              <textarea
                value={form.artAudioDirection || ''}
                onChange={(e) => setForm({ ...form, artAudioDirection: e.target.value })}
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-rose-500"
              />
            ) : (
              <p className="text-sm text-slate-300 leading-relaxed">{gdd.artAudioDirection || 'Sanat yönetimi oluşturulmadı.'}</p>
            )}
          </div>

          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
            <div className="flex items-center space-x-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              <h3 className="text-base font-bold text-slate-100">6. Technical Scope & Architecture</h3>
            </div>
            {isEditing ? (
              <textarea
                value={form.technicalScope || ''}
                onChange={(e) => setForm({ ...form, technicalScope: e.target.value })}
                rows={4}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
              />
            ) : (
              <p className="text-sm text-slate-300 leading-relaxed">{gdd.technicalScope || 'Teknik kapsam oluşturulmadı.'}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
