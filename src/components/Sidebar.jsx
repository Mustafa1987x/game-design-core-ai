import React, { useState } from 'react';
import {
  Brain, BookOpen, Cog, GitFork, Puzzle, Flame, Map, TrendingUp, Coins, Target,
  TestTube2, CheckCircle2, AlertTriangle, MessageSquareCheck, ClipboardList,
  Download, History, Search, ChevronRight, Layers
} from 'lucide-react';
import { PHASES, MODULES } from '../data/modules';

const iconMap = {
  Brain, BookOpen, Cog, GitFork, Puzzle, Flame, Map, TrendingUp, Coins, Target,
  TestTube2, CheckCircle2, AlertTriangle, MessageSquareCheck, ClipboardList,
  Download, History, Search
};

export default function Sidebar({ activeModule, onSelectModule, project }) {
  const [filterQuery, setFilterQuery] = useState('');

  const filteredModules = MODULES.filter(m =>
    m.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
    m.shortName.toLowerCase().includes(filterQuery.toLowerCase()) ||
    m.command.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <aside className="w-72 bg-slate-950/70 border-r border-slate-800 flex flex-col shrink-0 overflow-hidden select-none">
      {/* Sidebar Top: Search & Overview */}
      <div className="p-4 border-b border-slate-800">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-slate-500" size={14} />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Modül ara (Örn: Boss, GDD)..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500 transition"
          />
        </div>

        <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
          <span>Modül Kütüphanesi</span>
          <span className="font-mono text-cyan-400 font-semibold">18 / 18 Aktif</span>
        </div>
      </div>

      {/* Modules List by Phase */}
      <div className="flex-1 overflow-y-auto p-3 space-y-6">
        {PHASES.map(phase => {
          const phaseModules = filteredModules.filter(m => m.phase === phase.id);
          if (phaseModules.length === 0) return null;

          return (
            <div key={phase.id} className="space-y-1">
              <div className="px-2 py-1 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <span className={phase.color}>{phase.name}</span>
                <span className="text-[10px] font-mono text-slate-600">{phaseModules.length}</span>
              </div>

              <div className="space-y-1">
                {phaseModules.map(mod => {
                  const Icon = iconMap[mod.icon] || Layers;
                  const isActive = activeModule === mod.id;

                  return (
                    <button
                      key={mod.id}
                      onClick={() => onSelectModule(mod.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition group ${
                        isActive
                          ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/80'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5 truncate">
                        <span className={`text-[10px] font-mono font-bold w-4 ${isActive ? 'text-violet-200' : 'text-slate-600 group-hover:text-slate-400'}`}>
                          {mod.number < 10 ? `0${mod.number}` : mod.number}
                        </span>
                        <Icon size={15} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-cyan-400'} />
                        <span className="truncate">{mod.name}</span>
                      </div>

                      <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                        isActive
                          ? 'bg-violet-700 text-violet-100'
                          : 'bg-slate-900 text-slate-500 group-hover:text-slate-400'
                      }`}>
                        {mod.command}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-slate-800 bg-slate-900/40 text-[11px] text-slate-500 flex items-center justify-between">
        <span className="truncate">Proje: {project?.concept?.title || 'Chrono-Soul'}</span>
        <span className="font-mono text-[10px] text-violet-400 shrink-0">GDD Core</span>
      </div>
    </aside>
  );
}
