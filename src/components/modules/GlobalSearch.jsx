import React, { useState } from 'react';
import { Search, ArrowRight, Tag, BookOpen, Layers, ExternalLink } from 'lucide-react';
import { MODULES } from '../../data/modules';

export default function GlobalSearch({ project, onSelectModule }) {
  const [query, setQuery] = useState('');

  // Search logic across all project data
  const performSearch = () => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    const results = [];

    // Concept search
    if (project.concept) {
      const cStr = JSON.stringify(project.concept).toLowerCase();
      if (cStr.includes(q)) {
        results.push({
          moduleId: 'concept',
          moduleName: 'Game Concept Builder',
          section: 'Vizyon & Konsept',
          snippet: `Eşleşme: ${project.concept.title || ''} — ${project.concept.usp || ''}`
        });
      }
    }

    // Mechanics search
    (project.mechanics || []).forEach(m => {
      const mStr = `${m.name} ${m.input} ${m.output} ${m.interactions}`.toLowerCase();
      if (mStr.includes(q)) {
        results.push({
          moduleId: 'mechanic',
          moduleName: 'Mechanic Builder',
          section: `Mekanik: ${m.name}`,
          snippet: m.output || m.interactions
        });
      }
    });

    // Systems search
    (project.systems || []).forEach(s => {
      const sStr = `${s.name} ${s.purpose} ${s.rules}`.toLowerCase();
      if (sStr.includes(q)) {
        results.push({
          moduleId: 'system',
          moduleName: 'System Builder',
          section: `Sistem: ${s.name}`,
          snippet: s.purpose
        });
      }
    });

    // Bosses search
    (project.bosses || []).forEach(b => {
      const bStr = `${b.name} ${b.concept} ${b.rewards}`.toLowerCase();
      if (bStr.includes(q)) {
        results.push({
          moduleId: 'boss',
          moduleName: 'Boss Designer',
          section: `Boss: ${b.name}`,
          snippet: b.concept
        });
      }
    });

    // Levels search
    (project.levels || []).forEach(l => {
      const lStr = `${l.name} ${l.purpose} ${l.encounters}`.toLowerCase();
      if (lStr.includes(q)) {
        results.push({
          moduleId: 'level',
          moduleName: 'Level Designer',
          section: `Bölüm: ${l.name}`,
          snippet: l.purpose
        });
      }
    });

    // Economy search
    if (project.economy) {
      const eStr = JSON.stringify(project.economy).toLowerCase();
      if (eStr.includes(q)) {
        results.push({
          moduleId: 'economy',
          moduleName: 'Economy Designer',
          section: 'Oyun Ekonomisi',
          snippet: project.economy.balanceStrategy || 'Ekonomi döngüsü eşleşmesi'
        });
      }
    }

    // Tasks search
    (project.tasks || []).forEach(t => {
      const tStr = `${t.id} ${t.title} ${t.assignee} ${(t.acceptanceCriteria || []).join(' ')}`.toLowerCase();
      if (tStr.includes(q)) {
        results.push({
          moduleId: 'tasks',
          moduleName: 'Task Generator',
          section: `Görev: ${t.id} - ${t.title}`,
          snippet: `Sorumlu: ${t.assignee} | Öncelik: ${t.priority}`
        });
      }
    });

    return results;
  };

  const results = performSearch();

  // Related terms extracted from project
  const suggestedTags = [
    'Parry', 'Chrono-Gauge', 'Boss', 'Economy', 'Hitbox', 'Enflasyon', 'Stagger',
    'Valkyrie', 'Nanite', 'Crafting', 'Pacing', 'Rewind', 'Mermaid'
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 18</span>
            <span>&bull;</span>
            <span>Üretim & Yönetim</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🔍</span> Search & Knowledge Graph
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Doküman içinde terim, mekanik veya sistem araması yapar: İlgili Bölümler, Geçtiği Mekanikler ve İlişkili Terimler Listesi.
          </p>
        </div>
      </div>

      {/* Search Input Box */}
      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 text-slate-500" size={18} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Bir terim, mekanik, boss veya sistem adı arayın (Örn: Parry, Rewind, Valkyrie)..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition"
          />
        </div>

        {/* Suggested Tags */}
        <div className="flex items-center space-x-2 mt-3 overflow-x-auto text-xs no-scrollbar">
          <span className="text-slate-500 text-[11px] whitespace-nowrap">Örnek Terimler:</span>
          {suggestedTags.map(tag => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 whitespace-nowrap transition"
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Results List */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Arama Sonuçları ({results.length})
        </h3>

        {query && results.length === 0 ? (
          <div className="p-8 text-center bg-slate-900/40 border border-slate-800 rounded-2xl">
            <Search className="mx-auto text-slate-600 mb-2" size={28} />
            <p className="text-sm text-slate-400">"{query}" için herhangi bir eşleşme bulunamadı.</p>
          </div>
        ) : !query ? (
          <div className="p-8 text-center bg-slate-900/20 border border-dashed border-slate-800 rounded-2xl">
            <p className="text-xs text-slate-500">Arama yapmak için yukarıya bir kelime girin.</p>
          </div>
        ) : (
          results.map((res, idx) => (
            <div
              key={idx}
              onClick={() => onSelectModule(res.moduleId)}
              className="p-4 bg-slate-900/70 border border-slate-800 rounded-xl hover:border-slate-700 cursor-pointer transition flex items-center justify-between group"
            >
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-cyan-300">
                    {res.moduleName}
                  </span>
                  <span className="text-xs font-bold text-white">{res.section}</span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-1">{res.snippet}</p>
              </div>

              <div className="flex items-center space-x-1 text-slate-500 group-hover:text-cyan-400 transition text-xs font-medium shrink-0 ml-4">
                <span>Modüle Git</span>
                <ArrowRight size={14} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
