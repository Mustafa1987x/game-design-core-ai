// Complete sample projects with data pre-populated across all 18 modules

export const SAMPLE_PROJECTS = [
  {
    id: 'chrono-soul',
    name: 'Project Chrono-Soul: Neon Abyss',
    subtitle: 'Cyberpunk Zaman Bükücü Roguelite Soulslike',
    version: '1.2.0',
    lastModified: '2026-09-29',
    
    // Module 1: Game Concept Builder
    concept: {
      title: 'Project Chrono-Soul: Neon Abyss',
      slogan: 'Zamanı bük, hatalarını sil, faturayı canınla öde.',
      genre: 'Action RPG / Roguelite / Soulslike',
      subgenres: 'Zaman Manipülasyonu, Cyber-Dystopia, Hack & Slash',
      camera: '3rd Person Over-The-Shoulder (Omuz Üstü Dinamik)',
      visualStyle: 'Karanlık Neon-Noir, Yağmurlu Cyberpunk, Glitch Art & Partikül Efektleri (Unreal Engine 5 Stil)',
      platforms: 'PC (Steam), PlayStation 5, Xbox Series X/S',
      bartleType: 'Achiever (%45) & Killer (%35) - Yüksek yetenek tavanı, zorlu boss dövüşleri ve kusursuz zamanlama arayan rekabetçi oyuncular.',
      themes: 'Transhümanizm, Zaman Paradoksları, Kurumsal Sömürü, Kader & Özgür İrade',
      references: 'Sekiro: Shadows Die Twice (Parry hissiyatı), Hades (Roguelite döngüsü & diyalog), Katana Zero (Zaman geri sarma mekaniği)',
      usp: 'Chrono-Echo Sistemi: Oyuncu son 4 saniyesini geriye sararak kendi geçmiş hayaletiyle eşzamanlı ikili kombolar (Dual-Timeline Execute) gerçekleştirebilir.'
    },

    // Module 2: GDD Generator
    gdd: {
      executiveSummary: `Chrono-Soul, distopik bir megakent olan Neo-Kyoto'nun yer altı katmanlarında geçen yüksek tempolu bir aksiyon-RPG'dir. Oyuncu, zaman çekirdeği implant edilmiş eski bir kurumsal suikastçı olan "Kael"i kontrol eder. Ölüm bir son değil; zaman döngüsünün yeni bir permütasyonudur.`,
      coreLoop: `1. Hazırlık & Hub (Siber Cerrahi & Silah Kalibrasyonu) -> 2. İniş & Keşif (Prosedürel Yeraltı Katları) -> 3. Taktiksel Savaş & Zaman Yönetimi -> 4. Boss Karşılaşması & Krono-Çekirdek Hasatı -> 5. Kalıcı Yükseltmeler & Ölüm Döngüsü`,
      mechanicsOverview: `Chrono-Parry ile düşman saldırılarını yavaşlatma, Chrono-Rewind ile ölümcül hataları geri sarma, Overdrive modunda nano-bıçak komboları ve Entropi Yönetimi (zaman büküldükçe ortam stabilitesinin bozulması).`,
      worldbuilding: `Megakent "Aethelgard 9", gökyüzünü delen elit kuleler ile zehirli gazların ve sibernetik artıkların biriktiği "Sub-Abyss" seviyesine bölünmüştür. Zaman, kurumsal para birimi olarak alınıp satılmaktadır.`,
      artAudioDirection: `Görsel: Synthwave neon ışıkları ile kirli endüstriyel pas dokularının kontrastı; Audio: Ağır analog baslar, distorsiyonlu saksafon melodileri ve dinamik vuruş odaklı elektro-tekno savaş müzikleri.`,
      technicalScope: `Target 60+ FPS, PC & Konsollar, Çift Timeline Deterministic Fizik Motoru Simülasyonu, Modüler VFX Glitch Pipeline.`
    },

    // Module 3: Mechanic Builder
    mechanics: [
      {
        id: 'mech-1',
        name: 'Chrono-Parry (Zaman Karşılama)',
        type: 'Core',
        input: 'LB / L1 veya Sağ Tık (Saldırı temasından 120ms önce)',
        output: 'Zaman 0.4 saniye boyunca %80 yavaşlar; düşmanın Denge Barı (Stagger) %35 kırılır; Kael anında "Counter-Flash" vuruş hakkı kazanır; ekranda mor-mavi şok dalgası ve tok metalik ses efekti çalar.',
        cooldown: 'Cooldown yok, ancak kaçırılırsa 350ms toparlanma açığı (Recovery frames) ve %25 daha fazla hasar alma cezası.',
        interactions: 'Başarılı Chrono-Parry, Chrono-Gauge göstergesine +25 Chrono Puanı doldurur ve Overdrive modunun süresini uzatır.'
      },
      {
        id: 'mech-2',
        name: 'Temporal Rewind (Krono-Geri Sarım)',
        type: 'Core',
        input: 'Hold RB + B / Sağ Tampon + Daire (Klavye: Shift + R)',
        output: 'Kael son 3 saniyede aldığı hasarı ve konumunu geri alır. Eski konumunda bir "Krono-Yankı" (Chrono-Echo) bırakır.',
        cooldown: '18 saniye bekleme süresi veya 2 adet Chrono-Cell tüketimi.',
        interactions: 'Oluşan Krono-Yankı, son yapılan saldırı setini 2 saniye boyunca tekrarlar ve Boss aggro\'sunu çeker.'
      },
      {
        id: 'mech-3',
        name: 'Entropy Surge (Aşırı Yükleme)',
        type: 'Secondary',
        input: 'L2 + R2 (Eşzamanlı Tetikleyiciler) - Chrono Bar %100 iken',
        output: '8 saniye boyunca saldırı hızı %40 artar, tüm bıçak vuruşları plazma dalgaları fırlatır, gelen hasar %50 absorbe edilir.',
        cooldown: 'Sona erdiğinde 3 saniyelik "Cooling Exhaust" evresi (Hareket hızı -%20).',
        interactions: 'Bu mod aktifken yapılan Chrono-Parry düşman mermilerini saptırarak doğrudan fırlatana geri gönderir.'
      }
    ],

    // Module 4: Mechanic Dependency
    dependency: {
      mapSummary: 'Chrono-Soul döngüsü, Chrono-Gauge enerjisi etrafında birbirine kenetlenmiş 5 çekirdek mekanikten oluşur.',
      dependencyList: [
        'Chrono-Parry -> Chrono-Gauge üretir',
        'Chrono-Gauge -> Temporal Rewind ve Entropy Surge yeteneklerini besler',
        'Temporal Rewind -> Chrono-Echo yaratır',
        'Chrono-Echo -> Boss Stagger ve Çift Kombo çarpanını tetikler',
        'Entropy Surge -> Chrono-Parry\'nin mermi saptırma özelliğini aktive eder'
      ],
      mermaid: `graph TD
    A[Saldırı Savuşturma: Chrono-Parry] -->|Enerji Üretimi| B[Chrono-Gauge Kaynağı]
    B -->|Tüketim: 50 Puan| C[Temporal Rewind: Geri Sarma]
    B -->|Tüketim: 100 Puan| D[Entropy Surge: Overdrive]
    C -->|Geri Sarım Sonucu| E[Chrono-Echo: Hayalet Beden]
    E -->|Kombine Hasar| F[Boss Denge Kırılması: Stagger]
    D -->|Modifiye Eder| A
    F -->|Kritik Bitiriş| G[Chrono-Execute & Loot]`
    },

    // Module 5: System Builder
    systems: [
      {
        id: 'sys-1',
        name: 'Stagger & Denge Kırma Sistemi (Combat Core)',
        purpose: 'Düşmanların yalnızca can puanını tüketmek yerine, ritmik savuşturmalarla duruşlarını kırarak anlık yüksek hasarlı infazlara imkan tanımak.',
        rules: '1. Her düşmanın HP altında "Posture/Denge Barı" bulunur. 2. Parry, normal vuruşlardan 3 kat daha fazla denge hasarı verir. 3. Denge barı dolunca düşman 3 saniye savunmasız kalır. 4. Pasif kalınırsa denge barı saniyede %10 oranında sıfırlanır.',
        requirements: 'HUD üzerinde Denge Barı göstergesi, kilitlenme (Lock-on) retikülü, ses frekansı modülasyonu, 120fps hitbox senkronizasyonu.',
        subcomponents: 'Hitbox / Hurtbox matrisi, Blok Açıları (180 derece ön koni), Poise Hyperarmor zırh durumu, Finisher animasyon blend-tree.'
      },
      {
        id: 'sys-2',
        name: 'Siber-Cerrahi Envanter & Çip Slotlama Sistemi',
        purpose: 'Karakterin yetenek ve stat dağılımını organ ve sibernetik çipler üzerinden modüler olarak değiştirebilmesini sağlamak.',
        rules: '1. Maksimum 6 Bilişsel Slot (Neural Slots) ve 3 Biyo-Çekirdek. 2. Çipler bellek (RAM) maliyetine sahiptir; aşılırsa karaktere "Overheat" debuff uygulanır.',
        requirements: 'Grid tabanlı envanter UI, RAM kapasite göstergesi, sürükle-bırak donanım ekranı, 3D hologram modelleme önizlemesi.',
        subcomponents: 'Soket tipi denetleyicisi, Set bonusu hesaplayıcı, Aşırı Isınma termal simülasyonu.'
      }
    ],

    // Module 6: Boss Designer
    bosses: [
      {
        id: 'boss-1',
        name: 'Krom-Cellat: Valkyrie-09 (Klon Matriarkı)',
        concept: 'Eski nesil askeri sibernetik zırha ve çift termal katanaya sahip, teleport yeteneğine sahip acımasız bir kurumsal avcı.',
        arena: '40x40 metre dairesel neon helipad platformu. Kenarlar uçuruma bakar; yağmur ve fırtına rüzgarı periyodik olarak görüşü kısıtlar.',
        phases: [
          {
            phaseNum: 'Faz 1 (%100 - %65 HP)',
            description: 'Klasik kılıç darbeleri, 3\'lü kombo saldırısı ve yer hizasında şok dalgası fırlatma.',
            transition: 'HP %65 altına düştüğünde göğe sıçrar, helipadı roket yaylımıyla yakar ve kanat modüllerini açar.'
          },
          {
            phaseNum: 'Faz 2 (%65 - %25 HP)',
            description: 'Uçuş saldırıları, termal lazer ışınları ve arena zemininde aktifleşen elektrikli ızgaralar.',
            transition: 'HP %25 kaldığında kaskını kırar, zaman çekirdeğini aşırı yükler ve kendi gölge kopyasını sahaya sürer.'
          },
          {
            phaseNum: 'Faz 3 (%25 - %0 HP - Berserk)',
            description: 'Oyuncunun Chrono-Rewind hareketlerini taklit ederek kendi sağlığını geri sarma denemeleri yapar; ışık hızında kombolar uygular.',
            transition: 'Ölüm anında Chrono-Execution QTE ekranı tetiklenir.'
          }
        ],
        attackSet: [
          { name: 'Hyper-Slash Flurry', pattern: '3 yatay kesiş + 1 dikey zıplama darbesi', cooldown: '6 saniye', telegraph: 'Gözlerinde kırmızı parlama ve 0.5s kılıç kınından çekilme sesi' },
          { name: 'Plasma Rain', pattern: 'Gökyüzünden 8 adet hedef güdümlü plazma füzesi', cooldown: '14 saniye', telegraph: 'Zeminde 1.2s önceden beliren kırmızı hedef halkaları' },
          { name: 'Chrono-Mirage Dash', pattern: 'Anlık teleport olup oyuncunun arkasından sırt vuruşu', cooldown: '9 saniye', telegraph: 'Arka planda seste tiz faz kayması ve havadaki mavi partikül izi' }
        ],
        counterMechanics: 'Hyper-Slash\'in 3. vuruşu kusursuz Chrono-Parry ile karşılanırsa boss 2.5 saniyeliğine afallar. Teleport olduğu anda Temporal Rewind kullanılırsa Valkyrie şaşırır ve sırtı açıkta kalır.',
        rewards: 'Valkyrie Overdrive Çekirdeği (Kalıcı çift zıplama & hava saldırısı açar), 3500 Chrono-Nanite, Efsanevi "Muramasa-2099" Katanası.'
      }
    ],

    // Module 7: Level Designer
    levels: [
      {
        id: 'lvl-1',
        name: 'Sector 04: Karartılmış Şebeke (Neon Slums)',
        purpose: 'Oyuncuya Chrono-Parry ve dikey platform dinamiklerini öğretirken ilk miniboss ile refleksleri test etmek.',
        zones: [
          { zoneName: 'Bölge A: Yağmurlu Arka Sokaklar', type: 'Giriş & Pacing Düşük', desc: 'Temel hareket eğitimi, 2 hafif droid devriyesi, kırılabilir neon reklam panoları.' },
          { zoneName: 'Bölge B: Hurdalık İşleme Tesisi', type: 'Dikey Savaş & Tuzaklar', desc: 'Pres makineleri, hareketli vinçler, lazer bariyerler ve 4\'lü pusu grubu.' },
          { zoneName: 'Bölge C: Metro İstasyonu Platformu', type: 'Miniboss & Checkpoint', desc: 'Radyoaktif atık havuzunun ortasında geniş istasyon platformu; Ağır Zırhlı Siber-Muhafız.' }
        ],
        encounters: 'Dalga 1: 3 x Melee Droid (Öğrenme) -> Dalga 2: 2 x Uzak Mesafe Sniper + 1 x Kalkanlı Droid (Konumlandırma Zorunluluğu) -> Miniboss: Siber-Muhafız.',
        pacingCurve: 'Gevşeme (Keşif) -> Yükseliş (Hurdalık gerilimi) -> Zirve (Miniboss çatışması) -> Rahatlama (Güvenli sığınak & hub asansörü).',
        secrets: 'Hurda vinç kabininin arkasında kırılabilir havalandırma kapağı; içinde "Zaman Genişletici RAM Çipi +1" ve lore ses kaydı gizlidir.'
      }
    ],

    // Module 8: Progression Designer
    progression: {
      vectors: [
        'Karakter Seviyesi & Biyo-Metrik Statlar (Sağlık, Enerji, Reflex)',
        'Sibernetik Nöral Ağaç (Chrono, Assasination, Cyber-Hacking dalları)',
        'Silah Modifikasyonları & Plazma Çekirdek Seviyesi (Tier 1 -> Tier 5)'
      ],
      earlyGame: '1-10 Saat: Temel parry zamanlamasını öğrenme, ilk 3 silah tipi açılımı, 1 adet yedek Chrono-Cell edinimi.',
      midGame: '10-25 Saat: Dual-Timeline komboları, karmaşık boss saldırı setlerini çözme, 6 slotlu çip kombinasyonları ile build oluşturma.',
      lateGame: '25-45+ Saat: Kusursuz döngü optimizasyonu, "Abyss Hardcore" modifikatörleri, NG+ saf boss rush mücadeleleri.',
      milestones: [
        'Milestone 1: İlk Boss İnfazı -> Chrono-Dash kilidi açılır',
        'Milestone 2: Yeraltı Metro Şebekesi -> Çip Üretim Tezgahı açılır',
        'Milestone 3: Valkyrie-09 Yenilgisi -> Çift Timeline Execute kilidi açılır'
      ],
      mermaid: `graph LR
    subgraph Early Game
      A[Seviye 1: Çaylak] -->|1000 XP| B[Chrono-Dash Kilidi]
      B --> C[Temel Parry Ustalığı]
    end
    subgraph Mid Game
      C -->|Valkyrie Yenilgisi| D[Dual-Timeline Execute]
      D --> E[Siber-Cerrahi Tier 3]
      E --> F[Elementel Nano-Bıçaklar]
    end
    subgraph Late Game
      F -->|Abyss Çekirdeği| G[Sonsuz Zaman Paradoksu Modu]
      G --> H[Endgame Build Min-Maxing]
    end`
    },

    // Module 9: Economy Designer
    economy: {
      currencies: [
        { name: 'Chrono-Nanites', type: 'Standart Para Birimi', desc: 'Düşmanlardan düşer, yükseltmelerde ve dükkan alışverişinde kullanılır.' },
        { name: 'Entropy Cores', type: 'Nadir Boss Kaynağı', desc: 'Boss ve Miniboss infazlarından elde edilen kalıcı meta-progression cevheri.' },
        { name: 'Zaman Hücresi (Chrono-Cell)', type: 'Taktiksel Sarf Malzemesi', desc: 'Savaş anında Rewind kullanımını şarj eden tüketilebilir batarya.' }
      ],
      sources: 'Düşman öldürme (+15-45 Nanite), Gizli sandıklar (+200 Nanite), Hurda satışı, Kusursuz parry bonusu (+%20 XP).',
      sinks: 'Silah bileme & tamir masrafları, Siber çip montaj harçları, Öldükten sonra dirilme vergi kesintisi (%30 kayıp), Dükkandan sağlık kiti alımı.',
      balanceStrategy: 'Oyun ortasında hiper-enflasyonu önlemek için her silah seviyesi üstel katsayıyla (x1.65) artar; ölüm anında toplanmamış naniteler 1 şansla düşülen yerde kalır.',
      craftingFlow: 'Ham Titanyum + 2x Nanite Çipi -> Plazma Kaplama Katana (+%15 Elektrik Hasarı).'
    },

    // Module 10: Objective Generator
    objectives: [
      {
        id: 'obj-1',
        title: 'Protokol Sıfır: Kırık Çekirdeğin Peşinde',
        type: 'Ana Senaryo Görevi (Main Quest)',
        giver: 'Dr. Aris Thorne (Eski Baş Cerrah)',
        startCondition: 'Sector 04 Metro İstasyonu aktifleştiğinde otomatik tetiklenir.',
        primaryObjectives: [
          'Sub-Level 3\'teki jeneratör odasına sız',
          'Valkyrie-09\'un güvenlik devriyesini aş',
          'Kuantum Zaman Çekirdeğini jeneratörden sök'
        ],
        secondaryObjectives: [
          'Tesis alarmını hiç çaldırmadan jeneratöre ulaş (Gizlilik Bonusu)',
          'Tutsak tutulan 2 mühendisi kurtar'
        ],
        rewards: '5,000 Chrono-Nanite, 2x Entropy Core, "Gölge Adımı" Çipi, Dr. Thorne ile kalıcı müttefiklik.',
        failureConditions: 'Zaman çekirdeğinin aşırı yüklenerek patlaması (10 dakikalık geri sayım tükenirse).'
      }
    ],

    // Module 11: Balance Sheet
    balanceSheet: [
      { id: 'bal-1', entity: 'Kael (Oyuncu - Başlangıç)', category: 'Player', level: 1, hp: 500, damage: 65, attackSpeed: 1.4, dps: 91, cooldown: 0, cost: 0, xp: 0, dropRate: 0 },
      { id: 'bal-2', entity: 'Melee Devriye Droidi', category: 'Enemy', level: 1, hp: 180, damage: 45, attackSpeed: 0.8, dps: 36, cooldown: 1.25, cost: 0, xp: 45, dropRate: 85 },
      { id: 'bal-3', entity: 'Siber-Muhafız (Miniboss)', category: 'Miniboss', level: 3, hp: 1650, damage: 140, attackSpeed: 0.6, dps: 84, cooldown: 2.5, cost: 0, xp: 450, dropRate: 100 },
      { id: 'bal-4', entity: 'Valkyrie-09 (Boss)', category: 'Boss', level: 5, hp: 5800, damage: 210, attackSpeed: 1.8, dps: 378, cooldown: 1.0, cost: 0, xp: 2500, dropRate: 100 },
      { id: 'bal-5', entity: 'Termal Katana Mk-I', category: 'Weapon', level: 1, hp: 0, damage: 85, attackSpeed: 1.6, dps: 136, cooldown: 0, cost: 250, xp: 0, dropRate: 0 },
      { id: 'bal-6', entity: 'Muramasa-2099 (Efsanevi)', category: 'Weapon', level: 5, hp: 0, damage: 240, attackSpeed: 2.1, dps: 504, cooldown: 0, cost: 4500, xp: 0, dropRate: 15 }
    ],

    // Module 12: Consistency Checker
    consistency: {
      status: 'Passed with Warnings',
      score: 92,
      conflicts: [
        {
          id: 'conf-1',
          type: 'Mekanik Çelişkisi',
          severity: 'Orta',
          detail: 'Temporal Rewind kullanılırken oyuncunun aldığı hasar geri alınıyor fakat harcanan mermi/stamina durumu belirsiz.',
          solution: 'Rewind anında hem sağlık hem de harcanan stamina 3 saniye önceki değerine sabitlenmeli, fakat tüketilen mühimmat iade edilmemeli (sömürüyü engellemek için).'
        },
        {
          id: 'conf-2',
          type: 'Terminoloji Uyumsuzluğu',
          severity: 'Düşük',
          detail: 'Modül 1\'de "Chrono-Gauge" denirken Modül 9\'da "Zaman Hücresi" ve "Nanite" ifadeleri birbirinin yerine kullanılmış.',
          solution: 'Taktiksel anlık enerji için "Chrono-Gauge", envanter harcaması için "Chrono-Nanite" standartlaştırıldı.'
        }
      ],
      thematicDrift: 'Hiçbir tematik sapma saptanmadı; distopik cyberpunk ve zaman paradoksu atmosferi tüm modüllerde korunmuş.'
    },

    // Module 13: Missing Design Detector
    missingDesign: [
      {
        id: 'gap-1',
        area: 'Ağ Bağlantısı & Bulut Kayıt (Save State Sync)',
        problem: 'Zaman geri sarma mekaniği çok sayıda fiziksel nesne durumunu bellekte tutuyor. Oyun aniden çökerse veya kaydedilirse save-corruption riski yüksek.',
        solution: 'Her checkpoint noktasında "Deterministic Snapshot" kaydedilmeli; dinamik replay buffer\'ı yalnızca RAM\'de tutulup oda geçişlerinde temizlenmeli.'
      },
      {
        id: 'gap-2',
        area: 'Erişilebilirlik (Accessibility) & Renk Körü Modu',
        problem: 'Parry telegraf ışıkları ağırlıklı olarak kırmızı ve camgöbeği maviye dayanıyor. Protanopi/Deuteranopi olan oyuncular savuşturma penceresini kaçırabilir.',
        solution: 'Işık göstergelerine ek olarak düşman silahının üzerinde net bir parıltı ikonu (Görsel Glif) ve gamepad haptik titreşimi eklenmeli.'
      }
    ],

    // Module 14: Design Critic
    critic: {
      funFactor: '9.4 / 10 - Kendi geçmiş hayaletinle birlikte boss\'a çift kombo indirme hissi (Dual-Timeline Execute) son derece tatmin edici ve akılda kalıcı bir güç fantezisi sunuyor.',
      frustrationRisk: 'Yüksek Öğrenme Eğrisi Riski: 120ms parry penceresi casual oyuncuları ilk 30 dakikada bunaltabilir. Hata payı başlangıçta cezalandırıcı.',
      learningCurve: 'Başlangıçta dik, ancak ilk miniboss yenildikten sonra kas hafızası oturduğunda oyuncu flow state\'e ulaşıyor.',
      recommendations: [
        'Ayarlar menüsüne "Esnek Savuşturma Penceresi" (120ms -> 180ms) opsiyonel erişilebilirlik ayarı ekleyin.',
        'Chrono-Echo hayaletinin vuruş sesini Kael\'inkinden farklı bir tonda (yankılı siber tını) verin ki oyuncu kimin vurduğunu net anlasın.'
      ]
    },

    // Module 15: Task Generator (Jira / Trello Tickets)
    tasks: [
      {
        id: 'PROG-101',
        category: 'Programming',
        title: 'Chrono-Parry 120ms Hitbox & Slomo Algoritması',
        priority: 'P0 - Blocker',
        status: 'In Progress',
        assignee: 'Lead Gameplay Engineer',
        acceptanceCriteria: [
          'Girdi temasından 120ms önce basıldığında parry event tetiklenmeli',
          'Global time-scale 0.4s boyunca %80 düşmeli, oyuncu %100 hızda hareket edebilmeli',
          'Başarılı parryde Chrono-Gauge +25 artmalı ve konsola log basılmalı'
        ]
      },
      {
        id: 'PROG-102',
        category: 'Programming',
        title: 'Deterministic Ring Buffer ile 4 Saniye Pozisyon Kaydı',
        priority: 'P0 - Blocker',
        status: 'To Do',
        assignee: 'Core Engine Dev',
        acceptanceCriteria: [
          'Her 16ms\'de bir oyuncunun Transform ve AnimState verisi ring-buffer\'a yazılmalı',
          'Rewind basıldığında bellek sızıntısı olmadan 3 saniye geriye smooth interp uygulanmalı'
        ]
      },
      {
        id: 'ART-201',
        category: 'Art',
        title: 'Valkyrie-09 Boss Konsept Çizimi & 3D Model',
        priority: 'P1 - High',
        status: 'To Do',
        assignee: 'Lead 3D Character Artist',
        acceptanceCriteria: [
          'Kırılabilir kask ve çift termal katana varyantları modellenmeli',
          'Maksimum 65k poligon limiti, 4K PBR doku seti hazırlanmalı',
          'UE5 Nanite ve Lumen uyumlu materyaller test edilmeli'
        ]
      },
      {
        id: 'AUDIO-301',
        category: 'Audio',
        title: 'Chrono-Parry & Time-Dilation SFX Tasarımı',
        priority: 'P1 - High',
        status: 'Done',
        assignee: 'Senior Sound Designer',
        acceptanceCriteria: [
          'Tok metalik karşılama darbesi (80Hz sub-bass transient)',
          'Zaman yavaşlarken sesleri boğan dinamik low-pass filtre parametresi (Wwise)',
          '3 farklı varyasyon üretilip ses kütüphanesine eklenmeli'
        ]
      },
      {
        id: 'DESIGN-401',
        category: 'Level/System Design',
        title: 'Sector 04 Dikey Platform & Düşman Devriye Graybox',
        priority: 'P2 - Medium',
        status: 'In Progress',
        assignee: 'Senior Level Designer',
        acceptanceCriteria: [
          'Beyaz kutu (greybox) ile 15 dakikalık oynanış akışı çıkarılmalı',
          '1 adet gizli rota ve 1 adet miniboss arenası yerleştirilmeli',
          'Metrik testlerinde zıplama mesafeleri doğrulanmalı'
        ]
      }
    ],

    // Module 16: Export (Presets metadata)
    exportSettings: {
      defaultFormat: 'markdown',
      includeMermaid: true,
      includeTasks: true,
      includeBalanceSheet: true
    },

    // Module 17: Version History
    versionHistory: [
      {
        version: 'v1.2.0',
        date: '2026-09-29',
        author: 'Game Design Core AI',
        added: ['Dual-Timeline Execute mekaniği eklendi', 'Valkyrie-09 Faz 3 Berserk deseni tasarlandı', 'Jira Sprint görevleri oluşturuldu'],
        changed: ['Chrono-Parry penceresi 150ms\'den 120ms\'ye düşürüldü', 'Boss can havuzu %15 artırıldı'],
        deprecated: ['Eski tek yönlü kalkan savuşturma mekaniği kaldırıldı'],
        fixed: ['Rewind anında oyuncunun harita dışına düşme kural çelişkisi giderildi']
      },
      {
        version: 'v1.0.0',
        date: '2026-09-20',
        author: 'Lead Architect',
        added: ['İlk konsept belgesi ve Core Loop onaylandı', 'Sector 04 Bölüm akışı kurgulandı'],
        changed: ['Görsel stil piksel artten 3D Neon-Noir tarzına evrildi'],
        deprecated: [],
        fixed: []
      }
    ]
  },
  {
    id: 'starlight-grove',
    name: 'Starlight Grove: Spirit Alchemy',
    subtitle: 'Cozy Doğaüstü Çiftçilik & Ruh Simyası Simülasyonu',
    version: '0.8.0',
    lastModified: '2026-09-28',
    concept: {
      title: 'Starlight Grove: Spirit Alchemy',
      slogan: 'Toprağı dinle, yıldız ruhlarını besle, kadim koruyu iyileştir.',
      genre: 'Cozy Farming Sim / Life Sim / Crafting RPG',
      subgenres: 'Simya, Keşif, Ruh Yetiştiriciliği, Rahatlatıcı Hikaye',
      camera: 'İzometrik 2.5D Stilize El Çizimi',
      platforms: 'PC, Nintendo Switch, iOS / iPadOS',
      bartleType: 'Explorer (%50) & Socializer (%35) - Rahatlatıcı döngüler, keşif ve sıcak NPC ilişkileri arayan oyuncular.',
      themes: 'Doğa ile Uyum, Ruhani Miras, Topluluk Dayanışması, Yavaş Yaşam',
      references: 'Stardew Valley, Spiritfarer, Atelier Ryza',
      usp: 'Astral Bitki Melezleme: Gece gökyüzündeki takımyıldızlara göre ekilen bitkiler gündüzleri sevimli minik ruhlara dönüşür ve köy işlerinde oyuncuya yardım eder.'
    },
    gdd: {
      executiveSummary: 'Büyükbabanızdan miras kalan gizemli bir orman vadisinde geçen, yıldız ışığıyla beslenen bitkiler yetiştirip kasaba halkının yaralarını şifalı simya çaylarıyla sardığınız huzurlu bir yaşam simülasyonu.',
      coreLoop: '1. Sabah Sulama & Ruh Bakımı -> 2. Orman Keşfi & Yabani Ot Toplayıcılığı -> 3. Kazanda Simya İksirleri Kaynatma -> 4. Kasabalılarla Sohbet & Sipariş Teslimatı -> 5. Gece Yıldız Gözlemi & Ritüeller',
      mechanicsOverview: 'Ruh fısıltısı ile bitki hızlandırma, simya kazanında sıcaklık yönetimi, kasaba pazarında tezgah işletme.',
      worldbuilding: 'Sonsuz Alacakaranlık Korusu, bin yıllık meşe ağaçları ve parıldayan mantar nehirleriyle dolu masalsı bir eko-sistem.',
      artAudioDirection: 'Studio Ghibli esintili pastel suluboya paleti, akustik gitar, arp ve yağmur sesleriyle zenginleştirilmiş lo-fi piyano parçaları.',
      technicalScope: 'Unity Engine, Düşük sistem gereksinimi, Dokunmatik ekran ve kontrolcü optimizasyonu.'
    },
    mechanics: [
      {
        id: 'mech-sg-1',
        name: 'Constellation Seeding (Yıldız Ekimi)',
        type: 'Core',
        input: 'Karekök Seçim Çarkı + Sol Tık / Buton A',
        output: 'Toprağa ekilen tohum gece takımyıldız ışığıyla rezonansa girer ve parıldayan çiçek açar.',
        cooldown: 'Oyun içi gün başına 1 ekim evresi',
        interactions: 'Açan çiçekten çıkan "Lumi" ruhu, ertesi gün 10 adet ekinin otomatik sulanmasını üstlenir.'
      }
    ],
    dependency: {
      mapSummary: 'Starlight Grove ekonomisi, tohum ekiminden iksir üretimine uzanan huzurlu bir besleme halkasıdır.',
      dependencyList: ['Yıldız Ekimi -> Ruh Çiçeği Doğurur', 'Ruh Çiçeği -> Simya Kazanını Besler', 'Simya İksiri -> Köylü Mutluluğu & Yeni Tohum Satar'],
      mermaid: `graph TD
    A[Yıldız Tohumu Ekimi] --> B[Ruh Çiçeği Hasatı]
    B --> C[Simya Kazanı Reçetesi]
    C --> D[Şifalı Çay & İksirler]
    D --> E[Köylü İtibar Puanı]
    E --> F[Kadim Orman Kapılarının Açılması]`
    },
    systems: [
      {
        id: 'sys-sg-1',
        name: 'Simya Kazanı & Reçete Kimyası',
        purpose: 'Toplanan bitkileri sıcaklık ve karıştırma hızıyla dengeli iksirlere dönüştürmek.',
        rules: '1. Her bitki bir aroma ve element değeri taşır. 2. Kazanın ateşi çok yükselirse iksir yanar.',
        requirements: 'İnteraktif kazan arayüzü, termometre göstergesi, karıştırma kaşığı fiziği.',
        subcomponents: 'Aroma dengeleyici, Sıcaklık decay fonksiyonu, Yıldız Tozu katalizörü.'
      }
    ],
    bosses: [],
    levels: [
      {
        id: 'lvl-sg-1',
        name: 'Whispering Glade (Fısıltılı Açıklık)',
        purpose: 'Oyuncunun ilk çiftliğini kurduğu, terk edilmiş bir su değirmeni içeren başlangıç vadisi.',
        zones: [
          { zoneName: 'Eski Çiftlik Evi', type: 'Ev & Dinlenme', desc: 'Yatak, simya tezgahı, şömine ve kütüphane.' },
          { zoneName: 'Yıldız Gölü Kıyısı', type: 'Balıkçılık & Meditasyon', desc: 'Nilüfer çiçekleri ve parlayan su perileri.' }
        ],
        encounters: 'Düşman yok; dost canlısı bilge Kaplumbağa Yaşlısı "Barnaby" ile karşılaşma.',
        pacingCurve: 'Huzurlu, telaşsız, oyuncunun kendi hızını belirlediği dinlendirici döngü.',
        secrets: 'Şelalenin arkasındaki gizli oyukta antik "Ay Tohumu Torbası" bulunur.'
      }
    ],
    progression: {
      vectors: ['Çiftlik Alanı Genişletme', 'Kazan Kapasitesi & Reçete Defteri', 'Köylü Dostluk Seviyesi (1-10 Kalp)'],
      earlyGame: 'Basit havuç ve papatya çayları üretimi, ilk 2 köylüyle tanışma.',
      midGame: 'Ruh yardımcıları otomasyonu, ormanın derinliklerindeki taş köprünün onarımı.',
      lateGame: 'Gökyüzü Tapınağı restorasyonu, tüm koruyu uyandıran Kadim Yıldız Festivali.',
      milestones: ['İlk Ruh Dostu Edinme', 'Değirmen Onarımı', 'Yıldız Festivali'],
      mermaid: `graph LR
    A[Tek Tarla] --> B[Otomasyon Ruhları]
    B --> C[Büyük Sera İnşası]
    C --> D[Uçan Ada Bahçesi]`
    },
    economy: {
      currencies: [
        { name: 'Starlight Shards (Yıldız Parçaları)', type: 'Köy Para Birimi', desc: 'Sipariş teslimatlarından kazanılır.' },
        { name: 'Orman Şükranı (Gratitude)', type: 'Sosyal Prestij', desc: 'Kasabalılara hediye vererek kazanılır, nadir tarifler açar.' }
      ],
      sources: 'İksir satışı, balıkçılık, hasat pazarı.',
      sinks: 'Tohum alımı, marangoz bina yükseltmeleri, festival kıyafetleri.',
      balanceStrategy: 'Stres unsuru barındırmaz; ekinler asla çürümez, oyuncu borçlanamaz.',
      craftingFlow: 'Gümüş Papatya + Yıldız Nektarı = Huzur Çayı'
    },
    objectives: [
      {
        id: 'obj-sg-1',
        title: 'Büyükbabanın Yarım Kalan Çayı',
        type: 'Giriş Görevi',
        giver: 'Muhtar Martha',
        startCondition: 'İlk sabah kapı çalındığında.',
        primaryObjectives: ['3 adet Fısıltı Otu topla', 'Kazanda ilk iksiri demle', 'Martha\'ya teslim et'],
        secondaryObjectives: ['Barnaby\'ye bir fincan ikram et'],
        rewards: 'Demir Sulama Kabı, 150 Yıldız Parçası, Çilek Tohumları.',
        failureConditions: 'Başarısızlık şartı yoktur.'
      }
    ],
    balanceSheet: [
      { id: 'bal-sg-1', entity: 'Fısıltı Otu Tohumu', category: 'Seed', level: 1, hp: 0, damage: 0, attackSpeed: 0, dps: 0, cooldown: 1, cost: 20, xp: 15, dropRate: 100 },
      { id: 'bal-sg-2', entity: 'Huzur İksiri (Küçük)', category: 'Potion', level: 1, hp: 0, damage: 0, attackSpeed: 0, dps: 0, cooldown: 0, cost: 85, xp: 40, dropRate: 100 }
    ],
    consistency: {
      status: 'Clean',
      score: 98,
      conflicts: [],
      thematicDrift: 'Tamamen tutarlı.'
    },
    missingDesign: [
      {
        id: 'gap-sg-1',
        area: 'Kış Mevsimi Ekin Çeşitliliği',
        problem: 'Kış aylarında dışarıda tarım yapılamazsa oyuncu sıkılabilir.',
        solution: 'Buz Kristalleri ve Mağara Yosunları ile kışa özel kapalı sera simyası geliştirilmeli.'
      }
    ],
    critic: {
      funFactor: '8.9 / 10 - Ghibli estetiği ve sıcacık ses atmosferi ile müthiş bir zihinsel kaçış sağlıyor.',
      frustrationRisk: 'Çok Düşük. Sadece envanter doluluğu minik bir pürüz yaratabilir.',
      learningCurve: 'Çok yumuşak ve kucaklayıcı.',
      recommendations: ['Envanter için otomatik düzenleme butonu ekleyin.']
    },
    tasks: [
      {
        id: 'SG-ART-01',
        category: 'Art',
        title: 'Lumi Ruh Karakter Animasyonları (Idle, Süzülme, Sulama)',
        priority: 'P1 - High',
        status: 'In Progress',
        assignee: '2D Animator',
        acceptanceCriteria: ['24fps sevimli parıltı efektleri', 'Su damlası sıçratma tepkisi']
      }
    ],
    exportSettings: { defaultFormat: 'markdown', includeMermaid: true, includeTasks: true, includeBalanceSheet: true },
    versionHistory: [
      {
        version: 'v0.8.0',
        date: '2026-09-28',
        author: 'Lead Producer',
        added: ['Ruh melezleme sistemi eklendi'],
        changed: [],
        deprecated: [],
        fixed: []
      }
    ]
  }
];
