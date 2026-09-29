import React, { useState } from 'react';
import { Settings, Key, Download, Upload, RefreshCw, X, Check, ShieldCheck } from 'lucide-react';
import { SAMPLE_PROJECTS } from '../data/sampleProjects';

export default function SettingsModal({
  isOpen,
  onClose,
  project,
  onUpdateProject,
  onLoadSampleProject
}) {
  const [apiKey, setApiKey] = useState(localStorage.getItem('gdd_custom_api_key') || '');
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSaveApiKey = () => {
    localStorage.setItem('gdd_custom_api_key', apiKey.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(project, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${project.id || 'game_project'}_backup.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.concept || parsed.mechanics) {
          onUpdateProject(parsed);
          alert('Proje başarıyla yüklendi!');
          onClose();
        } else {
          alert('Geçersiz GDD proje JSON dosyası.');
        }
      } catch (err) {
        alert('JSON ayrıştırma hatası.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center space-x-2">
            <Settings size={18} className="text-violet-400" />
            <h3 className="font-bold text-white text-sm">Stüdyo Ayarları & Veri Yönetimi</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Custom API Key Section (Optional) */}
          <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Key size={16} className="text-cyan-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Özel LLM API Anahtarı (Opsiyonel)
                </span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800/60">
                Yerel Motor Aktif
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Game Design Core AI, yerleşik GameArchitectEngine ile internet/API bağlantısı olmadan 18 modülün tamamını yerel olarak çalıştırır. İsterseniz harici model (Gemini / OpenAI / Anthropic) için API anahtarı ekleyebilirsiniz.
            </p>
            <div className="flex items-center space-x-2">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIzaSy... veya sk-..."
                className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
              />
              <button
                onClick={handleSaveApiKey}
                className="px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition flex items-center space-x-1"
              >
                {saved ? <Check size={14} /> : null}
                <span>{saved ? 'Kaydedildi' : 'Kaydet'}</span>
              </button>
            </div>
          </div>

          {/* Backup & Restore */}
          <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200 block">
              Proje Yedekleme & İçe/Dışa Aktarma
            </span>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleExportJSON}
                className="flex-1 flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition border border-slate-700"
              >
                <Download size={14} />
                <span>JSON Yedek İndir</span>
              </button>
              <label className="flex-1 flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition border border-slate-700 cursor-pointer">
                <Upload size={14} />
                <span>JSON Geri Yükle</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportJSON}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Preset Project Reset */}
          <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200 block">
              Örnek Proje Şablonlarını Yükle
            </span>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => {
                  onLoadSampleProject('chrono-soul');
                  onClose();
                }}
                className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition"
              >
                <span className="text-xs font-bold text-violet-300 block">Chrono-Soul: Neon Abyss</span>
                <span className="text-[10px] text-slate-400">Cyberpunk Roguelite Soulslike</span>
              </button>
              <button
                onClick={() => {
                  onLoadSampleProject('starlight-grove');
                  onClose();
                }}
                className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-left transition"
              >
                <span className="text-xs font-bold text-emerald-300 block">Starlight Grove</span>
                <span className="text-[10px] text-slate-400">Cozy Simya & Çiftçilik RPG</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
