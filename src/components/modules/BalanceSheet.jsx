import React, { useState } from 'react';
import { TestTube2, Sparkles, Plus, Trash2, Copy, Check, Download, Calculator, Filter } from 'lucide-react';
import { GameArchitectEngine } from '../../services/architectEngine';

export default function BalanceSheet({ project, onUpdateProject }) {
  const balanceSheet = project.balanceSheet || [];
  const [filterCat, setFilterCat] = useState('All');
  const [copied, setCopied] = useState(false);

  const handleAddNewRow = () => {
    const newRow = {
      id: 'bal-' + Date.now().toString(36),
      entity: 'Yeni Varlık / Ekipman',
      category: 'Enemy',
      level: 1,
      hp: 200,
      damage: 50,
      attackSpeed: 1.0,
      dps: 50,
      cooldown: 1.0,
      cost: 0,
      xp: 50,
      dropRate: 50
    };
    onUpdateProject(prev => ({ ...prev, balanceSheet: [...(prev.balanceSheet || []), newRow] }));
  };

  const handleUpdateRow = (id, field, value) => {
    const updated = balanceSheet.map(item => {
      if (item.id === id) {
        const next = { ...item, [field]: value };
        // Auto-calculate DPS if damage or attack speed changes
        if (field === 'damage' || field === 'attackSpeed') {
          const dmg = field === 'damage' ? parseFloat(value) || 0 : item.damage;
          const spd = field === 'attackSpeed' ? parseFloat(value) || 0 : item.attackSpeed;
          next.dps = Math.round(dmg * spd);
        }
        return next;
      }
      return item;
    });
    onUpdateProject(prev => ({ ...prev, balanceSheet: updated }));
  };

  const handleDeleteRow = (id) => {
    onUpdateProject(prev => ({ ...prev, balanceSheet: balanceSheet.filter(item => item.id !== id) }));
  };

  const handleGeneratePreset = () => {
    const generated = GameArchitectEngine.generateBalanceSheet(null, project);
    onUpdateProject(prev => ({ ...prev, balanceSheet: generated }));
  };

  const generateMarkdownTable = () => {
    const headers = '| Varlık / Ekipman | Kategori | Lvl | HP | Hasar | Hız (s⁻¹) | DPS | Cooldown | Bedel | XP | Drop % |';
    const separator = '| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |';
    const rows = balanceSheet.map(r => 
      `| ${r.entity} | ${r.category} | ${r.level} | ${r.hp} | ${r.damage} | ${r.attackSpeed} | ${r.dps} | ${r.cooldown}s | ${r.cost} | ${r.xp} | %${r.dropRate} |`
    ).join('\n');
    return `${headers}\n${separator}\n${rows}`;
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(generateMarkdownTable());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCSV = () => {
    const headers = 'Entity,Category,Level,HP,Damage,AttackSpeed,DPS,Cooldown,Cost,XP,DropRate\n';
    const rows = balanceSheet.map(r => 
      `"${r.entity}","${r.category}",${r.level},${r.hp},${r.damage},${r.attackSpeed},${r.dps},${r.cooldown},${r.cost},${r.xp},${r.dropRate}`
    ).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `balance_sheet_${project.id || 'project'}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredItems = filterCat === 'All' 
    ? balanceSheet 
    : balanceSheet.filter(i => i.category.toLowerCase() === filterCat.toLowerCase());

  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 11</span>
            <span>&bull;</span>
            <span>Denge & Tasarım QA</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>🧪</span> Balance Sheet
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Oyun içi değerleri sayısal olarak dengeler: HP, Damage, DPS (Otomatik Hesaplama), Cooldown, Kaynak Bedelleri, XP ve Drop oranlarını içeren interaktif tablo.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleGeneratePreset}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            <Sparkles size={14} className="text-amber-400" />
            <span>AI Dengesi Kur</span>
          </button>
          <button
            onClick={handleCopyMarkdown}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>{copied ? 'Kopyalandı' : 'Markdown Tablo'}</span>
          </button>
          <button
            onClick={handleDownloadCSV}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            <Download size={14} />
            <span>CSV İndir</span>
          </button>
          <button
            onClick={handleAddNewRow}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition shadow-lg shadow-amber-600/20"
          >
            <Plus size={14} />
            <span>Satır Ekle</span>
          </button>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center space-x-2 text-xs">
        <Filter size={14} className="text-slate-500" />
        <span className="text-slate-400 font-medium">Kategori Filtresi:</span>
        {['All', 'Player', 'Enemy', 'Miniboss', 'Boss', 'Weapon'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={`px-3 py-1 rounded-lg transition font-medium ${
              filterCat === cat
                ? 'bg-amber-500 text-slate-950 font-bold shadow'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Interactive Spreadsheet Table */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="p-3 pl-4">Varlık / Ekipman</th>
                <th className="p-3">Kategori</th>
                <th className="p-3 text-center">Lvl</th>
                <th className="p-3 text-right">HP</th>
                <th className="p-3 text-right">Hasar</th>
                <th className="p-3 text-right">Hız (s⁻¹)</th>
                <th className="p-3 text-right text-amber-400 font-bold">DPS (Oto)</th>
                <th className="p-3 text-right">CD (s)</th>
                <th className="p-3 text-right">Bedel</th>
                <th className="p-3 text-right">XP</th>
                <th className="p-3 text-right">Drop %</th>
                <th className="p-3 pr-4 text-center">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredItems.map(row => (
                <tr key={row.id} className="hover:bg-slate-800/30 transition">
                  {/* Entity Name */}
                  <td className="p-2.5 pl-4">
                    <input
                      type="text"
                      value={row.entity}
                      onChange={(e) => handleUpdateRow(row.id, 'entity', e.target.value)}
                      className="bg-transparent hover:bg-slate-950 focus:bg-slate-950 border border-transparent focus:border-slate-700 rounded px-2 py-1 text-white font-medium w-full text-xs"
                    />
                  </td>

                  {/* Category */}
                  <td className="p-2.5">
                    <select
                      value={row.category}
                      onChange={(e) => handleUpdateRow(row.id, 'category', e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-300 text-xs"
                    >
                      <option value="Player">Player</option>
                      <option value="Enemy">Enemy</option>
                      <option value="Miniboss">Miniboss</option>
                      <option value="Boss">Boss</option>
                      <option value="Weapon">Weapon</option>
                      <option value="Potion">Potion</option>
                      <option value="Seed">Seed</option>
                    </select>
                  </td>

                  {/* Level */}
                  <td className="p-2.5 text-center">
                    <input
                      type="number"
                      value={row.level}
                      onChange={(e) => handleUpdateRow(row.id, 'level', parseInt(e.target.value) || 1)}
                      className="bg-slate-950/50 border border-slate-800/80 rounded w-12 text-center text-xs py-1 text-slate-200"
                    />
                  </td>

                  {/* HP */}
                  <td className="p-2.5 text-right">
                    <input
                      type="number"
                      value={row.hp}
                      onChange={(e) => handleUpdateRow(row.id, 'hp', parseInt(e.target.value) || 0)}
                      className="bg-slate-950/50 border border-slate-800/80 rounded w-16 text-right text-xs py-1 text-emerald-400 font-mono"
                    />
                  </td>

                  {/* Damage */}
                  <td className="p-2.5 text-right">
                    <input
                      type="number"
                      value={row.damage}
                      onChange={(e) => handleUpdateRow(row.id, 'damage', parseInt(e.target.value) || 0)}
                      className="bg-slate-950/50 border border-slate-800/80 rounded w-16 text-right text-xs py-1 text-rose-400 font-mono"
                    />
                  </td>

                  {/* Attack Speed */}
                  <td className="p-2.5 text-right">
                    <input
                      type="number"
                      step="0.1"
                      value={row.attackSpeed}
                      onChange={(e) => handleUpdateRow(row.id, 'attackSpeed', parseFloat(e.target.value) || 0)}
                      className="bg-slate-950/50 border border-slate-800/80 rounded w-14 text-right text-xs py-1 text-cyan-400 font-mono"
                    />
                  </td>

                  {/* Auto-Calculated DPS */}
                  <td className="p-2.5 text-right font-mono font-bold text-amber-400">
                    {row.dps}
                  </td>

                  {/* Cooldown */}
                  <td className="p-2.5 text-right">
                    <input
                      type="number"
                      step="0.1"
                      value={row.cooldown}
                      onChange={(e) => handleUpdateRow(row.id, 'cooldown', parseFloat(e.target.value) || 0)}
                      className="bg-slate-950/50 border border-slate-800/80 rounded w-14 text-right text-xs py-1 text-slate-300 font-mono"
                    />
                  </td>

                  {/* Cost */}
                  <td className="p-2.5 text-right">
                    <input
                      type="number"
                      value={row.cost}
                      onChange={(e) => handleUpdateRow(row.id, 'cost', parseInt(e.target.value) || 0)}
                      className="bg-slate-950/50 border border-slate-800/80 rounded w-16 text-right text-xs py-1 text-amber-300 font-mono"
                    />
                  </td>

                  {/* XP */}
                  <td className="p-2.5 text-right">
                    <input
                      type="number"
                      value={row.xp}
                      onChange={(e) => handleUpdateRow(row.id, 'xp', parseInt(e.target.value) || 0)}
                      className="bg-slate-950/50 border border-slate-800/80 rounded w-16 text-right text-xs py-1 text-violet-400 font-mono"
                    />
                  </td>

                  {/* Drop Rate % */}
                  <td className="p-2.5 text-right">
                    <input
                      type="number"
                      value={row.dropRate}
                      onChange={(e) => handleUpdateRow(row.id, 'dropRate', parseInt(e.target.value) || 0)}
                      className="bg-slate-950/50 border border-slate-800/80 rounded w-14 text-right text-xs py-1 text-slate-300 font-mono"
                    />
                  </td>

                  {/* Actions */}
                  <td className="p-2.5 pr-4 text-center">
                    <button
                      onClick={() => handleDeleteRow(row.id)}
                      className="p-1 rounded text-slate-500 hover:text-rose-400 transition"
                      title="Sil"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
