import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Gamepad2, Bot, Command, Settings, Plus, FolderKanban,
  Sparkles, FileText, LayoutGrid, Trash2, AlertTriangle, X
} from 'lucide-react';
import { SAMPLE_PROJECTS } from '../data/sampleProjects';

export default function Navbar({
  projects,
  currentProjectId,
  onSelectProject,
  onNewProject,
  onDeleteProject,
  onOpenAssistant,
  onOpenCommandPalette,
  onOpenSettings,
  viewMode,
  onToggleViewMode
}) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const currentProject = projects.find(p => p.id === currentProjectId) || projects[0] || {};

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/85 backdrop-blur-xl sticky top-0 z-40 px-3 md:px-6 flex items-center justify-between no-print">
      {/* Brand & Logo */}
      <div className="flex items-center space-x-3">
        <div className="p-2 rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-400 text-white shadow-lg shadow-violet-600/30">
          <Gamepad2 size={22} />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-black text-sm md:text-base tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-cyan-200 to-white">
              GAME DESIGN CORE AI
            </h1>
            <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-violet-950/80 border border-violet-700/60 text-violet-300 uppercase tracking-wider">
              Studio v2.4
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-medium hidden md:block">
            Senior Game Architect, System Designer & Producer
          </p>
        </div>
      </div>

      {/* Center: View Switcher (18 Modül vs Word Doküman & PDF) */}
      <div className="flex items-center bg-slate-900/90 border border-slate-800 rounded-xl p-1 shadow-inner">
        <button
          onClick={() => onToggleViewMode('modular')}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            viewMode === 'modular'
              ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <LayoutGrid size={14} />
          <span className="hidden sm:inline">18 Modül Stüdyosu</span>
          <span className="sm:hidden">Modüller</span>
        </button>

        <button
          onClick={() => onToggleViewMode('word')}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
            viewMode === 'word'
              ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/30'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <FileText size={14} />
          <span>Word Doküman & PDF</span>
        </button>
      </div>

      {/* Project Selector & Actions */}
      <div className="flex items-center space-x-2 md:space-x-3">
        {/* Project Selector Pill with Select, Add (+) and Delete (Trash) */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl px-2 py-1">
          <FolderKanban size={14} className="text-violet-400 mr-2 ml-1 shrink-0" />
          <select
            value={currentProjectId}
            onChange={(e) => onSelectProject(e.target.value)}
            className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer pr-2 max-w-[120px] sm:max-w-none truncate"
          >
            {projects.map(p => (
              <option key={p.id} value={p.id} className="bg-slate-900 text-slate-200">
                {p.concept?.title || p.name}
              </option>
            ))}
          </select>

          {/* New Project Button (+) */}
          <button
            onClick={onNewProject}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition ml-1"
            title="Yeni Proje Başlat (+)"
          >
            <Plus size={14} />
          </button>

          {/* Delete Project Button (Trash) with Warning Modal */}
          <button
            onClick={() => setShowDeleteModal(true)}
            disabled={projects.length <= 1}
            className="p-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition ml-0.5 disabled:opacity-30 disabled:hover:text-slate-400 disabled:hover:bg-transparent"
            title={projects.length <= 1 ? 'En az 1 proje bulunmalıdır' : 'Aktif Projeyi Sil'}
          >
            <Trash2 size={13} />
          </button>
        </div>

        {/* Command Palette Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="hidden xl:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 text-xs transition"
          title="Hızlı Komut Paleti (Ctrl + K veya /)"
        >
          <Command size={13} />
          <span>Komut Paleti</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-400 border border-slate-700">
            Ctrl+K
          </kbd>
        </button>

        {/* AI Assistant Sidecar Trigger */}
        <button
          onClick={onOpenAssistant}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-bold transition shadow-lg shadow-violet-600/25"
        >
          <Bot size={15} />
          <span className="hidden md:inline">Mimar AI Chat</span>
        </button>

        {/* Settings */}
        <button
          onClick={onOpenSettings}
          className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition"
          title="Ayarlar & API Anahtarları"
        >
          <Settings size={16} />
        </button>
      </div>

      {/* Delete Project Confirmation Modal - Teleported via createPortal directly into document.body to avoid header backdrop-blur containing block */}
      {showDeleteModal && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md bg-[#0f1422] border border-slate-700/80 rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] overflow-hidden my-auto animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400">
                  <AlertTriangle size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Projeyi Silmek İstiyor Musunuz?</h3>
                  <p className="text-[11px] text-slate-400">Bu işlem kalıcıdır ve geri alınamaz</p>
                </div>
              </div>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4">
              {/* Selected Project Card */}
              <div className="p-3.5 bg-slate-950 border border-rose-500/30 rounded-xl flex items-center justify-between">
                <div className="flex items-center space-x-3 truncate mr-2">
                  <div className="p-2 rounded-lg bg-violet-600/20 text-violet-400 shrink-0">
                    <FolderKanban size={18} />
                  </div>
                  <div className="truncate">
                    <h4 className="font-bold text-white text-sm truncate">
                      {currentProject.concept?.title || currentProject.name || 'Proje'}
                    </h4>
                    <p className="text-xs text-slate-400">
                      ID: <span className="font-mono text-slate-500">{currentProject.id}</span> &bull; {currentProject.wordPages?.length || 0} A4 Sayfası
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-800 shrink-0">
                  Aktif Proje
                </span>
              </div>

              <div className="p-3 bg-rose-950/20 border border-rose-900/40 rounded-xl flex items-start space-x-2.5 text-xs text-rose-300 leading-relaxed">
                <AlertTriangle size={16} className="text-rose-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Emin misiniz?</strong> Bu projeyi sildiğinizde, projeye ait 18 modüldeki tüm tasarım verileri, A4 doküman sayfaları ve notlar kalıcı olarak silinecektir.
                </span>
              </div>

              {/* Action Buttons for Active Project */}
              <div className="flex items-center justify-end space-x-2 pt-1">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
                >
                  Vazgeç
                </button>
                <button
                  onClick={() => {
                    onDeleteProject(currentProjectId);
                    setShowDeleteModal(false);
                  }}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shadow-lg shadow-rose-600/30"
                >
                  <Trash2 size={14} />
                  <span>Evet, Projeyi Sil</span>
                </button>
              </div>

              {/* Other Projects Quick Cleanup (especially for cleaning duplicate "Yeni Oyun Projesi") */}
              {projects.length > 1 && (
                <div className="pt-3 border-t border-slate-800/80">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Diğer Projeleri Temizle ({projects.length - 1} Proje)
                  </span>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                    {projects.filter(p => p.id !== currentProjectId).map(p => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between p-2 rounded-lg bg-slate-950/70 border border-slate-800/60 hover:border-slate-700 transition text-xs"
                      >
                        <div className="flex items-center space-x-2 truncate">
                          <FolderKanban size={13} className="text-slate-400 shrink-0" />
                          <span className="text-slate-200 font-medium truncate">
                            {p.concept?.title || p.name}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            if (confirm(`"${p.concept?.title || p.name}" projesini kalıcı olarak silmek istediğinize emin misiniz?`)) {
                              onDeleteProject(p.id);
                            }
                          }}
                          className="p-1 rounded hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition ml-2"
                          title="Bu Projeyi Sil"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}
