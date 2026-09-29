import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Terminal, ArrowRight, Check, X, ShieldAlert, Cpu } from 'lucide-react';
import { GameArchitectEngine } from '../services/architectEngine';
import { MODULES } from '../data/modules';
import { marked } from 'marked';

export default function AiChatDrawer({ isOpen, onClose, project, onUpdateProject, activeModule, onSelectModule }) {
  const [messages, setMessages] = useState([
    {
      id: 'init-1',
      sender: 'ai',
      timestamp: 'Şimdi',
      text: `Merhaba! Ben **Game Design Core AI**, kıdemli Oyun Mimarın, Sistem Tasarımcın ve Yapımcın (Senior Game Architect & Producer).

Oyun fikrinizi AAA ve bağımsız endüstri standartlarında, çelişkisiz ve uygulanabilir bir GDD yapısına dönüştürmek için buradayım.

Tüm 18 modül aktiftir. Aşağıdaki hızlı eylemlerden birini seçebilir veya yeni bir oyun fikri yazabilirsiniz.`
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend = input) => {
    if (!textToSend.trim()) return;

    const userMsg = {
      id: 'user-' + Date.now(),
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      processAgentResponse(textToSend);
      setIsTyping(false);
    }, 600);
  };

  const processAgentResponse = (userText) => {
    const textLower = userText.toLowerCase().trim();

    // Check if user specifically triggered a module
    let matchedModule = null;
    for (const mod of MODULES) {
      if (textLower.includes(mod.name.toLowerCase()) || 
          textLower.includes(mod.command) || 
          textLower.includes(mod.shortName.toLowerCase()) ||
          (mod.id === 'boss' && textLower.includes('boss')) ||
          (mod.id === 'concept' && textLower.includes('konsept')) ||
          (mod.id === 'gdd' && textLower.includes('gdd')) ||
          (mod.id === 'balance' && textLower.includes('denge')) ||
          (mod.id === 'tasks' && (textLower.includes('task') || textLower.includes('jira') || textLower.includes('görev'))) ||
          (mod.id === 'dependency' && textLower.includes('bağımlılık')) ||
          (mod.id === 'consistency' && textLower.includes('tutarlılık'))
      ) {
        matchedModule = mod;
        break;
      }
    }

    let responseMarkdown = '';
    let actionPayload = null;

    if (matchedModule) {
      // Direct module trigger
      const generated = GameArchitectEngine.generateForModule(matchedModule.id, userText, project);
      actionPayload = { moduleId: matchedModule.id, data: generated };

      responseMarkdown = formatModuleOutput(matchedModule.id, generated, project);
    } else {
      // General game pitch -> Start with 1. Game Concept Builder and prompt for next steps
      const concept = GameArchitectEngine.generateConcept(userText, project);
      actionPayload = { moduleId: 'concept', data: concept };

      responseMarkdown = `### 🧠 [Game Concept Builder] Raporu
Fikrinizi profesyonel bir oyun mimarisi perspektifinden analiz ettim ve temel konsept belgesini hazırladım:

* **Çalışma Adı / Slogan:** ${concept.title} — *"${concept.slogan}"*
* **Tür / Alt Türler:** ${concept.genre} (${concept.subgenres})
* **Kamera & Görsel Stil:** ${concept.camera} | ${concept.visualStyle}
* **Platformlar:** ${concept.platforms}
* **Hedef Kitle (Bartle Tipi):** ${concept.bartleType}
* **Temalar:** ${concept.themes}
* **Referans Oyunlar:** ${concept.references}
* **USP (Benzersiz Satan Özellik):** ${concept.usp}

---
💡 **Tavsiye Edilen Sonraki Adım:**
Konsept netleşti! Çekirdek aksiyon döngüsünü kurmak için şimdi **⚙️ [Mechanic Builder]** ile temel vuruş ve yetenek girdilerini tanımlayabiliriz ya da **📖 [GDD Generator]** ile tam belge taslağına geçebiliriz. Hangisiyle devam edelim?`;
    }

    setMessages(prev => [
      ...prev,
      {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: responseMarkdown,
        actionPayload
      }
    ]);
  };

  const formatModuleOutput = (moduleId, data, project) => {
    switch (moduleId) {
      case 'boss':
        return `### 👹 [Boss Designer] Karşılaşma Tasarımı
* **Boss Adı / Konsept:** ${data.name}
  * ${data.concept}
* **Arena Yapısı:** ${data.arena}
* **Fazlar & Geçiş Koşulları:**
${data.phases.map(p => `  * **${p.phaseNum}:** ${p.description}\n    *Geçiş:* ${p.transition}`).join('\n')}
* **Saldırı Seti:**
${data.attackSet.map(a => `  * **${a.name}:** ${a.pattern} (Cooldown: ${a.cooldown})\n    *Telegraf:* ${a.telegraph}`).join('\n')}
* **Counter / Telegraf Mekanikleri:** ${data.counterMechanics}
* **Ödüller:** ${data.rewards}`;

      case 'mechanic':
        return `### ⚙️ [Mechanic Builder] Mekanik Detay Raporu
* **Mekanik Adı:** ${data.name}
* **Türü:** ${data.type}
* **Input (Girdi):** ${data.input}
* **Output / Feedback (Sistem Tepkisi):** ${data.output}
* **Cooldown / Sınırlamalar:** ${data.cooldown}
* **Mekanik Etkileşimleri:** ${data.interactions}`;

      case 'dependency':
        return `### 🔗 [Mechanic Dependency] Bağımlılık Haritası
* **Bağlantı Özeti:** ${data.mapSummary}
* **Bağımlılık Listesi:**
${data.dependencyList.map(d => `  * ${d}`).join('\n')}

\`\`\`mermaid
${data.mermaid}
\`\`\``;

      case 'system':
        return `### 🧩 [System Builder] Sistem Mimarisi
* **Sistemin Amacı:** ${data.name} — ${data.purpose}
* **Mantıksal Kurallar:** ${data.rules}
* **Veri / UI Gereksinimleri:** ${data.requirements}
* **Alt Bileşenler:** ${data.subcomponents}`;

      case 'level':
        return `### 🗺️ [Level Designer] Bölüm Akış Dokümanı
* **Bölüm Adı & Amacı:** ${data.name} — ${data.purpose}
* **Alanlar (Zones/Rooms):**
${data.zones.map(z => `  * **${z.zoneName}** (${z.type}): ${z.desc}`).join('\n')}
* **Karşılaşmalar:** ${data.encounters}
* **Checkpoint & Pacing Eğrisi:** ${data.pacingCurve}
* **Gizli Alanlar ve Ödüller:** ${data.secrets}`;

      case 'progression':
        return `### 📈 [Progression Designer] Güçlenme & İlerleme Eğrisi
* **Güçlenme Vektörleri:**
${data.vectors.map(v => `  * ${v}`).join('\n')}
* **Early Game:** ${data.earlyGame}
* **Mid Game:** ${data.midGame}
* **Late Game:** ${data.lateGame}
* **Kilit Açma Milestoneları:**
${data.milestones.map(m => `  * ${m}`).join('\n')}

\`\`\`mermaid
${data.mermaid}
\`\`\``;

      case 'economy':
        return `### 💰 [Economy Designer] Döngü Tasarımı
* **Para Birimleri / Kaynaklar:**
${data.currencies.map(c => `  * **${c.name}** (${c.type}): ${c.desc}`).join('\n')}
* **Kaynak Havuzları (Sources):** ${data.sources}
* **Kaynak Muslukları (Sinks):** ${data.sinks}
* **Fiyatlandırma & Enflasyon Dengesi:** ${data.balanceStrategy}
* **Crafting & Takas Akışı:** ${data.craftingFlow}`;

      case 'objective':
        return `### 🎯 [Objective Generator] Görev Taslağı
* **Görev Adı / Türü:** ${data.title} (${data.type})
* **Verici / Başlangıç Şartı:** ${data.giver} — ${data.startCondition}
* **Ana Hedefler:**
${data.primaryObjectives.map(o => `  * [ ] ${o}`).join('\n')}
* **İkincil Hedefler:**
${data.secondaryObjectives.map(o => `  * [ ] ${o}`).join('\n')}
* **Ödüller:** ${data.rewards}
* **Başarısızlık Koşulları:** ${data.failureConditions}`;

      case 'balance':
        return `### 🧪 [Balance Sheet] Dengeleme Tablosu
| Varlık / Ekipman | Kategori | Level | HP | Hasar | Hız | DPS | CD | Bedel | XP | Drop % |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
${data.map(d => `| ${d.entity} | ${d.category} | ${d.level} | ${d.hp} | ${d.damage} | ${d.attackSpeed} | ${d.dps} | ${d.cooldown}s | ${d.cost} | ${d.xp} | %${d.dropRate} |`).join('\n')}`;

      case 'consistency':
        return `### 🔄 [Consistency Checker] Tutarlılık Raporu
* **İç Mantık Durumu:** ${data.status} (Kalite Skoru: ${data.score}/100)
* **Tespit Edilen Çelişkiler:**
${data.conflicts.map(c => `  * **[${c.severity}] ${c.type}:** ${c.detail}\n    *Çözüm Önerisi:* ${c.solution}`).join('\n')}
* **Tematik Sapma:** ${data.thematicDrift}`;

      case 'missing':
        return `### 🕳️ [Missing Design Detector] Tasarım Boşlukları Analizi
${data.map(g => `* **Eksik Alan:** ${g.area}\n  * **Yaratabileceği Problem:** ${g.problem}\n  * **Çözüm / Ekleme Önerisi:** ${g.solution}`).join('\n\n')}`;

      case 'critic':
        return `### 🧠 [Design Critic] Eleştirel Değerlendirme
* **Fun Factor (Eğlence Değeri):** ${data.funFactor}
* **Frustrasyon / Sıkıcılık Riski:** ${data.frustrationRisk}
* **Öğrenme Eğrisi / Karmaşıklık:** ${data.learningCurve}
* **Alternatif İyileştirme Önerileri:**
${data.recommendations.map(r => `  * ${r}`).join('\n')}`;

      case 'tasks':
        return `### 📋 [Task Generator] Jira/Trello Sprint Biletleri
${data.map(t => `* **[${t.category}] ${t.id} - ${t.title}** (Öncelik: **${t.priority}**)
  * *Sorumlu:* ${t.assignee}
  * *Kabul Kriterleri (Acceptance Criteria):*
${t.acceptanceCriteria.map(a => `    * [ ] ${a}`).join('\n')}`).join('\n\n')}`;

      default:
        return `### Modül Çıktısı Hazırlandı.`;
    }
  };

  const applyToProject = (actionPayload) => {
    if (!actionPayload || !onUpdateProject) return;
    const { moduleId, data } = actionPayload;

    onUpdateProject(prev => {
      const updated = { ...prev };
      if (moduleId === 'concept') updated.concept = data;
      else if (moduleId === 'gdd') updated.gdd = data;
      else if (moduleId === 'mechanic') updated.mechanics = [data, ...(prev.mechanics || [])];
      else if (moduleId === 'dependency') updated.dependency = data;
      else if (moduleId === 'system') updated.systems = [data, ...(prev.systems || [])];
      else if (moduleId === 'boss') updated.bosses = [data, ...(prev.bosses || [])];
      else if (moduleId === 'level') updated.levels = [data, ...(prev.levels || [])];
      else if (moduleId === 'progression') updated.progression = data;
      else if (moduleId === 'economy') updated.economy = data;
      else if (moduleId === 'objective') updated.objectives = [data, ...(prev.objectives || [])];
      else if (moduleId === 'balance') updated.balanceSheet = data;
      else if (moduleId === 'consistency') updated.consistency = data;
      else if (moduleId === 'missing') updated.missingDesign = data;
      else if (moduleId === 'critic') updated.critic = data;
      else if (moduleId === 'tasks') updated.tasks = [...data, ...(prev.tasks || [])];
      return updated;
    });

    onSelectModule(moduleId);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-xl bg-slate-950/95 backdrop-blur-xl border-l border-slate-800 shadow-2xl z-50 flex flex-col transition-all">
      {/* Drawer Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 text-white shadow-lg shadow-violet-500/20">
            <Bot size={20} />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-bold text-slate-100 text-sm tracking-wide">Game Design Core AI</h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-violet-950/80 border border-violet-700/60 text-violet-300">
                Senior Architect
              </span>
            </div>
            <p className="text-xs text-slate-400">18 Modül Hazır &bull; Endüstri Standardı GDD</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X size={18} />
        </button>
      </div>

      {/* Quick Action Chips */}
      <div className="px-4 py-2 bg-slate-900/30 border-b border-slate-800/80 flex items-center space-x-2 overflow-x-auto text-xs no-scrollbar">
        <span className="text-slate-500 text-[11px] whitespace-nowrap">Hızlı Komut:</span>
        <button
          onClick={() => handleSend('Boss Designer çalıştır')}
          className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-cyan-300 whitespace-nowrap border border-slate-700 transition"
        >
          👹 Boss Designer
        </button>
        <button
          onClick={() => handleSend('Mechanic Dependency çıkar')}
          className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-violet-300 whitespace-nowrap border border-slate-700 transition"
        >
          🔗 Mechanic Dependency
        </button>
        <button
          onClick={() => handleSend('Consistency Checker çalıştır')}
          className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-300 whitespace-nowrap border border-slate-700 transition"
        >
          🔄 Consistency Checker
        </button>
        <button
          onClick={() => handleSend('Sprint Taskları üret')}
          className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-rose-300 whitespace-nowrap border border-slate-700 transition"
        >
          📋 Task Generator
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div className="flex items-center space-x-2 mb-1 px-1">
              <span className="text-[11px] font-medium text-slate-400">
                {m.sender === 'user' ? 'Geliştirici' : 'Game Design Core AI'}
              </span>
              <span className="text-[10px] text-slate-600">{m.timestamp}</span>
            </div>

            <div
              className={`max-w-[92%] rounded-2xl p-4 text-sm leading-relaxed shadow-lg ${
                m.sender === 'user'
                  ? 'bg-violet-600 text-white rounded-br-none'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none'
              }`}
            >
              {m.sender === 'ai' ? (
                <div
                  className="gdd-prose"
                  dangerouslySetInnerHTML={{ __html: marked.parse(m.text) }}
                />
              ) : (
                <p className="whitespace-pre-wrap">{m.text}</p>
              )}

              {/* Action button if output generated */}
              {m.actionPayload && (
                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Modül: {m.actionPayload.moduleId}</span>
                  <button
                    onClick={() => applyToProject(m.actionPayload)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/60 text-emerald-300 text-xs font-semibold transition shadow"
                  >
                    <Check size={13} />
                    <span>Projeye Aktar & Gör</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center space-x-2 text-slate-400 text-xs p-2">
            <Cpu className="animate-spin text-cyan-400" size={16} />
            <span>Mimar analiz ediyor ve GDD çıktısı üretiyor...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <div className="p-4 bg-slate-900/90 border-t border-slate-800">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Bir oyun fikri yazın veya modül komutu verin (Örn: Boss Designer)..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white transition shadow-lg shadow-violet-600/30"
          >
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}
