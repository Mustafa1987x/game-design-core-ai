import React, { useState, useEffect, useRef } from 'react';
import { Search, Command, ArrowRight, X } from 'lucide-react';
import { MODULES } from '../data/modules';

export default function CommandPalette({ isOpen, onClose, onSelectModule, onTriggerAssistantCommand }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(false); // Toggle logic handled in parent or here
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = MODULES.filter(m =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    m.command.toLowerCase().includes(query.toLowerCase()) ||
    m.desc.toLowerCase().includes(query.toLowerCase()) ||
    m.shortName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-800 flex items-center space-x-3 bg-slate-950">
          <Command size={18} className="text-violet-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Bir modül veya komut arayın (Örn: /boss, /balance, GDD, Sistem)..."
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-500 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              Eşleşen modül bulunamadı.
            </div>
          ) : (
            filtered.map((m) => (
              <div
                key={m.id}
                onClick={() => {
                  onSelectModule(m.id);
                  onClose();
                }}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/80 cursor-pointer transition group"
              >
                <div className="flex items-center space-x-3">
                  <span className="w-6 text-[11px] font-mono font-bold text-slate-500">
                    {m.number < 10 ? `0${m.number}` : m.number}
                  </span>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-semibold text-white group-hover:text-cyan-400 transition">
                        {m.name}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950 text-violet-300 border border-slate-800">
                        {m.command}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-1">{m.desc}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-slate-500 group-hover:text-white transition">
                  <span className="text-xs font-medium">Aç</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <span>Seçmek için tıklayın veya Enter tuşuna basın</span>
          <span className="font-mono">ESC ile Kapat</span>
        </div>
      </div>
    </div>
  );
}
