// ========================================================
// CEN315 Test Engineering - 5 Full-Length Exam Scenarios (50 pts each)
// Modeled directly on Dr. Yunus Emre Cogurcu's Midterm Exam format
// ========================================================

const SCENARIOS = [
  {
    id: 1,
    badge: "Senaryo 1 • Group 1-10 Benzeri • Final Simülasyonu",
    title: "BistroPulse Online Sipariş & Ödeme Mikroservisi",
    points: 50,
    weeks: "Week 7, 8, 10, 11, 12",
    summary: "Bistro Order Service (Python/Flask) + Payments servisi üzerinde Hypothesis, Locust (open/closed), Soak memory leak, STRIDE/ZAP, Docker/CI ve TCK 243/244 release baskısı.",
    context: `BistroPulse, iki Docker servisinden oluşan bir restoran sipariş platformudur:
• bistro (port 8080): Sipariş yönetimi (OPEN → PAID / CANCELLED), hesap bölme (split_bill) ve indirim (≥ 362.10 TL için %5 indirim).
• payments (port 8081): Harici ödeme servisi. bistro servisi PaymentClient aracılığıyla Idempotency-Key + exponential backoff (0.35s, 0.70s, 1.40s) ile çağrı yapar.

Verilen Rapor Özetleri:
1) Stateful Hypothesis Test Çıktısı (shrunk):
   add_item("kebab", 25000) -> pay_order() -> add_item("ayran", 4000)
   AssertionError: Model expected HTTP 409 Conflict on PAID order, got 200 OK!

2) Locust Performans Karşılaştırması (hedef: 50 RPS, p95 < 300 ms):
   • Closed Model (10 sanal kullanıcı): Throughput = 24 RPS, p95 = 95 ms, Error = 0%
   • Open Model (50 RPS sabit varış):   Throughput = 38 RPS, p95 = 1,420 ms, Error = 14% (timeout)
   • 4 Saatlik Soak Testi (15 RPS):     Error = 0%, p95: 45 ms -> 110 ms, RAM (RSS): 85 MB -> 640 MB (sürekli artıyor)

3) Dockerfile (geliştiricinin yazdığı):
   FROM python:3.13-slim
   WORKDIR /app
   COPY . .
   RUN pip install -r requirements.txt
   CMD ["python", "-m", "pytest", "-q"]`,
    parts: [
      {
        label: "a",
        points: 12,
        pc: "[PÇ2b, PÇ4a]",
        prompt: "1) split_bill(total_kurus, people, tip_percent) fonksiyonu için Scott Wlaschin kalıplarından yararlanarak 2 farklı Hypothesis property'si yazın (kısa Python/pseudocode veya net ifade). 2) 'Siparişe pozitif fiyatlı yeni bir yemek eklemek faturayı asla azaltmaz' property'sinin 362.10 TL (%5 indirim) eşiğinde neden fail vereceğini sayısal bir örnekle açıklayın. 3) Yukarıdaki shrunk stateful çıktısının ne anlama geldiğini ve bu karşı-örneği neden kalıcı bir regression testine çevirmeniz gerektiğini yazın.",
        rubric: `• split_bill Property'leri (4p — her biri 2p):
  - Invariant 1 (Toplam korunumu): sum(split_bill(total, people, tip)) == grand_total (kuruş kaybı yok).
  - Invariant 2 (Adil bölüşüm / uzunluk): len(shares) == people ve max(shares) - min(shares) <= 1.
  - (Alternatif geçerli: tüm paylar >= 0; tip_percent == 0 iken sum(shares) == total.)
• İndirim Eşiği Tuzağı (4p):
  - Sipariş 360.00 TL iken indirim yoktur → fatura 360.00 TL.
  - 3.00 TL'lik ürün eklenince ara toplam 363.00 TL olur → %5 indirim devreye girer → fatura 363.00 × 0.95 = 344.85 TL'ye DÜŞER!
  - Bu durum kod hatası değil, eşik kırılmasını unutan yanlış bir property varsayımıdır.
• Shrunk Stateful Trace & Regression Test (4p):
  - 3 adımlık iz doğrudan bir bug raporu gibi okunur: Gerçek sistem ödenmiş (PAID) siparişe yeni ürün eklenmesine izin veriyor (state machine ihlali).
  - PBT rastgele örnekleme yaptığı için gelecek koşularda aynı diziye denk gelmeyi şansa bırakmamak adına bu shrunk dizi kalıcı bir example/regression testine (pytest) dönüştürülmelidir.`
      },
      {
        label: "b",
        points: 14,
        pc: "[PÇ2a, PÇ2b]",
        prompt: "1) Locust'ta Closed Model neden p95 = 95 ms gibi 'harika' bir sonuç verirken Open Model p95 = 1,420 ms ile patladı? Bu yanlılığın teknik adını yazın. 2) Closed Model ile saniyede 150 istek (λ = 150 req/s) üretmek istiyoruz; her istek R = 0.20 sn sürüyor ve her kullanıcı istek sonrası Z = 1.80 sn düşünüyor (think time). Little's Law ile kaç sanal kullanıcı (N) gerektiğini ve sunucuda o an aktif işlemde kaç istek (L) olacağını hesaplayın. 3) 4 saatlik soak testinde Error = 0% olmasına rağmen bu sonucu 'PASS' kabul eder misiniz? Neden?",
        rubric: `• Closed vs Open & Coordinated Omission (5p):
  - Closed modelde sabit 10 sanal kullanıcı cevap gelmeden yeni istek atmaz; sunucu yavaşladıkça gelen yük de otomatik düşer (24 RPS'te kalmış) ve en yavaş anlarda daha az ölçüm alınır.
  - Teknik adı: Coordinated Omission (Koordineli Atlama). Open model gerçek kullanıcılar gibi sabit 50 RPS göndermeye devam ettiği için kuyruk birikmesini ve gerçek kırılmayı açığa çıkardı.
• Little's Law Hesabı (5p):
  - Tam kullanıcı döngüsü: W_total = R + Z = 0.20 + 1.80 = 2.00 sn.
  - Gerekli sanal kullanıcı: N = λ × (R + Z) = 150 × 2.00 = 300 sanal kullanıcı!
  - Sunucuda o an aktif işlemde olan istek sayısı: L = λ × R = 150 × 0.20 = 30 aktif istek (kalan 270 kullanıcı düşünme aşamasındadır).
• Soak Test Yorumu (4p):
  - HAYIR, PASS kabul edilmez — bu net bir DEFECT'tir (Software Aging / Memory Leak)!
  - Sabit yük altında bellek (85 MB → 640 MB) ve p95 (45 ms → 110 ms) sürekli tırmanıyorsa hiçbir istek henüz fail vermemiş olsa bile süreç uzun vadede OOM/çökme yaşayacaktır.`
      },
      {
        label: "c",
        points: 12,
        pc: "[PÇ4a, PÇ4b]",
        prompt: "1) bistro ↔ payments güven sınırında (trust boundary) 2 farklı STRIDE tehdidi ve her birinin kırdığı güvenlik özelliğini yazın. 2) Yukarıdaki Dockerfile'da CI build süresini yavaşlatan hatayı gösterip düzeltin. 3) GitHub Actions ci.yml dosyasında neden 'permissions: contents: read' konur, neden 'ruff' pytest'ten önce koşar ve neden Locust/ZAP testleri bu hızlı PR workflow'unun dışında bırakılır?",
        rubric: `• STRIDE & Güvenlik Özelliği (4p — her biri 2p):
  - Spoofing → Authentication kırılır (sahte 'ödeme başarılı' webhook'u göndermek).
  - Tampering → Integrity kırılır (ağdaki ödeme tutarını değiştirmek).
  - Information Disclosure → Confidentiality kırılır (ödeme/kart bilgisinin şifresiz HTTP ile gitmesi veya loglanması).
  - Denial of Service → Availability kırılır (payments yavaşlayınca bistro thread'lerinin kilitlenmesi). (İkisi yeterli!)
• Dockerfile Layer Caching Düzeltmesi (4p):
  - Hata: COPY . . satırı RUN pip install'dan önce yazılmış. Kodda tek satır değişse bile Docker cache bozulur ve tüm paketler sıfırdan indirilir.
  - Düzeltme: Önce 'COPY requirements.txt .' sonra 'RUN python -m pip install --no-cache-dir -r requirements.txt', en son 'COPY . .' yazılmalı.
• GitHub Actions ci.yml Gerekçeleri (4p):
  - permissions: contents: read → Least privilege (job repoyu sadece okur, push/değişiklik yapamaz).
  - ruff önce koşar → Ucuz/hızlı kontrol (fail fast), basit yazım/stil hatasını saniyeler içinde keser.
  - Locust/ZAP hariç → Paylaşımlı CI donanımında Locust güvenilmez/flaky olur; ZAP/Locust çalışan Docker servis yığını gerektirir, PR CI ise hızlı ve deterministik tests/unit koşmalıdır.`
      },
      {
        label: "d",
        points: 12,
        pc: "[PÇ9a, PÇ6a]",
        prompt: "Cuma akşamı canlıya çıkıştan 2 saat önce ürün müdürü şu iki şeyi istiyor: (i) 'PAID siparişe ürün ekleniyor' hatasını yakalayan testi @pytest.mark.skip ile geçici kapatıp CI'ı yeşile çevir, (ii) 'İçimiz rahat etsin diye' entegre olacağımız harici bankanın canlı test/sandbox sitesine bankadan yazılı izin almadan ZAP Active Scan çalıştır. Ekibe 5–8 cümlelik profesyonel bir mesaj yazın: neyi yapmayacağınızı, teknik/yasal riskleri, bulguyu nereye kaydedeceğinizi ve kimin ne yapacağını açıkça belirtin.",
        rubric: `Puanlama Rubriği (12p — Vize 11d standartında):
• Net Red & Profesyonel Ton (3p): Hem testin skip edilmesini hem de izinsiz ZAP Active Scan'i net ama yapıcı bir dille reddetme.
• Yasal & Etik Risk (3p): Bankanın kendi mülkiyetindeki sisteme yazılı izin ve kapsam (scope) belgesi olmadan ZAP Active Scan (hatta spider/passive) çalıştırmanın TCK Madde 243 (yetkisiz erişim) ve 244 (sistemi engelleme/bozma) kapsamında suç olduğunu belirtme.
• Teknik & İş Riski (2p): PAID siparişe ürün ekleme bug'ını skip etmenin finansal tutarsızlığa (ödenmiş siparişin değişmesi / gelir kaybı) yol açacağını ve testi gizlemenin hatayı çözmediğini belirtme.
• Kayıt & İzlenebilirlik (2p): State-machine defect'ini issue tracker / defect log'a (shrunk repro adımlarıyla) ve kalan riskleri release notes / risk kaydına yazma.
• Somut Aksiyon Planı & Sahiplik (2p): Geliştiricinin PAID kontrolünü düzeltip (409 Conflict) CI'da regresyon testini yeşile geçirmesi; güvenlik için ise önce bankadan yazılı izin + kapsam alınana kadar taramanın yalnızca kendi lokal/staging bistro ortamımızda yapılması.`
      }
    ]
  },
  {
    id: 2,
    badge: "Senaryo 2 • Pairwise, Security & Chaos",
    title: "KargoKilit Akıllı Dolap Rezervasyon Sistemi",
    points: 50,
    weeks: "Week 9, 10, 11",
    summary: "Akıllı kargo dolabı API'si: PICT/Pairwise kombinasyon & alt sınırlar, constraints/masking, SQLi (AND önceliği) + IDOR, 2-replica Chaos deneyi tasarımı ve izinsiz/pik-saat baskısı.",
    context: `KargoKilit, kullanıcıların akıllı kargo dolabı kiraladığı bir web API'sidir.
1) Rezervasyon Parametreleri:
   • LockerSize:   Small, Medium, Large, XL          (4 değer)
   • DeliveryType: SameDay, Standard, LockerPickup, Return (4 değer)
   • Payment:      CreditCard, DebitCard, Wallet     (3 değer)
   • Notification: SMS, Email, Push                  (3 değer)
   • Membership:   Guest, Prime                      (2 değer)
   (Geçersiz test değeri olarak Weight parametresinde ~-1 ve ~999 da eklenmek isteniyor.)

2) Mevcut Login ve Dolap Sorgu Kodu (Python/SQLite):
   # Login:
   q = "SELECT * FROM users WHERE email = '" + email + "' AND pass = '" + pwd + "';"
   cursor.execute(q)

   # Dolap detayı (oturum açmış kullanıcı current_user_id):
   @app.get("/api/lockers/<int:locker_id>")
   def get_locker(locker_id):
       return db.fetch_locker(locker_id)

3) Altyapı: Nginx reverse proxy arkasında 2 adet uygulama replica'sı (app1, app2) ve ortak 1 PostgreSQL veritabanı.`,
    parts: [
      {
        label: "a",
        points: 14,
        pc: "[PÇ2b]",
        prompt: "1) Yukarıdaki 5 parametrenin toplam kombinasyon sayısını, 2-way (pairwise) alt sınırını ve 3-way alt sınırını hesaplayın. 2) 'DeliveryType = Return iken Payment sadece Wallet veya CreditCard olabilir (DebitCard yasak)' kuralını PICT constraint sözdizimiyle yazın; bu satırları üretim sonrası elle silmenin neden yanlış olduğunu açıklayın. 3) PICT'te invalid değerlerin (~-1, ~999) neden hiçbir zaman iki invalid değer aynı satırda olacak şekilde eşleştirilmediğini (masking) açıklayın.",
        rubric: `• Kombinasyon & Alt Sınır Hesapları (5p):
  - Toplam: 4 × 4 × 3 × 3 × 2 = 288 kombinasyon.
  - 2-way (pairwise) alt sınır: En büyük 2 parametre → 4 × 4 = 16 test.
  - 3-way alt sınır: En büyük 3 parametre → 4 × 4 × 3 = 48 test.
• PICT Constraint & Elle Silme Tuzağı (5p):
  - Örnek PICT: IF [DeliveryType] = "Return" THEN [Payment] <> "DebitCard"; (veya IN {"Wallet", "CreditCard"}).
  - Sonradan elle silme hatası: İmkânsız bir satırı (ör. Return + DebitCard + XL + Push + Prime) sildiğinde, o satırın içindeki GEÇERLİ çiftleri de (ör. XL + Push, DebitCard + Prime) silersin; başka satır kapsamıyorsa pairwise coverage bozulur!
• Invalid Values (~) & Masking (4p):
  - Bir test satırında iki invalid değer yan yana gelirse sistem ilk kontrol ettiği geçersiz değerde isteği anında reddeder (400 Bad Request); ikinci geçersiz değerin doğrulama koduna hiç ulaşılmaz (ilk hata ikinciyi maskeler). Bu yüzden PICT her ~ değeri yalnızca geçerli (valid) değerlerle eşleştirir.`
      },
      {
        label: "b",
        points: 12,
        pc: "[PÇ4a, PÇ4b]",
        prompt: "1) Login sorgusunda saldırganın email alanına yalnızca `' OR '1'='1` yazması neden çoğu zaman admin girişi için YETMEZ? Saldırganın ne eklemesi gerekir? 2) Login sorgusunu SQL Injection'a karşı güvenli hale getirin (parameterized query) ve sadece tek tırnak (') karakterini silmenin neden yeterli olmadığını açıklayın. 3) `/api/lockers/<locker_id>` endpoint'indeki açığın adını (OWASP 2025 koduyla) yazın; `locker_id`'yi UUID yapmak bu açığı çözer mi? Gerçek çözümü kodla gösterin.",
        rubric: `• SQLi AND Önceliği & Yorum Karakteri (4p):
  - SQL'de AND, OR'dan yüksek önceliklidir: (email = '') OR ('1'='1' AND pass = 'x') ifadesi şifre uymadığı için FALSE döner (veya tırnak dengesi bozulur).
  - Saldırganın sorgunun kalanını (AND pass = ...) yok etmek için SQL yorum karakteri (--) eklemesi gerekir (ör. admin@kargo.com'-- veya ' OR 1=1--).
• Parameterized Query & Tırnak Silme Tuzağı (4p):
  - Güvenli kod: cursor.execute("SELECT * FROM users WHERE email = ? AND pass = ?;", (email, pwd))
  - Neden tırnak silmek yetmez: Sayısal enjeksiyonlarda tırnak yoktur (WHERE id = 1 OR 1=1), encoding hileleri filtreyi aşar ve O'Brien gibi meşru girdileri bozar; parameterized query ise SQL komutu ile veriyi tamamen ayrı gönderir.
• IDOR (A01:2025 Broken Access Control) & Gerçek Çözüm (4p):
  - Açık: IDOR (A01:2025 Broken Access Control; ayrıca SQLi = A05:2025 Injection!).
  - UUID yapmak tek başına ÇÖZMEZ (security through obscurity — UUID logdan/linkten sızarsa yine erişilir).
  - Gerçek çözüm: Sunucu tarafında yetkilendirme kontrolü (if locker.owner_id != current_user_id: abort(403)).`
      },
      {
        label: "c",
        points: 12,
        pc: "[PÇ2b, PÇ4a]",
        prompt: "KargoKilit'in app1 + app2 (Nginx proxy) mimarisi için bir Chaos Engineering deneyi tasarlayın: 1) Ölçülebilir Steady State (neden sadece ortalama yanıt süresi yetmez?), 2) Çürütülebilir Hipotez, 3) Blast Radius ve başlangıç zamanı, 4) Açık Stop Condition — ve Stop Condition ile uygulama içi Circuit Breaker arasındaki farkı 1–2 cümleyle netleştirin.",
        rubric: `• Steady State (3p):
  - Kullanıcıya yansıyan metrikler: başarılı rezervasyon oranı ≥ %99.5, p95 < 250 ms, 5xx hata oranı < %0.5.
  - Sadece ortalama (mean) yetmez çünkü failover sırasında %5'lik kesim 3 sn timeout yaşasa bile hızlı istekler ortalamayı düşük gösterir.
• Çürütülebilir Hipotez (3p):
  - "Orta düzey yükte app1 durdurulduğunda (docker compose stop app1), Nginx trafiği app2'ye aktaracak; 5xx oranı %1'in altında ve p95 < 300 ms sınırında kalacaktır." (Sınır aşılırsa hipotez çürütülür.)
• Blast Radius & Zamanlama (3p):
  - Önce staging'de, prod'da sakin saatte ve müdahale ekibi hazırken yalnızca tek bir container/replica (app1) ile başlanır — ortak PostgreSQL veritabanı da izlenir (shared dependency!).
• Stop Condition vs Circuit Breaker (3p):
  - Stop condition örneği: "5xx > %2 veya p95 > 1 sn (30 sn boyunca) ya da monitoring körleşirse deneyi hemen durdur ve app1'i geri aç."
  - Fark: Stop condition chaos DENEYİNE aittir (deneyi kesme kuralı); circuit breaker ise UYGULAMA KODUNUN İÇİNDEKİ dayanıklılık tasarım desenidir.`
      },
      {
        label: "d",
        points: 12,
        pc: "[PÇ9a, PÇ6a]",
        prompt: "Müdürünüz toplantıda şöyle diyor: 'ZAP taraması sıfır High alert verdi, demek ki sitemiz %100 güvenli; ayrıca müşteriler görsün diye ilk Chaos Kong (tüm AWS region kapatma) deneyimizi doğrudan bu Cuma akşamı en yoğun saatte production'da yapalım.' Ekibe 5–8 cümlelik net bir mühendislik mesajı yazın.",
        rubric: `Puanlama Rubriği (12p):
• ZAP "0 High Alert" Yanılgısını Düzeltme (3p): Sıfır high alert'in %100 güvenlik demek olmadığını; ZAP'ın görmediği endpoint'leri, IDOR (A01), iş mantığı açıklarını, A06 Insecure Design'ı ve 3. parti kütüphane açıklarını (SCA/A03) kaçırabileceğini belirtme.
• Pik Saatte Region-Kill Chaos'u Reddetme (3p): İlk deneyi pik saatte tüm Region (maksimum blast radius!) üzerinde yapmanın büyük kesinti riski taşıdığını; Honeycomb vakasında olduğu gibi önce staging'de, sonra sakin saatte en küçük blast radius (tek replica → AZ) ve stop condition + hazır ekiple ilerlenmesi gerektiğini belirtme.
• Risk Kaydı & Şeffaflık (3p): Güvenlik kapsam boşluklarını (IDOR manuel testi, SCA, STRIDE) ve failover varsayımlarını risk/test planına kaydetme.
• Somut Aksiyon & Sahiplik (3p): Güvenlik ekibinin/testçilerin IDOR & business logic manuel testi + SCA taraması yapması; SRE/DevOps ekibiyle önce staging GameDay ve sakin saatte tek-replica chaos deneyi planlanması.`
      }
    ]
  },
  {
    id: 3,
    badge: "Senaryo 3 • Reliability Matematiği & TLA+",
    title: "PayFlow Bulut Ödeme & Envanter Platformu",
    points: 50,
    weeks: "Week 8, 11",
    summary: "Exponential reliability, MTBF çift sayma tuzağı, seri-paralel hesap, Common-Cause Failure, Tail at Scale (1-0.99^n), Retry Storm, TLA+ Safety vs Liveness + Fairness ve Error Budget tükenmesi.",
    context: `PayFlow ödeme platformunun mimari ve güvenilirlik verileri:
• Seri çalışan 3 temel bileşen: API Gateway (A = 0.9995), Inventory DB (A = 0.999), External Payment Provider (A = 0.998).
• Sunucu donanımı: Sabit arıza hızı (exponential model), MTTF = 40,000 saat.
• Genç bir mühendis sunumunda şu iki formülü aynı slayta yazmış:
    MTBF = MTTF + MTTR    ve    A = MTBF / (MTBF + MTTR)
• Ayrıca bir kullanıcı isteği, arka planda 10 bağımsız mikroservise paralel fan-out yapıyor; her mikroserviste isteklerin %1'i 1 saniyeden uzun sürüyor.
• PayFlow'un TLA+ sipariş tasarımı iki özellik içeriyor:
    Safety:   Always (bir sipariş en fazla 1 kez ücretlendirilir)
    Liveness: Eventually (kabul edilen her sipariş eninde sonunda tamamlanır)`,
    parts: [
      {
        label: "a",
        points: 14,
        pc: "[PÇ2a, PÇ2b]",
        prompt: "1) MTTF = 40,000 saat olan sunucunun 1 yıl (8,760 saat) ve tam 40,000 saat (kendi MTTF'i) boyunca arızalanmadan çalışma olasılıklarını hesaplayın (e^-0.219 ≈ 0.803, e^-1 ≈ 0.368). Sonuç neyi gösterir? 2) Genç mühendisin aynı slayta yazdığı iki MTBF formülü neden aynı anda DOĞRU OLAMAZ? İki tanımı (tam döngü vs IEC 60050-192) netleştirin. 3) 3 seri bileşenin toplam availability'sini ve yıllık tahmini downtime'ını (saat) hesaplayın. 4) Aynı container image'ını koşan 2 web sunucusu neden 1 - (1 - R)^2 formülünün varsaydığı anlamda tam bağımsız paralel sistem değildir?",
        rubric: `• Exponential Reliability Hesabı (4p):
  - λ = 1 / 40,000 saat^-1.
  - R(8,760) = e^(-8760/40000) = e^(-0.219) ≈ 0.803 (%80.3).
  - R(40,000) = e^(-1) ≈ 0.368 (%37) → Sunucuların ~%63'ü daha kendi MTTF'ine bile ulaşmadan bozulur!
• MTBF Çift Sayma Hatası (3p):
  - İkisini birlikte kullanmak MTTR'yi paydada İKİ KEZ sayar!
  - Tam döngü tanımı: MTBF = MTTF + MTTR ise A = MTTF / MTBF olmalıdır.
  - IEC 60050-192 tanımı: MTBF onarım süresini içermez (MTTF yerine geçer), o zaman A = MTBF / (MTBF + MTTR) olur.
• Seri Sistem Availability & Downtime (4p):
  - A_sistem = 0.9995 × 0.999 × 0.998 ≈ 0.9965 (%99.65).
  - Yıllık downtime = (1 - 0.9965) × 8,760 ≈ 30.6 saat (hızlı kontrol: 0.0005 + 0.001 + 0.002 = 0.0035 → × 8760 = 30.66 saat).
• Common-Cause Failure (3p):
  - Aynı container image'ındaki iki sunucu aynı kod bug'larını, aynı load balancer'ı, DNS'i, sertifikayı veya veritabanını paylaşır; donanım arızasına karşı korur ama yazılım bug'ına karşı korumaz (bağımsızlık varsayımı bozulur).`
      },
      {
        label: "b",
        points: 10,
        pc: "[PÇ2a, PÇ2b]",
        prompt: "1) Bir kullanıcı isteği 10 bağımsız mikroservisin hepsinden cevap beklediğinde, isteğin 1 saniyeden uzun sürme olasılığını hesaplayın (0.99^10 ≈ 0.9044). Bu sayı 100 sunucuda kaça çıkar (0.99^100 ≈ 0.366)? 2) Bir servis yavaşladığında timeout → anında retry döngüsü nasıl bir çöküş yaratır ve 'exponential backoff with jitter' bunu nasıl çözer?",
        rubric: `• Tail at Scale Hesabı (5p):
  - 10 sunucu: Hepsinin hızlı olma olasılığı 0.99^10 ≈ 0.9044 → En az birinin yavaş olma olasılığı 1 - 0.9044 = 0.0956 (%9.6)!
  - 100 sunucu: 1 - 0.99^100 ≈ 1 - 0.366 = 0.634 (%63.4)!
  - Ders: Tek sunucudaki küçük %1'lik p99 kuyruk, dağıtık fan-out ile kullanıcıların çoğunu vurur.
• Retry Storm & Exponential Backoff with Jitter (5p):
  - Aşırı yük timeout'a yol açar → istemciler anında retry atar → retry'lar yükü katlayarak Retry Storm (kaskad çöküş) yaratır.
  - Exponential backoff bekleme sürelerini üstel artırarak sunucuya nefes aldırır; jitter (rastgelelik) ise tüm istemcilerin aynı milisaniyede senkronize saldırmasını (thundering herd) önler.`
      },
      {
        label: "c",
        points: 14,
        pc: "[PÇ2b, PÇ4a]",
        prompt: "1) PayFlow'un TLA+ modelinde Safety ('Always') ile Liveness ('Eventually') arasındaki farkı ve her birinin nasıl bir counterexample ile çürütüldüğünü açıklayın. 2) Sistemin Safety kuralını %100 sağlarken müşterileri sonsuza dek bekletmesi mümkün müdür? Fairness varsayımı burada ne rol oynar? 3) TLC 25 adımlık bir counterexample izi bulduğunda, hemen prod kodunu değiştirmeden önce neyi kontrol edersiniz? Ayrıca bir kesintide hangi kısmı TLA+ ile, hangi kısmı çalışan sistemde Chaos ile incelersiniz?",
        rubric: `• Safety vs Liveness & Counterexample Formları (5p):
  - Safety ('Always' — kötü bir şey asla olmaz: çifte ücret yok) sonlu bir izle (finite trace) çürütülür.
  - Liveness ('Eventually' — iyi bir şey eninde sonunda olur: sipariş tamamlanır) sonsuz bir döngüyle (infinite loop) çürütülür.
• Deadlock & Fairness (4p):
  - Evet mümkündür! Hiçbir siparişi işlemeyen (deadlock) sistem 0 ≤ 1 olduğu için Safety'yi %100 sağlar ama Liveness'ı bozar.
  - Fairness (adalet) olmadan model, çalışmaya hazır bir işlemin sonsuza dek ertelenmesine izin verir ve sahte liveness ihlali üretir.
• Counterexample Denetimi & TLA+ vs Chaos Rolleri (5p):
  - 25 adımlık izi prod sisteminin gerçek varsayımlarıyla karşılaştırırsın (her adım gerçek sistemde gerçekten mümkün mü, yoksa model eksik kısıtlı mı?).
  - TLA+: protokol mantığı, concurrency, sırasız/tekrarlanan mesajlar, deadlock ve 30+ adımlık nadir interleaving'ler.
  - Chaos: gerçek altyapı, OS/ağ timeout'ları, LB health check, CPU/RAM darboğazları ve ekip MTTR'ı.`
      },
      {
        label: "d",
        points: 12,
        pc: "[PÇ9a, PÇ6a]",
        prompt: "PayFlow'un aylık %99.9 SLO'su (yaklaşık 43 dakika error budget) dün yaşanan 50 dakikalık DNS + retry fırtınası yüzünden %100 tükendi (üstelik son 2 haftada DORA deployment rework rate de ciddi arttı). Buna rağmen Satış Direktörü, henüz yeterince test edilmemiş yeni bir kampanya ödeme özelliğinin bu akşam canlıya çıkmasında ısrar ediyor. Ekibe 5–8 cümlelik SRE / Test Mühendisliği mesajı yazın.",
        rubric: `Puanlama Rubriği (12p):
• Error Budget & DORA Kanıtı (3p): 30 günlük %99.9 SLO bütçesinin (~43 dk) 50 dk kesintiyle tamamen tükendiğini ve artan DORA rework rate'in yeni özellik yerine kararlılığa odaklanmayı gerektirdiğini net verilerle koyma.
• Net Karar (3p): Error budget politikası gereği riskli/testi eksik yeni özelliğin bu akşam prod'a çıkmasını onaylamadığını (Continuous Delivery manuel kapısı) açıkça belirtme.
• Risk & Kayıt (3p): Yeni özelliğin mevcut retry/timeout zayıflığı üstüne eklenmesinin SLA ihlali ve müşteri kaybı riski doğurduğunu belirtip, olayı postmortem ve release risk kaydına işleme.
• Somut Plan & Sahiplik (3p): Önce dünkü DNS/retry fırtınasının kök nedenini (backoff+jitter, circuit breaker, chaos doğrulaması) kapatacak reliability düzeltmelerine öncelik verme; yeni özellik için net çıkış kriteri (staging testleri + SLO toparlanması / canary planı) ve sahiplerini belirleme.`
      }
    ]
  },
  {
    id: 4,
    badge: "Senaryo 4 • Formal Methods, FIT & CI/CD",
    title: "DriveSafe Otonom Araç Fren & ECU Kontrolcüsü",
    points: 50,
    weeks: "Week 8, 12",
    summary: "ECU FIT vs MTTF aritmetik çelişkisi, 10.000 sunuculu telemetri filosu N+1 denetimi, Ariane 5 / Abstract Interpretation, DO-178C/DO-333 & ISO 26262, GitHub Actions/Dockerfile hata ayıklama.",
    context: `DriveSafe, yeni elektrikli SUV modeli için önceki sedan modelinden uyarlanan bir Fren ECU yazılımı ve bulut telemetri filosu geliştiriyor.

1) Tedarikçi Güvenilirlik Raporu (Denetlenecek!):
   • ECU Şartnamesi: 15 yıl sürekli çalışma (~131,000 saat), güvenlik kritik hedef < 10 FIT (1 FIT = 10^9 cihaz-saat başına 1 arıza).
   • Tedarikçi Sonucu: "Weibull ve hızlandırılmış termal testle öngörülen MTTF > 250,000 saat elde edildi — şartname fazlasıyla aşıldı!"
   • Telemetri Veri Merkezi: 10,000 sunucu, tek sunucu MTBF = 50,000 saat, N+1 yedeklilik; "Five Nines (%99.995) sağlandı."

2) CI Workflow Dosyası (.github/workflows/ci.yml — 4 hata içeriyor!):
   on: [push]
   jobs:
     test:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v6
         - run: python -m pytest -q
         - run: python -m ruff check .
         - run: ./flash_and_test_ecu_board.sh  # Labdaki fiziksel ECU kartına yazar`,
    parts: [
      {
        label: "a",
        points: 14,
        pc: "[PÇ2a, PÇ2b]",
        prompt: "1) Tedarikçinin ECU raporundaki büyük aritmetik çelişkiyi adım adım hesaplayarak çürütün (< 10 FIT kaç saat MTTF ister? 250,000 saat kaç FIT eder? 15 yıl hayatta kalma olasılığı e^(-131/250) ≈ 0.59 ne anlama gelir?). 2) Telemetri veri merkezindeki 2 çelişkiyi bulun (Five Nines iddiası ve günde kaç sunucu arızası beklenir → N+1 neden yetmez?).",
        rubric: `• ECU FIT vs MTTF Çelişkisi (8p):
  - 1 FIT = 1 / 10^9 saat^-1 → < 10 FIT demek λ < 10 / 10^9 = 10^-8 saat^-1 → MTTF = 1/λ > 100,000,000 (100 MİLYON) saat!
  - Ulaşılan 250,000 saat → λ = 1/250,000 = 4,000 FIT (istenen < 10 FIT hedefinin 400 katı KÖTÜ!).
  - 15 yıl (~131,000 saat) sağ kalma olasılığı R(131,000) = e^(-131/250) ≈ %59 — araçların ~%41'inin ECU'su 15 yıl dolmadan bozulur (safety-critical için kabul edilemez)!
• Veri Merkezi 2 Çelişkisi (6p):
  - Çelişki 1: Five Nines %99.999'dur, %99.995 Five Nines değildir!
  - Çelişki 2: 10,000 sunucu / 50,000 saat = 0.2 arıza/saat → 0.2 × 24 = 4.8 (~5 sunucu arızası/gün)! Günde ~5 makine bozulurken sadece 1 yedek (N+1) yetersizdir.`
      },
      {
        label: "b",
        points: 12,
        pc: "[PÇ2b, PÇ4a]",
        prompt: "1) Eski sedan modelinden alınan 64-bit float → 16-bit signed int hız dönüşümünde Ariane 5 Flight 501 benzeri bir taşma (overflow) riski var. Static Analysis içindeki Abstract Interpretation bu taşmayı kodu çalıştırmadan nasıl yakalar ve 'sound over-approximation' yüzünden ne gibi bir yan etkisi (trade-off) vardır? 2) ISO 26262 (ASIL C/D vs ISO 21448) ve havacılıktaki DO-178C / DO-333 standartları formal yöntemler konusunda neye izin verir, neyi hâlâ zorunlu tutar?",
        rubric: `• Abstract Interpretation & Ariane 5 (6p):
  - Ariane 5'te Ariane 4'ten yeniden kullanılan korumasız 64-bit float → 16-bit signed int dönüşümü daha hızlı yörüngede overflow oldu (üstelik kalkış sonrası gereksizdi).
  - Abstract interpretation olası değer kümelerini aralık (interval) gibi özetlerle takip eder; aralık 16-bit signed int sınırını (-32768..32767) aşıyorsa taşma uyarısı verir (Polyspace).
  - Trade-off: Sound over-approximation gerçek bug'ı kaçırmamak için bazen aslında ulaşılamayacak yollarda da false positive üretebilir.
• ISO 26262 & DO-178C / DO-333 (6p):
  - ISO 26262 elektrik/elektronik sistem arızalarını ele alır ve yarı-formal/formal yöntemleri özellikle ASIL C ve D'de önerir. Arıza olmadan algılama/tasarım sınırlarından doğan tehlikeler ayrı standarttadır: ISO 21448 (SOTIF).
  - DO-178C + DO-333 formal yöntemlerin bazı testlerin yerine belirli doğrulama hedeflerini karşılamasına izin verir; AMA hedef donanım üzerindeki gereksinim bazlı testler (target hardware testing: sensör gürültüsü, aktüatör tepkisi, sıcaklık/voltaj) hâlâ zorunludur!`
      },
      {
        label: "c",
        points: 12,
        pc: "[PÇ4a, PÇ4b]",
        prompt: "Yukarıdaki `.github/workflows/ci.yml` dosyasındaki 4 mühendislik/güvenlik hatasını tespit edip her biri için doğru çözümü yazın (trigger/permissions, action sabitleme, step sırası ve runner tipi).",
        rubric: `4 Hata & Çözümü (her biri 3p = 12p):
1. Eksik permissions (ve pull_request trigger): 'permissions: contents: read' eklenmeli (least privilege) ve PR'larda da çalışması için 'on: [push, pull_request]' olmalı.
2. Hareketli Action tag'i (@v6): 'actions/checkout@v6' mutable bir tag'dir (supply-chain riski); tam 40 karakterlik immutable commit SHA'ya sabitlenmeli.
3. Yanlış test sırası (pytest önce, ruff sonra): Ucuz/hızlı static/lint kontrolü ('ruff check .') her zaman 'pytest'ten ÖNCE koşmalıdır (fail fast).
4. Yanlış runner tipi (ubuntu-latest ile fiziksel ECU kartı!): Buluttaki GitHub-hosted ubuntu-latest laboratuvardaki fiziksel ECU kartına erişemez; ./flash_and_test_ecu_board.sh adımı ayrı bir job'da 'self-hosted' lab runner'ı üzerinde (ve tercihen ayrı/nightly veya donanım aşamasında) koşmalıdır!`
      },
      {
        label: "d",
        points: 12,
        pc: "[PÇ9a, PÇ6a]",
        prompt: "Proje direktörü fuar tarihine yetişmek için şöyle diyor: 'O hizalama modülü 6 yıldır sedan modelinde sorunsuz çalıştı; yeni SUV için sınır kontrollerini, Polyspace/static analizini ve gerçek donanım (HIL) fren testlerini bu sefer atlayalım, zaten tedarikçi MTTF 250.000 saat raporladı.' Direktöre ve ekibe 5–8 cümlelik net bir mühendislik mesajı yazın.",
        rubric: `Puanlama Rubriği (12p):
• Net Red & Safety-Critical Sorumluluk (3p): Sınır kontrolleri ve hedef donanım fren testleri atlanarak güvenlik kritik (ASIL C/D) bir ECU'ya onay verilemeyeceğini açıkça belirtme.
• Ariane 5 & FIT Kanıtları (3p): Önceki araçta çalışan modülün yeni fiziksel sınırlar (SUV kütlesi/ivmesi) altında korumasız dönüşümle çökebileceğini (Ariane 5 dersi) ve tedarikçinin 250.000 saatlik raporunun < 10 FIT hedefinin 400 kat altında kaldığını (4.000 FIT) somut sayılarla aktarma.
• Kayıt & Standart Uyumu (3p): Bulguları safety case / risk register ve tedarikçi uygunsuzluk kaydına işleme (ISO 26262 gereği hedef donanım doğrulaması şart).
• Somut Aksiyon & Sahiplik (3p): Tedarikçiden gerçek FIT/test kanıtının istenmesi, yazılım ekibinin açık sınır/overflow guard'ları + abstract interpretation çalıştırması ve HIL ekibinin self-hosted runner'da gerçek donanım testini tamamlaması; fuar için gerekiyorsa demo kısıtlı/kapalı mod önerme.`
      }
    ]
  },
  {
    id: 5,
    badge: "Senaryo 5 • Vize + Final Karma Prova",
    title: "HızlıSepet Sipariş, Kargo & Ödeme Motoru (Kümülatif Final Provası)",
    points: 50,
    weeks: "Weeks 1–12 Karma",
    summary: "Vize + Final entegre prova: EP/BVA vs Pairwise vs PBT, %100 coverage + surviving mutant + eksik Hypothesis property, HTTP 500 stack trace + yanlış retry loop ve KVKK/production DB kopyalama baskısı.",
    context: `HızlıSepet kargo & sipariş servisinin 3 farklı modülünden kesitler:
1) Sipariş Sıralama & Testi (Python — %100 line & branch coverage!):
   def sort_orders(orders):
       return orders   # <-- Geliştirici yanlışlıkla sıralamayı unutmuş!

   @given(st.lists(st.integers()))
   def test_keeps_all(orders):
       assert Counter(sort_orders(orders)) == Counter(orders)  # PASS!

2) Sipariş API Endpoint & İstemci Retry Kodu:
   • POST /orders ile quantity = 0 gönderilince sunucu 500 Internal Server Error dönüyor ve JSON gövdesinde tam Python stack trace + SQL sorgusu görünüyor.
   • PaymentClient, 400 Bad Request dahil HER hatada sleep olmadan anında 10 kez retry atıyor ve Idempotency-Key göndermiyor.

3) Konfigürasyon/Kargo Motoru Parametreleri:
   zone (3: Local, Domestic, Intl), weight_tier (4), member_tier (3), coupon (2).`,
    parts: [
      {
        label: "a",
        points: 12,
        pc: "[PÇ2b]",
        prompt: "1) Kargo motoru için toplam kombinasyon sayısını ve 2-way (pairwise) alt sınırını hesaplayın. 2) Bu motor üzerinde Week 6 (EP/BVA), Week 9 (Pairwise) ve Week 7 (Property-Based Testing) tekniklerinin her birinin benzersiz olarak neyi yakaladığını ve neyi kaçırdığını 1–2 cümleyle karşılaştırın.",
        rubric: `• Hesap (4p):
  - Toplam kombinasyon: 3 × 4 × 3 × 2 = 72.
  - 2-way (pairwise) alt sınırı: En büyük 2 parametre → 4 × 3 = 12 test.
• 3 Tekniğin Karşılaştırması (8p):
  - EP/BVA (Week 6): Bilinen sınırları ve geçersiz aralıkları (ör. weight = 0, 25, 25.1) net dokümante eder ama testçinin aklına gelmeyen uç etkileşimleri kaçırır.
  - Pairwise (Week 9): Seçilen parametre değerlerinin tüm 1-way ve 2-way etkileşimlerini az testle garantiler ama 3-way+ etkileşimleri, modele konmayan değerleri ve işlem sırasını (state) kaçırır; ayrıca oracle sağlamaz.
  - Property-Based (Week 7): Yüzlerce rastgele girdi + edge case ile testçinin öngörmediği corner case'leri bulup shrink eder; ama 1.000 pass kanıt değildir ve generator'ın dar bıraktığı bölgeyi kaçırabilir.`
      },
      {
        label: "b",
        points: 14,
        pc: "[PÇ2a, PÇ4b]",
        prompt: "1) Yukarıdaki `sort_orders` kodu %100 line coverage'a sahip olmasına ve `test_keeps_all` property'sinden geçmesine rağmen bariz bir bug'ı nasıl kaçırdı? (Week 4 RIPR / Weak Oracle + Week 7/12 Partial Property açısından açıklayın.) 2) Bu bug'ı yakalayacak 2. Hypothesis property'sini Python koduyla yazın ve shrinking sonrası beklenecek en küçük karşı-örneği verin. 3) Bir geliştirici `sorted(set(orders))` yazsaydı bu iki property'den hangisi onu hangi girdiyle yakalardı?",
        rubric: `• Neden Kaçtı? (5p):
  - %100 coverage sadece satırın çalıştırıldığını (Reachability) gösterir; doğru çıktının kontrol edildiğini (Propagation/Oracle) garantilemez (Week 4 RIPR!).
  - Counter eşitliği tek başına KISMİ (partial) bir property'dir: elemanların ve tekrarların korunduğunu doğrular ama sıralı olup olmadığına hiç bakmaz!
• 2. Property & Minimal Shrunk Örnek (5p):
  - @given(st.lists(st.integers()))
    def test_is_sorted(orders):
        out = sort_orders(orders)
        assert all(out[i] <= out[i + 1] for i in range(len(out) - 1))
  - Shrunk karşı-örnek: [1, 0] (veya [0, -1]) gibi 2 elemanlı ters sıralı en küçük liste!
• sorted(set(orders)) Hatası (4p):
  - test_is_sorted PASS verir (sonuç sıralı!), ama test_keeps_all (Counter) FAIL verir; en küçük shrunk karşı-örnek [0, 0] (tekrarlanan eleman kaybı)!`
      },
      {
        label: "c",
        points: 12,
        pc: "[PÇ4a, PÇ2b]",
        prompt: "Yukarıdaki API + PaymentClient kesitinde bulunan 3 ayrı mühendislik/güvenlik/dayanıklılık hatasını (hangi hafta/kavrama girdiğini belirterek) tespit edin ve her biri için somut düzeltmeyi yazın.",
        rubric: `3 Hata & Düzeltmesi (her biri 4p = 12p):
1. quantity = 0 için HTTP 500 + Stack Trace Sızıntısı (Week 5 REST + Week 10 STRIDE Information Disclosure + OWASP A10:2025 Mishandling of Exceptional Conditions):
   - Geçersiz istemci girdisi 500 değil 400 Bad Request (veya 422) dönmeli; stack trace ve SQL sorgusu asla istemciye sızdırılmamalı (sunucu loguna yazılıp istemciye genel hata mesajı dönülmeli).
2. 400 Bad Request dahil HER hatada sleep'siz anında 10 retry (Week 8/11 Retry Storm + R3 PaymentClient):
   - 4xx istemci hatalarında retry yapılmaz (tekrar denemek sonucu değiştirmez); yalnızca geçici 5xx/timeout/bağlantı hatalarında sınırlı sayıda (ör. 3) exponential backoff + jitter ile retry yapılmalıdır.
3. Eksik Idempotency-Key (Week 11 Dağıtık Sistemlerde Çifte İşlem / Wlaschin Idempotence):
   - Timeout sonrası gecikmiş yanıt gelirse retry ikinci kez para çeker! Her ödeme çağrısında benzersiz Idempotency-Key gönderilmeli ve sunucu aynı anahtarla gelen tekrarı tekil işlemelidir.`
      },
      {
        label: "d",
        points: 12,
        pc: "[PÇ9a, PÇ6a]",
        prompt: "Takım lideri acil bir E2E flaky testini debug etmek için senden şu iki şeyi istiyor: (1) Gerçek müşteri e-posta, telefon ve adreslerini içeren canlı production veritabanının tam yedeğini staging'e kopyala, (2) Kırmızı yanan ZAP/güvenlik kontrolünü CI'dan geçici olarak kaldır ki PR merge olabilsin. Ekibe 5–8 cümlelik profesyonel bir mesaj yazın.",
        rubric: `Puanlama Rubriği (12p — Vize Q6 + 11d + Week 10/12 sentezi):
• Net Red (3p): Canlı müşteri verilerini (PII) staging'e kopyalamayı ve CI güvenlik kapısını kapatmayı net ama işbirlikçi dille reddetme.
• Yasal/Etik & Güvenlik Riski (3p): Gerçek müşteri verisini düşük güvenlikli staging ortamına taşımanın KVKK/GDPR veri gizliliği ihlali ve bilgi sızıntısı (Confidentiality) riski oluşturduğunu; güvenlik kontrolünü kapatmanın bilinen açıkları prod'a sızdıracağını belirtme.
• Kayıt & İzlenebilirlik (3p): Flaky E2E testinin kök nedenini (zamanlama/clock/veri bağımlılığı) ve güvenlik bulgusunu issue tracker'a/risk kaydına işleme.
• Somut Alternatif & Sahiplik (3p): Staging için anonimleştirilmiş/maskelenmiş veya sentetik test verisi (synthetic/masked data) üretilmesi; flaky E2E testinin izole ortamda deterministik hale getirilmesi ve güvenlik bulgusunun ilgili geliştiriciyle birlikte düzeltilip CI yeşil olduktan sonra merge edilmesi.`
      }
    ]
  }
];
