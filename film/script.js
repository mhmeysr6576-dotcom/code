/* ============================================================
   SAHNE VERİLERİ
   ============================================================ */
const CAFE = "BÖLÜM 1 · İNTERNET KAFE";
const LIB  = "BÖLÜM 2 · KÜTÜPHANE";

const monitorSVG = (label, color) => `
<svg width="120" height="96" viewBox="0 0 120 96">
  <rect x="6" y="6" width="108" height="70" rx="8" fill="#0f172a" stroke="${color}" stroke-width="2"/>
  <rect x="14" y="14" width="92" height="54" rx="4" fill="${color}" opacity="0.12"/>
  <text x="60" y="47" text-anchor="middle" fill="${color}" font-size="15" font-weight="700">${label}</text>
  <rect x="52" y="76" width="16" height="8" fill="${color}" opacity="0.6"/>
  <rect x="36" y="84" width="48" height="6" rx="3" fill="${color}" opacity="0.6"/>
</svg>`;

const bookSVG = (color, title) => `
<svg width="90" height="110" viewBox="0 0 90 110">
  <rect x="8" y="6" width="74" height="98" rx="6" fill="${color}" opacity="0.85"/>
  <rect x="8" y="6" width="12" height="98" rx="6" fill="#000" opacity="0.25"/>
  <text x="50" y="60" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">${title}</text>
</svg>`;

const scenes = [
  {
    chapter: "GİRİŞ", title: "Süre & Ödünç",
    narration: "Hoş geldiniz. Bu filmde iki gündelik sistemi yakından tanıyacağız: internet kafelerde bilgisayar kullanım süresinin nasıl takip edildiğini ve kütüphanelerde kitap ödünç alma ile iade süreçlerinin nasıl işlediğini anlatacağız.",
    html: `
      <div class="row" style="align-items:center">
        <div class="floaty">${monitorSVG("PC", "#f59e0b")}</div>
        <div class="big mut">&amp;</div>
        <div class="floaty d1">${bookSVG("#10b981", "KİTAP")}</div>
      </div>
      <h2 class="big">SÜRE <span class="cafe-t">&amp;</span> <span class="lib-t">ÖDÜNÇ</span></h2>
      <p class="mut" style="font-size:17px">İki sistem · İki bölüm · Tek film</p>`
  },
  {
    chapter: CAFE, title: "İnternet Kafede Süre Sistemi",
    narration: "Birinci bölüm: internet kafe. Kafelerde her bilgisayarın ne kadar süre kullanıldığı, ne kadar ücret ödeneceği merkezi bir yazılımla yönetilir.",
    html: `
      <svg width="360" height="180" viewBox="0 0 360 180">
        <rect x="20" y="40" width="320" height="120" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
        <path d="M20 40 L340 40 L320 10 L40 10 Z" fill="#f59e0b" opacity="0.85"/>
        <text x="180" y="30" text-anchor="middle" fill="#1a1205" font-size="17" font-weight="800">İNTERNET KAFE</text>
        <rect x="45" y="70" width="60" height="45" rx="4" fill="#f59e0b" opacity="0.25" class="blink"/>
        <rect x="150" y="70" width="60" height="45" rx="4" fill="#f59e0b" opacity="0.25" class="blink" style="animation-delay:.4s"/>
        <rect x="255" y="70" width="60" height="45" rx="4" fill="#f59e0b" opacity="0.25" class="blink" style="animation-delay:.8s"/>
        <text x="180" y="152" text-anchor="middle" fill="#94a3b8" font-size="12">Merkezi yönetim yazılımı ile çalışan istasyonlar</text>
      </svg>
      <div class="chips">
        <span class="chip cafe-t">Saatlik tarife</span>
        <span class="chip cafe-t">Oturum takibi</span>
        <span class="chip cafe-t">Otomatik kilit</span>
        <span class="chip cafe-t">Üyelik &amp; bakiye</span>
      </div>`
  },
  {
    chapter: CAFE, title: "Mimari: Sunucu ve İstemciler",
    narration: "Sistem istemci-sunucu mimarisiyle çalışır. Kasadaki sunucu bütün istasyonları izler; her bilgisayarda çalışan istemci, oturum bilgilerini sunucuya bildirir. Yerel ağda çalıştığı için internet kesintisinden bağımsızdır.",
    html: `
      <div class="row" style="align-items:center">
        <div class="card" style="text-align:center">
          <svg width="110" height="120" viewBox="0 0 110 120">
            <rect x="10" y="6" width="90" height="108" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
            ${[0,1,2,3].map(i=>`
              <rect x="20" y="${18+i*24}" width="70" height="16" rx="3" fill="#1e293b"/>
              <circle cx="30" cy="${26+i*24}" r="4" fill="#f59e0b" class="blink" style="animation-delay:${i*0.25}s"/>`).join("")}
          </svg>
          <h3 class="cafe-t" style="margin-top:8px">KASA SUNUCUSU</h3>
          <p>Tüm istasyonları izler, ücretlendirir</p>
        </div>
        <div style="flex:0 0 120px">
          <div class="flow-line"></div>
          <p class="mut" style="font-size:12px;text-align:center">yerel ağ</p>
        </div>
        <div class="row" style="gap:14px;max-width:300px">
          ${monitorSVG("PC-01","#f59e0b")}${monitorSVG("PC-02","#f59e0b")}
          ${monitorSVG("PC-03","#f59e0b")}${monitorSVG("PC-04","#f59e0b")}
        </div>
      </div>
      <p class="mut" style="font-size:14px">İstemci program her PC'de çalışır · Oturum verileri sunucuya akar · İnternet kesilse de yerel ağ sürer</p>`
  },
  {
    chapter: CAFE, title: "Oturum Açma: Ön Ödemeli / Sonradan Ödemeli",
    narration: "Oturum iki şekilde açılabilir. Ön ödemelide müşteri süreyi peşin alır, bakiyesi düşer. Sonradan ödemelide süre işler, ücret çıkışta hesaplanır. İki durumda da kronometre başlar.",
    html: `
      <div class="row">
        <div class="card fu1" style="width:280px;text-align:center">
          <h3 class="cafe-t">ÖN ÖDEMELİ</h3>
          <svg width="90" height="70" viewBox="0 0 90 70" style="margin:6px auto">
            <circle cx="30" cy="40" r="16" fill="#f59e0b" opacity="0.9"/>
            <text x="30" y="46" text-anchor="middle" fill="#1a1205" font-size="18" font-weight="800">₺</text>
            <circle cx="55" cy="30" r="16" fill="#f97316" opacity="0.9" class="floaty"/>
            <text x="55" y="36" text-anchor="middle" fill="#1a1205" font-size="18" font-weight="800">₺</text>
            <rect x="66" y="46" width="18" height="18" rx="4" fill="#1e293b" stroke="#f59e0b"/>
          </svg>
          <p>Süre peşin alınır.<br>Üye bakiyesi düşer.</p>
        </div>
        <div class="card fu2" style="width:280px;text-align:center">
          <h3 class="cafe-t">SONRADAN ÖDEMELİ</h3>
          <svg width="90" height="70" viewBox="0 0 90 70" style="margin:6px auto">
            <circle cx="45" cy="35" r="26" fill="none" stroke="#f59e0b" stroke-width="3"/>
            <g class="spin" style="transform-origin:45px 35px">
              <line x1="45" y1="35" x2="45" y2="16" stroke="#f59e0b" stroke-width="3"/>
            </g>
            <circle cx="45" cy="35" r="4" fill="#f59e0b"/>
          </svg>
          <p>Süre işler.<br>Ücret çıkışta hesaplanır.</p>
        </div>
      </div>
      <div class="card fu3" style="text-align:center;padding:12px 30px">
        <span class="chip cafe-t">▶ Oturum başladı — kronometre çalışıyor</span>
      </div>`
  },
  {
    chapter: CAFE, title: "Ücret Nasıl Hesaplanır?",
    narration: "Ücret; saatlik tarife, fiyat dilimi çarpanı ve sürenin çarpımıyla hesaplanır. Örneğin saatlik altmış lira olan bir makinede, hafta içi çarpanı bir ile doksan dakikalık kullanım doksan lira tutar. Fiyat, oturum açıldığı anda sabitleşir.",
    html: `
      <div class="card fu1" style="text-align:center">
        <h3>TUTAR = SAATLİK ÜCRET × DİLİM ÇARPANI × SÜRE</h3>
      </div>
      <div class="row">
        <div class="card fu2" style="text-align:center;width:170px"><p class="mut">Saatlik ücret</p><div class="big cafe-t">60 ₺</div></div>
        <div class="big mut fu2">×</div>
        <div class="card fu2" style="text-align:center;width:170px"><p class="mut">Hafta içi çarpanı</p><div class="big cafe-t">1.0</div></div>
        <div class="big mut fu2">×</div>
        <div class="card fu2" style="text-align:center;width:170px"><p class="mut">Süre</p><div class="big cafe-t">1.5 sa</div></div>
        <div class="big mut fu3">=</div>
        <div class="card fu3" style="text-align:center;width:190px;border-color:var(--cafe)">
          <p class="mut">Ödenecek</p><div class="big cafe-t" data-count="90" data-suffix=" ₺">0 ₺</div>
        </div>
      </div>
      <p class="mut fu4" style="font-size:14px">Örnek: 90 dakikalık kullanım · Fiyat oturum açılırken sabitleşir, oturum sırasında tarife değişikliğinden etkilenmez</p>`
  },
  {
    chapter: CAFE, title: "Uyarı ve Süre Dolunca Kilit",
    narration: "Süre dolmadan birkaç dakika önce operatöre uyarı gider: P C yedi, dört dakika kaldı. Süre bitince ön ödemeli makineler otomatik kilitlenir; müşteri ek süre yükleyince tekrar açılır.",
    html: `
      <div class="card" style="position:relative;width:340px;text-align:center;overflow:hidden">
        <h3 class="cafe-t">PC-07</h3>
        <div class="pulse-red" style="font-size:56px;margin:10px 0">04:00</div>
        <p class="mut">kalan süre</p>
        <div class="slide-in" style="background:rgba(239,68,68,.15);border:1px solid var(--danger);border-radius:10px;padding:10px;margin-top:14px">
          <span class="danger-t" style="font-weight:700">⚠ UYARI: PC-07 — 4 dk kaldı</span>
        </div>
        <div class="lock-in" style="position:absolute;inset:0;background:rgba(11,17,32,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border-radius:16px">
          <svg width="70" height="70" viewBox="0 0 70 70">
            <rect x="14" y="30" width="42" height="32" rx="6" fill="#ef4444"/>
            <path d="M22 30 v-8 a13 13 0 0 1 26 0 v8" fill="none" stroke="#ef4444" stroke-width="6"/>
            <circle cx="35" cy="44" r="5" fill="#1a1205"/>
          </svg>
          <div style="font-size:20px;font-weight:800" class="danger-t">SÜRE DOLDU — KİLİTLİ</div>
          <p class="mut" style="font-size:13px">Ek süre yüklenince bilgisayar açılır</p>
        </div>
      </div>`
  },
  {
    chapter: CAFE, title: "Kapanış, Ödeme ve Rapor",
    narration: "Oturum kapanınca ücret kasaya yazılır, fiş kesilir ve günlük rapor güncellenir. Üyelik sisteminde müşteri bakiye yükler, indirimlerden ve kampanyalardan yararlanır.",
    html: `
      <div class="row">
        <div class="card fu1" style="width:270px">
          <h3 class="cafe-t">ÖDEME FİŞİ</h3>
          <p class="receipt-row r1" style="color:var(--txt)">Oturum: PC-07</p>
          <p class="receipt-row r2" style="color:var(--txt)">Süre: 90 dk</p>
          <p class="receipt-row r3" style="color:var(--txt)">Tutar: 90,00 ₺</p>
          <p class="receipt-row r4" style="color:var(--lib);font-weight:700">Ödeme: Nakit ✓</p>
        </div>
        <div class="card fu2" style="width:300px">
          <h3>GÜNLÜK HASILAT</h3>
          <div style="display:flex;gap:10px;align-items:flex-end;height:110px;margin-top:10px">
            ${[["Pzt",45],["Sal",70],["Çar",55],["Per",90],["Cum",100],["Cmt",80],["Paz",60]].map((d,i)=>
              `<div style="text-align:center"><div class="bar" style="--h:${d[1]}px;height:${d[1]}px;animation-delay:${0.3+i*0.12}s"></div><p class="mut" style="font-size:11px;margin-top:4px">${d[0]}</p></div>`).join("")}
          </div>
        </div>
      </div>
      <div class="chips fu3">
        <span class="chip cafe-t">Günlük rapor</span>
        <span class="chip cafe-t">Üye bakiye yükleme</span>
        <span class="chip cafe-t">İndirim &amp; kampanyalar</span>
      </div>`
  },
  {
    chapter: LIB, title: "Kütüphanede Ödünç Sistemi",
    narration: "İkinci bölüm: kütüphane. Kitap ödünç sistemi, üyelikten iadeye kadar bütün dolaşımı kayıt altına alır.",
    html: `
      <svg width="360" height="180" viewBox="0 0 360 180">
        <rect x="20" y="30" width="320" height="130" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
        <text x="180" y="22" text-anchor="middle" fill="#10b981" font-size="17" font-weight="800">KÜTÜPHANE</text>
        ${[0,1].map(r=>`
          <rect x="40" y="${50+r*55}" width="280" height="8" fill="#1e293b"/>
          ${[0,1,2,3,4,5,6,7].map(c=>`
            <rect x="${46+c*34}" y="${50+r*55-30}" width="22" height="30" rx="2"
              fill="${["#10b981","#14b8a6","#34d399","#0d9488"][(c+r)%4]}" opacity="0.85"/>`).join("")}`).join("")}
      </svg>
      <div class="chips">
        <span class="chip lib-t">Üyelik</span>
        <span class="chip lib-t">Ödünç · 14 gün</span>
        <span class="chip lib-t">İade &amp; ceza</span>
        <span class="chip lib-t">Rezervasyon</span>
      </div>`
  },
  {
    chapter: LIB, title: "Ödünç Verme Adımları",
    narration: "Üye olurken üyelik kartı verilir. Ödünç bankosunda önce üye kartı, sonra kitap okutulur. Sistem üyenin borç durumunu kontrol eder; ödünç süresi genellikle on dört gündür ve aynı anda en fazla beş kitap verilebilir.",
    html: `
      <div class="row" style="align-items:center">
        <div class="card fu1" style="width:200px;text-align:center">
          <svg width="110" height="70" viewBox="0 0 110 70">
            <rect x="6" y="10" width="98" height="50" rx="8" fill="#10b981" opacity="0.9"/>
            <circle cx="28" cy="35" r="10" fill="#0b1120"/>
            <rect x="46" y="26" width="44" height="6" rx="3" fill="#0b1120"/>
            <rect x="46" y="38" width="30" height="6" rx="3" fill="#0b1120"/>
          </svg>
          <h3 class="lib-t" style="margin-top:8px">1 · ÜYE KARTI</h3>
          <p>Kart okutulur, borç durumu kontrol edilir</p>
        </div>
        <div class="big mut fu2">→</div>
        <div class="card fu2" style="width:200px;text-align:center;position:relative;overflow:hidden">
          <div style="position:relative;height:70px">
            ${bookSVG("#10b981","KİTAP")}
            <div class="scanline"></div>
          </div>
          <h3 class="lib-t" style="margin-top:8px">2 · KİTABI TARA</h3>
          <p>Barkod okunur, stok düşer</p>
        </div>
        <div class="big mut fu3">→</div>
        <div class="card fu3" style="width:220px;text-align:center">
          <h3 class="lib-t">3 · ÖDÜNÇ KAYDI</h3>
          <p style="color:var(--txt)">Süre: <b>14 gün</b><br>İade tarihi otomatik belirlenir</p>
        </div>
      </div>
      <div class="card fu4" style="text-align:center">
        <p class="mut" style="margin-bottom:8px">Aynı anda en fazla 5 kitap:</p>
        <div class="row" style="gap:8px;justify-content:center">
          ${[0,1,2,3,4].map(i=>`<div class="floaty" style="animation-delay:${i*0.2}s">${bookSVG(["#10b981","#14b8a6","#34d399","#0d9488","#6ee7b7"][i],"") .replace('font-size="13"','font-size="1"')}</div>`).join("")}
        </div>
      </div>`
  },
  {
    chapter: LIB, title: "İade ve Gecikme Cezası",
    narration: "Kitap iade edilirken sistem gecikmeyi hesaplar: iade günü eksi teslim tarihi, çarpı günlük ceza. Üç gün geciken kitap için günlük beş liradan on beş lira ceza çıkar. Cezası ödenmeyen üye yeni kitap alamaz.",
    html: `
      <div class="row">
        <div class="card fu1" style="width:250px;text-align:center">
          <h3 class="lib-t">İADE</h3>
          <div class="floaty" style="margin:8px auto;width:fit-content">${bookSVG("#10b981","İADE")}</div>
          <p>Kitap raf görevlisine döner,<br>iade kaydı kapanır</p>
        </div>
        <div class="card fu2" style="width:320px;text-align:center;border-color:var(--lib)">
          <h3>GECİKME HESABI</h3>
          <p style="color:var(--txt);font-size:17px;margin:10px 0">
            Gecikme: <b>3 gün</b> × <b>5 ₺/gün</b></p>
          <div class="big lib-t" data-count="15" data-suffix=" ₺">0 ₺</div>
          <p class="mut" style="margin-top:6px">Ceza, iade anında hesaplanır</p>
        </div>
      </div>
      <div class="card fu3" style="border-color:var(--danger);background:rgba(239,68,68,.08);text-align:center">
        <span class="danger-t" style="font-weight:700">⛔ Ceza ödenmeden yeni ödünç ve süre uzatma yapılamaz</span>
      </div>`
  },
  {
    chapter: LIB, title: "Uzatma, Rezervasyon ve Hatırlatma",
    narration: "Süresi dolan kitaplar uzatılabilir; popüler kitaplar için rezervasyon kuyruğu tutulur ve vadesi yaklaşan ödüçler için üye otomatik e-posta ya da S M S ile uyarılır.",
    html: `
      <div class="row">
        <div class="card fu1" style="width:250px;text-align:center">
          <svg width="70" height="70" viewBox="0 0 70 70" style="margin:0 auto">
            <g class="spin" style="transform-origin:35px 35px">
              <path d="M35 8 a27 27 0 1 1 -19 8" fill="none" stroke="#10b981" stroke-width="5" stroke-linecap="round"/>
              <path d="M10 6 L18 20 L4 22 Z" fill="#10b981"/>
            </g>
          </svg>
          <h3 class="lib-t" style="margin-top:8px">SÜRE UZATMA</h3>
          <p>Teslim tarihi ileri alınır<br>(başvuruda bulunulur)</p>
        </div>
        <div class="card fu2" style="width:250px;text-align:center">
          <div class="row" style="gap:8px;justify-content:center;margin:10px 0">
            ${["1","2","3"].map((n,i)=>`<span class="chip lib-t" style="font-size:18px;font-weight:800">${n}</span>`).join("")}
          </div>
          <h3 class="lib-t">REZERVASYON</h3>
          <p>Kitap çıkınca sıra başındaki<br>üye otomatik haberdar edilir</p>
        </div>
        <div class="card fu3" style="width:250px;text-align:center">
          <svg width="90" height="70" viewBox="0 0 90 70" style="margin:0 auto">
            <rect x="6" y="14" width="56" height="40" rx="6" fill="none" stroke="#10b981" stroke-width="3"/>
            <path d="M6 18 L34 38 L62 18" fill="none" stroke="#10b981" stroke-width="3"/>
            <rect x="52" y="30" width="32" height="26" rx="13" fill="#14b8a6" class="floaty"/>
            <text x="68" y="47" text-anchor="middle" fill="#0b1120" font-size="11" font-weight="700">SMS</text>
          </svg>
          <h3 class="lib-t" style="margin-top:8px">HATIRLATMA</h3>
          <p>Vade yaklaşınca e-posta<br>ve S M S uyarısı gider</p>
        </div>
      </div>`
  },
  {
    chapter: "SONUÇ", title: "İki Sistemin Ortak Prensibi",
    narration: "Özetle: internet kafe sistemi zamanı, kütüphane sistemi kitabı yönetir. İkisi de aynı prensiple çalışır: her hareket kaydedilir, her kural otomatik uygulanır. Bizi izlediğiniz için teşekkürler.",
    html: `
      <div class="row">
        <div class="card fu1" style="width:280px;text-align:center;border-color:var(--cafe)">
          <div class="floaty" style="width:fit-content;margin:0 auto">${monitorSVG("⏱","#f59e0b")}</div>
          <h3 class="cafe-t" style="margin-top:8px">ZAMAN</h3>
          <p>İnternet kafe: kullanım süresi ve ücret</p>
        </div>
        <div class="card fu2" style="width:280px;text-align:center;border-color:var(--lib)">
          <div class="floaty d1" style="width:fit-content;margin:0 auto">${bookSVG("#10b981","📖")}</div>
          <h3 class="lib-t" style="margin-top:8px">KİTAP</h3>
          <p>Kütüphane: ödünç ve iade</p>
        </div>
      </div>
      <div class="card fu3" style="text-align:center;border-color:var(--line)">
        <p style="color:var(--txt);font-size:18px">Ortak prensip: <b>Her hareket kaydedilir. Her kural otomatik uygulanır.</b></p>
      </div>
      <h2 class="big fu4">TEŞEKKÜRLER <span class="cafe-t">•</span> <span class="lib-t">İYİ SEYİRLER</span></h2>`
  }
];

/* ============================================================
   OYUNCU MANTIĞI
   ============================================================ */
const stage = document.getElementById("stage");
const chapterEl = document.getElementById("chapter");
const titleEl = document.getElementById("scene-title");
const subtitleEl = document.getElementById("subtitle");
const progressFill = document.getElementById("progress-fill");
const dotsEl = document.getElementById("dots");
const btnPlay = document.getElementById("btn-play");
const btnVoice = document.getElementById("btn-voice");
const btnMusic = document.getElementById("btn-music");

let idx = 0;
let autoPlay = true;
let voiceOn = true;
let started = false;
let advanceTimer = null;
let trVoice = null;

/* Türkçe ses bul */
function pickVoice(){
  const voices = speechSynthesis.getVoices();
  trVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith("tr")) || null;
}
speechSynthesis.onvoiceschanged = pickVoice;
pickVoice();

/* noktalar */
scenes.forEach((s,i)=>{
  const d = document.createElement("div");
  d.className = "dot" + (s.chapter === LIB ? " lib" : "");
  d.title = s.title;
  d.onclick = () => goTo(i);
  dotsEl.appendChild(d);
});

function stopTimers(){
  clearTimeout(advanceTimer);
  speechSynthesis.cancel();
}

function runCounters(root){
  root.querySelectorAll("[data-count]").forEach(el=>{
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const dur = 1400, t0 = performance.now();
    function tick(t){
      const k = Math.min(1,(t-t0)/dur);
      const val = Math.round(target * (1-Math.pow(1-k,3)));
      el.textContent = val.toLocaleString("tr-TR") + suffix;
      if(k<1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

function speak(text, onEnd){
  if(!voiceOn){ 
    const ms = Math.max(6000, text.split(" ").length * 420);
    advanceTimer = setTimeout(onEnd, ms);
    return;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "tr-TR";
  if(trVoice) u.voice = trVoice;
  u.rate = 1.0; u.pitch = 1.0;
  u.onend = onEnd;
  u.onerror = onEnd;
  speechSynthesis.speak(u);
}

function show(i){
  idx = i;
  const s = scenes[i];
  chapterEl.textContent = s.chapter;
  chapterEl.className = s.chapter === LIB ? "lib" : "";
  titleEl.textContent = s.title;
  subtitleEl.textContent = s.narration;
  progressFill.style.width = ((i+1)/scenes.length*100) + "%";
  stage.innerHTML = `<section class="scene active">${s.html}</section>`;
  runCounters(stage);
  [...dotsEl.children].forEach((d,j)=>d.classList.toggle("active", j===i));
  blip();
}

function scheduleNext(){
  if(!autoPlay) return;
  speak(scenes[idx].narration, ()=>{
    if(!autoPlay) return;
    if(idx < scenes.length-1){
      advanceTimer = setTimeout(()=>goTo(idx+1), 1600);
    }
  });
}

function goTo(i){
  stopTimers();
  show(i);
  if(started) scheduleNext();
}

function next(){ if(idx < scenes.length-1) goTo(idx+1); }
function prev(){ if(idx > 0) goTo(idx-1); }

/* ---------- kontroller ---------- */
document.getElementById("btn-next").onclick = ()=>{ autoPlay=false; updatePlayBtn(); next(); };
document.getElementById("btn-prev").onclick = ()=>{ autoPlay=false; updatePlayBtn(); prev(); };
btnPlay.onclick = ()=>{
  autoPlay = !autoPlay;
  updatePlayBtn();
  if(autoPlay) scheduleNext(); else stopTimers();
};
function updatePlayBtn(){
  btnPlay.textContent = autoPlay ? "⏸ Duraklat" : "▶ Devam";
  btnPlay.classList.toggle("on", autoPlay);
}
btnVoice.onclick = ()=>{
  voiceOn = !voiceOn;
  btnVoice.classList.toggle("on", voiceOn);
  if(!voiceOn) speechSynthesis.cancel();
  else if(started) scheduleNext();
};

document.addEventListener("keydown", e=>{
  if(!started) return;
  if(e.key==="ArrowRight") next();
  if(e.key==="ArrowLeft") prev();
  if(e.key===" "){ e.preventDefault(); btnPlay.click(); }
});

/* ---------- basit arayüz sesi ---------- */
let actx = null;
function audioCtx(){
  if(!actx) actx = new (window.AudioContext||window.webkitAudioContext)();
  if(actx.state==="suspended") actx.resume();
  return actx;
}
function blip(){
  try{
    const c = audioCtx();
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = 660; o.type="sine";
    g.gain.setValueAtTime(0.05,c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+0.18);
    o.connect(g).connect(c.destination);
    o.start(); o.stop(c.currentTime+0.2);
  }catch(e){}
}

/* ---------- ambient müzik ---------- */
let musicOn = false, musicNodes = [], musicTimer = null;
const chords = [[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66],[164.81,207.65,246.94]];
function startMusic(){
  const c = audioCtx();
  const master = c.createGain(); master.gain.value = 0.035; master.connect(c.destination);
  chords.forEach(()=>{});
  let ci = 0;
  function playChord(){
    musicNodes.forEach(n=>{ try{n.stop();}catch(e){} });
    musicNodes = [];
    chords[ci%chords.length].forEach(f=>{
      const o = c.createOscillator(), g = c.createGain();
      o.type="sine"; o.frequency.value=f;
      g.gain.setValueAtTime(0,c.currentTime);
      g.gain.linearRampToValueAtTime(1,c.currentTime+1.5);
      g.gain.linearRampToValueAtTime(0,c.currentTime+3.8);
      o.connect(g).connect(master);
      o.start(); o.stop(c.currentTime+4);
      musicNodes.push(o);
    });
    ci++;
  }
  playChord();
  musicTimer = setInterval(playChord, 4000);
}
function stopMusic(){
  clearInterval(musicTimer);
  musicNodes.forEach(n=>{ try{n.stop();}catch(e){} });
  musicNodes = [];
}
btnMusic.onclick = ()=>{
  musicOn = !musicOn;
  btnMusic.classList.toggle("on", musicOn);
  if(musicOn) startMusic(); else stopMusic();
};

/* ---------- başlangıç ---------- */
document.getElementById("start-btn").onclick = ()=>{
  document.getElementById("start-overlay").style.display = "none";
  started = true;
  audioCtx();
  updatePlayBtn();
  show(0);
  scheduleNext();
};
