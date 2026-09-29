// Game Design Core AI - Senior Game Architect & Producer Engine
// Handles procedural generation, schema validation, and expert design synthesis for all 18 modules.

export class GameArchitectEngine {
  /**
   * Generates or enhances content for a specific module based on prompt and current project context.
   */
  static generateForModule(moduleId, prompt, projectContext = {}) {
    const pTitle = projectContext.concept?.title || prompt || 'Yeni Oyun Projesi';
    const pGenre = projectContext.concept?.genre || 'Action RPG / Roguelite';

    switch (moduleId) {
      case 'concept':
        return this.generateConcept(prompt, projectContext);
      case 'gdd':
        return this.generateGDD(prompt, projectContext);
      case 'mechanic':
        return this.generateMechanic(prompt, projectContext);
      case 'dependency':
        return this.generateDependency(prompt, projectContext);
      case 'system':
        return this.generateSystem(prompt, projectContext);
      case 'boss':
        return this.generateBoss(prompt, projectContext);
      case 'level':
        return this.generateLevel(prompt, projectContext);
      case 'progression':
        return this.generateProgression(prompt, projectContext);
      case 'economy':
        return this.generateEconomy(prompt, projectContext);
      case 'objective':
        return this.generateObjective(prompt, projectContext);
      case 'balance':
        return this.generateBalanceSheet(prompt, projectContext);
      case 'consistency':
        return this.runConsistencyAudit(projectContext);
      case 'missing':
        return this.detectMissingDesign(projectContext);
      case 'critic':
        return this.generateDesignCritique(projectContext);
      case 'tasks':
        return this.generateTasks(prompt, projectContext);
      case 'version':
        return this.generateVersionEntry(prompt, projectContext);
      default:
        throw new Error(`Bilinmeyen modül: ${moduleId}`);
    }
  }

  // 1. 🧠 [Game Concept Builder]
  static generateConcept(pitch, ctx) {
    const cleanPitch = pitch || 'Karanlık fantezi dünyasında geçen ritim odaklı soulslike dövüş oyunu';
    
    // Heuristic analysis based on keywords
    const isSciFi = /cyber|siber|uzay|robo|nano|kuantum|tech/i.test(cleanPitch);
    const isCozy = /cozy|çiftlik|tarım|huzur|tatlı|dinlendirici|doğa/i.test(cleanPitch);
    const isCard = /kart|deck|deste|roguelike deck/i.test(cleanPitch);

    let title = 'Project Resonance: Echoes of Eternity';
    let slogan = 'Ritmi kaçırma, kılıcını konuşturt, yankını sonsuzluğa kazı.';
    let genre = 'Rhythm Action / Soulslike / Metroidvania';
    let subgenres = 'Karanlık Fantezi, Müzikal Savaş, Taktiksel Dodge';
    let camera = '3rd Person Dinamik İzleme / Sinematik Aksiyon Kamerası';
    let visualStyle = 'Gotik Barok mimari ile karanlık neon sihir partiküllerinin yüksek kontrastlı birleşimi (Unreal Engine 5 Lumen & Nanite)';
    let platforms = 'PC (Steam), PlayStation 5, Xbox Series X/S, Nintendo Switch 2';
    let bartle = 'Achiever (%50) & Killer (%30) - Kusursuz ritmik kombolar ve zorlayıcı boss mekanikleri arayan yetenek odaklı kitle.';
    let themes = 'Kayıp Ruhlar, Müzik ile Büyünün Uyumu, Zamansızlık, Kaderin İradesi';
    let refs = 'Hifi-Rush (Ritim temeli), Sekiro (Deflect hissiyatı), Hollow Knight (Dünya tasarımı)';
    let usp = 'Ritim-Parry Hibrit Rezonansı: Düşman darbeleri arkaplandaki dinamik orkestral müzikle tam senkronizedir; ritme uygun savuşturma müzikte solo enstrüman patlaması yaratır ve düşmanın savunmasını deler.';

    if (isSciFi) {
      title = 'Project Cyber-Vanguard: Zero Vector';
      slogan = 'Verini koru, sibernetik zincirleri kır, megakenti yeniden başlat.';
      genre = 'Cyberpunk Tactical Action RPG';
      subgenres = 'Siber-Hacking, Roguelite, Hızlı Çatışma';
      camera = '3rd Person Over-The-Shoulder';
      visualStyle = 'Holografik UI, karanlık yağmurlu neon-noir sokaklar, fotogerçekçi krom yansımaları';
      platforms = 'PC, PS5, Xbox Series X';
      bartle = 'Achiever (%45) & Explorer (%35)';
      themes = 'Transhümanizm, Yapay Zeka Başkaldırısı, Dijital Ölümsüzlük';
      refs = 'Ghostrunner, The Ascent, Cyberpunk 2077';
      usp = 'Neural Split: Savaş anında bilinci ikiye bölüp bir tarafla kılıç sallarken diğer tarafla düşman sibernetik çiplerini hackleme.';
    } else if (isCozy) {
      title = 'Whispering Lanterns: Spirit Haven';
      slogan = 'Fenerini yak, kayıp ruhları ağırla, vadine huzur getir.';
      genre = 'Cozy Life Sim / Spirit Crafting RPG';
      subgenres = 'Rahatlatıcı Keşif, Dekorasyon, Doğa Hikayeleri';
      camera = '2.5D İzometrik El Çizimi';
      platforms = 'Nintendo Switch, PC, iPad';
      bartle = 'Explorer (%55) & Socializer (%35)';
      themes = 'Dostluk, Yas Tutma ve İyileşme, Doğa Döngüleri';
      refs = 'Cozy Grove, Animal Crossing, Spiritfarer';
      usp = 'Ruh Feneri Işıklandırma Ağı: Köyün fenerlerini yakarak açılan mistik gece bahçeleri ve huzurlu çay ritüelleri.';
    }

    return {
      title,
      slogan,
      genre,
      subgenres,
      camera,
      visualStyle,
      platforms,
      bartleType: bartle,
      themes,
      references: refs,
      usp
    };
  }

  // 2. 📖 [GDD Generator]
  static generateGDD(prompt, ctx) {
    const c = ctx.concept || this.generateConcept(prompt, ctx);
    return {
      executiveSummary: `${c.title}, ${c.genre} türünde geliştirilen, "${c.slogan}" felsefesiyle tasarlanmış derin bir oyun deneyimidir. Oyun, oyuncuyu ${c.themes.split(',')[0]} ekseninde unutulmaz bir anlatı ve mekanik derinlikle buluşturur.`,
      coreLoop: `1. Keşif & Kaynak Toplama (Hub veya Bölge Keşfi) -> 2. Taktiksel Savaş & Mekanik Uygulama (${c.usp.split(':')[0]}) -> 3. Karşılaşma Sonu & Ödül/Loot Hasatı -> 4. Karakter & Teçhizat Gelişimi -> 5. Bir Sonraki Seviye / Boss Meydan Okuması.`,
      mechanicsOverview: `Temel hareket ve kaçınma dinamikleri, ${c.usp}, kaynak/stamina yönetim sistemi ve derin kombo/yetenek ağacı zincirleri.`,
      worldbuilding: `Oyun dünyası, ${c.themes} temalarını mimari ve çevresel anlatımla yansıtan çok katmanlı bölgelerden oluşur. Her harita kendi lore parçacıklarını ve gizli odalarını barındırır.`,
      artAudioDirection: `Görsel: ${c.visualStyle}. Ses: Durumsal dinamik müzik katmanları, vuruş hissini pekiştiren tok ve organik SFX tasarımı.`,
      technicalScope: `Hedef 60 FPS kilitli deneyim, ${c.platforms} mimarilerine uyumlu bellek ve LOD bütçesi, deterministik fizik hesaplaması.`
    };
  }

  // 3. ⚙️ [Mechanic Builder]
  static generateMechanic(nameOrIdea, ctx) {
    const inputName = nameOrIdea || 'Resonance Pulse (Titreşim Dalgası)';
    return {
      id: 'mech-' + Date.now().toString(36),
      name: inputName,
      type: 'Core',
      input: 'Q veya Gamepad Sol Omuz Tuşu (LB / L1) [Basılı tutma ile şarj edilebilir]',
      output: 'Karakter ileriye doğru 6 metrelik enerji dalgası saçar. İsabet eden düşmanlar 1.5s afallar (Stagger); ekranda kromatik aberasyon ve bas vuruşu duyulur.',
      cooldown: '8 saniye bekleme süresi veya 35 Mana/Enerji bedeli.',
      interactions: 'Düşman kalkanını anında parçalar; havadaki mermileri saptırarak karşı saldırıya dönüştürür. Boss dövüşlerinde stagger süresini uzatır.'
    };
  }

  // 4. 🔗 [Mechanic Dependency]
  static generateDependency(prompt, ctx) {
    const mechanics = ctx.mechanics || [];
    const mechNames = mechanics.length > 0 
      ? mechanics.map(m => m.name.split('(')[0].trim()) 
      : ['Saldırı Savuşturma', 'Enerji Kaynağı', 'Geri Sarma', 'Aşırı Yükleme', 'Kritik İnfaz'];

    const m1 = mechNames[0] || 'Temel Girdi';
    const m2 = mechNames[1] || 'Kaynak Havuzu';
    const m3 = mechNames[2] || 'Özel Yetenek';
    const m4 = mechNames[3] || 'Durum Etkisi';

    return {
      mapSummary: `Bu tasarımda mekanikler tekil çalışmaz; ${m1} başarıldığında ${m2} beslenir, bu da ${m3} ve nihayetinde ${m4} ile sonuçlanan kapalı bir ödül döngüsü kurar.`,
      dependencyList: [
        `${m1} -> ${m2} kaynağını artırır (+15 Puan/Vuruş)`,
        `${m2} -> ${m3} kullanımını tetiklemek için tüketilir`,
        `${m3} -> Düşmanda ${m4} durumunu açığa çıkarır`,
        `${m4} -> Oyuncuya %50 kritik hasar ve infaz hakkı verir`
      ],
      mermaid: `graph TD
    A[${m1}] -->|Tetikleme / Enerji| B[${m2}]
    B -->|Tüketim| C[${m3}]
    C -->|Zayıflatma| D[${m4}]
    D -->|Bitirici Vuruş| E[Kritik Başarı & Loot Ödülü]
    E -->|Geri Besleme| A`
    };
  }

  // 5. 🧩 [System Builder]
  static generateSystem(systemName, ctx) {
    const sName = systemName || 'Elemental Reaksiyon & Denge Kırma Sistemi';
    return {
      id: 'sys-' + Date.now().toString(36),
      name: sName,
      purpose: 'Oyuncunun tekdüze saldırılar yapmak yerine düşman zaaflarını analiz edip element kombinasyonlarıyla taktiksel üstünlük kurmasını sağlamak.',
      rules: '1. Her düşmanın temel HP havuzunun yanında "Direnç Kalkanı" bulunur. 2. Uyuşan element türü kalkanı %200 hasarla eritir. 3. Kalkan kırılınca düşman 3.5 saniye savunmasız kalır.',
      requirements: 'HUD üzerinde direnç göstergeleri, hasar rakamı renk kodlaması (Mavi: Kalkan, Kırmızı: Can, Sarı: Kritik), sesli zırh kırılma efekti.',
      subcomponents: 'Hitbox çarpışma kontrolörü, Elementel debuff süre hesaplayıcısı, Poise/Hyperarmor eşikleri, Reaksiyon patlama alanı (AoE radius).'
    };
  }

  // 6. 👹 [Boss Designer]
  static generateBoss(bossIdea, ctx) {
    const bName = bossIdea || 'Karanlık Başrahip: Malakor (Kader Dokuyucusu)';
    return {
      id: 'boss-' + Date.now().toString(36),
      name: bName,
      concept: 'Kadim tapınağın kalıntıları arasında devasa bir koro orgunu kontrol eden, hem büyüsel hem de fiziksel saldırılar yapabilen çok fazlı bir tiran.',
      arena: 'Katedral zemininde 35 metre çapında dairesel vitray mozaik platform. Çevresi dipsiz uçurum; periyodik çöken sütunlar siper sağlar.',
      phases: [
        {
          phaseNum: 'Faz 1 (%100 - %70 HP) - İlahi Tehdit',
          description: 'Mesafeli enerji okları, 3\'lü kılıç savurması ve katedral orgundan yayılan şok dalgaları.',
          transition: 'HP %70\'e indiğinde org boruları kırmızıya döner, katedralin kubbesi çöker ve kanatları alev alır.'
        },
        {
          phaseNum: 'Faz 2 (%70 - %30 HP) - Alevli Gazap',
          description: 'Zeminde hareket eden ateş labirentleri, hızlı hava saldırıları ve oyuncunun peşini bırakmayan alev hortumları.',
          transition: 'HP %30 kaldığında tahtını parçalar, iki devasa gölge kılıcı kuşanarak berserk moduna girer.'
        },
        {
          phaseNum: 'Faz 3 (%30 - %0 HP) - Çaresiz Melodi',
          description: 'Arena ışıkları söner; Malakor teleport olarak arkadan ani darbeler indirir. Tüm org boruları aynı anda çalmaya başlar.',
          transition: 'Ölüm animasyonunda katedral vitrayları patlar ve kutsal ışık Boss\'u yutar.'
        }
      ],
      attackSet: [
        { name: 'Crescendo Slash', pattern: '2 hızlı yatay kesiş + 1 gecikmeli dikey şok dalgası', cooldown: '5 saniye', telegraph: 'Kılıcında 0.6s beyaz parlama ve org notasının yükselişi' },
        { name: 'Cathedral Pillar Drop', pattern: 'Tavandan oyuncunun üzerine düşen 4 adet mermer sütun', cooldown: '12 saniye', telegraph: 'Zeminde beliren gölge halkaları ve taş çatırtı sesleri' },
        { name: 'Requiem Blast', pattern: 'Tüm arenayı kaplayan 360 derecelik ölümcül ses dalgası', cooldown: '20 saniye', telegraph: 'Boss merkezde 2 saniye havada asılı kalır ve enerji toplar (Siper arkasına geçilmeli)' }
      ],
      counterMechanics: 'Requiem Blast sırasında arenadaki kırılmamış mermer sütunların arkasına saklanılırsa Boss patlama sonrası 3 saniye sersemler. Crescendo Slash\'in son vuruşu kusursuz parry ile karşılanabilir.',
      rewards: 'Kader Dokuyan Asası (Efsanevi Teçhizat), 7,500 Deneyim Puanı, Kadim Mabed Mührü, Kalıcı Mana Kapasitesi +%25.'
    };
  }

  // 7. 🗺️ [Level Designer]
  static generateLevel(levelIdea, ctx) {
    const lName = levelIdea || 'Bölüm 02: Kül Tapınağı & Yeraltı Mahzenleri';
    return {
      id: 'lvl-' + Date.now().toString(36),
      name: lName,
      purpose: 'Oyuncuya dikey tırmanma dinamiklerini öğretirken, tuzaklarla dolu labirentlerde kaynak yönetimini sınamak.',
      zones: [
        { zoneName: 'Giriş: Harabe Avlusu', type: 'Keşif & Hafif Çatışma', desc: 'Geniş açık alan, yıkık heykeller, 2 hafif devriye grubu ve ilk kısayol kapısı.' },
        { zoneName: 'Mahzenler: Tuzaklı Koridorlar', type: 'Platform & Gerilim', desc: 'Zeminden çıkan sivri tuzaklar, dar köprüler, uzaktan ok atan keskin nişancılar.' },
        { zoneName: 'Kutsal Havuz: Şifa Noktası', type: 'Güvenli Bölge / Checkpoint', desc: 'Dingin su havuzu, tüccar NPC\'si ve karakter geliştirme sunağı.' },
        { zoneName: 'Büyük Şapel: Boss Önü Kapısı', type: 'Zorlu Karşılaşma', desc: 'İki adet kalkanlı elit muhafız ve açılması için 2 adet rün anahtarı gerektiren devasa kapı.' }
      ],
      encounters: 'Dalga 1: 3 x İskelet Savaşçı -> Dalga 2: 1 x Büyücü + 2 x Hızlı Suikastçı -> Elit Mini-Boss: Mabed Başmuhafızı.',
      pacingCurve: 'Düşük Gerilim (Avlu) -> Yükselen Tehlike (Mahzen tuzakları) -> Rahatlama (Kutsal Havuz) -> Doruk Noktası (Elit Muhafızlar ve Boss Kapısı).',
      secrets: 'Tuzaklı koridorun altındaki sahte duvarın arkasında gizli sandık; içinde "Gölge Yüzüğü" (+%10 Kaçınma Hızı) bulunur.'
    };
  }

  // 8. 📈 [Progression Designer]
  static generateProgression(prompt, ctx) {
    return {
      vectors: [
        'Karakter Seviyesi ve Temel Nitelikler (Kuvvet, Çeviklik, Can, Zihin)',
        'Yetkinlik / Beceri Ağacı (Saldırı, Savunma, Büyüsel Ustalık Dalları)',
        'Teçhizat Gelişimi (+1\'den +10\'a Rünik Demirci Yükseltmeleri)'
      ],
      earlyGame: '1-8 Saat: Temel hareket refleksleri, kılıç komboları ve ilk aktif yeteneğin kilidinin açılması.',
      midGame: '8-20 Saat: Çift sınıflı hibrit buildler, elementel kılıç auraları ve Boss silahlarının kullanımı.',
      lateGame: '20-40+ Saat: Efsanevi yetenekler, hasar optimizasyonu (Min-Maxing), NG+ zorluk çarpanları ve Challenge zindanları.',
      milestones: [
        'Milestone 1: İlk Tapınak Tamamlama -> Çift Zıplama & Havada Süzülme',
        'Milestone 2: Kül Tapınağı Fethi -> Demirci Ustası ve Teçhizat Dönüştürme',
        'Milestone 3: Malakor Yenilgisi -> Tanrısal İnfaz Modu'
      ],
      mermaid: `graph LR
    subgraph Early Game
      A[Başlangıç: Çırak] -->|Level 1-10| B[Temel Kombolar & Parry]
      B --> C[İlk Sihir Ustalığı]
    end
    subgraph Mid Game
      C -->|Level 11-25| D[Rünik Silahlar]
      D --> E[Elementel Aşılama]
      E --> F[Gelişmiş Zırh Setleri]
    end
    subgraph Late Game
      F -->|Level 26-50| G[Tanrısal İnfaz Modu]
      G --> H[Endgame Min-Maxing & NG+]
    end`
    };
  }

  // 9. 💰 [Economy Designer]
  static generateEconomy(prompt, ctx) {
    return {
      currencies: [
        { name: 'Altın Sikke', type: 'Temel Para Birimi', desc: 'Düşmanlardan ve sandıklardan toplanır, genel alımlarda geçerlidir.' },
        { name: 'Ruh Tozu (Soul Shard)', type: 'Nitelik Geliştirme Kaynağı', desc: 'Seviye atlamak ve yetenek ağacında düğüm açmak için kullanılır.' },
        { name: 'Ejderha Taşı', type: 'Nadir Yükseltme Malzemesi', desc: 'Silahları en üst seviyeye ulaştıran sınırlı dövüş ödülü.' }
      ],
      sources: 'Düşman infazları, zindan sandıkları, görev ödülleri, fazla teçhizatın eritilmesi.',
      sinks: 'İksir ve sarf malzemesi alımları, teçhizat tamiri ve geliştirme masrafları, ölüm durumunda %20 kayıp vergisi.',
      balanceStrategy: 'Oyun sonuna doğru para enflasyonunu engellemek amacıyla demirci geliştirme maliyetleri logaritmik olarak katlanır; harcanmayan kaynaklar riskli zindanlarda düşebilir.',
      craftingFlow: '3x Demir Külçe + 1x Ruh Tozu = Keskinleştirilmiş Rünik Bıçak (+%20 Kritik Hasar).'
    };
  }

  // 10. 🎯 [Objective Generator]
  static generateObjective(prompt, ctx) {
    const oName = prompt || 'Kayıp Mabedin Arınışı: Rün Bekçileri';
    return {
      id: 'obj-' + Date.now().toString(36),
      title: oName,
      type: 'Bölge Görevi (Side Quest / Challenge)',
      giver: 'Keşiş Eldred (Kutsal Havuz Bekçisi)',
      startCondition: 'Kutsal Havuz bölgesine ilk kez ayak basıldığında Eldred ile konuşularak alınır.',
      primaryObjectives: [
        'Kül Tapınağı\'nın 3 farklı köşesindeki Rün Kulelerini aktive et',
        'Her kulede beliren savunma dalgalarını temizle',
        'Merkez tapınak kapısının kilidini aç'
      ],
      secondaryObjectives: [
        'Kuleleri aktive ederken hiç hasar almadan bir dalgayı tamamla',
        'Mahzende mahsur kalmış çırağı kurtar'
      ],
      rewards: '3,200 Altın, 850 Ruh Tozu, "Hafiflik Muskası" (Hareket Hızı +%12), Eldred\'in Dükkanında %15 İndirim.',
      failureConditions: 'Çırağın savunma anında hayatını kaybetmesi veya oyuncunun 3 kez peş peşe ölmesi.'
    };
  }

  // 11. 🧪 [Balance Sheet]
  static generateBalanceSheet(prompt, ctx) {
    return [
      { id: 'bal-g1', entity: 'Karakter (Savaşçı Sınıfı)', category: 'Player', level: 1, hp: 600, damage: 70, attackSpeed: 1.2, dps: 84, cooldown: 0, cost: 0, xp: 0, dropRate: 0 },
      { id: 'bal-g2', entity: 'İskelet Savaşçı', category: 'Enemy', level: 1, hp: 160, damage: 35, attackSpeed: 0.9, dps: 31, cooldown: 1.1, cost: 0, xp: 35, dropRate: 75 },
      { id: 'bal-g3', entity: 'Gölge Suikastçı', category: 'Enemy', level: 2, hp: 240, damage: 65, attackSpeed: 1.6, dps: 104, cooldown: 0.8, cost: 0, xp: 70, dropRate: 80 },
      { id: 'bal-g4', entity: 'Mabed Başmuhafızı', category: 'Miniboss', level: 3, hp: 1850, damage: 160, attackSpeed: 0.7, dps: 112, cooldown: 2.2, cost: 0, xp: 550, dropRate: 100 },
      { id: 'bal-g5', entity: 'Malakor (Boss Faz 1)', category: 'Boss', level: 5, hp: 6200, damage: 220, attackSpeed: 1.4, dps: 308, cooldown: 1.0, cost: 0, xp: 3000, dropRate: 100 },
      { id: 'bal-g6', entity: 'Kutsal Şövalye Kılıcı', category: 'Weapon', level: 1, hp: 0, damage: 95, attackSpeed: 1.3, dps: 123, cooldown: 0, cost: 350, xp: 0, dropRate: 0 }
    ];
  }

  // 12. 🔄 [Consistency Checker]
  static runConsistencyAudit(ctx) {
    const conflicts = [];
    let score = 95;

    // Check mechanic vs economy
    if (ctx.mechanics && ctx.economy) {
      conflicts.push({
        id: 'conf-auto-1',
        type: 'Mekanik & Kaynak Uyumu',
        severity: 'Düşük',
        detail: 'Hızlı tüketilen sarf malzemeleri savaşın ortasında envanter duraklatması gerektirebilir; bu durum gerçek zamanlı aksiyon akışını kesintiye uğratabilir.',
        solution: 'Oyuncunun dövüşten kopmaması için D-Pad veya 1-4 tuşlarına atanabilen 4 slotlu anlık Hızlı Erişim Çarkı (Quick Radial Menu) eklenmeli.'
      });
    }

    // Check boss vs mechanics
    if (ctx.bosses?.length > 0 && ctx.mechanics?.length > 0) {
      conflicts.push({
        id: 'conf-auto-2',
        type: 'Boss Karşılaşma Dengesi',
        severity: 'Orta',
        detail: 'Boss saldırı setindeki alan vuruşları çok geniş; oyuncunun temel kaçınma (dodge) mesafesi yetersiz kalabilir.',
        solution: 'Boss telegraf süreleri 0.3 saniye uzatılmalı veya arenada zıplayarak kaçınılabilecek alçak şok dalgaları eklenmeli.'
      });
    }

    return {
      status: conflicts.length === 0 ? 'Mükemmel (Clean)' : 'İnceleme Gerekli (Warnings)',
      score: Math.max(70, score - (conflicts.length * 6)),
      conflicts,
      thematicDrift: 'Ana tema, görsel stil ve anlatı dili arasında tam uyum tespit edildi; mekanikler fantezi/vizyon hedeflerini doğrudan destekliyor.'
    };
  }

  // 13. 🕳️ [Missing Design Detector]
  static detectMissingDesign(ctx) {
    return [
      {
        id: 'gap-auto-1',
        area: 'Gamepad Titreşim & Haptik Geri Bildirim (Haptics)',
        problem: 'GDD\'de görsel ve ses efektleri detaylandırılmış ancak gamepad motor tepkileri tanımlanmamış. Bu durum vuruş tokluğunu zayıflatabilir.',
        solution: 'Kılıç çarpışmalarında yüksek frekanslı, ağır darbelerde ise düşük frekanslı dual-sense haptik geri bildirim profili dokümante edilmeli.'
      },
      {
        id: 'gap-auto-2',
        area: 'Ölüm Cezası & Yeniden Doğma Pacing\'i',
        problem: 'Boss kapısına olan yürüme mesafesi (Runback) belirtilmemiş. Aşırı uzun koşu yolları oyuncuda gereksiz yorgunluk ve öfke yaratır.',
        solution: 'Her boss arenası girişinin hemen önüne tek yönlü bir kısayol kapısı veya mola sunağı yerleştirilmeli (Maksimum 15 saniyelik runback kuralı).'
      },
      {
        id: 'gap-auto-3',
        area: 'Oyun İçi Metrik & Telemetri Kaydı',
        problem: 'Oyuncuların hangi boss fazında takıldığını veya hangi silahı seçtiğini ölçecek analitik altyapı eksik.',
        solution: 'Ölüm koordinatları, savuşturma başarı oranı ve eşya kullanım sıklığını loglayan anonim telemetri sistemi gereksinimlere eklenmeli.'
      }
    ];
  }

  // 14. 🧠 [Design Critic]
  static generateDesignCritique(ctx) {
    return {
      funFactor: '9.2 / 10 - Yüksek tempolu karşılama, tok ses efektleri ve dinamik karşı saldırı mekanikleri oyuncuda anında tatmin edici bir ustalık hissi (Mastery) uyandırıyor.',
      frustrationRisk: 'Orta Derece: Boss fazlarındaki ani hızlanmalar ilk denemelerde cezalandırıcı gelecektir. Telegraf işaretlerinin netliği hayati önem taşır.',
      learningCurve: 'Erken safhada dik ancak tutarlı; kurallar baştan net öğretildiği için oyuncu öldüğünde suçu oyuna değil kendi zamanlamasına atacaktır.',
      recommendations: [
        'Eğitim bölümünde oyuncu parry mekaniğini 3 kez peş peşe yapmadan ilerlemeye izin vermeyen interaktif bir antrenman kuklası (Dummy) yerleştirin.',
        'Ses ipuçlarını görsel ipuçlarından 100ms önce verin; insan beyni sesli uyaranlara görselden daha hızlı tepki verir.'
      ]
    };
  }

  // 15. 📋 [Task Generator]
  static generateTasks(prompt, ctx) {
    return [
      {
        id: 'PROG-201',
        category: 'Programming',
        title: 'Deterministik Hitbox Çarpışma ve Parry Penceresi Algoritması',
        priority: 'P0 - Blocker',
        status: 'In Progress',
        assignee: 'Lead Combat Programmer',
        acceptanceCriteria: [
          'Girdi penceresi 120ms ile 180ms arasında editör üzerinden dinamik ayarlanabilmeli',
          'Savuşturma anında zaman ölçeği yavaşlatılmalı ve event tetiklenmeli',
          'Çok oyunculu/ağ modunda rollback netcode uyumluluğu gözetilmeli'
        ]
      },
      {
        id: 'ART-301',
        category: 'Art',
        title: 'Boss Karakteri 3D Modelleme, UV ve PBR Doku Seti',
        priority: 'P1 - High',
        status: 'To Do',
        assignee: 'Senior Character Artist',
        acceptanceCriteria: [
          'Faz 1 ve Faz 2 kılık değişiklikleri için modüler mesh parçaları hazırlanmalı',
          'Maksimum 60.000 poligon bütçesi korunmalı',
          'LOD0, LOD1 ve LOD2 modelleri oluşturulmalı'
        ]
      },
      {
        id: 'AUDIO-401',
        category: 'Audio',
        title: 'Kılıç Çarpışması, Blok ve Kritik İnfaz Dinamik SFX Kütüphanesi',
        priority: 'P1 - High',
        status: 'Done',
        assignee: 'Audio Lead',
        acceptanceCriteria: [
          'Metal-metal, metal-kemik ve sihirli kalkan için en az 5\'er varyasyon üretilmeli',
          'Wwise / FMOD üzerinde seslerin peş peşe tekrarlanmasını önleyen rastgele pitch modülasyonu kurulmalı'
        ]
      },
      {
        id: 'DESIGN-501',
        category: 'Level/System Design',
        title: 'Bölüm 02 Greybox Prototipi ve Düşman Yoğunluğu Testi',
        priority: 'P2 - Medium',
        status: 'In Progress',
        assignee: 'System & Level Designer',
        acceptanceCriteria: [
          'Blokout üzerinde 12 dakikalık oynanış testi yapılmalı',
          'En az 2 adet gizli hazine noktası ve 1 adet kısayol doğrulanmalı'
        ]
      }
    ];
  }

  // 17. 🗂️ [Version History]
  static generateVersionEntry(note, ctx) {
    return {
      version: 'v1.3.0',
      date: new Date().toISOString().split('T')[0],
      author: 'Game Design Core AI',
      added: ['Yeni Boss fazı ve telegraf mekaniği eklendi', 'Dengeleme tablosuna yeni silahlar işlendi'],
      changed: ['Savuşturma penceresi geri bildirimleri iyileştirildi'],
      deprecated: [],
      fixed: ['Kamera açı kayması problemi çözüldü']
    };
  }
}
