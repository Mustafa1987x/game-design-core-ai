// Definition of the 18 Core Modules specified by Game Design Core AI

export const PHASES = [
  { id: 'phase-1', name: 'Vizyon & Konsept', icon: 'Brain', color: 'text-violet-400' },
  { id: 'phase-2', name: 'Mekanik & Sistemler', icon: 'Cpu', color: 'text-cyan-400' },
  { id: 'phase-3', name: 'Dünya & İlerleme', icon: 'Compass', color: 'text-emerald-400' },
  { id: 'phase-4', name: 'Denge & Tasarım QA', icon: 'Scale', color: 'text-amber-400' },
  { id: 'phase-5', name: 'Üretim & Yönetim', icon: 'Layers', color: 'text-rose-400' },
];

export const MODULES = [
  {
    id: 'concept',
    number: 1,
    name: 'Game Concept Builder',
    shortName: 'Konsept Tasarımı',
    icon: 'Brain',
    phase: 'phase-1',
    badge: 'Vizyon',
    command: '/concept',
    color: 'violet',
    desc: 'Temel oyun fikrini analiz edip konsept belgesi çıkarır.',
    outputs: [
      'Çalışma Adı / Slogan',
      'Tür / Alt Türler',
      'Kamera & Görsel Stil',
      'Platformlar',
      'Hedef Kitle (Bartle Tipi)',
      'Temalar',
      'Referans Oyunlar',
      'USP (Benzersiz Satan Özellik)'
    ]
  },
  {
    id: 'gdd',
    number: 2,
    name: 'GDD Generator',
    shortName: 'GDD Dokümanı',
    icon: 'BookOpen',
    phase: 'phase-1',
    badge: 'Bütüncül Belge',
    command: '/gdd',
    color: 'violet',
    desc: 'Girilen verilerden bütüncül bir GDD taslağı üretir.',
    outputs: [
      'Executive Summary',
      'Core Loop',
      'Mechanics Overview',
      'Worldbuilding',
      'Art/Audio Direction',
      'Technical Scope'
    ]
  },
  {
    id: 'mechanic',
    number: 3,
    name: 'Mechanic Builder',
    shortName: 'Mekanik Tasarımı',
    icon: 'Cog',
    phase: 'phase-2',
    badge: 'Oynanış',
    command: '/mechanic',
    color: 'cyan',
    desc: 'Temel ve ileri mekanikleri detaylandırır.',
    outputs: [
      'Mekanik Adı',
      'Türü (Core / Secondary)',
      'Input (Girdi)',
      'Output / Feedback (Sistem Tepkisi)',
      'Cooldown / Sınırlamalar',
      'Mekanik Etkileşimleri'
    ]
  },
  {
    id: 'dependency',
    number: 4,
    name: 'Mechanic Dependency',
    shortName: 'Bağımlılık Haritası',
    icon: 'GitFork',
    phase: 'phase-2',
    badge: 'Akış Şeması',
    command: '/dependency',
    color: 'cyan',
    desc: 'Mekanikler arası bağımlılıkları çıkarır ve Mermaid şeması üretir.',
    outputs: [
      'Bağlantı Haritası',
      'Bağımlılık Listesi',
      'Mermaid.js Akış Diyagramı (graph TD)'
    ]
  },
  {
    id: 'system',
    number: 5,
    name: 'System Builder',
    shortName: 'Sistem Mimarisi',
    icon: 'Puzzle',
    phase: 'phase-2',
    badge: 'Çekirdek Sistem',
    command: '/system',
    color: 'cyan',
    desc: 'Ana oyun sistemlerini (Combat, Inventory, Progression vb.) kurgular.',
    outputs: [
      'Sistemin Amacı',
      'Mantıksal Kurallar',
      'Veri / UI Gereksinimleri',
      'Alt Bileşenler (Hitbox, Damage Types, Status Effects vb.)'
    ]
  },
  {
    id: 'boss',
    number: 6,
    name: 'Boss Designer',
    shortName: 'Boss Tasarımı',
    icon: 'Flame',
    phase: 'phase-2',
    badge: 'Karşılaşma',
    command: '/boss',
    color: 'cyan',
    desc: 'Dengeli ve akılda kalıcı Boss savaşları tasarlar.',
    outputs: [
      'Boss Adı / Konsept',
      'Arena Yapısı',
      'Fazlar (Phases) & Geçiş Koşulları',
      'Saldırı Seti (Pattern, Cooldown)',
      'Counter / Telegraf Mekanikleri',
      'Ödüller & Drop Tablosu'
    ]
  },
  {
    id: 'level',
    number: 7,
    name: 'Level Designer',
    shortName: 'Bölüm Tasarımı',
    icon: 'Map',
    phase: 'phase-3',
    badge: 'Bölüm Akışı',
    command: '/level',
    color: 'emerald',
    desc: 'Adım adım bölüm akışı ve pacing oluşturur.',
    outputs: [
      'Bölüm Amacı',
      'Alanlar (Zones / Rooms)',
      'Karşılaşmalar (Encounters)',
      'Checkpoint & Pacing Eğrisi',
      'Gizli Alanlar ve Ödüller'
    ]
  },
  {
    id: 'progression',
    number: 8,
    name: 'Progression Designer',
    shortName: 'İlerleme Eğrisi',
    icon: 'TrendingUp',
    phase: 'phase-3',
    badge: 'Yetenek Ağacı',
    command: '/progression',
    color: 'emerald',
    desc: 'Oyuncunun güçlenme eğrisini kurgular ve Mermaid şeması çıkarır.',
    outputs: [
      'Güçlenme Vektörleri (Level, Skill Tree, Gear)',
      'Early / Mid / Late Game Eğrisi',
      'Kilit Açma Milestoneları',
      'Mermaid.js Akış Şeması'
    ]
  },
  {
    id: 'economy',
    number: 9,
    name: 'Economy Designer',
    shortName: 'Oyun Ekonomisi',
    icon: 'Coins',
    phase: 'phase-3',
    badge: 'Musluk & Havuz',
    command: '/economy',
    color: 'emerald',
    desc: 'Oyun içi kaynak ve para döngüsünü (Economy Loop) tasarlar.',
    outputs: [
      'Para Birimleri ve Kaynaklar',
      'Kaynak Muslukları (Sinks) ve Havuzları (Sources)',
      'Fiyatlandırma / Enflasyon Dengesi',
      'Crafting / Takas Akışı'
    ]
  },
  {
    id: 'objective',
    number: 10,
    name: 'Objective Generator',
    shortName: 'Görev Tasarımı',
    icon: 'Target',
    phase: 'phase-3',
    badge: 'Görev Sistemi',
    command: '/objective',
    color: 'emerald',
    desc: 'Dinamik ve kurgusal görevler üretir.',
    outputs: [
      'Görev Adı ve Türü',
      'Verici / Başlangıç Şartı',
      'Ana ve İkincil Hedefler',
      'Ödüller',
      'Başarısızlık Koşulları'
    ]
  },
  {
    id: 'balance',
    number: 11,
    name: 'Balance Sheet',
    shortName: 'Dengeleme Tablosu',
    icon: 'TestTube2',
    phase: 'phase-4',
    badge: 'Matematik & DPS',
    command: '/balance',
    color: 'amber',
    desc: 'Oyun içi değerleri sayısal olarak dengeler.',
    outputs: [
      'HP, Damage, DPS',
      'Cooldown & Resource Costs',
      'XP Gereksinimi & Loot Miktarları',
      'Düzenlenebilir Markdown & CSV Tablosu'
    ]
  },
  {
    id: 'consistency',
    number: 12,
    name: 'Consistency Checker',
    shortName: 'Tutarlılık Denetimi',
    icon: 'CheckCircle2',
    phase: 'phase-4',
    badge: 'İç Mantık QA',
    command: '/consistency',
    color: 'amber',
    desc: 'Dokümandaki iç mantık çelişkilerini ve kural çatışmalarını tespit eder.',
    outputs: [
      'Mekanik Çelişkileri',
      'Terminoloji Uyumsuzlukları',
      'Tematik Sapmalar',
      'Düzeltme Önerileri Listesi'
    ]
  },
  {
    id: 'missing',
    number: 13,
    name: 'Missing Design Detector',
    shortName: 'Tasarım Boşlukları',
    icon: 'AlertTriangle',
    phase: 'phase-4',
    badge: 'Risk Analizi',
    command: '/missing',
    color: 'amber',
    desc: 'GDD\'deki eksik veya unutulmuş tasarım boşluklarını bulur.',
    outputs: [
      'Eksik Alan',
      'Yaratabileceği Problem',
      'Çözüm / Ekleme Önerisi'
    ]
  },
  {
    id: 'critic',
    number: 14,
    name: 'Design Critic',
    shortName: 'Tasarım Eleştirmeni',
    icon: 'MessageSquareCheck',
    phase: 'phase-4',
    badge: 'Fun Factor',
    command: '/critic',
    color: 'amber',
    desc: 'Mekanik ve sistemleri eleştirel gözle değerlendirir.',
    outputs: [
      'Fun Factor (Eğlence Değeri)',
      'Frustrasyon / Sıkıcılık Riski',
      'Öğrenme Eğrisi / Karmaşıklık',
      'Alternatif İyileştirme Önerileri'
    ]
  },
  {
    id: 'tasks',
    number: 15,
    name: 'Task Generator',
    shortName: 'Sprint Görevleri',
    icon: 'ClipboardList',
    phase: 'phase-5',
    badge: 'Jira / Kanban',
    command: '/tasks',
    color: 'rose',
    desc: 'Tasarımları geliştirme ekibi için iş görevlerine (Jira/Trello Tickets) dönüştürür.',
    outputs: [
      'Programming, Art, Audio, Level/System Design Kategorileri',
      'Öncelik Seviyesi (P0 - P3)',
      'Özet Tanım',
      'Kabul Kriterleri (Acceptance Criteria)'
    ]
  },
  {
    id: 'export',
    number: 16,
    name: 'Export Studio',
    shortName: 'Dışa Aktarım',
    icon: 'Download',
    phase: 'phase-5',
    badge: 'MD / JSON / HTML',
    command: '/export',
    color: 'rose',
    desc: 'Tüm dokümanı istenen formata dönüştürür (Markdown, JSON, HTML, PDF-ready).',
    outputs: [
      'Temiz Markdown Formatı',
      'Düzenli JSON Şeması',
      'HTML Çıktısı & Baskı Önizleme',
      'Tek Tıkla Panoya Kopyalama'
    ]
  },
  {
    id: 'version',
    number: 17,
    name: 'Version History',
    shortName: 'Sürüm Geçmişi',
    icon: 'History',
    phase: 'phase-5',
    badge: 'Changelog',
    command: '/version',
    color: 'rose',
    desc: 'Yapılan değişiklikleri takip edip Changelog oluşturur.',
    outputs: [
      'Versiyon Numarası (SemVer)',
      'Tarih',
      'Eklenenler (Added)',
      'Değiştirilenler (Changed)',
      'Kaldırılanlar (Deprecated)',
      'Düzeltilenler (Fixed)'
    ]
  },
  {
    id: 'search',
    number: 18,
    name: 'Search & Knowledge',
    shortName: 'Global Arama',
    icon: 'Search',
    phase: 'phase-5',
    badge: 'Katalog & İndeks',
    command: '/search',
    color: 'rose',
    desc: 'Doküman içinde terim, mekanik veya sistem araması yapar.',
    outputs: [
      'İlgili Bölümler',
      'Geçtiği Mekanikler',
      'İlişkili Terimler Listesi',
      'Hızlı Zıplama Bağlantıları'
    ]
  }
];
