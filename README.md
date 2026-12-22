# CEN315 Test Engineering — Vize + Final Soru Bankası & Sınav Senaryoları

Bu proje, **CEN315 Introduction to Test Engineering** dersinin tüm **12 haftalık** müfredatını (Week 1–6 Vize + Week 7–12 Final) kapsayan **400 soruluk** interaktif soru bankası ve **5 adet 50 puanlık gerçekçi sınav senaryosu** içeren web uygulamasıdır.

## Temel Özellikler

- **400 Dengeli ve Sınav Kalitesinde Soru (İngilizce Soru/Şık + Detaylı Türkçe Açıklama):**
  - **Vize (Week 1–6 — 200 Soru):**
    - Week 1: Kalite Temelleri, QA/QC, Verification/Validation, ISO 25010, EP/BVA, RBT, SDLC (Soru 1–33)
    - Week 2: Birim Testi, Test Piramidi, AAA Kalıbı, Assertion'lar, JUnit/NUnit, Error/Fault/Failure (Soru 34–66)
    - Week 3: TDD (Red-Green-Refactor), Test Doubles (Dummy, Stub, Fake, Spy, Mock), Test Smells, CI/CD (Soru 67–100)
    - Week 4: Kod Kapsama (Statement, Branch, MCC, MC/DC), RIPR Modeli, Mutasyon Testi (Soru 101–134)
    - Week 5: Entegrasyon Stratejileri, Mars Climate Orbiter, REST API, HTTP Kodları, Postman/Newman (Soru 135–167)
    - Week 6: CFG, Node/Edge/Prime Path, Data Flow (Def-Use), Karar Tabloları, Durum Geçiş Testi (Soru 168–200)
  - **Final (Week 7–12 — 200 Yeni Soru):**
    - Week 7: Property-Based & Model-Based Testing — QuickCheck, jqwik, Hypothesis, Wlaschin Kalıpları, Integrated Shrinking, Stateful Testing, Amazon S3 ShardStore (Soru 201–234)
    - Week 8: Performance & Reliability — ISTQB 7 Test Türü, Percentiles & Tail at Scale, Little's Law, Open vs Closed Workload (Coordinated Omission), Exponential/Weibull, MTBF Çift Sayma Tuzağı, Seri-Paralel & Common-Cause Failure, Soak/Software Aging, FIT/ECU & Data Center Aritmetik Denetimi (Soru 235–268)
    - Week 9: Pairwise / Combinatorial Testing — NIST Ampirik Verileri, Covering Arrays, Alt Sınırlar ($v_1 \times v_2$, $v_1 \times v_2 \times v_3$), ACTS & PICT, Constraints, Invalid Values (`~`) & Masking, Weights/Sub-models/Seeds, Oracle Problemi (Soru 269–301)
    - Week 10: Security Testing & Threat Modeling — Equifax/SolarWinds/Log4Shell/MOVEit, SAST/SCA/DAST, STRIDE, DREAD vs CVSS, OWASP Top 10:2025, SQLi (`AND` Önceliği & Parameterized Query), IDOR, ZAP Passive vs Active, TCK 243/244 (Soru 302–334)
    - Week 11: Chaos Engineering, Resilience & Model Checking — CrowdStrike, Steady State, Blast Radius, Stop Condition vs Circuit Breaker, Simian Army, GameDays/DiRT, Honeycomb, DORA 2025, Dijkstra, State-Space Explosion, Safety ("Always") vs Liveness ("Eventually") + Fairness, TLA+/TLC at AWS & DieHard (Soru 335–367)
    - Week 12: CI/CD, Docker & Verification in the Pipeline — CI/CD/CD, Test Piramidi, DORA 2025, Docker Layer Caching & Container vs VM, GitHub Actions (`permissions`, SHA pinning, self-hosted runners), Netflix Kayenta, Abstract Interpretation & Ariane 5, SMT Solvers (Z3/Dafny/Rocq/Lean), Pentium FDIV, DO-178C/DO-333 & ISO 26262 (Soru 368–400)
  - **Şık Uzunluğu & Cevap Dağılımı Dengesi:** Final sorularında tüm şıklar dengeli uzunlukta ve gerçekçi teknik çeldiricilerle yazılmış; cevap anahtarı A/B/C/D şıklarına tam %25 (50'şer) eşit dağıtılmıştır.

- **5 Adet Tam Boyutlu (50 Puanlık) Sınav Senaryosu (`📝 Senaryolar` Sekmesi & `SCENARIOS.md`):**
  - Vize kağıdının 4 parçalı (`a, b, c, d` + `[PÇ...]` etiketli, `(d)` şıkkı etik/release baskısı 5–8 cümlelik ekip mesajı) birebir formatında!
  - **Senaryo 1:** BistroPulse Online Sipariş & Ödeme Mikroservisi *(Group 1-10 Benzeri)*
  - **Senaryo 2:** KargoKilit Akıllı Dolap API'si *(Pairwise, SQLi/IDOR & Chaos)*
  - **Senaryo 3:** PayFlow Bulut Ödeme & Envanter *(Reliability Matematiği, Tail at Scale & TLA+)*
  - **Senaryo 4:** DriveSafe Otonom Fren & ECU *(FIT Denetimi, Ariane 5, Formal Methods & CI/CD)*
  - **Senaryo 5:** HızlıSepet Kümülatif Vize + Final Karma Prova
  - Her alt bölümde otomatik kaydedilen çalışma alanı (`textarea`), açılır/kapanır **Model Cevap & Puanlama Rubriği** ve **50 puanlık öz-değerlendirme sayacı** bulunur.

- **Kapsam & Hafta Filtreleri:** `Tümü (400)`, `Vize (W1–6)`, `Final (W7–12)` veya tek tek `Week 1`–`Week 12` filtresi; tüm ilerleme `localStorage` ile kalıcı kaydedilir.
- **Klavye Kısayolları:** `←`/`→` gezinme, `A/B/C/D` veya `1/2/3/4` şık seçimi, `E` açıklamayı aç/kapa.

## Çalıştırma
`index.html` dosyasını doğrudan tarayıcıda açmanız yeterlidir (hiçbir kurulum veya sunucu gerektirmez).
