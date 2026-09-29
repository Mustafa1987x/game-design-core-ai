// Professional Word-style Multi-Page Game Design Document template
// Formatted with authentic A4 page separations, headers, and footers matching the user's reference.

export const DEFAULT_WORD_PAGES = [
  {
    id: 'page-1',
    title: 'Kapak & Başlık',
    contentHtml: `
<div style="min-height: 780px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 40px 0;">
  <span style="display: inline-block; padding: 6px 16px; background: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 20px; font-size: 11px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 24px;">
    Game Design Document &bull; Executive Draft
  </span>
  <h1 style="font-size: 34px; font-weight: 800; color: #0f172a; margin-bottom: 8px; border: none; padding: 0; letter-spacing: -0.5px;">
    PROJECT CHRONO-SOUL: NEON ABYSS
  </h1>
  <h2 style="font-size: 22px; font-weight: 700; color: #334155; margin-bottom: 28px; border: none; padding: 0;">
    GELİŞİM AŞAMALARI: DEMO
  </h2>
  <p style="font-size: 15px; color: #64748b; font-style: italic; max-width: 480px; line-height: 1.6; margin-bottom: 48px;">
    "Zamanı bük, hatalarını sil, faturayı canınla öde."
  </p>

  <div style="border-top: 1px solid #e2e8f0; width: 70%; padding-top: 24px; font-size: 12.5px; color: #64748b; display: flex; justify-content: space-between;">
    <div><strong>Versiyon:</strong> 1.2.0 (Master)</div>
    <div><strong>Mimar:</strong> Game Design Core AI</div>
    <div><strong>Tarih:</strong> 29 Eylül 2026</div>
    <div><strong>Gizlilik:</strong> Özel & Gizli</div>
  </div>
</div>
`
  },
  {
    id: 'page-2',
    title: '1.0 Temel Karakter ve Kamera Sistemleri',
    contentHtml: `
<h1>1.0 TEMEL KARAKTER VE KAMERA SİSTEMLERİ</h1>

<h2>1.1 Duruş Sistemleri</h2>

<p><strong>1.0.1 Walking (Yürüme):</strong></p>
<ul>
  <li>Karakterin temel yönsel hareket sistemidir. Yön değiştirmelerde ani ve yapay geçişler yerine ağırlık hissi (momentum) barındırır. Yürüyüş esnasında stamina tüketilmez aksine <strong>stamina doldurur</strong>.</li>
</ul>

<p><strong>1.0.2 Sprint (Depar):</strong></p>
<ul>
  <li>Oyuncunun <strong>taban</strong> hareket hızını en üst seviyeye taşır. Devamlı kullanımda saniye bazlı stamina tüketir. Stamina sıfırlandığı halde koşu eylemi sürdürülmeye çalışılırsa karakter <strong>savunmasız sersemleme</strong> durumuna geçer.</li>
</ul>

<p><strong>1.0.3 Crouch (Eğilme):</strong></p>
<ul>
  <li>Karakterin dikey profiline ait çarpışma kutusunu (hitbox) daraltarak <strong>dar geçitlerden</strong>, enkaz altlarından geçmesini ve düşmanların görüş konisinden kaçarak <strong>gizlilik</strong> avantajı elde etmesini sağlar.</li>
</ul>

<p><strong>1.0.4 Slide (Kayma) ve Kayarak Düşmanları Düşürme:</strong></p>
<ol>
  <li>Depar halindeyken <strong>eğilme</strong> komutunun verilmesiyle tetiklenir. Yüzeyin sürtünme katsayısına bağlı olarak karakter ileriye doğru ivmeli bir kayış gerçekleştirir.</li>
  <li>Kayma süresince ateşli silah kullanımı ve yakın dövüş eylemleri kesintisiz sürdürülebilir.</li>
  <li>Hafif zırhlı düşmanların bacak hizasına kayıldığında düşmanların dengesini bozar ve yere düşürür veya savurur.</li>
</ol>

<p><strong>1.0.5 Dash (Anlık Atılma):</strong></p>
<p>Seçilen hareket yönüne doğru karakterin anlık fırlamasıdır. Düşmanların mermi hatlarından veya yakın dövüş saldırılarından sıyrılmak için kullanılır. Taban seviyede tek kullanımlık hakka sahiptir; yetenek ağacından açılan becerilerle peş peşe kullanım kapasitesi artırılabilir.</p>

<div class="callout-note">
  <strong>NOT:</strong> Bu özelliği her yönde yapabiliriz <strong>(Ön, Arka, Sol, Sağ)</strong>. Ayrıca bu özelliği havadayken de kullanabiliyoruz ancak havada dash süresi dolmuyor, tekrar kullanabilmek için <strong>yere temas etmemiz gerekiyor</strong>.
</div>

<p><strong>1.0.6 Jump (Zıplama):</strong></p>
<p>Karakterin dikey yüksekliklere ulaşmasını, boşlukları aşmasını ve haritadaki eşyaların/engellerin üzerinden akıcı bir şekilde atlamasını sağlayan temel hareket mekaniğidir.</p>

<p><em>Sıçrama Türleri:</em></p>
<ul>
  <li><strong>Temel Sıçrama:</strong> Butona basılı tutma süresine duyarlı (Variable Jump Height). Hafif dokunmada 1.2 metre, uzun basışta maksimum 2.4 metre dikey sıçrama sağlar.</li>
  <li><strong>Double Jump (Çift Zıplama):</strong> Havadayken ikinci sıçrama komutu verildiğinde nano-roket iticileri devreye girer; yatay ivmeyi korurken ek 1.8 metre yükselme sağlar.</li>
  <li><strong>Wall-Jump (Duvar Sekmesi):</strong> Duvara temas anında basıldığında karakter yüzeyi tekmeleyerek ters yöne doğru 45 derecelik açıyla zıplar.</li>
</ul>
`
  },
  {
    id: 'page-3',
    title: '4.0 Feda Mekaniği & 2.0 Skiller',
    contentHtml: `
<h1>4.0 FEDA / BEDEL MEKANİĞİ (LIMB-SACRIFICE / SCHISMA BAĞLANTISI)</h1>

<p>Chrono-Soul döngüsünde oyuncu hayatta kalmak ve üstün hasar sağlamak için kendi biyo-enerjisini silaha aktarabilir:</p>

<ul>
  <li><strong>Kan Rezonansı:</strong> Şarjör bittiğinde manuel doldurma tuşuna basarsan karakter pirinç vakum tüplerini kollarındaki kesiklere/iğnelere basarak kendi kanıyla doldurur (hafif can tüketir).</li>
  <li><strong>Avantaj:</strong> Kan ile doldurulan sonraki şarjör hedefleri vururken onları parçalamakla kalmaz, vurulan alanlardan <strong>kan sıçramalarını emerek</strong> silaha ekstra ekstra hasar bonusu yükler.</li>
</ul>

<hr style="border: none; border-top: 1px solid #e2e8f0; margin: 28px 0;" />

<h1>2.0 SKİLLER & VURUŞ DİNAMİKLERİ</h1>

<h2>2.1 Birincil Ateş (Nihil Piercer - Sol Tık)</h2>
<ul>
  <li><strong>Yüksek Durdurma Gücü:</strong> Yüksek durdurma gücüne (high stagger) sahip hitscan tekli atış.</li>
  <li><strong>Özgün Etki (İlik Patlaması):</strong> Kritik zayıf noktalara (kafa, göğüs çatlakları) isabet ettiğinde hedefin içindeki <strong>kara sıvıyı patlatır</strong>. Düşman anlık olarak sendeler ve arkasındaki hedeflere ince bir siyah duman/mürekkep sıçratır.</li>
</ul>

<h2>2.2 Chrono-Parry ve Denge Kırma (Posture Stagger)</h2>
<ul>
  <li><strong>120ms Aktif Karşılama Penceresi:</strong> Düşman vuruş anından tam 120 milisaniye önce basılan blok komutu, saldırıyı mükemmel karşılar (Deflect).</li>
  <li><strong>Temporal Dilasyon (Slomo):</strong> Başarılı her parry anında oyun dünyası 0.4 saniye boyunca %80 oranında yavaşlar; oyuncu ise %100 hızla hareket edip karşı saldırı fırlatabilir.</li>
  <li><strong>Posture / Denge Barı Kırılması:</strong> Düşmanın denge barı %100'e ulaştığında düşman diz çöker ve 3 saniyelik <em>"Kritik İnfaz" (Chrono-Execution)</em> penceresi açılır.</li>
</ul>

<div class="callout-warn">
  <strong>DİKKAT:</strong> Parry zamanlaması kaçırılırsa oyuncu 350ms toparlanma açığı (Recovery frames) yaşar ve gelen saldırıdan <strong>%25 ekstra ceza hasarı</strong> alır.
</div>

<table>
  <thead>
    <tr>
      <th>Mekanik Adı</th>
      <th>Girdi (Input)</th>
      <th>Enerji Bedeli</th>
      <th>Cooldown</th>
      <th>Sistem Tepkisi (Feedback)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Nihil Piercer</strong></td>
      <td>Sol Tık</td>
      <td>1 Mermi</td>
      <td>0.45s</td>
      <td>İlik patlaması, Sendeler, Mürekkep sıçraması</td>
    </tr>
    <tr>
      <td><strong>Chrono-Parry</strong></td>
      <td>LB / L1 (120ms)</td>
      <td>0 (Bedelsiz)</td>
      <td>0s</td>
      <td>%80 Slomo, +25 Chrono Puanı, Tok metalik çınlama SFX</td>
    </tr>
    <tr>
      <td><strong>Temporal Rewind</strong></td>
      <td>Shift + R / RB+B</td>
      <td>50 Chrono Puanı</td>
      <td>18s</td>
      <td>3 saniye geriye sarım, Kael'in hayalet kopyası oluşur</td>
    </tr>
  </tbody>
</table>
`
  }
];

export const DEFAULT_WORD_DOCUMENT_HTML = DEFAULT_WORD_PAGES.map(p => p.contentHtml).join('<hr class="page-break" />');
