# 🎮 Game Design Core AI — Studio Web Uygulaması

> **Kıdemli Oyun Mimarı, Sistem Tasarımcısı ve Yapımcısı (Senior Game Architect & Producer)** stüdyo paketi.

Oyun fikirlerinizi endüstri standartlarında, çelişkisiz, uygulanabilir ve profesyonel bir **Game Design Document (GDD)** yapısına dönüştüren interaktif web platformu.

---

## 🚀 Hızlı Başlangıç

Geliştirme sunucusunu başlatmak için:

```bash
cd C:\Users\Mustafa\.gemini\antigravity\scratch\game-design-core-ai
npm run dev
```

Tarayıcınızda açın:
👉 **http://127.0.0.1:5173/**

---

## 🏛️ 18 Çekirdek Modül Mimarisi

Uygulama 5 ana geliştirme fazına ayrılmış 18 modülü eksiksiz barındırır:

### 🌟 Faz 1: Vizyon & Konsept
1. 🧠 **Game Concept Builder (`/concept`)**: Çalışma Adı/Slogan, Tür/Alt Türler, Kamera & Görsel Stil, Platformlar, Hedef Kitle (Bartle Tipi), Temalar, Referans Oyunlar ve USP.
2. 📖 **GDD Generator (`/gdd`)**: Executive Summary, Core Loop, Mechanics Overview, Worldbuilding, Art/Audio Direction ve Technical Scope içeren tam doküman.

### ⚙️ Faz 2: Mekanik & Sistemler
3. ⚙️ **Mechanic Builder (`/mechanic`)**: Mekanik Adı, Türü (Core/Secondary), Input, Output/Feedback, Cooldown/Sınırlamalar ve Mekanik Etkileşimleri.
4. 🔗 **Mechanic Dependency (`/dependency`)**: Bağlantı Haritası, Bağımlılık Listesi ve canlı render edilen `graph TD` Mermaid.js akış diyagramı.
5. 🧩 **System Builder (`/system`)**: Sistemin Amacı, Mantıksal Kurallar, Veri/UI Gereksinimleri ve Alt Bileşenler (Hitbox, Damage Types, Status Effects vb.).
6. 👹 **Boss Designer (`/boss`)**: Boss Adı/Konsept, Arena Yapısı, 3-Fazlı Karşılaşma (Phases), Saldırı Seti (Cooldown & Telegraph), Counter Mekanikleri ve Ödüller.

### 🗺️ Faz 3: Dünya & İlerleme
7. 🗺️ **Level Designer (`/level`)**: Bölüm Amacı, Alanlar (Zones/Rooms), Karşılaşmalar (Encounters), Checkpoint/Pacing Eğrisi, Gizli Alanlar ve Ödüller.
8. 📈 **Progression Designer (`/progression`)**: Güçlenme Vektörleri (Level, Skill Tree, Gear), Early/Mid/Late Game Eğrisi, Kilit Açma Milestoneları ve canlı Mermaid.js grafiği.
9. 💰 **Economy Designer (`/economy`)**: Para Birimleri/Kaynaklar, Kaynak Muslukları (Sinks) ve Havuzları (Sources), Fiyatlandırma/Enflasyon Dengesi, Crafting/Takas Akışı.
10. 🎯 **Objective Generator (`/objective`)**: Görev Adı/Türü, Verici/Başlangıç Şartı, Ana & İkincil Hedefler, Ödüller ve Başarısızlık Koşulları.

### ⚖️ Faz 4: Denge & Tasarım QA
11. 🧪 **Balance Sheet (`/balance`)**: HP, Damage, DPS (Otomatik hesaplama), Cooldown, Resource Costs, XP Gereksinimi ve Loot Drop oranlarını içeren interaktif elektronik tablo ve Markdown/CSV dışa aktarım.
12. 🔄 **Consistency Checker (`/consistency`)**: Mekanik Çelişkileri, Terminoloji Uyumsuzlukları, Tematik Sapmalar ve Düzeltme Önerileri Listesi.
13. 🕳️ **Missing Design Detector (`/missing`)**: "Eksik Alan", "Yaratabileceği Problem" ve "Çözüm/Ekleme Önerisi" formatında derin boşluk analizi.
14. 🧠 **Design Critic (`/critic`)**: Fun Factor (Eğlence), Frustrasyon/Sıkıcılık Riski, Öğrenme Eğrisi/Karmaşıklık ve Alternatif İyileştirme Önerileri.

### 🚀 Faz 5: Üretim & Yönetim
15. 📋 **Task Generator (`/tasks`)**: Programming, Art, Audio, Level/System Design kategorilerine ayrılmış; Öncelik (P0-P3), Özet Tanım ve Kabul Kriterleri (Acceptance Criteria) içeren Jira/Trello Kanban panosu.
16. 📤 **Export Studio (`/export`)**: Temiz Markdown, düzenli JSON şeması veya baskıya/PDF'e hazır formatlanmış HTML çıktısı.
17. 🗂️ **Version History (`/version`)**: SemVer standartlarında Changelog (Added, Changed, Deprecated, Fixed).
18. 🔍 **Search & Knowledge (`/search`)**: İlgili bölümler, geçtiği mekanikler ve ilişkili terimler arasında anında arama ve hızlı zıplama.

---

## ⚡ Ek Özellikler

* **Mimar AI Chat Çekmecesi (Sidecar Drawer)**: Oyun fikirlerinizi değerlendiren, tek komutla veya serbest metinle GDD üreten kıdemli yapay zeka asistanı.
* **Hızlı Komut Paleti (`Ctrl + K` veya `/`)**: Herhangi bir modüle veya komuta anında erişim.
* **Canlı Şema Çizimi**: Mermaid.js entegrasyonu ile mekanik bağımlılıkları ve yetenek ağaçları canlı görselleştirilir (Yakınlaştırma/Uzaklaştırma & Kod Kopyalama destekli).
* **LocalStorage Kalıcılığı**: Tüm projeleriniz, değişiklikleriniz ve ayarlarınız tarayıcıda otomatik kaydedilir.
* **Hazır Örnek Projeler**: "Project Chrono-Soul: Neon Abyss" (Cyberpunk Roguelite Soulslike) ve "Starlight Grove" (Cozy Spirit Alchemy) 18 modülüyle birlikte tek tıkla incelenebilir.
