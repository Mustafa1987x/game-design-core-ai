import React, { useState } from 'react';
import { Download, Copy, Check, FileText, Code2, Printer, Eye, Share2, Layers } from 'lucide-react';
import { marked } from 'marked';

export default function ExportStudio({ project, onOpenWordEditor }) {
  const [format, setFormat] = useState('markdown');
  const [copied, setCopied] = useState(false);

  // Generate full Markdown document combining all 18 modules
  const generateFullMarkdown = () => {
    const c = project.concept || {};
    const g = project.gdd || {};
    const m = project.mechanics || [];
    const d = project.dependency || {};
    const sys = project.systems || [];
    const b = project.bosses || [];
    const l = project.levels || [];
    const p = project.progression || {};
    const e = project.economy || {};
    const o = project.objectives || [];
    const bs = project.balanceSheet || [];
    const co = project.consistency || {};
    const md_missing = project.missingDesign || [];
    const cr = project.critic || {};
    const t = project.tasks || [];
    const v = project.versionHistory || [];

    return `# 🎮 GAME DESIGN DOCUMENT: ${c.title || project.name}
> **Versiyon:** ${project.version || 'v1.0.0'} &bull; **Son Güncelleme:** ${project.lastModified || '2026-09-29'}
> **Slogan:** *"${c.slogan || ''}"*

---

## 1. 🧠 Game Concept & Vizyon
* **Tür / Alt Türler:** ${c.genre || '-'} (${c.subgenres || '-'})
* **Kamera & Görsel Stil:** ${c.camera || '-'} | ${c.visualStyle || '-'}
* **Hedef Platformlar:** ${c.platforms || '-'}
* **Hedef Kitle (Bartle Tipi):** ${c.bartleType || '-'}
* **Temalar:** ${c.themes || '-'}
* **Referans Oyunlar:** ${c.references || '-'}
* **USP (Benzersiz Satan Özellik):** ${c.usp || '-'}

---

## 2. 📖 Executive Summary & Core Loop
### Executive Summary
${g.executiveSummary || '-'}

### Core Game Loop
${g.coreLoop || '-'}

### Worldbuilding & Lore
${g.worldbuilding || '-'}

### Art & Audio Direction
${g.artAudioDirection || '-'}

### Technical Scope
${g.technicalScope || '-'}

---

## 3. ⚙️ Mechanics Specification
${m.map((mech, idx) => `### 3.${idx + 1} ${mech.name} (${mech.type})
* **Input (Girdi):** \`${mech.input}\`
* **Output / Feedback:** ${mech.output}
* **Cooldown / Sınırlamalar:** ${mech.cooldown}
* **Mekanik Etkileşimleri:** ${mech.interactions}`).join('\n\n')}

---

## 4. 🔗 Mechanic Dependency Architecture
* **Bağlantı Özeti:** ${d.mapSummary || '-'}
* **Bağımlılık Zinciri:**
${(d.dependencyList || []).map(item => `  * ${item}`).join('\n')}

\`\`\`mermaid
${d.mermaid || ''}
\`\`\`

---

## 5. 🧩 Core Systems Architecture
${sys.map((s, idx) => `### 5.${idx + 1} ${s.name}
* **Sistemin Amacı:** ${s.purpose}
* **Mantıksal Kurallar:** ${s.rules}
* **Veri / UI Gereksinimleri:** ${s.requirements}
* **Alt Bileşenler:** ${s.subcomponents}`).join('\n\n')}

---

## 6. 👹 Boss Encounters
${b.map((boss, idx) => `### 6.${idx + 1} ${boss.name}
* **Konsept:** ${boss.concept}
* **Arena:** ${boss.arena}
* **Fazlar:**
${(boss.phases || []).map(ph => `  * **${ph.phaseNum}:** ${ph.description} *(Geçiş: ${ph.transition})*`).join('\n')}
* **Saldırı Seti:**
${(boss.attackSet || []).map(atk => `  * **${atk.name}:** ${atk.pattern} (Cooldown: ${atk.cooldown})`).join('\n')}
* **Counter Mekanikleri:** ${boss.counterMechanics}
* **Ödüller:** ${boss.rewards}`).join('\n\n')}

---

## 7. 🗺️ Level & Pacing Flow
${l.map((lvl, idx) => `### 7.${idx + 1} ${lvl.name}
* **Bölüm Amacı:** ${lvl.purpose}
* **Alanlar:**
${(lvl.zones || []).map(z => `  * **${z.zoneName}** (${z.type}): ${z.desc}`).join('\n')}
* **Karşılaşmalar:** ${lvl.encounters}
* **Pacing Eğrisi:** ${lvl.pacingCurve}
* **Gizli Alanlar:** ${lvl.secrets}`).join('\n\n')}

---

## 8. 📈 Progression System
* **Güçlenme Vektörleri:** ${(p.vectors || []).join(', ')}
* **Early Game:** ${p.earlyGame || '-'}
* **Mid Game:** ${p.midGame || '-'}
* **Late Game:** ${p.lateGame || '-'}

\`\`\`mermaid
${p.mermaid || ''}
\`\`\`

---

## 9. 💰 Game Economy & Loops
* **Para Birimleri:**
${(e.currencies || []).map(cur => `  * **${cur.name}** (${cur.type}): ${cur.desc}`).join('\n')}
* **Kaynak Havuzları (Sources):** ${e.sources || '-'}
* **Kaynak Muslukları (Sinks):** ${e.sinks || '-'}
* **Enflasyon Dengesi:** ${e.balanceStrategy || '-'}
* **Crafting & Takas Akışı:** ${e.craftingFlow || '-'}

---

## 10. 🎯 Objectives & Quests
${o.map((obj, idx) => `### 10.${idx + 1} ${obj.title} (${obj.type})
* **Verici & Şart:** ${obj.giver} &bull; ${obj.startCondition}
* **Ana Hedefler:** ${(obj.primaryObjectives || []).join('; ')}
* **Ödüller:** ${obj.rewards}
* **Başarısızlık Şartı:** ${obj.failureConditions}`).join('\n\n')}

---

## 11. 🧪 Balance Sheet (Sayısal Denge)
| Varlık / Ekipman | Kategori | Lvl | HP | Hasar | Hız | DPS | CD | Bedel | XP | Drop % |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
${bs.map(r => `| ${r.entity} | ${r.category} | ${r.level} | ${r.hp} | ${r.damage} | ${r.attackSpeed} | ${r.dps} | ${r.cooldown}s | ${r.cost} | ${r.xp} | %${r.dropRate} |`).join('\n')}

---

## 12. 🔄 Consistency & QA Audit
* **Denetim Skoru:** ${co.score || 95}/100 (${co.status || 'Temiz'})
* **Çelişkiler:**
${(co.conflicts || []).map(cf => `  * **[${cf.severity}] ${cf.type}:** ${cf.detail} -> *Çözüm:* ${cf.solution}`).join('\n')}
* **Tematik Değerlendirme:** ${co.thematicDrift || '-'}

---

## 13. 🕳️ Missing Design Gap Analysis
${md_missing.map(g => `* **${g.area}:** ${g.problem} *(Çözüm: ${g.solution})*`).join('\n')}

---

## 14. 🧠 Senior Design Critique
* **Fun Factor:** ${cr.funFactor || '-'}
* **Frustrasyon Riski:** ${cr.frustrationRisk || '-'}
* **Öğrenme Eğrisi:** ${cr.learningCurve || '-'}
* **İyileştirme Önerileri:**
${(cr.recommendations || []).map(rc => `  * ${rc}`).join('\n')}

---

## 15. 📋 Production Sprint Tasks (Jira/Trello)
${t.map(tk => `* **[${tk.category}] ${tk.id} - ${tk.title}** (${tk.priority} | ${tk.status})
  * Sorumlu: ${tk.assignee}
  * Kabul Kriterleri: ${(tk.acceptanceCriteria || []).join('; ')}`).join('\n')}

---

## 17. 🗂️ Version History (Changelog)
${v.map(ver => `### ${ver.version} (${ver.date}) - ${ver.author}
* **Added:** ${(ver.added || []).join(', ') || '-'}
* **Changed:** ${(ver.changed || []).join(', ') || '-'}
* **Fixed:** ${(ver.fixed || []).join(', ') || '-'}`).join('\n\n')}
`;
  };

  const getExportContent = () => {
    if (format === 'json') {
      return JSON.stringify(project, null, 2);
    }
    if (format === 'html') {
      const md = generateFullMarkdown();
      return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>${project.concept?.title || 'Game Design Document'}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 900px; margin: 40px auto; padding: 0 20px; }
    h1 { color: #4338ca; border-bottom: 2px solid #e2e8f0; padding-bottom: 12px; }
    h2 { color: #0284c7; margin-top: 36px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }
    h3 { color: #0f172a; margin-top: 24px; }
    code { background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-family: monospace; }
    pre { background: #0f172a; color: #f8fafc; padding: 16px; border-radius: 8px; overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { border: 1px solid #cbd5e1; padding: 8px 12px; text-align: left; }
    th { background: #f8fafc; font-weight: 600; }
    blockquote { border-left: 4px solid #818cf8; margin: 0; padding-left: 16px; color: #64748b; }
    @media print { body { max-width: 100%; margin: 0; } }
  </style>
</head>
<body>
${marked.parse(md)}
</body>
</html>`;
    }
    return generateFullMarkdown();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getExportContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const content = getExportContent();
    const ext = format === 'json' ? 'json' : format === 'html' ? 'html' : 'md';
    const type = format === 'json' ? 'application/json' : format === 'html' ? 'text/html' : 'text/markdown';
    const filename = `${(project.concept?.title || 'gdd_export').toLowerCase().replace(/\s+/g, '_')}.${ext}`;

    const blob = new Blob([content], { type: `${type};charset=utf-8;` });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(getExportContent());
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-slate-900/80 border border-slate-800 rounded-2xl shadow-xl backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-1">
            <span>Modül 16</span>
            <span>&bull;</span>
            <span>Üretim & Yönetim</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>📤</span> Export Studio
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Tüm 18 modülü bütüncül, endüstri standardı bir Game Design Document (GDD) çıktısına dönüştürür: Temiz Markdown, JSON Şeması ve Baskıya Hazır HTML.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onOpenWordEditor && (
            <button
              onClick={onOpenWordEditor}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-800 text-cyan-300 text-xs font-semibold transition"
            >
              <FileText size={14} />
              <span>Word Doküman & PDF Görünümü</span>
            </button>
          )}
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            <span>{copied ? 'Kopyalandı' : 'Panoya Kopyala'}</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition border border-slate-700"
          >
            <Printer size={14} />
            <span>Yazdır / PDF</span>
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shadow-lg shadow-rose-600/20"
          >
            <Download size={14} />
            <span>Dosyayı İndir</span>
          </button>
        </div>
      </div>

      {/* Format Selector Tabs */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setFormat('markdown')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            format === 'markdown'
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <FileText size={15} />
          <span>Markdown (.md)</span>
        </button>
        <button
          onClick={() => setFormat('json')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            format === 'json'
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Code2 size={15} />
          <span>JSON Schema (.json)</span>
        </button>
        <button
          onClick={() => setFormat('html')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
            format === 'html'
              ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Eye size={15} />
          <span>HTML / PDF Preview</span>
        </button>
      </div>

      {/* Preview Box */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 overflow-hidden">
        {format === 'html' ? (
          <div
            className="gdd-prose bg-slate-900/50 p-6 rounded-xl border border-slate-800 max-h-[600px] overflow-y-auto"
            dangerouslySetInnerHTML={{ __html: marked.parse(generateFullMarkdown()) }}
          />
        ) : (
          <pre className="text-xs text-slate-300 font-mono overflow-auto max-h-[600px] p-4 bg-slate-900/40 rounded-xl leading-relaxed whitespace-pre-wrap">
            {getExportContent()}
          </pre>
        )}
      </div>
    </div>
  );
}
