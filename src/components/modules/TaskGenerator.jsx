import React, { useState } from 'react';
import { ClipboardList, Sparkles, Plus, Trash2, Edit3, Save, Copy, Check, Filter, CheckSquare, Square, User } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function TaskGenerator({ project, onUpdateProject }) {
  const tasks = project.tasks || [];
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [copied, setCopied] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  const handleGenerateTasks = () => {
    const generated = GameArchitectEngine.generateTasks(null, project);
    onUpdateProject(prev => ({ ...prev, tasks: [...generated, ...(prev.tasks || [])] }));
  };

  const handleAddNewTask = () => {
    const newTask = {
      id: 'TASK-' + Math.floor(100 + Math.random() * 900),
      category: 'Programming',
      title: 'Yeni Özellik Geliştirme Görevi',
      priority: 'P1 - High',
      status: 'To Do',
      assignee: 'Gameplay Dev',
      acceptanceCriteria: [
        'Kriter 1: Editör üzerinde test edilebilmeli',
        'Kriter 2: Kod standartlarına ve dökümantasyona uyulmalı'
      ]
    };
    onUpdateProject(prev => ({ ...prev, tasks: [newTask, ...tasks] }));
  };

  const handleStatusChange = (id, newStatus) => {
    const updated = tasks.map(t => t.id === id ? { ...t, status: newStatus } : t);
    onUpdateProject(prev => ({ ...prev, tasks: updated }));
  };

  const handleDeleteTask = (id) => {
    const updated = tasks.filter(t => t.id !== id);
    onUpdateProject(prev => ({ ...prev, tasks: updated }));
    if (selectedTask?.id === id) setSelectedTask(null);
  };

  const handleCopyMarkdown = () => {
    const md = `### 📋 [Task Generator] Sprint Görev Listesi
${tasks.map(t => `* **[${t.category}] ${t.id} - ${t.title}** (Öncelik: ${t.priority} | Durum: ${t.status})
  * Sorumlu: ${t.assignee}
  * Kabul Kriterleri:
${(t.acceptanceCriteria || []).map(a => `    * [ ] ${a}`).join('\n')}`).join('\n\n')}`;

    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredTasks = tasks.filter(t => {
    const catMatch = filterCategory === 'All' || t.category === filterCategory;
    const statMatch = filterStatus === 'All' || t.status === filterStatus;
    return catMatch && statMatch;
  });

  const getPriorityColor = (p) => {
    if (p.includes('P0')) return 'bg-red-950/80 text-red-300 border-red-800';
    if (p.includes('P1')) return 'bg-amber-950/80 text-amber-300 border-amber-800';
    if (p.includes('P2')) return 'bg-cyan-950/80 text-cyan-300 border-cyan-800';
    return 'bg-slate-800 text-slate-300 border-slate-700';
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 15</span>
            <span>&bull;</span>
            <span>Üretim & Yönetim</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>📋</span> Task Generator (Jira / Kanban)
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Tasarımları geliştirme ekibi için iş görevlerine dönüştürür: Programming, Art, Audio, Level/System Design kategorileri, Öncelik seviyeleri ve Kabul Kriterleri (Acceptance Criteria).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleGenerateTasks}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            <Sparkles size={14} className="text-rose-400" />
            <span>AI Sprint Görevleri Üret</span>
          </button>
          <button
            onClick={handleCopyMarkdown}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>{copied ? 'Kopyalandı' : 'Jira Formatında Kopyala'}</span>
          </button>
          <button
            onClick={handleAddNewTask}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shadow-lg shadow-rose-600/20"
          >
            <Plus size={14} />
            <span>Yeni Bilet Ekle</span>
          </button>
        </div>
      </div>

      {/* Discipline & Status Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-900/40 border border-slate-800 rounded-xl text-xs">
        <div className="flex items-center space-x-2">
          <span className="text-slate-500 font-medium">Disiplin:</span>
          {['All', 'Programming', 'Art', 'Audio', 'Level/System Design'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1 rounded-lg transition font-medium ${
                filterCategory === cat
                  ? 'bg-rose-600 text-white font-bold shadow'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
              }`}
            >
              {cat === 'All' ? 'Tümü' : cat}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-slate-500 font-medium">Durum:</span>
          {['All', 'To Do', 'In Progress', 'Done'].map(st => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-2.5 py-1 rounded-lg text-[11px] transition ${
                filterStatus === st
                  ? 'bg-cyan-600 text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Kanban Style Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Column 1: To Do */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 flex flex-col min-h-[400px]">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Yapılacak (To Do)</span>
            </div>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
              {filteredTasks.filter(t => t.status === 'To Do').length}
            </span>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto">
            {filteredTasks
              .filter(t => t.status === 'To Do')
              .map(t => renderTaskCard(t))}
          </div>
        </div>

        {/* Column 2: In Progress */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 flex flex-col min-h-[400px]">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider">İşlemde (In Progress)</span>
            </div>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400">
              {filteredTasks.filter(t => t.status === 'In Progress').length}
            </span>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto">
            {filteredTasks
              .filter(t => t.status === 'In Progress')
              .map(t => renderTaskCard(t))}
          </div>
        </div>

        {/* Column 3: Done */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 flex flex-col min-h-[400px]">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">Tamamlandı (Done)</span>
            </div>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-400">
              {filteredTasks.filter(t => t.status === 'Done').length}
            </span>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto">
            {filteredTasks
              .filter(t => t.status === 'Done')
              .map(t => renderTaskCard(t))}
          </div>
        </div>
      </div>
    </div>
  );

  function renderTaskCard(t) {
    return (
      <div
        key={t.id}
        className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl hover:border-slate-700 transition shadow-md group"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-mono font-bold text-cyan-400">{t.id}</span>
          <div className="flex items-center space-x-1">
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getPriorityColor(t.priority)}`}>
              {t.priority}
            </span>
            <button
              onClick={() => handleDeleteTask(t.id)}
              className="opacity-0 group-hover:opacity-100 p-1 rounded text-slate-500 hover:text-rose-400 transition"
              title="Sil"
            >
              <Trash2 size={12} />
            </button>
          </div>
        </div>

        <h4 className="text-xs font-bold text-white mb-2 leading-snug">{t.title}</h4>

        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-900">
          <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 text-[10px] font-medium">
            {t.category}
          </span>
          <div className="flex items-center space-x-1 text-slate-500">
            <User size={12} />
            <span className="text-[11px] truncate max-w-[90px]">{t.assignee}</span>
          </div>
        </div>

        {/* Acceptance Criteria preview */}
        {t.acceptanceCriteria && t.acceptanceCriteria.length > 0 && (
          <div className="mt-3 pt-2 border-t border-slate-900/80">
            <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Kabul Kriterleri:</span>
            <ul className="space-y-1">
              {t.acceptanceCriteria.map((ac, idx) => (
                <li key={idx} className="flex items-start space-x-1.5 text-[11px] text-slate-400">
                  <span className="text-cyan-400 shrink-0 font-bold">&bull;</span>
                  <span className="line-clamp-2">{ac}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Status quick switcher */}
        <div className="mt-3 pt-2 border-t border-slate-900 flex items-center justify-between">
          <span className="text-[10px] text-slate-500">Durumu Değiştir:</span>
          <select
            value={t.status}
            onChange={(e) => handleStatusChange(t.id, e.target.value)}
            className="bg-slate-900 border border-slate-800 text-[10px] text-slate-300 rounded px-1.5 py-0.5"
          >
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>
        </div>
      </div>
    );
  }
}
