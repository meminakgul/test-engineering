const QUESTIONS = [
  {
    "id": 1,
    "chapter": 1,
    "topic": "Definition of Test Engineering",
    "question": "Which statement best captures the modern definition of Test Engineering?",
    "options": [
      "A proactive engineering discipline integrating quality practices across the SDLC to prevent defects.",
      "A reactive inspection activity conducted solely after development completes to catch errors across enterprise application environments.",
      "A maintenance procedure restricted exclusively to automated GUI regression script execution.",
      "An administrative process focused on calculating deployment budgets and tracking billable hours."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Slaytlardaki modern tanıma göre Test Mühendisliği; yazılım geliştirme yaşam döngüsünün (SDLC) tamamına kaliteyi entegre eden, hataları ortaya çıkmadan önlemeye odaklanan proaktif bir mühendislik disiplinidir. Yalnızca kod bittikten sonra hata arayan reaktif bir aktivite (A) veya yalnızca GUI otomasyonu (C) değildir."
  },
  {
    "id": 2,
    "chapter": 1,
    "topic": "QA vs QC",
    "question": "What is the primary conceptual distinction between Quality Assurance (QA) and Quality Control (QC)?",
    "options": [
      "QA focuses on inspecting finished artifacts; QC defines policies and development guidelines.",
      "QA is process-oriented ensuring quality methods; QC is product-oriented verifying deliverables.",
      "QA is product-oriented to find flaws; QC is process-oriented to optimize organizational flow across enterprise application environments.",
      "QA is executed only by end users; QC is executed exclusively by automated test engines."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Quality Assurance (QA) süreç odaklıdır (process-oriented); kalite standartları, denetimler ve süreç iyileştirmeleriyle kalitenin sağlanacağına dair güven oluşturur. Quality Control (QC) ise ürün odaklıdır (product-oriented); ortaya çıkan teslimatın gereksinimleri karşılayıp karşılamadığını test ve incelemelerle denetler."
  },
  {
    "id": 3,
    "chapter": 1,
    "topic": "Verification vs Validation",
    "question": "Which pair of fundamental questions correctly differentiates Verification from Validation?",
    "options": [
      "Verification: 'Are we building the right product?' — Validation: 'Are we building the product right?'",
      "Verification: 'Does the code compile without warnings?' — Validation: 'Does the test suite finish quickly?'",
      "Verification: 'Are we building the product right?' — Validation: 'Are we building the right product?'",
      "Verification: 'Will this scale under peak server load?' — Validation: 'Is the underlying database normalized?'"
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Klasik yazılım mühendisliği ve slayt tanımına göre: Verification (Doğrulama) 'Ürünü doğru mu inşa ediyoruz?' (spesifikasyonlara ve standartlara uygunluk), Validation (Geçerleme) ise 'Doğru ürünü mü inşa ediyoruz?' (kullanıcı ve paydaşların gerçek ihtiyaçlarına uygunluk) sorusuna yanıt arar."
  },
  {
    "id": 4,
    "chapter": 1,
    "topic": "Nature of Software Testing",
    "question": "According to foundational testing principles, what does software testing provide to stakeholders?",
    "options": [
      "An absolute statistical warranty that zero residual faults remain in the executable codebase.",
      "Complete legal immunity against third-party data breaches and infrastructure service outages.",
      "A definitive mathematical proof that software components will operate perpetually without error.",
      "Objective information regarding product quality and operational risk, not absolute guarantees."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Test prensiplerine göre yazılım testi mutlak bir hatasızlık garantisi veremez (Dijkstra: 'Testing can show the presence of errors, but never their absence'). Test, sistemin kalitesi ve barındırdığı riskler hakkında nesnel bilgi sağlar."
  },
  {
    "id": 5,
    "chapter": 1,
    "topic": "Static vs Dynamic Testing",
    "question": "Which of the following activities represents Dynamic Testing rather than Static Testing?",
    "options": [
      "Sending real HTTP payloads to REST API endpoints and inspecting the generated responses.",
      "Scanning application production application source code repositories using automated static analysis and linter linters.",
      "Reviewing architecture design documents and checking third-party dependency licenses.",
      "Inspecting system requirements specifications during an interactive team walkthrough."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Dinamik test (Dynamic Testing), kodun fiilen çalıştırılmasını (execution) gerektirir. API uç noktalarına HTTP istekleri gönderip yanıtları doğrulamak dinamik testtir. Gereksinim incelemeleri (A), SAST/linter taramaları (B) ve mimari doküman gözden geçirmeleri (C) kodu çalıştırmadan yapılan Statik Test (Static Testing) örnekleridir."
  },
  {
    "id": 6,
    "chapter": 1,
    "topic": "Shift-Left Testing",
    "question": "What is the primary rationale behind adopting a 'Shift-Left' approach in software quality engineering?",
    "options": [
      "To migrate all manual testing duties exclusively to operations teams during product rollout.",
      "To introduce testing and review activities into early phases when defect remediation is cheapest.",
      "To postpone intensive test design until the complete implementation passes beta acceptance.",
      "To eliminate the necessity for unit tests by executing continuous monitoring in live environments."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Shift-Left yaklaşımı, test ve kalite faaliyetlerini yazılım yaşam döngüsünün soluna (en erken evrelerine; gereksinim, analiz, mimari tasarım) taşır. Hatalar ne kadar erken tespit edilirse, düzeltme maliyeti o kadar düşük olur."
  },
  {
    "id": 7,
    "chapter": 1,
    "topic": "ISO/IEC 25010 Quality Model",
    "question": "In the ISO/IEC 25010 software product quality model, how many primary characteristics are defined?",
    "options": [
      "4 characteristics governing functionality, architecture, operational staffing, and licensing.",
      "6 characteristics focusing solely on runtime computation, database persistence, and hardware.",
      "8 characteristics providing a comprehensive trade-off framework for evaluating product quality.",
      "12 characteristics categorizing development methodologies, static software build compiler and syntax analyzer flags, and CI pipelines."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. ISO/IEC 25010 ürün kalite modeli tam 8 ana karakteristik tanımlar: Functional Suitability, Performance Efficiency, Compatibility, Usability, Reliability, Security, Maintainability ve Portability."
  },
  {
    "id": 8,
    "chapter": 1,
    "topic": "ISO 25010 - Functional Suitability",
    "question": "Which set of sub-characteristics belongs to 'Functional Suitability' in the ISO/IEC 25010 standard?",
    "options": [
      "Time behavior, operational resource utilization, and throughput transaction capacity.",
      "Modularity, component reusability, source analyzability, and code testability.",
      "Confidentiality, non-repudiation, user accountability, and system authenticity.",
      "Functional completeness, functional correctness, and functional appropriateness."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. ISO/IEC 25010 standardında Functional Suitability (İşlevsel Uygunluk) 3 alt karakteristiğe ayrılır: Functional completeness (tamlık), Functional correctness (doğruluk) ve Functional appropriateness (uygunluk)."
  },
  {
    "id": 9,
    "chapter": 1,
    "topic": "ISO 25010 - Performance Efficiency",
    "question": "Which primary ISO/IEC 25010 characteristic evaluates time behavior, resource utilization, and capacity?",
    "options": [
      "Performance Efficiency, by measuring execution responsiveness and computing resource consumption.",
      "Reliability, by assessing operational fault tolerance and system recovery mechanisms across enterprise application environments.",
      "Maintainability, by quantifying modularity and the effort needed to refactor algorithms.",
      "Compatibility, by determining how seamlessly software coexists with other host applications."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Zaman davranışı (time behavior/response time), kaynak kullanımı (resource utilization/CPU, RAM) ve kapasite (capacity) metrikleri 'Performance Efficiency' (Performans Verimliliği) karakteristiğinin alt başlıklarıdır."
  },
  {
    "id": 10,
    "chapter": 1,
    "topic": "ISO 25010 - Reliability",
    "question": "Fault tolerance, maturity, availability, and recoverability are sub-characteristics of which quality attribute?",
    "options": [
      "Usability, which governs how easily users can learn, navigate, and operate the user interface.",
      "Reliability, which reflects a system's capability to maintain a specified level of performance.",
      "Portability, which measures the ease with which an application adapts to different target platforms.",
      "Security, which ensures that authorized transactions are logged with strict non-repudiation."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Reliability (Güvenilirlik); maturity (olgunluk), availability (kullanılabilirlik/erişilebilirlik), fault tolerance (hata toleransı) ve recoverability (kurtarılabilirlik) alt karakteristiklerini içerir."
  },
  {
    "id": 11,
    "chapter": 1,
    "topic": "ISO 25010 - Maintainability",
    "question": "Which ISO/IEC 25010 quality characteristic incorporates modularity, analyzability, modifiability, and testability?",
    "options": [
      "Portability, reflecting how easily software can be transferred between operating systems.",
      "Compatibility, reflecting how independently software coexists within shared network hardware.",
      "Maintainability, reflecting the effectiveness and efficiency with which code can be modified.",
      "Functional Suitability, reflecting whether the specified features meet the business domain goals."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Maintainability (Bakım Yapılabilirlik); modularity (modülerlik), reusability (yeniden kullanılabilirlik), analyzability (analiz edilebilirlik), modifiability (değiştirilebilirlik) ve testability (test edilebilirlik) unsurlarını kapsar."
  },
  {
    "id": 12,
    "chapter": 1,
    "topic": "ISO 25010 - Usability",
    "question": "Which sub-characteristic is specifically categorized under 'Usability' in the ISO/IEC 25010 model?",
    "options": [
      "Non-repudiation, ensuring that actions or events cannot be successfully denied later.",
      "Interoperability, enabling multiple distinct software modules to exchange data reliably.",
      "Installability, ensuring that software setup packages complete successfully on target systems.",
      "User error protection, assisting users in avoiding and recovering from operational mistakes."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Usability (Kullanılabilirlik) alt karakteristikleri: appropriateness recognizability, learnability, operability, user error protection (kullanıcı hatası koruması), user interface aesthetics ve accessibility'dir."
  },
  {
    "id": 13,
    "chapter": 1,
    "topic": "ISO 25010 - Security",
    "question": "Which group of attributes directly belongs to the 'Security' characteristic of ISO/IEC 25010?",
    "options": [
      "Confidentiality, data integrity, non-repudiation, accountability, and user authenticity.",
      "Modularity, architectural reusability, algorithm analyzability, and automated testability.",
      "Time behavior, network bandwidth utilization, database concurrency, and CPU memory capacity.",
      "Environment adaptability, setup installability, dependency replaceability, and coexistence."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Security (Güvenlik) karakteristiği; gizlilik (confidentiality), bütünlük (integrity), inkar edilemezlik (non-repudiation), hesap verebilirlik (accountability) ve kimlik doğrulama/özgünlük (authenticity) bileşenlerinden oluşur."
  },
  {
    "id": 14,
    "chapter": 1,
    "topic": "Equivalence Partitioning (EP)",
    "question": "What is the core principle governing Equivalence Partitioning (EP) as a black-box test design technique?",
    "options": [
      "Executing every internal branch and decision condition using all possible variable permutations.",
      "Partitioning input domains into classes where members are assumed to be processed equivalently.",
      "Testing exclusively the outermost edges and numerical boundary transitions of every data type.",
      "Generating thousands of pseudo-random input strings to discover unexpected memory leaks."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Equivalence Partitioning (Eşdeğerlik Bölümleme); girdi alanını sistemin aynı şekilde işleyeceği varsayılan sınıflara (partitions/classes) ayırır. Her sınıftan seçilen tek bir temsilci değer test edilerek tüm sınıf doğrulanmış kabul edilir."
  },
  {
    "id": 15,
    "chapter": 1,
    "topic": "Boundary Value Analysis (BVA)",
    "question": "Why is Boundary Value Analysis (BVA) considered an essential complement to Equivalence Partitioning?",
    "options": [
      "Because testing boundaries guarantees 100% statement and condition coverage in unit test suites.",
      "Because boundary values evaluate internal private state variables without needing public API calls.",
      "Because defects have a documented historical tendency to cluster at the boundaries of input ranges.",
      "Because boundary analysis eliminates the requirement for writing automated test assertion checks."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. BVA, hataların özellikle aralık sınırlarında (off-by-one errors, < yerine <= kullanımı vb.) kümelendiği gerçeğine dayanır. Bu yüzden sınırın hemen altı, sınır noktası ve hemen üstü test edilir."
  },
  {
    "id": 16,
    "chapter": 1,
    "topic": "EP Application Example",
    "question": "A system accepts passwords with length 8 to 20 characters. Which set represents the valid and invalid EP classes?",
    "options": [
      "Invalid: length = 7; Valid: length = 8; Invalid: length = 21.",
      "Invalid: length = 0; Valid: length = 14; Invalid: length = 100.",
      "Valid: length < 8; Invalid: length 8 to 20; Valid: length > 20.",
      "Invalid: length < 8; Valid: length 8 to 20; Invalid: length > 20."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Eşdeğerlik bölümlemesinde aralıklar sınıf olarak ele alınır: 8'den küçükler (Invalid), 8 ile 20 arası (Valid) ve 20'den büyükler (Invalid). A şıkkı ise EP değil BVA (sınır değer) örnekleridir."
  },
  {
    "id": 17,
    "chapter": 1,
    "topic": "BVA Application Example",
    "question": "For the same password rule (valid length 8 to 20 characters), which integer lengths represent comprehensive BVA testing?",
    "options": [
      "Lengths: 7, 8, 9, 20, and 21 characters.",
      "Lengths: 1, 4, 10, 15, and 50 characters.",
      "Lengths: 8, 12, 16, 20, and 24 characters.",
      "Lengths: 0, 8, 14, 20, and 99 characters."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Slayttaki worked example'a göre 8-20 aralığının sınır değerleri min-1, min, min+1 ve max, max+1 değerleridir. Dolayısıyla test edilmesi gereken uzunluklar 7, 8, 9, 20 ve 21'dir."
  },
  {
    "id": 18,
    "chapter": 1,
    "topic": "Decision Table Testing",
    "question": "When is Decision Table testing particularly advantageous over simple Equivalence Partitioning?",
    "options": [
      "When individual inputs are completely independent and require no conditional validation logic.",
      "When testing complex business rules that depend on combinations of multiple input conditions.",
      "When verifying continuous mathematical functions that have infinite floating-point domains.",
      "When the primary testing goal is to measure hardware power consumption during background tasks."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Karar Tabloları (Decision Tables); sistem çıktısının birden çok koşulun farklı kombinasyonlarına bağlı olduğu karmaşık iş mantığını ve kurallarını test etmek için en uygun tekniktir."
  },
  {
    "id": 19,
    "chapter": 1,
    "topic": "Risk-Based Testing (RBT) Formula",
    "question": "In Risk-Based Testing (RBT) using an FMEA-style model, how is the Risk Priority Number (RPN) calculated?",
    "options": [
      "Risk Priority Number = Execution Time (seconds) x Code Coverage (%) / Defect Count.",
      "Risk Priority Number = Developer Experience x Story Points x Sprint Duration in days.",
      "Risk Priority Number = Likelihood x Impact x Detectability (each evaluated on a rating scale).",
      "Risk Priority Number = Total Lines of Code / Cyclomatic Complexity x Mutation Score across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Slaytlardaki RBT formülüne göre Risk (RPN) = Likelihood (Olasılık) × Impact (Etki) × Detectability (Fark Edilebilirlik) formülüyle (genellikle 1-5 puan arası) hesaplanır."
  },
  {
    "id": 20,
    "chapter": 1,
    "topic": "RBT Prioritization",
    "question": "What testing strategy is recommended for software components exhibiting high Risk Priority Numbers (RPN)?",
    "options": [
      "Deferring their verification to end-user beta testing while prioritizing lower-risk modules.",
      "Removing assertion statements to ensure that automated build pipelines finish without failing.",
      "Skipping unit testing entirely and relying solely on high-level UI automated recordings.",
      "Subjecting them to deeper testing, including negative scenarios, fuzzing, stress, and security probes."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Slayta göre yüksek RPN puanına sahip (yüksek riskli) bileşenler; ek senaryolar, negatif testler, fuzzing, stres/performans ve güvenlik testleri gibi çok daha derinlemesine test faaliyetlerine tabi tutulmalıdır."
  },
  {
    "id": 21,
    "chapter": 1,
    "topic": "Waterfall SDLC Role",
    "question": "In a traditional Waterfall (sequential) lifecycle, what is the defined role of test engineering?",
    "options": [
      "Operating testing as a distinct downstream phase occurring only after implementation finishes.",
      "Guiding continuous daily peer code reviews throughout requirements and initial architecture.",
      "Pairing continuously with developers to write unit tests before any functional code is produced.",
      "Managing customer feedback loops and orchestrating automated deployments every sprint."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Şelale (Waterfall / Sequential) modelinde test faaliyeti, kodlama (implementation) tamamen tamamlandıktan sonra başlayan ayrık ve gecikmeli bir alt aşamadır (distinct downstream phase)."
  },
  {
    "id": 22,
    "chapter": 1,
    "topic": "Incremental Development",
    "question": "Why does regression testing become increasingly crucial in Incremental Software Development?",
    "options": [
      "Because incremental delivery prohibits the use of automated unit testing frameworks in sprints.",
      "Because each new increment may introduce unintended side effects into previously working features.",
      "Because developers are not permitted to inspect software requirements until final deployment across enterprise application environments.",
      "Because compiler optimizations frequently erase existing executable binaries between builds."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Artırımlı (Incremental) geliştirmede her yeni artırımda sisteme yeni kodlar eklenir. Bu eklemelerin önceden çalışan özellikleri bozup bozmadığını denetlemek için regresyon testleri (regression testing) kritik önem kazanır."
  },
  {
    "id": 23,
    "chapter": 1,
    "topic": "Agile & DevOps Quality",
    "question": "How do test engineering responsibilities transform within modern Agile and DevOps environments?",
    "options": [
      "Test engineers become isolated into a detached department that only tests annual major releases.",
      "Test engineers abandon test case design and focus exclusively on project management accounting.",
      "Test engineers integrate into cross-functional teams, driving continuous testing and automation.",
      "Test engineers execute manual verification procedures without participating in CI/CD pipelines."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Agile ve DevOps ortamlarında test mühendisleri çapraz fonksiyonlu (cross-functional) takımlara entegre olur; sürekli entegrasyon/teslimat (CI/CD), sürekli test (continuous testing), otomasyon ve Shift-Left süreçlerini birlikte yürütürler."
  },
  {
    "id": 24,
    "chapter": 1,
    "topic": "AI-Assisted Software Development",
    "question": "Which capability highlights the emerging role of AI in modern software quality engineering?",
    "options": [
      "Eliminating the need for human stakeholders to define business goals or acceptance criteria.",
      "Replacing all hardware virtualization platforms with physical mainframe test appliances.",
      "Guaranteeing that all neural network generated algorithms are mathematically proven bug-free.",
      "Assisting in automated test case generation, test execution analysis, and intelligent code review."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Slayttaki 'AI-Augmented Software Development' başlığına göre yapay zeka; gereksinim mühendisliği, test senaryosu üretimi (AI-generated test cases), test çalıştırma/hata analizi ve kod inceleme süreçlerinde asistandır."
  },
  {
    "id": 25,
    "chapter": 1,
    "topic": "Test Pyramid Distribution",
    "question": "According to the classic Test Pyramid described in course materials, what is the recommended test distribution?",
    "options": [
      "Base: 70% Unit tests — Middle: 20% Integration tests — Top: 10% End-to-End GUI tests.",
      "Base: 10% Unit tests — Middle: 20% Integration tests — Top: 70% End-to-End GUI tests across enterprise application environments.",
      "Base: 33% Unit tests — Middle: 33% Integration tests — Top: 34% End-to-End GUI tests.",
      "Base: 50% End-to-End tests — Middle: 30% Unit tests — Top: 20% Integration tests."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Test Piramidinde testlerin büyük çoğunluğunu tabandaki hızlı ve ucuz Unit Testler (%70), orta katmanı Integration Testleri (%20) ve tepedeki pahalı/yavaş GUI/E2E testleri (%10) oluşturmalıdır."
  },
  {
    "id": 26,
    "chapter": 1,
    "topic": "Unit Testing Characteristics",
    "question": "Which characteristic is fundamentally true of Unit Testing as defined in testing level hierarchies?",
    "options": [
      "It is performed by independent QA testers on production hardware with live external databases.",
      "It tests individual components in isolation, executing rapidly with mocked or stubbed dependencies.",
      "It focuses primarily on verifying end-to-end user navigation flows across multiple microservices across enterprise application environments.",
      "It requires all distributed network subsystems to be deployed before test execution can commence."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Unit testler en küçük test edilebilir parçaları (fonksiyon, sınıf) izole olarak doğrular; bağımlılıkları mock'lanır, son derece hızlı çalışır ve genellikle geliştiriciler tarafından yazılır."
  },
  {
    "id": 27,
    "chapter": 1,
    "topic": "Integration Testing Scope",
    "question": "What constitutes the primary scope and focus of Integration Testing?",
    "options": [
      "Validating the visual layout and CSS color typography of individual web pages in web browsers.",
      "Measuring customer satisfaction ratings and calculating product Net Promoter Scores (NPS).",
      "Verifying data flow and communication interfaces between interacting software modules or services.",
      "Compiling abstract syntax trees and verifying lexical tokens without executing application code across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Entegrasyon testinin (Integration Testing) temel amacı; birbiriyle etkileşim halinde olan bileşenlerin veya sistemlerin arayüzlerindeki veri akışını ve iletişim doğruluğunu sınamaktır."
  },
  {
    "id": 28,
    "chapter": 1,
    "topic": "Incremental Integration Strategies",
    "question": "What is the defining distinction between Top-Down and Bottom-Up incremental integration testing?",
    "options": [
      "Top-Down uses test drivers; Bottom-Up relies strictly on test stubs for unwritten components.",
      "Top-Down integrates all modules at once; Bottom-Up integrates components one by one randomly.",
      "Top-Down is exclusively dynamic testing; Bottom-Up is strictly static document inspection.",
      "Top-Down starts with high-level modules using stubs; Bottom-Up starts with low-level modules using drivers."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Top-down (Yukarıdan Aşağı) entegrasyonda en üst seviyedeki modüllerden başlanır ve henüz yazılmamış alt modüller için STUB kullanılır. Bottom-up (Aşağıdan Yukarı) entegrasyonda ise alt seviye modüllerden başlanır ve onları çağırmak için DRIVER kullanılır."
  },
  {
    "id": 29,
    "chapter": 1,
    "topic": "System Testing Scope",
    "question": "Which statement correctly describes the execution environment and responsibility for System Testing?",
    "options": [
      "Executed on complete integrated software in a production-like environment by an independent test team.",
      "Executed by original code authors inside their isolated local IDE development debuggers across enterprise application environments.",
      "Executed by non-technical marketing specialists during initial requirement gathering workshops.",
      "Executed exclusively inside continuous delivery pipelines before any code is checked into Git."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. System Testing; tüm bileşenleri entegre edilmiş komple sistemi, gerçeğe yakın (production-like) bir ortamda ve tarafsızlık amacıyla bağımsız bir test ekibi (independent test team) tarafından test eder."
  },
  {
    "id": 30,
    "chapter": 1,
    "topic": "Acceptance Testing Types",
    "question": "How are Alpha Testing and Beta Testing distinguished within the Acceptance Testing level?",
    "options": [
      "Alpha is performed by external users in real settings; Beta is conducted internally by organization staff.",
      "Alpha is internal testing within the development organization; Beta is conducted by external real users.",
      "Alpha tests software hardware drivers; Beta evaluates compiler warning flags and lint configurations.",
      "Alpha is performed after final deployment; Beta is performed before any code is written or compiled."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Alpha Testi, kurum içinde (geliştirici organizasyon bünyesinde) kontrollü ortamda yapılan kabul testidir; Beta Testi ise gerçek kullanıcılar/müşteriler tarafından kendi gerçek kullanım ortamlarında gerçekleştirilir."
  },
  {
    "id": 31,
    "chapter": 1,
    "topic": "Acceptance Criteria Examples",
    "question": "Which of the following represents a measurable, valid Acceptance Criterion as presented in course slides?",
    "options": [
      "The code should look elegant and readable to every developer working across all project teams.",
      "The application ought to be reasonably modern, user-friendly, and very robust against bugs.",
      "The system must process 1,000 transactions per minute and allow 95% of users to check out in 3 minutes.",
      "The build process should complete as fast as possible whenever anyone triggers a pull request across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Kabul kriterleri ölçülebilir, somut ve net olmalıdır. Slayttaki örneğe göre: 'System processes 1,000 transactions per minute; 95% of users complete checkout within 3 minutes; all regulatory compliance requirements met' ifadeleri net birer kabul kriteridir."
  },
  {
    "id": 32,
    "chapter": 1,
    "topic": "Ethics and Professionalism",
    "question": "What is an essential ethical and professional responsibility of a test engineer regarding test data?",
    "options": [
      "Exporting live unmasked customer credit card numbers to personal laptops to speed up offline debugging.",
      "Modifying automated test run logs to report zero failures when management demands green build status.",
      "Hiding known critical security vulnerabilities from stakeholders to avoid delaying scheduled releases.",
      "Respecting privacy and PII by utilizing masked, anonymized, or synthetic datasets for test procedures."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Slaytlardaki 'Ethics & Professionalism' prensibine göre test mühendisleri: Gerçekleri dürüstçe raporlamalı, kişisel verilerin (PII) gizliliğine saygı duymalı ve test ortamlarında maskelenmiş veya sentetik veriler kullanmalıdır."
  },
  {
    "id": 33,
    "chapter": 1,
    "topic": "Standards and Certifications",
    "question": "Which international standard specifically governs software testing processes and organizational models?",
    "options": [
      "ISO/IEC/IEEE 29119 standards for software testing processes, documentation, and techniques.",
      "IEEE 754 standard for binary floating-point computation and hardware arithmetic rounding.",
      "W3C HTML5 recommendation for document object model layout and responsive style cascading.",
      "PCI-DSS standard for electronic point-of-sale terminal encryption and magnetic card reading."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Slayt referanslarında belirtildiği üzere yazılım testi süreçleri, teknikleri ve dokümantasyonunu kapsayan uluslararası temel standart 'ISO/IEC/IEEE 29119 Software Testing' standardıdır."
  },
  {
    "id": 34,
    "chapter": 2,
    "topic": "Unit Testing Definition",
    "question": "What is the primary defining characteristic of a Unit Test in modern software engineering?",
    "options": [
      "It verifies the behavior of an isolated class, method, or function without external side effects.",
      "It validates an entire distributed cloud microservice under simulated peak traffic loads across enterprise application environments.",
      "It requires direct end-user interaction through web browser graphical user interface components.",
      "It assesses long-term relational database indexing efficiency across millions of persistent rows."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Unit (Birim) testleri, bir yazılımın en küçük test edilebilir birimini (genellikle tek bir sınıf, metot veya fonksiyon) dış bağımlılıklardan izole ederek ve yan etkisiz biçimde doğrular."
  },
  {
    "id": 35,
    "chapter": 2,
    "topic": "Test Pyramid Percentages",
    "question": "According to the Test Pyramid model presented in the course slides, what are the recommended test ratios?",
    "options": [
      "10% Unit tests, 20% System tests, and 70% Graphical User Interface (GUI) tests.",
      "70% Unit tests, 20% System tests, and 10% Graphical User Interface (GUI) tests.",
      "33% Unit tests, 33% Integration tests, and 34% Stakeholder User Acceptance tests.",
      "50% Unit tests, 0% System interaction tests, and 50% End-to-End browser workflow tests."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Slaytlardaki Test Piramidi (Testing Percentages) kuralına göre test havuzunun %70'ini Unit testler, %20'sini System/Integration testleri ve %10'unu GUI/E2E testleri oluşturmalıdır."
  },
  {
    "id": 36,
    "chapter": 2,
    "topic": "Why Unit Tests Form the Base",
    "question": "Why are Unit Tests positioned as the foundational base (70%) of an effective testing strategy?",
    "options": [
      "Because they completely eliminate the requirement for system configuration or security penetration checks.",
      "Because they are designed by end-users to evaluate overall business marketability and user satisfaction.",
      "Because they execute in milliseconds, cost very little to run, and isolate faults to exact code lines.",
      "Because their creation can only be accomplished using specialized enterprise proprietary testing tools."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Birim testler milisaniyeler içinde çalışır, yürütme maliyetleri çok düşüktür, bir hata olduğunda hatanın hangi sınıf veya satırda olduğunu doğrudan gösterir (hata izolasyonu) ve hızlı geri bildirim sağlar."
  },
  {
    "id": 37,
    "chapter": 2,
    "topic": "Why GUI Tests Are Limited",
    "question": "Why does the standard testing pyramid recommend restricting GUI-level tests to approximately 10%?",
    "options": [
      "Because graphical user interfaces are immune to logical defects and rarely need verification across enterprise application environments.",
      "Because modern browser security protocols strictly prohibit automated script test interaction.",
      "Because compiler engines automatically execute comprehensive visual rendering checks during every build.",
      "Because GUI tests run slowly, break easily upon minor layout revisions, and carry high maintenance costs."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. GUI testleri (Test Piramidinin tepesindeki %10) çalışması en yavaş olan, en küçük arayüz/buton değişikliğinde kırılabilen (flaky/brittle) ve bakımı en masraflı test türüdür."
  },
  {
    "id": 38,
    "chapter": 2,
    "topic": "White Box vs Black Box",
    "question": "What is the essential distinction between White Box and Black Box testing methodologies?",
    "options": [
      "White Box testing has full access to internal source structure; Black Box tests without internal knowledge.",
      "White Box testing is executed exclusively by hand; Black Box testing is performed only by automated tools.",
      "White Box testing evaluates network physical cables; Black Box testing analyzes software user interface texts.",
      "White Box testing runs only on cloud platforms; Black Box testing runs strictly on isolated local computers."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Slayt tanımına göre: Black Box testinde sistemin iç yapısı ve kaynak kodu gizlidir; yalnızca girdi-çıktı davranışı test edilir. White Box testinde ise test mühendisi kaynak kodun ve iç yapının detaylarına tam olarak hakimdir."
  },
  {
    "id": 39,
    "chapter": 2,
    "topic": "Static vs Dynamic Testing",
    "question": "Which fundamental criterion differentiates Static Testing from Dynamic Testing?",
    "options": [
      "Whether the software application is implemented in a statically typed language such as Java or C#.",
      "Whether the testing procedure physically compiles and executes the application code during evaluation.",
      "Whether the testing session is conducted on local developer machines or inside continuous cloud servers.",
      "Whether the test data inputs are defined using static numerical constants instead of dynamic random strings."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Slaytlardaki temel soru: 'Does it execute the code?' (Kodu çalıştırıyor mu?). Eğer kod çalıştırılıyorsa Dynamic, kod çalıştırılmadan inceleniyorsa (kod inceleme, linter, doküman gözden geçirme) Static testtir."
  },
  {
    "id": 40,
    "chapter": 2,
    "topic": "AAA Pattern Overview",
    "question": "What do the three phases of the widely adopted AAA unit testing design pattern represent?",
    "options": [
      "Allocate test memory buffers, Author the test documentation, and Archive runtime diagnostic logs.",
      "Analyze requirement tickets, Automate continuous delivery scripts, and Approve deployment release candidates.",
      "Arrange prerequisites and inputs, Act by executing the method under test, and Assert expected outcomes.",
      "Authenticate API credentials, Audit server thread performance, and Abandon unhandled exception traces."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. AAA Kalıbı: Arrange (Test nesnelerini, durumları ve girdileri hazırla), Act (Test edilen metodu veya eylemi çalıştır) ve Assert (Sonucun beklenen şartı sağlayıp sağlamadığını doğrula)."
  },
  {
    "id": 41,
    "chapter": 2,
    "topic": "AAA - Arrange Phase",
    "question": "What specific actions occur during the 'Arrange' phase of a structured unit test?",
    "options": [
      "The test asserts whether the computed mathematical result strictly matches the expected target constant across enterprise application environments.",
      "The test clears temporary directory cache files and releases network connection handles to avoid leaks.",
      "The test triggers the target class method and captures the returned payload value for later inspection.",
      "The test instantiates necessary objects, initializes input parameters, and configures test mock fixtures."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Arrange aşamasında test edilecek nesneler oluşturulur (instantiation), başlangıç durumları ayarlanır, girdiler belirlenir ve gerekirse mock/stub dublörleri hazır hale getirilir."
  },
  {
    "id": 42,
    "chapter": 2,
    "topic": "AAA - Act Phase",
    "question": "Which activity defines the 'Act' phase within the standard AAA unit testing structure?",
    "options": [
      "Invoking the specific function or method under test to stimulate the behavior being evaluated.",
      "Evaluating whether the outcome conforms to the assertions written in the test validation block.",
      "Setting up test doubles and stubbing dependent external database communication calls in memory.",
      "Writing diagnostic trace messages into disk log files to record execution progress for audits."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Act aşaması, test edilen sınıfın davranışını tetiklemek amacıyla ilgili metot veya fonksiyonun fiilen çağrıldığı (execute edildiği) bölümdür."
  },
  {
    "id": 43,
    "chapter": 2,
    "topic": "AAA - Assert Phase",
    "question": "What is the primary role of the 'Assert' phase in an automated unit test suite?",
    "options": [
      "Allocating thread memory pools to ensure the program finishes execution within prescribed limits.",
      "Replacing human visual inspection by verifying that runtime results satisfy expected specifications.",
      "Simulating external service failure codes by injecting synthetic network timeout faults into sockets.",
      "Initializing class member variables and loading configuration settings before methods are called."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Slayttaki ifadeye göre: 'Assertions replace us humans in checking that the software does what it should.' Assertion'lar, yazılımın beklenen gereksinimleri karşılayıp karşılamadığını insanlar yerine otomatik denetleyen doğrulama ifadeleridir."
  },
  {
    "id": 44,
    "chapter": 2,
    "topic": "JUnit vs NUnit Integration",
    "question": "What common historical problem do frameworks like JUnit and NUnit address in software engineering?",
    "options": [
      "Software compilers failed to detect syntactic typographical mistakes without external framework intervention.",
      "Automated test scripts required manual compilation with specialized physical punch card readers.",
      "Testing was detached from development, preventing developers from measuring progress or detecting side effects.",
      "Development teams lacked internet connectivity to download open-source persistent backend database systems client drivers."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Slaytlardaki JUnit/NUnit açıklamasına göre bu araçlar; testin geliştirmeden kopuk olması, neyin çalışıp neyin bozulduğunun anlaşılamaması ve ilerlemenin ölçülememesi sorununu çözer; yan etkilerin (unintended side effects) hemen fark edilmesini sağlar."
  },
  {
    "id": 45,
    "chapter": 2,
    "topic": "Unit Testing Philosophy",
    "question": "What core philosophy regarding test timing is emphasized in the unit testing lecture materials?",
    "options": [
      "Develop tests exclusively after software has been deployed to client production servers for two months.",
      "Delegate test development entirely to end customers through crowd-sourced online bug bounty programs.",
      "Wait until graphical user interface designers complete all stylesheet mockups before drafting unit tests.",
      "Develop automated tests in parallel with application code or even before writing the functional code."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Slaytlardaki JUnit/NUnit felsefesi: 'Develop tests in parallel with application code or before!!' (Testleri uygulama koduyla paralel veya koddan bile önce yazın!)."
  },
  {
    "id": 46,
    "chapter": 2,
    "topic": "Error Definition",
    "question": "In standard testing terminology, what is the precise definition of an 'Error'?",
    "options": [
      "A human action, mistake, or misunderstanding that produces an incorrect software work product.",
      "An observable deviation in system execution where the program outputs an invalid runtime result.",
      "A physical hardware failure occurring when server processors exceed safe thermal operating thresholds.",
      "A static compiler syntax error that halts automated continuous integration script builds."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Error (Hata / İnsan Hatası): İnsanın yaptığı bir hata, yanlış anlama veya eylemdir (örneğin gereksinimi yanlış anlama veya kodda yanlış operatör kullanma). Kodda ortaya çıkan kusura (Fault) sebep olur."
  },
  {
    "id": 47,
    "chapter": 2,
    "topic": "Fault (Defect/Bug) Definition",
    "question": "What is the technical definition of a 'Fault' (also known as a Defect or Bug) in software engineering?",
    "options": [
      "A mistaken assumption made by an engineer during an informal requirements gathering session.",
      "An imperfection or flaw in a software work product that can cause it to fail to perform its function.",
      "An observable crash witnessed by an end-user when submitting an online e-commerce checkout cart across enterprise application environments.",
      "A scheduled network maintenance window that temporarily interrupts cloud database connections."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Fault (Kusur / Defect / Bug): Yazılım ürününde veya kodunda yer alan, yazılımın beklenen işlevi yerine getirememesine yol açabilecek statik kusur ya da kusurlu durumdur."
  },
  {
    "id": 48,
    "chapter": 2,
    "topic": "Failure Definition",
    "question": "How is a 'Failure' rigorously defined in software testing and reliability engineering?",
    "options": [
      "An erroneous mental model formed by a programmer when reading an ambiguous specification document.",
      "An uncommitted syntax flaw present on an engineer's personal local working directory branch.",
      "An event where a system or component fails to perform a required function within specified limits.",
      "A formal design review meeting where stakeholders request architectural modifications to an API."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Failure (Arıza / Başarısızlık): Sistemin veya bileşenin, çalışırken kendisinden beklenen işlevi belirtilen sınırlar içinde yerine getirememesi (runtime sapması) olayıdır."
  },
  {
    "id": 49,
    "chapter": 2,
    "topic": "Error -> Fault -> Failure Chain",
    "question": "Which sequence correctly illustrates the causal relationship connecting Error, Fault, and Failure?",
    "options": [
      "A Failure during runtime leads a tester to create an Error, which writes a Fault to the database.",
      "A hardware Failure forces developers to inject an Error, creating a Fault in the operating system kernel.",
      "A static Fault in documentation causes a human Error, which terminates the build as a compiler Failure.",
      "A human Error creates a Fault in the code, which when executed under certain conditions causes a Failure."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Nedensellik zinciri: İnsan hatası (Error) kodda veya tasarımda bir kusur (Fault/Defect) yaratır; bu kusurlu kod çalıştırıldığında (execution) sistem beklenen çıktıyı veremez ve arıza (Failure) meydana gelir."
  },
  {
    "id": 50,
    "chapter": 2,
    "topic": "Can a Fault Exist Without Failure?",
    "question": "Can a software codebase contain an existing Fault without causing an observable Failure?",
    "options": [
      "Yes, if the flawed code path is never executed, or if intermediate erroneous states are masked.",
      "No, any fault in the source code immediately crashes the operating system upon application startup.",
      "No, automated unit test suites are mathematically guaranteed to reveal all latent code flaws.",
      "Yes, but only if the software is compiled exclusively on 32-bit hardware running legacy operating systems."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Bir kodda kusur (Fault) bulunabilir ancak o kod bloğu hiç çalıştırılmazsa (veya ortaya çıkan içsel hatalı durum diğer işlemlerle maskelenip dışarıya yansımazsa) gözlemlenebilir bir arıza (Failure) oluşmaz."
  },
  {
    "id": 51,
    "chapter": 2,
    "topic": "Assertion Equality Check",
    "question": "What is the typical behavior of an equality assertion (e.g., Assert.AreEqual(expected, actual)) when values differ?",
    "options": [
      "It silently logs a warning to standard console output and continues running subsequent assertions.",
      "It immediately throws an assertion exception, causing the current unit test method to fail.",
      "It automatically mutates the actual variable value in memory to match the expected parameter constant.",
      "It restarts the target operating system to determine whether hardware bit rot caused the difference."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Assert.AreEqual gibi eşitlik assertion'larında beklenen (expected) ile gerçekleşen (actual) değer uyuşmazsa bir assertion hatası (AssertionException) fırlatılır ve ilgili test derhal başarısız (fail) olur."
  },
  {
    "id": 52,
    "chapter": 2,
    "topic": "Single vs Multiple Assertions",
    "question": "Why do many testing best practices favor maintaining a single conceptual assertion per unit test?",
    "options": [
      "Because unit testing execution engines are incapable of compiling more than one assert call per file.",
      "Because multiple assertions allow tests to run faster by bypassing intermediate validation checks.",
      "Because if an early assertion fails, subsequent assertions are skipped, hiding remaining diagnostic clues.",
      "Because having multiple assertions requires purchasing additional enterprise framework server seats."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Birim testlerde tek bir kavramsal doğrulama yapılması önerilir; çünkü bir test içinde birden çok assert olduğunda ilk assert fail verirse test o noktada kesilir ve sonraki assert'ler hiç çalıştırılamaz, bu da diğer hataları gizler."
  },
  {
    "id": 53,
    "chapter": 2,
    "topic": "Testing Behavior of Single Class",
    "question": "When verifying the behavior of a single Java or C# class in isolation, which test level is being conducted?",
    "options": [
      "Acceptance Testing, validating stakeholder usability and compliance with business workflows.",
      "Performance Testing, determining peak concurrent connection limits on web server reverse proxies.",
      "System Testing, verifying end-to-end integration across all distributed network databases.",
      "Unit Testing, verifying the specific logic and internal contracts of that individual class."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Slayttaki 'Unit tests verify behavior of a single class' ifadesine göre tek bir sınıfın davranışını diğer sınıflardan bağımsız doğrulamak Unit Testing seviyesidir."
  },
  {
    "id": 54,
    "chapter": 2,
    "topic": "System Tests Focus",
    "question": "What do System Tests verify according to the test levels overview in the course slides?",
    "options": [
      "They verify class interactions and holistic behavior across integrated components of the system.",
      "They verify the isolated private algorithmic computations of a single standalone mathematical function.",
      "They verify whether syntax indentation strictly conforms to team stylistic guidelines and linter rules.",
      "They verify that the local developer environment has installed the latest operating system security patches."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Slayttaki kural: 'System tests verify class interactions' (Sistem testleri sınıfların birbiriyle etkileşimini ve sistemin bütünsel davranışını doğrular)."
  },
  {
    "id": 55,
    "chapter": 2,
    "topic": "GUI Tests Focus",
    "question": "According to the course slides, what is the specific focus of GUI (Graphical User Interface) tests?",
    "options": [
      "They calculate abstract algorithmic time complexity metrics for sorting and searching arrays.",
      "They verify end-to-end user journeys and complete interactive workflows across the application.",
      "They replace static software build compiler and syntax analyzer optimizers by verifying low-level binary register allocations in memory.",
      "They inspect the source code formatting style without actually running the graphical program."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Slayttaki kural: 'GUI tests verify end-to-end journeys' (GUI testleri uçtan uca kullanıcı senaryolarını ve yolculuklarını doğrular)."
  },
  {
    "id": 56,
    "chapter": 2,
    "topic": "Specification vs Use Testing",
    "question": "What distinguishes Specification-based testing from Use-based testing in test categorization?",
    "options": [
      "Specification testing inspects hardware specifications; Use testing evaluates disk driver controllers.",
      "Specification testing is always manual; Use testing is conducted solely by automated crawler bots.",
      "Specification testing tests against formal requirements; Use testing tests against actual user behaviors.",
      "Specification testing runs only in production; Use testing is restricted strictly to local unit test files."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Slaytlardaki sınıflandırmaya göre: Spec-based testing (Şartnameye dayalı test) yazılımın yazılı gereksinim ve şartnamelere uygunluğunu test ederken, Use-based testing (Kullanıma dayalı test) gerçek kullanıcıların sistemi fiilen nasıl kullandığına ve profillerine odaklanır."
  },
  {
    "id": 57,
    "chapter": 2,
    "topic": "Functional vs Random Testing",
    "question": "How does Functional Testing differ fundamentally from Random Testing?",
    "options": [
      "Functional testing measures CPU power draw; Random testing assesses hard disk spindle velocity.",
      "Functional testing requires no test assertions; Random testing demands formal mathematical proofs.",
      "Functional testing can only be executed by end-users; Random testing is executed strictly by compilers.",
      "Functional testing evaluates specific intended behaviors; Random testing feeds pseudo-random inputs."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Functional testing (İşlevsel test), belirli fonksiyonel gereksinim ve senaryolara dayalı olarak tasarlanır. Random testing (Rastgele test) ise sisteme rastgele girdiler (fuzzing/monkey testing) vererek beklenmeyen çökmeleri ve sınır aşımlarını yakalamayı hedefler."
  },
  {
    "id": 58,
    "chapter": 2,
    "topic": "Unit Test Independence",
    "question": "Why is it critical that individual unit tests remain completely independent of one another?",
    "options": [
      "Because unit testing runners must be able to execute tests in any arbitrary or parallel order reliably.",
      "Because dependent tests automatically double the volatile central processing memory allocations usage required by server physical processors.",
      "Because modern programming compilers refuse to generate bytecode if test methods share state variables.",
      "Because independent tests guarantee that application relational database tables are never populated."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Birim testler birbirinden bağımsız (independent) olmalıdır; böylece herhangi bir sırada veya paralel olarak çalıştırıldıklarında paylaşılan durumdan (shared state) etkilenmezler ve birbirlerini yalancı arızalarla (flakiness) bozmazlar."
  },
  {
    "id": 59,
    "chapter": 2,
    "topic": "Fast Feedback in Unit Tests",
    "question": "Why is rapid execution speed an indispensable property for a comprehensive unit test suite?",
    "options": [
      "Because cloud hosting providers automatically delete source repositories whose test suites exceed 5 minutes.",
      "Because slow test suites discourage developers from running tests frequently during local coding loops.",
      "Because fast tests allow web browsers to render complex graphics with higher frame rate performance.",
      "Because unit tests cannot achieve high line coverage unless they execute in fewer than 10 milliseconds."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Birim testlerin saniyeler içinde çalışması çok önemlidir; eğer test paketi yavaşlarsa geliştiriciler kod yazarken testi sık sık çalıştırmayı bırakırlar, bu da hataların birikmesine yol açar."
  },
  {
    "id": 60,
    "chapter": 2,
    "topic": "Exception Assertions",
    "question": "What is the purpose of testing for exceptions (e.g., Assert.Throws<ArgumentNullException>()) in unit tests?",
    "options": [
      "To prevent the development compiler from issuing runtime warnings regarding unhandled error traces.",
      "To automatically suppress runtime crashes so that server applications never terminate in production.",
      "To verify that the code properly rejects invalid inputs or exceptional conditions by raising expected errors.",
      "To replace standard logging libraries with built-in framework diagnostic exception handlers."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Exception assertion'ları (Assert.Throws vb.), sistemin geçersiz girdi veya sınır dışı durumlarda sessizce hatalı sonuç üretmek yerine beklenen özel durumu (exception) doğru şekilde fırlattığını doğrulamak için yazılır."
  },
  {
    "id": 61,
    "chapter": 2,
    "topic": "Side Effect Detection",
    "question": "How do automated unit tests help development teams 'spot unintended side effects' during refactoring?",
    "options": [
      "By automatically generating customer release documentation whenever an assertion passes successfully across enterprise application environments.",
      "By notifying cloud security teams whenever developers commit code containing unapproved comments.",
      "By monitoring CPU fan speeds to detect when complex algorithms consume excessive battery electricity.",
      "By immediately failing when changes made to one method inadvertently break previously working functionality."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Slaytta belirtildiği gibi unit testler 'spot unintended side effects' sağlar; yani bir geliştirici kodda bir iyileştirme veya refactoring yaptığında, farkında olmadan bozduğu eski çalışan bir özellik varsa ilgili test hemen patlayarak geliştiriciyi uyarır."
  },
  {
    "id": 62,
    "chapter": 2,
    "topic": "Testability of Code",
    "question": "What design characteristic makes a software class easily amenable to thorough unit testing?",
    "options": [
      "Loosely coupling dependencies, favoring dependency injection, and isolating pure business computations.",
      "Hardcoding persistent backend database systems connection strings and tightly coupling internal business logic to UI widgets.",
      "Declaring all class members and methods as private static fields to prevent external access.",
      "Writing entire software applications within a single massive monolithic class containing 10,000 lines."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Bir sınıfın test edilebilir (testable) olması için bağımlılıklarının gevşek bağlı (loosely coupled) olması, bağımlılık enjeksiyonuna (dependency injection) izin vermesi ve saf iş mantığının dış etkenlerden ayrılması gerekir."
  },
  {
    "id": 63,
    "chapter": 2,
    "topic": "Incremental Test Suite Growth",
    "question": "What is the strategic value of building a test suite incrementally alongside daily software feature development?",
    "options": [
      "It allows organizations to fire all dedicated quality assurance engineers before releasing product beta.",
      "It builds a reliable regression safety net cheaply, providing ongoing visibility into project progress.",
      "It guarantees that software will never experience cyber security vulnerabilities or malicious attacks.",
      "It eliminates the need for software version control repositories like Git by preserving code in tests."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Slayttaki JUnit/NUnit gerekçesine göre: 'Using Unit Tests you can cheaply and incrementally build a test suite that will help you measure your progress, spot unintended side effects, and focus your development efforts.'"
  },
  {
    "id": 64,
    "chapter": 2,
    "topic": "JUnit/NUnit Framework Role",
    "question": "Which component in JUnit and NUnit is responsible for discovering and executing test methods automatically?",
    "options": [
      "The Bytecode Disassembler, which converts Java classes into raw assembly code before each test run.",
      "The Database Connection Pool, which maintains persistent network sockets for transactional tests.",
      "The Test Runner, which scans annotations/attributes (e.g., @Test or [Test]) and manages execution flow.",
      "The Operating System Kernel, which allocates physical CPU time slices directly to test classes."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Test Runner (Test Çalıştırıcı); test sınıflarındaki özel etiketleri (@Test, [Test] gibi) tarar, testleri sırayla veya paralel çalıştırır, assertion sonuçlarını toplayıp raporlar."
  },
  {
    "id": 65,
    "chapter": 2,
    "topic": "Unit Scope Boundaries",
    "question": "If a unit test requires reading files from an actual hard disk or calling a remote server, what has occurred?",
    "options": [
      "The test has demonstrated that mocks and stubs are strictly obsolete in modern cloud environments.",
      "The test has violated language syntax rules and will be rejected by the standard unit testing compiler.",
      "The test has achieved perfect isolation and represents the ideal state of continuous delivery testing.",
      "The test has expanded beyond the scope of a pure unit test and become an integration or system test."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Gerçek bir diske, veritabanına veya ağ üzerindeki bir servise bağlanan test artık saf bir Unit Test (Birim Test) değildir; dış sistemlerle iletişime geçtiği için bir Entegrasyon Testine (Integration Test) dönüşmüştür."
  },
  {
    "id": 66,
    "chapter": 2,
    "topic": "Role of Assertions in Requirement Validation",
    "question": "How do assertions within unit tests relate to formal software specification requirements?",
    "options": [
      "Assertions express concrete executable requirements that the unit under test is expected to satisfy.",
      "Assertions exist solely to benchmark how many clock cycles the central processing unit consumes across enterprise application environments.",
      "Assertions replace the need for writing functional code by generating business logic automatically.",
      "Assertions are non-binding recommendations that compilers ignore during production release builds."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Slayt ifadesine göre: 'They express requirements that the unit under test is expected to meet.' Assertion'lar, test edilen birimin karşılaması beklenen gereksinimleri kodlanmış ve çalıştırılabilir şekilde ifade eder."
  },
  {
    "id": 67,
    "chapter": 3,
    "topic": "TDD Core Definition",
    "question": "What is the foundational principle underlying Test-Driven Development (TDD)?",
    "options": [
      "Authoring unit tests before writing functional code, driving software design through testing.",
      "Writing exhaustive automated system tests after releasing software into staging environments across enterprise application environments.",
      "Replacing all human code authors with machine learning automated test generation models.",
      "Testing software exclusively through manual exploratory clicking across browser interfaces."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Test-Driven Development (TDD / Test Güdümlü Geliştirme); üretim (fonksiyonel) kodunu yazmadan önce başarısız bir birim test yazarak yazılım tasarımını testlerle yönlendirme prensibine dayanır."
  },
  {
    "id": 68,
    "chapter": 3,
    "topic": "Red-Green-Refactor Cycle",
    "question": "Which sequence correctly represents the three recurring phases of the classic TDD cycle?",
    "options": [
      "Refactor existing code, Green (run performance benchmarks), and Red (fix compiler syntax warnings).",
      "Red (write a failing test), Green (write minimal code to pass), and Refactor (clean up code safely).",
      "Green (write passing code), Red (delete failing assertions), and Refactor (reboot local server).",
      "Red (deploy to production), Green (monitor server logs), and Refactor (revert database migrations)."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. TDD döngüsü üç adımdan oluşur: 1. Red (Önce başarısız olan bir test yaz), 2. Green (Testi geçirecek minimum kodu yaz), 3. Refactor (Testlerin yeşilliğini koruyarak kodu temizle ve optimize et)."
  },
  {
    "id": 69,
    "chapter": 3,
    "topic": "TDD - Red Phase",
    "question": "What is the primary objective of the 'Red' phase in the Test-Driven Development methodology?",
    "options": [
      "To prove that the current production release has encountered an unrecoverable database deadlock.",
      "To highlight all syntax formatting errors using colorful editor themes before compiling binaries.",
      "To write a concise unit test specifying a desired capability that fails before implementation begins.",
      "To stop development immediately and escalate architectural ambiguities to corporate executives across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Red fazının amacı; henüz yazılmamış yeni bir özelliği veya davranışı belirten ve kod henüz yazılmadığı için doğal olarak başarısız (kırmızı) olan küçük bir test oluşturmaktır."
  },
  {
    "id": 70,
    "chapter": 3,
    "topic": "TDD - Green Phase",
    "question": "During the 'Green' phase of TDD, what rule guides the developer when implementing functional code?",
    "options": [
      "Disable any previous tests that fail so the build status turns green as quickly as possible.",
      "Over-engineer an enterprise-grade generic framework capable of supporting all anticipated future needs.",
      "Refactor all related database schemas and rewrite historical API endpoint serialization logic.",
      "Write the absolute minimum amount of code necessary to make the failing test pass successfully."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Green aşamasında temel kural: Testi geçirmek için gereken minimum ve en basit kodu yazmaktır (Keep It Simple). Erken optimizasyon veya aşırı mühendislikten (over-engineering) kaçınılır."
  },
  {
    "id": 71,
    "chapter": 3,
    "topic": "TDD - Refactor Phase",
    "question": "What is the purpose of the 'Refactor' phase, and what critical guarantee ensures its safety in TDD?",
    "options": [
      "Improving code readability and structure while passing unit tests verify that behavior is preserved.",
      "Adding substantial new business features while temporarily turning off automated assertion checks across enterprise application environments.",
      "Converting all object-oriented classes into procedural shell scripts to improve execution velocity.",
      "Deleting legacy unit tests to reduce disk usage and decrease the overall pipeline duration."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Refactor aşamasında kodun dış davranışı değiştirilmeden iç yapısı, okunabilirliği ve tasarımı iyileştirilir. Önceden yazılmış ve yeşil yanan testler bir güvenlik ağı sağlayarak hiçbir şeyin bozulmadığını garanti eder."
  },
  {
    "id": 72,
    "chapter": 3,
    "topic": "Test Doubles Concept",
    "question": "Why are 'Test Doubles' utilized when testing units of code in modern enterprise applications?",
    "options": [
      "To physically duplicate source code repositories across redundant secondary backup servers.",
      "To replace volatile, slow, or external dependencies with controllable and predictable stand-ins.",
      "To force isolated automated unit test suites to run twice to guarantee that race conditions do not exist in threads.",
      "To double the number of lines of test code so development coverage metrics appear higher."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Test Dublörleri (Test Doubles); yavaş, kararsız, dış ağa veya veritabanına bağlı karmaşık bağımlılıkların yerine konan, testin izole ve tahmin edilebilir şekilde koşmasını sağlayan vekil nesnelerdir."
  },
  {
    "id": 73,
    "chapter": 3,
    "topic": "Dummy Object",
    "question": "According to Gerard Meszaros' taxonomy, what is the specific role of a 'Dummy' object?",
    "options": [
      "An object with complex canned return values that verifies exact method argument invocations.",
      "A lightweight working implementation that stores records entirely inside in-memory dictionaries.",
      "An object passed around to satisfy method parameters but never actually invoked or used.",
      "A spy proxy that logs every internal CPU instruction executed by the software under test."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Dummy (Kukla) nesne; yalnızca metot parametre listesini doldurmak (örneğin null geçilemeyen zorunlu parametreler) için aktarılan, test boyunca asla çağrılmayan ve kullanılmayan nesnedir."
  },
  {
    "id": 74,
    "chapter": 3,
    "topic": "Stub Object",
    "question": "What is the defining characteristic of a 'Stub' in automated unit testing?",
    "options": [
      "It contains full enterprise production business logic connecting to live external payment gateways across enterprise application environments.",
      "It records outgoing invocation arguments and asserts whether total call counts match benchmarks.",
      "It actively verifies whether interaction protocols were executed in strict chronological sequence.",
      "It provides canned answers to calls made during tests, without responding to anything outside scope."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Stub (Taslak / Koçan); test sırasında yapılan çağrılara önceden hazırlanmış sabit hazır cevaplar (canned answers) döner; testin amacının dışındaki durumlara genellikle yanıt vermez."
  },
  {
    "id": 75,
    "chapter": 3,
    "topic": "Fake Object",
    "question": "How is a 'Fake' object distinguished from other test double classifications?",
    "options": [
      "It has a working implementation, but takes a shortcut making it unsuitable for production.",
      "It possesses zero operational code and throws runtime exceptions whenever any method is called.",
      "It is generated dynamically by operating system hardware registers to simulate power loss.",
      "It verifies behavioral expectations by comparing cryptographic hashes of parameter payloads."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Fake (Sahte) nesne; çalışan gerçek bir uygulamaya (working implementation) sahiptir ancak üretim ortamı için uygun olmayan pratik kısayollar kullanır (örneğin gerçek SQL veritabanı yerine RAM'de Dictionary/List tutan In-Memory DB)."
  },
  {
    "id": 76,
    "chapter": 3,
    "topic": "Spy Object",
    "question": "What additional responsibility characterizes a 'Spy' compared to a simple Stub?",
    "options": [
      "It encrypts all network test packets to prevent unauthorized man-in-the-middle packet sniffing.",
      "It is a stub that also records telemetry about how it was called, such as invocation counts.",
      "It randomly injects corrupt binary data to observe whether the application crashes unexpectedly.",
      "It automatically executes end-to-end browser workflows whenever a unit assertion passes."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Spy (Casus); tıpkı bir stub gibi davranır ancak ek olarak kendisine yapılan çağrıların detaylarını (kaç kez çağrıldı, hangi parametrelerle çağrıldı) kayıt altına alır (record)."
  },
  {
    "id": 77,
    "chapter": 3,
    "topic": "Mock Object",
    "question": "What distinct verification capability defines a 'Mock' object in unit testing frameworks?",
    "options": [
      "It formats source code according to style rules before running automated test assertions.",
      "It replaces hardware memory controllers to speed up static compilation times during builds.",
      "It is pre-programmed with expectations forming a specification of calls it should receive.",
      "It simulates user mouse clicks on graphical user interface buttons inside web browsers."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Mock; hangi metotların, kaç kez ve hangi parametrelerle çağrılacağına dair önceden programlanmış beklentilerle (expectations) donatılmıştır ve davranışsal etkileşimi (interaction testing) doğrular."
  },
  {
    "id": 78,
    "chapter": 3,
    "topic": "Mocks vs Stubs (State vs Behavior)",
    "question": "What is the core distinction between testing with Stubs versus testing with Mocks?",
    "options": [
      "Stubs use behavior verification; Mocks rely exclusively on state and return value verification.",
      "Stubs are written exclusively in C#; Mocks can only be compiled in Java development environments.",
      "Stubs require live cloud networks; Mocks operate strictly on physical hard disk partitions.",
      "Stubs facilitate state verification; Mocks verify behavior and interactions between components."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Martin Fowler ve slaytlardaki temel ayrım: Stub'lar durum doğrulama (state verification - dönen değer doğru mu?), Mock'lar ise davranış/etkileşim doğrulama (behavior/interaction verification - doğru metot doğru sırayla çağrıldı mı?) için kullanılır."
  },
  {
    "id": 79,
    "chapter": 3,
    "topic": "Test Smell - Fragile Tests",
    "question": "What symptoms indicate the presence of the 'Fragile Test' code smell?",
    "options": [
      "Tests fail frequently due to unrelated refactorings or minor changes in internal implementation.",
      "Tests take several hours to finish executing because of infinite mathematical recursion loops across enterprise application environments.",
      "Tests produce identical passing green results across every possible input combination provided.",
      "Tests automatically recompile operating system kernels whenever an assertion fails in staging."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Fragile (Kırılgan) Test kokusu; sistemin dış davranışı değişmediği halde, iç yapıdaki ufak bir refactoring veya alakasız bir değişiklik yüzünden testlerin sürekli patlaması (bozulması) durumudur."
  },
  {
    "id": 80,
    "chapter": 3,
    "topic": "Test Smell - Slow Tests",
    "question": "Why is the 'Slow Tests' smell detrimental to high-velocity software engineering teams?",
    "options": [
      "Because slow tests cause permanent hardware memory degradation on continuous integration servers.",
      "Because slow test execution forces developers to run tests infrequently, delaying defect feedback.",
      "Because unit testing execution engines automatically delete test files that take over 100 milliseconds.",
      "Because slow tests prevent developers from viewing source code files inside local text editors."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Slow Tests (Yavaş Testler); geliştiricilerin her kod değişiminde testleri çalıştırmaktan vazgeçmesine neden olur. Hızlı geri bildirim (fast feedback) döngüsü koptuğu için hatalar çok geç fark edilir."
  },
  {
    "id": 81,
    "chapter": 3,
    "topic": "Test Smell - Mystery Guest",
    "question": "What characterizes the 'Mystery Guest' test smell according to unit testing best practices?",
    "options": [
      "The test runner executes an unexpected test method that was not annotated with a test attribute.",
      "An anonymous developer commits code without including their name in the Git version control log.",
      "The test depends on external files or database state without making the context clear in the test.",
      "A test double returns a random string instead of the value expected by the assertion statement across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Mystery Guest (Gizemli Konuk); testin hangi veriye veya duruma göre çalıştığının test koduna bakılarak anlaşılamaması, harici bir dosya veya veritabanındaki görünmeyen verilere gizlice bağımlı olmasıdır."
  },
  {
    "id": 82,
    "chapter": 3,
    "topic": "Test Smell - Flaky Tests",
    "question": "What is a 'Flaky Test', and why is it particularly hazardous to deployment pipelines?",
    "options": [
      "A test that takes slightly longer to run on Monday mornings due to distributed high-speed local network connections bandwidth constraints.",
      "A test that executes perfectly on Linux servers but fails to compile on Windows workstations.",
      "A test whose assertions evaluate numerical floating-point numbers without specifying roundoff.",
      "A test that fails intermittently without code changes, eroding trust in the test automation suite."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Flaky (Güvenilmez/Tutarsız) Test; aynı kod üzerinde hiçbir değişiklik yapılmadığı halde bazen geçen bazen kalan testtir (genellikle zamanlama, asenkronluk veya paylaşılan durum kaynaklı). Test takımına duyulan güveni yok eder."
  },
  {
    "id": 83,
    "chapter": 3,
    "topic": "CI/CD Pipeline Integration",
    "question": "What primary quality function does continuous automated testing serve within a CI/CD pipeline?",
    "options": [
      "It acts as an automated quality gate, preventing broken builds from progressing to deployment.",
      "It calculates developer productivity by counting total lines of code produced per working hour.",
      "It automatically writes user manual documentation whenever pull requests are merged to main.",
      "It compresses application binary assets to save space on production virtual machine disks."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. CI/CD boru hatlarında sürekli test, bir 'kalite kapısı' (quality gate) görevi görür. Herhangi bir birim veya entegrasyon testi başarısız olduğunda derlemeyi durdurarak hatalı kodun üretime (production) sızmasını engeller."
  },
  {
    "id": 84,
    "chapter": 3,
    "topic": "Fast Feedback Loop in CI",
    "question": "Why is preserving a fast feedback loop considered essential in modern Continuous Integration?",
    "options": [
      "So that cloud infrastructure compute bills can be reduced to zero across all staging instances.",
      "So that developers learn about regressions within minutes, while code context is still fresh in mind.",
      "So that software testers do not have to write assertion descriptions in their test method bodies.",
      "So that software applications can bypass regulatory accessibility compliance audits automatically."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Hızlı geri bildirim döngüsü (Fast Feedback Loop) sayesinde geliştirici henüz yazdığı kodun bağlamından (context) kopmadan, dakikalar içinde bir şeyin bozulup bozulmadığını öğrenir ve anında düzeltebilir."
  },
  {
    "id": 85,
    "chapter": 3,
    "topic": "In-Memory Database as Fake",
    "question": "Using an in-memory SQLite instance instead of a production PostgreSQL cluster in unit tests is an example of:",
    "options": [
      "A Mock, because it verifies that SQL query strings conform to specific syntax grammar conventions.",
      "A Dummy, because the database instance is never queried or referenced during test execution.",
      "A Fake, because it provides a lightweight working implementation unsuitable for live production scale.",
      "A Spy, because it records the precise microsecond timestamp of every table insertion operation across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Gerçek PostgreSQL yerine hafif bir In-Memory SQLite kullanmak klasik bir 'Fake' örneğidir; çalışır bir veritabanı mekanizması sunar ancak üretim ortamının ölçek ve dayanıklılık gereksinimlerini karşılamaz."
  },
  {
    "id": 86,
    "chapter": 3,
    "topic": "Over-Mocking Pitfall",
    "question": "What dangerous pitfall occurs when software developers excessively mock internal collaborators in tests?",
    "options": [
      "Tests consume excessive distributed high-speed local network connections bandwidth by transmitting synthetic packets across the internet.",
      "Tests fail to compile because testing frameworks permit only three mock declarations per project.",
      "Tests execute too quickly, causing the build scheduler to report misleading pipeline timing logs.",
      "Tests become tightly coupled to internal implementation details rather than verifying public contracts."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Aşırı mock kullanma (Over-mocking); testleri sistemin gerçek dış davranışını (public contract) test etmek yerine sınıfların iç uygulama detaylarına sıkı sıkıya bağlar ve kod refactor edildiğinde testlerin kırılmasına yol açar."
  },
  {
    "id": 87,
    "chapter": 3,
    "topic": "TDD Benefits - Over-Engineering",
    "question": "How does strictly adhering to the TDD Green phase help prevent unnecessary over-engineering?",
    "options": [
      "By constraining developers to write only the code required to satisfy the immediate failing test.",
      "By automatically generating persistent backend database systems schemas directly from class interface definitions in memory.",
      "By preventing developers from using third-party open-source libraries or package manager modules.",
      "By forbidding the creation of more than five distinct classes within any single software package."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. TDD'nin Green fazı geliştiriciye 'yalnızca mevcut testi geçirecek kadar kod yaz' kuralını koyar. Bu sayede 'belki ileride lazım olur' mantığıyla yazılan gereksiz karmaşık kodların (YAGNI prensibi) önüne geçilir."
  },
  {
    "id": 88,
    "chapter": 3,
    "topic": "Behavior Verification with Mocks",
    "question": "Which assertion scenario demonstrates behavioral verification utilizing a mock object?",
    "options": [
      "Asserting that a user's calculated account balance integer strictly equals 1500 after a deposit.",
      "Asserting that the emailService.sendEmail() method was invoked exactly once with specific parameters.",
      "Asserting that an array returned from a sorting method contains five elements in ascending order.",
      "Asserting that a mathematical squareRoot() computation yields 4.0 when passed the parameter 16.0."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. 'emailService.sendEmail()' metodunun tam olarak bir kez ve doğru parametrelerle çağrıldığını doğrulamak tipik bir davranış/etkileşim doğrulamasıdır (Behavior Verification with Mock)."
  },
  {
    "id": 89,
    "chapter": 3,
    "topic": "State Verification with Stubs",
    "question": "Which assertion scenario exemplifies state verification using a stubbed dependency?",
    "options": [
      "Recording all method names invoked on an interface and comparing their call order to an array.",
      "Verifying that the logging service recorded three warning entries with matching timestamp values.",
      "Configuring an exchangeRateStub to return 1.25 and asserting that the calculated euro price is 125.",
      "Injecting distributed high-speed local network connections communication timeouts to evaluate whether the application socket disconnects."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. exchangeRateStub'ın 1.25 dönmesini sağlayıp hesaplanan nihai durumun/çıktının (euro price) 125 olduğunu doğrulamak doğrudan bir durum doğrulamasıdır (State Verification)."
  },
  {
    "id": 90,
    "chapter": 3,
    "topic": "Test Fixture Concept",
    "question": "In unit testing frameworks like NUnit and JUnit, what constitutes a 'Test Fixture'?",
    "options": [
      "A software patch applied to production persistent backend database systemss to resolve critical customer reported bugs.",
      "A physical hardware device designed to measure server processor temperature during benchmarks.",
      "A graphical dashboard displaying test execution trends to senior organizational managers.",
      "A fixed baseline environment and set of objects required to execute tests reliably and repeatedly."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Test Fixture; bir testin veya test grubunun tutarlı ve tekrarlanabilir biçimde çalışması için gereken sabit ortam, durum ve test nesneleri kümesidir (@BeforeEach / SetUp ile hazırlanır)."
  },
  {
    "id": 91,
    "chapter": 3,
    "topic": "SetUp and TearDown Lifecycle",
    "question": "What is the primary responsibility of SetUp and TearDown methods in unit testing frameworks?",
    "options": [
      "SetUp initializes a clean test state before each test; TearDown cleans up resources afterward.",
      "SetUp compiles raw source files into binaries; TearDown deploys artifacts to cloud staging pods.",
      "SetUp prompts users for input credentials; TearDown prints summary diagnostic receipt receipts.",
      "SetUp monitors CPU electrical consumption; TearDown reboots operating system virtualization nodes."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. SetUp her test metodundan önce çalışarak temiz bir başlangıç durumu oluşturur; TearDown ise her testten sonra açıktaki kaynakları kapatıp temizleyerek (cleanup) testlerin bağımsızlığını korur."
  },
  {
    "id": 92,
    "chapter": 3,
    "topic": "TDD Design Influence",
    "question": "Why is TDD often described as a software design technique rather than merely a testing technique?",
    "options": [
      "Because TDD replaces the need for user interface designers by generating responsive web layouts.",
      "Because writing tests first forces developers to design modular, decoupled, and testable interfaces.",
      "Because TDD produces UML architectural diagrams automatically from compiled unit test classes.",
      "Because TDD eliminates the necessity for object-oriented inheritance and polymorphism patterns."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. TDD yalnızca bir test yöntemi değil, güçlü bir tasarım tekniğidir; çünkü önce test yazmak kodun nasıl çağrılacağını, arayüzünü (API), bağımlılıklarını ve modülerliğini önceden düşünmeye zorlar."
  },
  {
    "id": 93,
    "chapter": 3,
    "topic": "Test Smell - Obscure Test",
    "question": "What causes the 'Obscure Test' smell in an enterprise automated unit test suite?",
    "options": [
      "The test execution engine runs tests without outputting console messages to developer terminals.",
      "The test file is stored in a hidden directory that developers cannot view without admin permissions.",
      "The test is overly complicated, verbose, or poorly structured, making its intent difficult to comprehend.",
      "The test uses dark-mode syntax highlighting fonts that reduce readability on low-contrast screens across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Obscure Test (Anlaşılmaz Test); testin neyi amaçladığının, hangi senaryoyu test ettiğinin aşırı karmaşık kodlar, gereksiz detaylar veya kötü yapılandırma yüzünden anlaşılamamasıdır."
  },
  {
    "id": 94,
    "chapter": 3,
    "topic": "Mock Verification Failures",
    "question": "What typically causes a Mock verification assertion to fail during unit test execution?",
    "options": [
      "The local network connection disconnected while the mock object was executing internal methods.",
      "The underlying operating system ran out of disk swap storage during background batch compilation.",
      "The test runner detected that the target class was written in an outdated software programming language.",
      "An expected method call was not made, was called with wrong arguments, or exceeded expected count."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Mock doğrulamasının fail olması; mock nesneye yapılması beklenen bir çağrının hiç yapılmaması, beklenenden farklı parametrelerle yapılması veya çağrı sayısının (invocation count) uyuşmaması durumunda gerçekleşir."
  },
  {
    "id": 95,
    "chapter": 3,
    "topic": "Pure Functions and Testability",
    "question": "Why are pure functions (functions with no side effects and deterministic outputs) trivial to unit test?",
    "options": [
      "Because their outputs depend solely on inputs, requiring no complex mock fixtures or setup state.",
      "Because pure functions automatically execute ten times faster than standard object-oriented methods.",
      "Because testing frameworks are capable of verifying pure functions without writing assertion calls.",
      "Because pure functions compile directly to assembly without requiring intermediate bytecode steps."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Saf fonksiyonlar (Pure Functions); hiçbir dış duruma bağlı olmadıkları ve yan etki (side effect) üretmedikleri için test edilmesi en kolay yapılardır; sadece girdi verilir ve dönen çıktı assert edilir, mock gerekmez."
  },
  {
    "id": 96,
    "chapter": 3,
    "topic": "Test Isolation and Shared State",
    "question": "What negative consequence occurs when multiple unit tests share mutable static state variables?",
    "options": [
      "The development compiler terminates the build process due to static memory address conflicts.",
      "Test execution results become dependent on execution order, causing unpredictable flakiness.",
      "The unit testing framework automatically converts all tests into slow end-to-end browser tests.",
      "The software application fails to run on operating systems with multi-core microprocessors."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Değiştirilebilir statik durumların (mutable static state) testler arasında paylaşılması; testlerin birbirinin verisini ezmesine, çalışma sırasına bağımlı hale gelmesine ve rastgele patlamalara (flakiness) yol açar."
  },
  {
    "id": 97,
    "chapter": 3,
    "topic": "TDD Rhythm and Small Steps",
    "question": "Why does TDD prescribe taking small, incremental steps rather than writing large blocks of code?",
    "options": [
      "Small steps allow junior developers to write production code without needing senior code reviews.",
      "Small steps ensure that cloud billing costs for automated CI runners are kept to absolute minimums.",
      "Small steps keep the debugging space tiny, making the cause of any test failure immediately obvious.",
      "Small steps guarantee that the total number of Git commits exceeds team velocity targets across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. TDD'de küçük adımlarla ilerlemek hata ayıklama (debugging) alanını küçücük tutar. Test patladığında hatanın son yazılan 2-3 satırdan kaynaklandığı kesin olarak bilinir."
  },
  {
    "id": 98,
    "chapter": 3,
    "topic": "Interaction Testing Scope",
    "question": "When is interaction testing using Mocks particularly appropriate in application architecture?",
    "options": [
      "When sorting small in-volatile central processing memory allocations arrays of integer values in descending or ascending sequences.",
      "When calculating complex mathematical algorithms that perform pure floating-point computations.",
      "When formatting text strings and validating standard alphanumeric regular expression patterns.",
      "When verifying communication boundaries where a class delegates responsibilities to a collaborator."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Mock ile etkileşim testi (interaction testing); bir sınıfın işini yaparken diğer bir işbirlikçiye (collaborator - örneğin e-posta servisi, ödeme altyapısı, mesaj kuyruğu) doğru mesajı ilettiğini doğrulamak için idealdir."
  },
  {
    "id": 99,
    "chapter": 3,
    "topic": "Test Smells - General Definition",
    "question": "What is a 'Test Smell' according to Gerard Meszaros and software engineering literature?",
    "options": [
      "A symptom in test code that indicates a weakness in test design, maintainability, or reliability.",
      "A physical odor emitted by high-performance computer cooling fans during overnight test runs across enterprise application environments.",
      "A formal warning issued by a compiler when a test class exceeds recommended file size limits.",
      "A failure reported by a testing framework when an assertion comparison encounters a null value."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Test Smells (Test Kokuları); test kodundaki kötü tasarım, bakım zorluğu veya güvenilirlik eksikliğine işaret eden tasarım kusurları ve semptomlarıdır (Flaky, Fragile, Mystery Guest vb.)."
  },
  {
    "id": 100,
    "chapter": 3,
    "topic": "TDD and Regression Safety",
    "question": "How does an established suite of unit tests created through TDD provide ongoing regression safety?",
    "options": [
      "It eliminates the requirement for writing integration or user acceptance tests in the project.",
      "It acts as a comprehensive safety net that instantly signals if code changes break existing behavior.",
      "It guarantees that server hardware will never suffer power disruptions or distributed high-speed local network connections outages.",
      "It automatically generates updated database schema migrations whenever entities are modified."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. TDD ile adım adım inşa edilen kapsamlı test paketi; gelecekte yapılacak herhangi bir refactoring veya geliştirmede eski davranışların bozulup bozulmadığını anında bildiren güvenilir bir regresyon emniyet ağıdır."
  },
  {
    "id": 101,
    "chapter": 4,
    "topic": "Statement Coverage Definition",
    "question": "What does Statement Coverage (also referred to as Line Coverage) measure in software testing?",
    "options": [
      "The percentage of all executable program statements that have been executed by the test suite.",
      "The percentage of boolean condition combinations evaluated to both true and false in tests across enterprise application environments.",
      "The percentage of source code comments reviewed during formal static peer review sessions.",
      "The percentage of mutant programs successfully killed by unit test assertion statements."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Statement Coverage (Komut / Satır Kapsama); test paketi çalıştırıldığında kaynak koddaki çalıştırılabilir ifadelerin (statements) yüzde kaçının en az bir kez yürütüldüğünü ölçer."
  },
  {
    "id": 102,
    "chapter": 4,
    "topic": "Branch Coverage Definition",
    "question": "How is Branch Coverage (also known as Decision Coverage) formally defined in white-box testing?",
    "options": [
      "The fraction of executable lines containing arithmetic calculations exercised by test cases.",
      "The fraction of decision outcomes (both true and false branches) exercised by test executions.",
      "The fraction of hardware processor branches predicted correctly during high-speed execution across enterprise application environments.",
      "The fraction of Git repository branches that have been successfully merged into the main line."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Branch Coverage (Dal / Karar Kapsama); koddaki her bir karar noktasının (if, switch vb.) her bir olası dalının (hem True hem False kollarının) testler tarafından en az bir kez işletilip işletilmediğini denetler."
  },
  {
    "id": 103,
    "chapter": 4,
    "topic": "Statement vs Branch Coverage",
    "question": "What is the structural relationship between Statement Coverage and Branch Coverage?",
    "options": [
      "Achieving 100% Statement Coverage automatically guarantees achieving 100% Branch Coverage.",
      "Statement Coverage and Branch Coverage evaluate completely disjoint subsets of application code.",
      "Achieving 100% Branch Coverage guarantees 100% Statement Coverage, but the reverse is not true.",
      "Neither metric subsumes the other because branch decisions never execute statement expressions."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Kapsama hiyerarşisinde Branch Coverage, Statement Coverage'ı kapsar (subsumes). %100 Branch Coverage sağlandığında tüm satırlar da mecburen çalışacağı için %100 Statement Coverage sağlanmış olur; fakat tersi doğru değildir (örneğin gövdesiz bir if bloğunun else kolu çalışmasa da satır kapsaması %100 çıkabilir)."
  },
  {
    "id": 104,
    "chapter": 4,
    "topic": "Multiple Condition Coverage (MCC)",
    "question": "For a decision containing 'n' independent atomic boolean conditions, how many test cases does MCC require?",
    "options": [
      "It requires exactly n test cases to evaluate each condition in isolation from remaining inputs.",
      "It requires 2 * n test cases to evaluate true and false states for every individual variable.",
      "It requires n + 1 test cases to verify that each condition can independently affect the outcome.",
      "It requires 2^n test cases to evaluate all possible truth table combinations of the conditions."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Multiple Condition Coverage (MCC); bir karardaki tüm bağımsız atomik koşulların oluşturabileceği tüm doğruluk tablosu kombinasyonlarını test etmeyi gerektirir. n adet koşul varsa 2^n adet test senaryosu gerekir."
  },
  {
    "id": 105,
    "chapter": 4,
    "topic": "MC/DC Core Definition",
    "question": "What is the primary requirement of Modified Condition/Decision Coverage (MC/DC)?",
    "options": [
      "Each condition must be shown to independently affect the decision outcome, holding others fixed.",
      "Every statement must be executed at least ten times under varied floating-point volatile central processing memory allocations values.",
      "All possible permutations of loops must be executed up to their maximum theoretical bounds.",
      "Every database transaction must be rolled back to verify disk persistence recovery limits."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. MC/DC (Modified Condition/Decision Coverage); her bir koşulun, diğer koşullar sabit tutulduğunda nihai karar sonucunu bağımsız olarak değiştirebildiğini (independently affect outcome) göstermeyi şart koşar."
  },
  {
    "id": 106,
    "chapter": 4,
    "topic": "MC/DC Test Suite Size",
    "question": "How many test cases are required to satisfy MC/DC for a decision containing 'n' independent conditions?",
    "options": [
      "It requires 2^n tests, matching the full exponential combinatorial requirements of the MCC metric.",
      "It requires n + 1 test cases, providing linear scalability for safety-critical systems.",
      "It requires exactly n * (n - 1) test cases to evaluate all possible pairwise interactions.",
      "It requires only 2 tests regardless of how many conditions are combined in the logical predicate."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. MC/DC, üstel patlamayı (2^n) önleyerek yalnızca n + 1 test ile her koşulun bağımsız etkisini kanıtlar. Bu doğrusal (linear) ölçeklenebilirlik, havacılık (DO-178B/C) ve otomotiv gibi kritik sistemlerde MC/DC'yi standart yapar."
  },
  {
    "id": 107,
    "chapter": 4,
    "topic": "Safety-Critical Applications of MC/DC",
    "question": "In which safety-critical standard is MC/DC mandated for Level A flight control avionics software?",
    "options": [
      "ISO 9001 standard for generic manufacturing quality management and supply documentation.",
      "IEEE 802.11 standard for local wireless network signal modulation and packet broadcasting.",
      "DO-178B / DO-178C standard for airborne systems and equipment certification in commercial aviation.",
      "W3C Web Content Accessibility Guidelines (WCAG 2.1) for visually impaired internet readers across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. MC/DC kapsaması; havacılıkta en yüksek güvenlik seviyesi olan Level A (yazılım hatasının uçağın düşmesine yol açabileceği seviye) uçuş kontrol yazılımlarında DO-178B / DO-178C standardı tarafından zorunlu kılınmıştır."
  },
  {
    "id": 108,
    "chapter": 4,
    "topic": "100% Statement Coverage Myth",
    "question": "Why does achieving 100% Statement Coverage NOT guarantee that software is free of functional bugs?",
    "options": [
      "Because statement coverage measures static software build compiler and syntax analyzer optimization levels rather than code execution paths.",
      "Because operating systems frequently rewrite executed machine instructions during runtime cycles.",
      "Because unit testing execution engines automatically reset coverage counters after each assertion.",
      "Because it fails to test missing logic, boundary conditions, unhandled exceptions, and false branches."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. %100 satır kapsaması yazılımın hatasız olduğu anlamına asla gelmez; çünkü yazılmamış gereksinimleri (omission), eksik if/else kollarını, sınır değer hatalarını (BVA) ve yanlış hesaplanan mantıkları denetleyemez."
  },
  {
    "id": 109,
    "chapter": 4,
    "topic": "RIPR Model Overview",
    "question": "What do the four letters in the RIPR failure model represent in software testing theory?",
    "options": [
      "Reachability, Infection, Propagation, and Revealability, describing conditions for failure.",
      "Refactor, Inspect, Profile, and Release, describing the continuous delivery quality lifecycle.",
      "Regression, Integration, Performance, and Recovery, categorizing test pyramid architecture.",
      "Requirements, Implementation, Packaging, and Review, defining standard waterfall phases."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. RIPR Modeli; bir yazılım hatasının (fault) gözlemlenebilir bir arızaya (failure) dönüşmesi için gereken 4 basamağı ifade eder: Reachability (Erişilebilirlik), Infection (Bulaşma), Propagation (Yayılma) ve Revealability (Açığa Çıkma)."
  },
  {
    "id": 110,
    "chapter": 4,
    "topic": "RIPR - Reachability",
    "question": "In the RIPR model, what does the 'Reachability' condition mandate for a software test?",
    "options": [
      "The test execution must establish an encrypted network socket reaching external database servers.",
      "The test execution path must physically reach and execute the specific location containing the fault.",
      "The test assertion must reach 100% cyclomatic complexity across all project package files.",
      "The test report must be delivered to senior stakeholders within twenty-four hours of build completion."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Reachability (Erişilebilirlik); test girdisinin programı yönlendirerek kusurlu (hatalı) kod satırına fiilen ulaşmasını ve o satırı çalıştırmasını şart koşar. Çalıştırılmayan kusur arıza üretemez."
  },
  {
    "id": 111,
    "chapter": 4,
    "topic": "RIPR - Infection",
    "question": "What does the 'Infection' stage signify once a faulty statement is executed under the RIPR model?",
    "options": [
      "A malicious computer virus spreads across all virtual machine containers in the deployment cluster.",
      "The continuous integration pipeline server halts execution to quarantine corrupt test binary files.",
      "The execution of the fault causes the internal program state (variables/memory) to become incorrect.",
      "The test assertion is infected with a false positive due to incorrect floating-point precision across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Infection (Bulaşma); hatalı satır çalıştırıldığında, programın iç durumunun (değişkenler, bellek, sayaçlar vb.) olması gerekenden farklı ve hatalı bir değere dönüşmesidir."
  },
  {
    "id": 112,
    "chapter": 4,
    "topic": "RIPR - Propagation",
    "question": "Under the RIPR framework, what must happen during the 'Propagation' phase for a failure to occur?",
    "options": [
      "The database transaction must propagate dirty cache pages to magnetic hard disk drive sectors.",
      "The compiler must propagate type annotations across all abstract syntax tree nodes during parsing.",
      "The test execution engine must broadcast failure notifications to external developer chat rooms.",
      "The incorrect internal state must travel through computations to affect observable program output."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Propagation (Yayılma); bellekte oluşan hatalı iç durumun sonraki hesaplamalar boyunca ilerleyerek programın dışarıdan gözlemlenebilir çıktısına (return değeri, UI, log vb.) yansımasıdır. Eğer ara hesaplamalarda bu durum maskelenirse arıza oluşmaz."
  },
  {
    "id": 113,
    "chapter": 4,
    "topic": "RIPR - Revealability",
    "question": "What role does 'Revealability' play in completing the RIPR chain during automated test execution?",
    "options": [
      "The test suite's assertion/oracle must observe the discrepancy and formally flag a test failure.",
      "The development team must reveal all proprietary trade secrets during public open-source audits across enterprise application environments.",
      "The test runner must uncover hidden operating system environment variables inside the build pod.",
      "The software compiler must reveal unoptimized machine instructions in disassembled object code."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Revealability (Açığa Çıkma / Gözlemlenme); çıktıda oluşan hatanın testteki assertion (test oracle) tarafından fark edilip yakalanması ve testin kırmızıya düşürülmesidir. Eğer assert yazılmamışsa hata açığa çıkmaz."
  },
  {
    "id": 114,
    "chapter": 4,
    "topic": "Mutation Testing Core Concept",
    "question": "What is the primary operational objective of Mutation Testing in software quality engineering?",
    "options": [
      "To automatically generate business requirement specifications from compiled bytecode classes.",
      "To evaluate the fault-detection effectiveness of a test suite by artificially injecting faults.",
      "To optimize persistent backend database systems query execution plans by mutating SQL relational join conditions.",
      "To replace human software developers with self-mutating genetic algorithm coding engines."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Mutasyon Testi (Mutation Testing); kaynak koda kasıtlı olarak yapay hatalar (mutantlar) enjekte ederek mevcut test paketinin bu hataları yakalama (öldürme) gücünü ve testlerin kalitesini ölçen bir yöntemdir."
  },
  {
    "id": 115,
    "chapter": 4,
    "topic": "Mutant Definition",
    "question": "What constitutes a 'Mutant' in the context of automated mutation testing frameworks?",
    "options": [
      "A test method that produces different execution results depending on the operating system time.",
      "A corrupt binary file caused by unexpected physical hardware memory degradation on servers.",
      "A modified version of the program containing a small, artificially injected syntactic fault.",
      "A legacy software developer who refuses to write unit tests for newly implemented classes."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Mutant; orijinal program kodunda tek bir küçük sözdizimsel değişiklikle (örneğin + yerine -, > yerine >= yapılarak) oluşturulmuş yapay kusurlu program kopyasıdır."
  },
  {
    "id": 116,
    "chapter": 4,
    "topic": "Killed Mutant Definition",
    "question": "When is a mutant officially classified as 'Killed' by an automated mutation testing tool?",
    "options": [
      "When a human developer manually deletes the mutant source file from the version control repository.",
      "When the continuous integration server runs out of memory and crashes during compilation.",
      "When all unit tests pass with green checkmarks on both the mutant and original versions.",
      "When at least one test in the suite fails on the mutant program, detecting the injected fault."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Bir mutant üzerinde test paketi çalıştırıldığında en az bir test patlarsa (fail olursa), bu testin enjekte edilen kusuru başarıyla yakaladığı anlamına gelir ve mutanta 'Killed' (Öldürüldü) denir."
  },
  {
    "id": 117,
    "chapter": 4,
    "topic": "Survived Mutant Definition",
    "question": "What does it mean when a mutant 'Survives' an execution of the automated test suite?",
    "options": [
      "The test suite passed completely on the mutant, revealing a gap or inadequacy in test coverage.",
      "The mutant code repaired itself automatically using machine learning self-healing algorithms across enterprise application environments.",
      "The operating system prevented the test runner from terminating the background mutant process.",
      "The mutant was verified to contain zero syntax errors by the static analysis code linter."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Bir mutant için tüm testler yeşil geçerse mutant 'Hayatta Kaldı' (Survived) kabul edilir. Bu, test paketimizin o koddaki değişikliği fark edemediğini, yani test kapsamımızda veya assertion'larımızda açık olduğunu gösterir."
  },
  {
    "id": 118,
    "chapter": 4,
    "topic": "Equivalent Mutant Definition",
    "question": "What is an 'Equivalent Mutant' in mutation testing, and why is it problematic for testers?",
    "options": [
      "A mutant that has an identical file size in bytes to another mutant generated in the project.",
      "A mutant that is semantically identical to the original code, meaning no test can ever kill it.",
      "A mutant created in a secondary programming language that executes at the exact same clock speed.",
      "A mutant that causes identical operating system exception codes across all test environments."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Eşdeğer Mutant (Equivalent Mutant); sözdizimsel olarak değiştirilmiş olsa bile orijinal programla birebir aynı anlamsal (semantik) davranışa sahip olan mutanttır (örn. döngüde `i < 10` yerine `i <= 9` yazılması). Davranış aynı kaldığı için hiçbir test bu mutantı öldüremez."
  },
  {
    "id": 119,
    "chapter": 4,
    "topic": "Mutation Score Formula",
    "question": "How is the Mutation Score mathematically computed in rigorous mutation analysis?",
    "options": [
      "Mutation Score = Lines of Test Code / Lines of Production Source Code * 100%.",
      "Mutation Score = Total Mutants / (Killed Mutants + Survived Mutants) * 100%.",
      "Mutation Score = Killed Mutants / (Total Mutants - Equivalent Mutants) * 100%.",
      "Mutation Score = Statement Coverage Percentage * Branch Coverage Percentage / 100."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Mutasyon Skoru formülü: Öldürülen Mutant Sayısı / (Toplam Mutant Sayısı - Eşdeğer Mutant Sayısı) × 100%. Öldürülemeyen eşdeğer mutantlar paydadan düşülür."
  },
  {
    "id": 120,
    "chapter": 4,
    "topic": "Mutation Operator - AOR",
    "question": "What code transformation does the Arithmetic Operator Replacement (AOR) mutator perform?",
    "options": [
      "It deletes entire conditional blocks and replaces them with unconditional return null statements.",
      "It replaces relational comparison operators with equality checks (e.g., replacing '>' with '==').",
      "It changes logical conjunctions to disjunctions (e.g., replacing '&&' with '||' in conditions).",
      "It swaps arithmetic operators with other arithmetic symbols (e.g., replacing '+' with '-')."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. AOR (Arithmetic Operator Replacement); aritmetik operatörleri birbirleriyle değiştirir (örneğin `a + b` ifadesini `a - b` veya `a * b` yapar)."
  },
  {
    "id": 121,
    "chapter": 4,
    "topic": "Mutation Operator - ROR",
    "question": "What modification does the Relational Operator Replacement (ROR) mutation operator introduce?",
    "options": [
      "It replaces relational operators with alternative comparisons (e.g., changing '<=' to '<' or '>').",
      "It modifies arithmetic multiplication into division across mathematical formula calculations across enterprise application environments.",
      "It converts synchronous function declarations into asynchronous multi-threaded promises.",
      "It renames private database table foreign keys to disrupt entity framework relationships."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. ROR (Relational Operator Replacement); ilişkisel/karşılaştırma operatörlerini değiştirir (örneğin `<` yerine `<=`, `>` veya `==` koyar)."
  },
  {
    "id": 122,
    "chapter": 4,
    "topic": "Mutation Operator - LCR",
    "question": "How does the Logical Connector Replacement (LCR) mutator alter conditional code statements?",
    "options": [
      "It converts uppercase string literals into lowercase characters throughout configuration files.",
      "It replaces boolean connectors with their alternatives (e.g., swapping '&&' with '||').",
      "It replaces integer variable declarations with 64-bit floating-point numeric precision types.",
      "It swaps local loop index counters with global system environment clock variables."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. LCR (Logical Connector Replacement); mantıksal bağlaçları değiştirir (örneğin `if (a && b)` ifadesini `if (a || b)` yapar)."
  },
  {
    "id": 123,
    "chapter": 4,
    "topic": "High Coverage vs Low Mutation Score",
    "question": "How can a software module have 100% Statement Coverage yet exhibit a poor Mutation Score (e.g., 30%)?",
    "options": [
      "The source code was written without using standard object-oriented interface inheritance rules.",
      "The testing framework failed to compile the project using strict production optimization flags.",
      "The tests execute all lines but lack meaningful assertions to check outputs (weak test assertions).",
      "The continuous integration pipeline ran tests on a machine with insufficient physical RAM across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Bir test paketi kodun her satırını çalıştırabilir (%100 satır kapsaması), ancak eğer testlerde anlamlı ve sıkı assert'ler yazılmamışsa kodun içine enjekte edilen hatalar fark edilmez ve mutantlar hayatta kalır; bu da düşük mutasyon skoruna yol açar."
  },
  {
    "id": 124,
    "chapter": 4,
    "topic": "Mutation Testing Tools",
    "question": "Which of the following represents a standard open-source mutation testing framework for Java projects?",
    "options": [
      "Jenkins, which coordinates continuous delivery pipelines and schedules automated build runs.",
      "Selenium WebDriver, which orchestrates cross-browser end-to-end automation test flows.",
      "Postman, which dispatches HTTP requests against live cloud application programming interfaces.",
      "Pitest (PIT), which performs state-of-the-art bytecode mutation testing for the JVM ecosystem."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Pitest (PIT); Java ve JVM ekosisteminde baytkod düzeyinde çalışan, sektörde en yaygın kullanılan açık kaynak mutasyon testi aracıdır."
  },
  {
    "id": 125,
    "chapter": 4,
    "topic": "Condition Coverage Concept",
    "question": "What is the requirement of Condition Coverage in white-box decision logic verification?",
    "options": [
      "Each individual boolean sub-expression in a decision must evaluate to both true and false at least once.",
      "All statements inside conditional bodies must execute exactly twice during test execution across enterprise application environments.",
      "Every function parameter must be initialized with null and non-null values in separate tests.",
      "All relational database foreign key constraints must be disabled during automated unit runs."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Condition Coverage; bir kararı oluşturan her bir bağımsız alt boolean ifadenin (koşulun) en az bir kez True ve en az bir kez False değerini almasını gerektirir."
  },
  {
    "id": 126,
    "chapter": 4,
    "topic": "Computational Cost of Mutation Testing",
    "question": "What is the primary practical drawback of adopting mutation testing in massive enterprise codebases?",
    "options": [
      "It permanently damages production database schemas by mutating live customer transaction records.",
      "It is computationally expensive, requiring the entire test suite to run against hundreds of mutants.",
      "It requires developers to abandon standard programming languages in favor of specialized DSLs across enterprise application environments.",
      "It invalidates Git commit histories by generating millions of conflicting untracked branches."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Mutasyon testinin en büyük pratik zorluğu yüksek işlem maliyetidir (computational cost); yüzlerce veya binlerce mutant üretildiğinde tüm test paketinin her bir mutant için tekrar tekrar çalıştırılması saatler sürebilir."
  },
  {
    "id": 127,
    "chapter": 4,
    "topic": "Subsumption in Coverage Hierarchy",
    "question": "In software testing coverage criteria, what does it mean to say that criterion A 'subsumes' criterion B?",
    "options": [
      "Criterion A executes in less CPU time than criterion B under identical hardware conditions.",
      "Criterion A is completely obsolete and has been formally deprecated by international standards.",
      "Any test set that satisfies criterion A is mathematically guaranteed to also satisfy criterion B.",
      "Criterion A applies strictly to hardware while criterion B governs software implementation across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Subsumption (Kapsama/İçerme); A kriterini sağlayan herhangi bir test kümesinin, B kriterini de otomatik olarak sağlamış olması anlamına gelir (Örn: Branch Coverage, Statement Coverage'ı subsume eder)."
  },
  {
    "id": 128,
    "chapter": 4,
    "topic": "Path Coverage Feasibility",
    "question": "Why is Complete Path Coverage considered practically impossible for programs containing unbounded loops?",
    "options": [
      "Because underlying host operating system environments terminate programs that execute loops more than twenty-five times.",
      "Because modern compilers refuse to generate bytecode for programs containing while loops.",
      "Because path coverage analysis tools are legally prohibited from executing iterative code.",
      "Because loops introduce an infinite or astronomically large number of unique execution paths."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Koddaki döngüler (while, for), döngünün kaç kez döneceğine bağlı olarak sonsuz veya astronomik sayıda olası yol (path) oluşturur. Bu nedenle koddaki tüm yolları test etmek (Complete Path Coverage) pratikte imkansızdır."
  },
  {
    "id": 129,
    "chapter": 4,
    "topic": "Dead Code and Coverage",
    "question": "How does unreachable (dead) code affect the maximum achievable Statement Coverage of an application?",
    "options": [
      "It makes achieving 100% Statement Coverage theoretically impossible unless the dead code is removed.",
      "It automatically forces the code static software build compiler and syntax analyzer to crash during intermediate byte code optimization.",
      "It artificially boosts mutation scores by generating equivalent mutants that can never be killed.",
      "It causes unit testing execution engines to report negative coverage percentages in audit logs."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Kodda hiçbir koşulda erişilemeyen ölü kodlar (Dead/Unreachable Code) bulunursa, bu satırlar asla çalıştırılamayacağı için koddaki satır kapsaması hiçbir zaman teorik olarak %100'e ulaşamaz."
  },
  {
    "id": 130,
    "chapter": 4,
    "topic": "Test Oracle in Mutation Testing",
    "question": "In mutation testing, what is the role of the 'Test Oracle' when evaluating whether a mutant is killed?",
    "options": [
      "It predicts the weather forecast to determine when developers should trigger regression runs.",
      "It determines whether the observed test outcome on the mutant deviates from expected requirements.",
      "It compiles human natural language descriptions into automated unit test assertions dynamically across enterprise application environments.",
      "It generates random boolean variables to simulate memory corruption inside CPU data caches."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Test Kahini (Test Oracle); testin beklenen doğru sonucunu bilen mekanizmadır (assert kontrolü). Mutant çalıştırıldığında çıktının beklenen sonuçtan sapıp sapmadığını belirleyerek mutantın öldürülüp öldürülmediğine karar verir."
  },
  {
    "id": 131,
    "chapter": 4,
    "topic": "Equivalent Mutant Problem Solvability",
    "question": "Can detecting whether an arbitrary mutant is an equivalent mutant be fully automated in computer science?",
    "options": [
      "Yes, static analysis compilers can always detect semantic equivalence by comparing file checksums.",
      "Yes, modern artificial intelligence models have mathematically solved program equivalence in polynomial time.",
      "No, it is fundamentally undecidable in general, as a consequence of Rice's Theorem and the Halting Problem.",
      "No, but only because current multi-core server processors lack sufficient electrical power to compute it."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. İki rastgele programın veya bir mutantın orijinal programla semantik olarak eşdeğer olup olmadığını belirlemek genel olarak hesaplanamaz (undecidable) bir problemdir (Rice Teoremi ve Durma Problemi ile bağlantılıdır)."
  },
  {
    "id": 132,
    "chapter": 4,
    "topic": "Coverage as a Quality Target",
    "question": "What is the danger of setting 100% code coverage as a mandatory management target (Goodhart's Law)?",
    "options": [
      "Testing frameworks stop reporting failing assertions to ensure corporate metrics remain green.",
      "Development compilers permanently disable memory garbage collection to artificially inflate numbers.",
      "Automated build pipelines refuse to package code unless every test runs in fewer than five seconds.",
      "Developers write low-quality tests without assertions simply to execute lines and satisfy metrics."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Goodhart Yasası ('Bir metrik hedef haline geldiğinde, iyi bir metrik olmaktan çıkar'): %100 kapsama zorunlu tutulduğunda yazılımcılar sadece satırlara değen ama hiçbir şeyi doğrulamayan (assert'i olmayan) değersiz testler yazarak metriği şişirirler."
  },
  {
    "id": 133,
    "chapter": 4,
    "topic": "Branch vs Condition Coverage Example",
    "question": "Consider 'if (A || B)'. Which test cases achieve 100% Branch Coverage but fail 100% Condition Coverage?",
    "options": [
      "Tests: (A=true, B=false) evaluating Branch=True; and (A=false, B=false) evaluating Branch=False.",
      "Tests: (A=true, B=true) evaluating Branch=True; and (A=true, B=false) evaluating Branch=True.",
      "Tests: (A=false, B=false) evaluating Branch=False; and (A=false, B=false) evaluating Branch=False.",
      "Tests: (A=true, B=true) evaluating Branch=True; and (A=false, B=false) evaluating Branch=False."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. `(A=true, B=false)` kararı True yapar; `(A=false, B=false)` kararı False yapar. Kararın hem True hem False kolları test edildiği için Branch Coverage %100'dür. Fakat B değişkeni iki testte de False kalmış, hiç True olamamıştır; bu yüzden Condition Coverage %100 değildir."
  },
  {
    "id": 134,
    "chapter": 4,
    "topic": "Mutation Testing Value",
    "question": "Ultimately, what unique insight does Mutation Testing provide that traditional code coverage cannot?",
    "options": [
      "It indicates how many lines of code were reviewed during manual security architecture walkthroughs.",
      "It measures test quality and assertion effectiveness, revealing whether tests actually detect bugs.",
      "It calculates the physical operational lifespan of computer server motherboards and processors.",
      "It proves that software requirements completely capture every stakeholder business expectation."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Klasik kod kapsaması sadece kodun hangi satırlarının çalıştırıldığını gösterirken; Mutasyon Testi o satırlarda bir hata olduğunda testlerin o hatayı gerçekten yakalayıp yakalayamayacağını (testlerin kalitesini ve assertion gücünü) kanıtlar."
  },
  {
    "id": 135,
    "chapter": 5,
    "topic": "Integration Testing Scope",
    "question": "What is the primary technical objective of Integration Testing in software architectures?",
    "options": [
      "Verifying data communication interfaces and message protocols between interacting modules.",
      "Testing the isolated algorithmic logic of a single private mathematical helper method across enterprise application environments.",
      "Benchmarking physical computer hardware power consumption during prolonged idle states.",
      "Evaluating whether user interface typography and colors match brand aesthetic designs."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Entegrasyon Testinin temel amacı; bağımsız olarak geliştirilmiş ve birim testleri yapılmış bileşenlerin bir araya geldiklerinde aralarındaki veri akışı, arayüzler ve iletişim protokollerinin doğru çalışıp çalışmadığını doğrulamaktır."
  },
  {
    "id": 136,
    "chapter": 5,
    "topic": "Big Bang Integration Strategy",
    "question": "What constitutes the 'Big Bang' integration strategy, and what is its primary weakness?",
    "options": [
      "Modules are integrated one by one from the bottom, requiring extensive driver development effort.",
      "All modules are integrated simultaneously, making defect localization and isolation very difficult.",
      "High-level user flows are tested continuously, eliminating the need for automated unit assertions.",
      "Development teams deploy software to production every ten minutes without regression verification."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Big Bang (Büyük Patlama) stratejisinde tüm modüller aynı anda birleştirilir ve sistem bir bütün olarak test edilir. Bir arıza çıktığında hatanın hangi modülden veya hangi arayüzden kaynaklandığını tespit etmek (fault localization) son derece zordur."
  },
  {
    "id": 137,
    "chapter": 5,
    "topic": "Top-Down Integration Strategy",
    "question": "How does Top-Down incremental integration testing proceed, and what test harness does it require?",
    "options": [
      "It integrates modules randomly based on developer availability, using neither stubs nor driver harnesses.",
      "It starts with low-level database utilities and moves upward, relying on Drivers to invoke components.",
      "It begins with top-level control modules and progresses downward, utilizing Stubs for unwritten lower modules.",
      "It compiles all application layers simultaneously using automated machine learning optimization models across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Top-Down (Yukarıdan Aşağı) entegrasyonda test en üstteki ana kontrol modüllerinden başlar ve aşağıya doğru iner. Henüz yazılmamış alt düzey modüllerin yerini tutmak için STUB (koçan/taslak) kullanılır."
  },
  {
    "id": 138,
    "chapter": 5,
    "topic": "Bottom-Up Integration Strategy",
    "question": "What sequence characterizes Bottom-Up integration testing, and what testing artifact is required?",
    "options": [
      "It evaluates all software modules concurrently in staging, using production databases for verification.",
      "It starts with the graphical user interface layer and moves downward, requiring Stubs to simulate data.",
      "It validates external third-party cloud services first, requiring mock firewalls to simulate network loss.",
      "It begins with low-level leaf modules and moves upward, requiring Drivers to invoke and pass test inputs."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Bottom-Up (Aşağıdan Yukarı) entegrasyonda en temel alt modüllerden başlanır ve yukarı doğru ilerlenir. Henüz yazılmamış üst düzey modüllerin yerine alt modülleri çağıracak DRIVER (sürücü) kodları yazılır."
  },
  {
    "id": 139,
    "chapter": 5,
    "topic": "Sandwich (Hybrid) Integration",
    "question": "How does the Sandwich (Hybrid) integration strategy combine top-down and bottom-up methodologies?",
    "options": [
      "It tests the top layer using stubs and the bottom layer using drivers, converging on the middle layer.",
      "It alternates between manual exploratory testing and automated unit test execution every other day across enterprise application environments.",
      "It deploys software to two distinct cloud providers and balances network traffic evenly between them.",
      "It integrates backend relational databases and frontend stylesheets while ignoring server APIs."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Sandwich / Hybrid (Sandviç) stratejisi; yukarıdan aşağı (stubs ile) ve aşağıdan yukarı (drivers ile) yaklaşımları eşzamanlı olarak birleştirir ve sistemin orta katmanında (middle layer) buluşur."
  },
  {
    "id": 140,
    "chapter": 5,
    "topic": "Mars Climate Orbiter Failure",
    "question": "What software interface failure caused the catastrophic loss of the $125 million Mars Climate Orbiter in 1999?",
    "options": [
      "A buffer overflow vulnerability in the spacecraft's automated thruster control assembly firmware.",
      "A unit mismatch between metric Newton-seconds and English pound-force seconds at a software interface.",
      "An unhandled null reference exception when the navigation camera attempted to capture images of Mars.",
      "A denial of service attack launched by hostile foreign actors against NASA ground communications."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. 1999 yılındaki Mars Climate Orbiter faciasında; bir modülün itki verisini metrik birimle (Newton-saniye), diğer modülün ise İngiliz emperyal birimiyle (pound-kuvvet saniyesi) üretip beklemesi sonucu arayüz uyuşmazlığı yaşanmış ve 125 milyon dolarlık uzay aracı Mars atmosferine çarparak parçalanmıştır."
  },
  {
    "id": 141,
    "chapter": 5,
    "topic": "REST Architectural Principles",
    "question": "Which set of architectural constraints characterizes standard RESTful API services?",
    "options": [
      "Single-threaded execution loops, Mandatory database transactions, and Local-only networking.",
      "Tightly coupled memory pointers, State-preserving sessions, and Proprietary binary protocols.",
      "Client-Server separation, Stateless communication, Cacheable responses, and Layered System design.",
      "Direct hardware register addressing, Manual socket allocation, and Unencrypted plain text tokens across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. REST mimarisinin temel kısıtları: İstemci-Sunucu ayrımı (Client-Server), Durumsuzluk (Stateless), Önbelleklenebilirlik (Cacheable), Tekdüze Arayüz (Uniform Interface) ve Katmanlı Sistem (Layered System) mimarisidir."
  },
  {
    "id": 142,
    "chapter": 5,
    "topic": "HTTP Method - GET",
    "question": "What properties define the HTTP GET request method in standard web architecture?",
    "options": [
      "It deletes persistent disk files on the server and invalidates client session cookies unconditionally across enterprise application environments.",
      "It is Non-idempotent and designed primarily to create new resources on the receiving web server.",
      "It transmits encrypted payload bodies inside the HTTP request header to update database schemas.",
      "It is both Safe (read-only, does not alter server state) and Idempotent (multiple calls yield same effect)."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. HTTP GET metodu; yalnızca veri okumak için kullanılır. Bu nedenle hem Safe (sunucu durumunu değiştirmez / güvenli) hem de Idempotent (aynı isteği birden çok kez göndermek sunucu üzerinde tek bir istekle aynı etkiyi yaratır) bir metottur."
  },
  {
    "id": 143,
    "chapter": 5,
    "topic": "HTTP Method - POST",
    "question": "How is the HTTP POST method classified regarding resource creation and idempotency?",
    "options": [
      "It is typically Non-idempotent and used to submit data that creates a new subordinate resource.",
      "It is strictly Safe and Idempotent, guaranteeing that duplicate requests never create multiple records.",
      "It is restricted exclusively to retrieving static stylesheet files from public cloud content networks.",
      "It replaces an entire target resource document with an exact replica supplied in the payload."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. HTTP POST; genellikle yeni bir kaynak oluşturmak (create) için kullanılır ve Non-idempotent (idempotent olmayan) bir metottur. Aynı POST isteğini 3 kez gönderirseniz veritabanında 3 ayrı kayıt oluşur."
  },
  {
    "id": 144,
    "chapter": 5,
    "topic": "HTTP Method - PUT",
    "question": "What is the primary operational semantic of the HTTP PUT method in RESTful APIs?",
    "options": [
      "It performs partial delta modifications without requiring the client to transmit complete objects.",
      "It completely replaces or creates the target resource at the specified URI and is Idempotent.",
      "It reads cached server metrics without initiating any socket connection to backend databases.",
      "It triggers immediate garbage collection on the host operating system to free unused RAM."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. HTTP PUT metodu; belirtilen URI'deki kaynağı gövdede gönderilen içerikle tamamen değiştirmek (replace) veya yoksa oluşturmak için kullanılır ve Idempotent'tir (aynı PUT isteğini 100 defa göndermek kaynağın son durumunu değiştirmez)."
  },
  {
    "id": 145,
    "chapter": 5,
    "topic": "HTTP Method - PATCH",
    "question": "How does the HTTP PATCH method differ conceptually from the HTTP PUT method?",
    "options": [
      "PATCH cannot accept JSON formatted payloads, whereas PUT supports all standard MIME types.",
      "PATCH is always guaranteed to be Safe, whereas PUT alters underlying database transaction logs.",
      "PATCH applies a partial modification to a resource, whereas PUT replaces the resource entirely.",
      "PATCH is executed by web browsers, whereas PUT can only be dispatched by command-line utilities."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. PUT nesnenin tamamını ezerek güncellerken (full replacement); PATCH kaynağın yalnızca belirli alanlarını kısmi olarak güncellemek (partial update) için kullanılır."
  },
  {
    "id": 146,
    "chapter": 5,
    "topic": "HTTP Method - DELETE",
    "question": "What is the idempotency property of the HTTP DELETE method in REST architectures?",
    "options": [
      "It is Non-deterministic: the server randomly decides whether to remove records or rename files.",
      "It is Non-idempotent: subsequent DELETE calls automatically restore the previously deleted record.",
      "It is Safe: invoking DELETE leaves all persistent server database records completely unchanged.",
      "It is Idempotent: deleting a resource multiple times leaves the server in the same final state."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. HTTP DELETE metodu Idempotent'tir. İlk silme isteğinde kaynak silinir (200/204 dönebilir), sonraki silme isteklerinde kaynak zaten silinmiş olduğu için (404 dönse dahi) sunucunun nihai durumu değişmez."
  },
  {
    "id": 147,
    "chapter": 5,
    "topic": "HTTP Status 200 OK",
    "question": "When does a RESTful API server appropriately return an HTTP status code 200 OK?",
    "options": [
      "When a client request succeeds and the response body contains the requested resource or result.",
      "When a request creates a new entity that is currently queued for asynchronous batch processing.",
      "When the client request succeeds but the server deliberately returns an empty response payload.",
      "When the client lacks valid authentication tokens required to view secure administrative records."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. 200 OK; HTTP isteğinin başarıyla tamamlandığını ve beklenen sonucun veya kaynağın yanıt gövdesinde (body) yer aldığını belirtir."
  },
  {
    "id": 148,
    "chapter": 5,
    "topic": "HTTP Status 201 Created",
    "question": "What condition specifically warrants an HTTP 201 Created response status code?",
    "options": [
      "The client requested a permanent redirect to a secondary mirror domain across the internet.",
      "A resource has been successfully created on the server, often returning a Location header.",
      "The server successfully processed an update request but has zero content to transmit back.",
      "The API gateway rejected a request because the caller exceeded their monthly rate limit."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. 201 Created; bir POST veya PUT isteği sonucunda sunucuda yeni bir kaynağın başarıyla oluşturulduğunu bildirir (genellikle `Location` başlığı ile yeni kaynağın URI'si verilir)."
  },
  {
    "id": 149,
    "chapter": 5,
    "topic": "HTTP Status 204 No Content",
    "question": "Which scenario commonly returns an HTTP status code 204 No Content?",
    "options": [
      "The client supplied an invalid authentication password and was refused access to user records.",
      "The database encountered an internal corruption failure and was unable to find table rows.",
      "A request (such as a DELETE or PUT) succeeded, and the server intentionally sends no response body.",
      "The web server has crashed and is unable to establish contact with the application persistent backend database systems."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. 204 No Content; işlemin (örneğin DELETE veya bir güncelleme) başarıyla tamamlandığını ancak istemciye geri dönecek herhangi bir içerik/gövde bulunmadığını ifade eder."
  },
  {
    "id": 150,
    "chapter": 5,
    "topic": "HTTP Status 301 vs 302",
    "question": "What is the technical distinction between HTTP 301 Moved Permanently and HTTP 302 Found?",
    "options": [
      "301 applies strictly to JSON REST endpoints; 302 governs XML SOAP document transmissions across enterprise application environments.",
      "301 represents a client authorization rejection; 302 signals an unrecoverable database fault.",
      "301 indicates that an asynchronous job started; 302 indicates that the batch job finished.",
      "301 indicates a permanent URL redirection (browsers cache it); 302 is a temporary redirection."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. 301 Moved Permanently; kaynağın kalıcı olarak yeni bir URI'ye taşındığını ve tarayıcıların bunu önbelleğe alması gerektiğini belirtir. 302 Found ise geçici bir yönlendirmedir (temporary redirect)."
  },
  {
    "id": 151,
    "chapter": 5,
    "topic": "HTTP Status 400 Bad Request",
    "question": "What does an HTTP 400 Bad Request status code signify to the calling API client?",
    "options": [
      "The server cannot process the request due to perceived client error (e.g., malformed syntax).",
      "The server was struck by a power failure and lost internal persistent transaction records.",
      "The client successfully authenticated but is attempting to access another user's private data.",
      "The requested resource was permanently removed from the host web server six months ago."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. 400 Bad Request; istemci tarafından gönderilen isteğin hatalı veya bozuk sözdizimine (malformed JSON, eksik zorunlu parametreler vb.) sahip olduğunu ve sunucu tarafından işlenemeyeceğini belirtir."
  },
  {
    "id": 152,
    "chapter": 5,
    "topic": "HTTP Status 401 vs 403",
    "question": "What is the critical distinction between HTTP status codes 401 Unauthorized and 403 Forbidden?",
    "options": [
      "401 means server database is locked; 403 means the target file was deleted from disk.",
      "401 means unauthenticated (credentials needed); 403 means authenticated but lacks permissions.",
      "401 indicates that the request timed out; 403 indicates that SSL certificates expired.",
      "401 applies to mobile applications; 403 applies exclusively to desktop browser clients."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Sınavlarda en çok karıştırılan iki durum: 401 Unauthorized aslında 'Unauthenticated' (kimlik doğrulanmamış / geçerli bir token veya giriş yok) demektir. 403 Forbidden ise kullanıcının kimliği bellidir ancak o kaynağa erişim yetkisi (permission/authorization) yoktur."
  },
  {
    "id": 153,
    "chapter": 5,
    "topic": "HTTP Status 404 Not Found",
    "question": "Under what circumstance should an API respond with an HTTP status code 404 Not Found?",
    "options": [
      "The server encountered a fatal internal null pointer exception during database serialization.",
      "The client transmitted invalid authorization credentials inside the HTTP Authorization header.",
      "The server has not found anything matching the requested URI path submitted by the client.",
      "The client attempted to execute a POST request against a read-only static documentation page."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. 404 Not Found; istemcinin talep ettiği URI adresine karşılık gelen kaynağın sunucuda bulunamadığını ifade eder."
  },
  {
    "id": 154,
    "chapter": 5,
    "topic": "HTTP Status 500 Internal Server Error",
    "question": "What does an HTTP 500 Internal Server Error response indicate regarding system operation?",
    "options": [
      "The user submitted an incorrect username or expired multi-factor authentication token.",
      "The calling client transmitted invalid input data that failed validation business constraints.",
      "The client's network connection dropped before the complete HTTP header arrived at the server.",
      "The server encountered an unexpected condition that prevented it from fulfilling the request."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. 500 Internal Server Error; sunucu tarafında beklenmeyen bir hata (yakalanmamış exception, veritabanı çökmesi, kod hatası vb.) meydana geldiğini ve sunucunun isteği tamamlayamadığını bildirir."
  },
  {
    "id": 155,
    "chapter": 5,
    "topic": "HTTP Status 502 vs 504",
    "question": "How are HTTP 502 Bad Gateway and HTTP 504 Gateway Timeout differentiated in reverse proxy setups?",
    "options": [
      "502 indicates an invalid response from upstream; 504 indicates a timeout waiting for upstream.",
      "502 indicates that a client authentication token expired; 504 indicates malformed request JSON.",
      "502 means the server ran out of disk space; 504 means the client closed the browser window.",
      "502 applies strictly to local networks; 504 governs international transatlantic fiber cables."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Proxy/Gateway mimarisinde: 502 Bad Gateway; aracı sunucunun arkadaki sunucudan (upstream) geçersiz veya bozuk bir yanıt aldığını belirtir. 504 Gateway Timeout ise aracı sunucunun arkadaki sunucudan zamanında yanıt alamadığını (zaman aşımı) belirtir."
  },
  {
    "id": 156,
    "chapter": 5,
    "topic": "HTTP Status 503 Service Unavailable",
    "question": "What does an HTTP 503 Service Unavailable status code convey to calling API consumers?",
    "options": [
      "The requested resource has been permanently removed from the system and will not return.",
      "The server is temporarily unable to handle requests due to maintenance or severe overload.",
      "The client has violated software licensing agreements and must pay renewal subscription fees.",
      "The API route was disabled by the developer because automated unit tests were failing."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. 503 Service Unavailable; sunucunun aşırı yük (overload) veya planlı bakım (maintenance) nedeniyle geçici olarak isteklere yanıt veremediğini, genellikle `Retry-After` başlığı ile durumun geçici olduğunu bildirir."
  },
  {
    "id": 157,
    "chapter": 5,
    "topic": "Postman Primary Functionality",
    "question": "What is the primary role of Postman in automated API test engineering workflows?",
    "options": [
      "Managing physical data center server racking, cooling ventilation, and electrical power.",
      "Compiling Java and C# source code files into optimized low-level machine instructions.",
      "Designing, executing, inspecting, and automating HTTP requests and assertion suites.",
      "Generating artificial user interface mouse click heatmaps for usability optimization studies."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Postman; API uç noktalarına HTTP istekleri (GET, POST vb.) oluşturmak, parametre ve gövde yapılandırmak, dönen yanıtları incelemek ve `pm.test` ile otomatik assertion senaryoları koşmak için kullanılan lider API geliştirme ve test platformudur."
  },
  {
    "id": 158,
    "chapter": 5,
    "topic": "Postman Test Scripts",
    "question": "In which tab and programming language are automated assertion scripts written inside Postman?",
    "options": [
      "In the 'Settings' tab using XML schema transformation stylesheets and validation rules across enterprise application environments.",
      "In the 'Headers' tab using raw assembly language machine code instructions and registers.",
      "In the 'Body' tab using declarative SQL relational query statements and trigger functions.",
      "In the 'Tests' tab using JavaScript and the Chai-based Postman Sandbox (pm.test / pm.expect)."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Postman'de testler 'Tests' sekmesinde, JavaScript diliyle ve `pm.test()` ile `pm.expect()` (Chai tabanlı) sözdizimi kullanılarak yazılır."
  },
  {
    "id": 159,
    "chapter": 5,
    "topic": "Postman Environments and Variables",
    "question": "How do 'Environments' in Postman facilitate seamless testing across multiple deployment tiers?",
    "options": [
      "By parameterizing variables (e.g., {{baseUrl}}) that swap seamlessly between dev, staging, and prod.",
      "By physically relocating server computers between geographical data centers during test runs across enterprise application environments.",
      "By translating application source code from Java into Python depending on user preferences.",
      "By automatically increasing server processor clock frequencies during intensive test suites."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Postman Environments (Ortamlar); değişkenleri (örneğin `{{baseUrl}}`, `{{token}}`) ortam bazlı tanımlayarak aynı test koleksiyonunun tek tıkla Dev, Staging veya Production ortamlarında koşulmasını sağlar."
  },
  {
    "id": 160,
    "chapter": 5,
    "topic": "Newman CLI Runner",
    "question": "What is 'Newman', and why is it essential for integrating Postman collections into CI/CD pipelines?",
    "options": [
      "A graphical desktop database manager used to design relational schemas and foreign keys.",
      "A command-line collection runner for Postman that executes API tests headless inside CI/CD builds.",
      "A cloud hosting provider that hosts virtual machine containers for microservice deployments.",
      "A code review linter that scans JavaScript source files for stylistic formatting errors."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Newman; Postman koleksiyonlarını komut satırından (CLI) arayüzsüz (headless) olarak çalıştırmaya yarayan araçtır. Bu sayede Postman ile hazırlanan API testleri Jenkins, GitHub Actions gibi CI/CD boru hatlarında otomatik olarak koşulabilir."
  },
  {
    "id": 161,
    "chapter": 5,
    "topic": "Newman Command Execution",
    "question": "Which command demonstrates the standard execution of a Postman collection and environment in Newman?",
    "options": [
      "npm start api-tests --disable-assertions --suppress-all-error-warnings",
      "postman compile my_collection.exe --target=production --optimize-level=3",
      "newman run my_collection.json -e my_environment.json --reporters cli,html",
      "git push origin tests:production --force-with-lease --bypass-checks across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Slaytlardaki ve standart kullanımdaki Newman çalıştırma komutu: `newman run <koleksiyon_dosyasi.json> -e <ortam_dosyasi.json> [rapor_parametreleri]` şeklindedir."
  },
  {
    "id": 162,
    "chapter": 5,
    "topic": "Contract Testing Overview",
    "question": "What is the primary focus of API Contract Testing between microservice providers and consumers?",
    "options": [
      "Evaluating whether software engineers signed employment confidentiality non-disclosure agreements across enterprise application environments.",
      "Negotiating legal licensing terms and software maintenance agreements with vendor lawyers.",
      "Measuring physical electrical currents transmitted across optical fiber networking cables.",
      "Verifying that the schema, endpoints, data types, and status codes adhere to an agreed specification."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Sözleşme Testi (Contract Testing); servis sağlayıcı (provider) ile tüketici (consumer) arasındaki veri şeması, alan isimleri, tipler ve durum kodlarının önceden anlaşılmış OpenAPI/Swagger sözleşmesine uygun kalıp kalmadığını denetler."
  },
  {
    "id": 163,
    "chapter": 5,
    "topic": "Idempotency in API Design",
    "question": "Why is idempotency a critical architectural property when designing distributed RESTful services?",
    "options": [
      "It allows clients to safely retry requests over flaky networks without creating duplicate effects.",
      "It forces web servers to compress JSON responses using specialized cryptographic algorithms across enterprise application environments.",
      "It guarantees that server databases will never require periodic index rebalancing or vacuuming.",
      "It completely eliminates the necessity for writing automated unit test assertions in code."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Idempotent olma özelliği; kararsız ağlarda veya zaman aşımı durumlarında istemcinin aynı isteği (örneğin PUT veya DELETE) güvenle tekrar göndermesini (retry) sağlar; sunucuda mükerrer veya bozuk yan etkiler oluşmasını engeller."
  },
  {
    "id": 164,
    "chapter": 5,
    "topic": "API Testing vs GUI Testing",
    "question": "What is a major advantage of testing at the API level compared to testing through a web browser GUI?",
    "options": [
      "API tests require no specialized knowledge of networking protocols or data serialization formats.",
      "API tests run significantly faster, are less flaky, and isolate business logic flaws directly.",
      "API tests replace the need for writing unit tests by achieving 100% path coverage automatically.",
      "API tests can only be executed on physical smartphone devices connected via USB cables."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. API testleri; GUI testlerine göre kat kat hızlı çalışır, arayüzdeki CSS/konum değişikliklerinden etkilenmediği için kararlıdır (less flaky) ve doğrudan iş mantığı ile veri hatalarını yakalar."
  },
  {
    "id": 165,
    "chapter": 5,
    "topic": "HTTP Status 405 Method Not Allowed",
    "question": "When does a web server respond with an HTTP status code 405 Method Not Allowed?",
    "options": [
      "When the user's account password has expired and must be updated via customer support portals.",
      "When the client sends an empty payload body for an endpoint that requires multipart binary files.",
      "When the target endpoint exists, but the request HTTP method (e.g., DELETE) is not supported for it.",
      "When the server experiences an unhandled persistent backend database systems connection pool exhaustion exception."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. 405 Method Not Allowed; çağrılan URI mevcuttur ancak o uç noktada kullanılan HTTP metodu (örneğin salt okunur bir adrese POST veya DELETE göndermek) sunucu tarafından desteklenmemektedir."
  },
  {
    "id": 166,
    "chapter": 5,
    "topic": "Stubs vs Drivers in Integration",
    "question": "In incremental integration testing terminology, what is the precise distinction between Stubs and Drivers?",
    "options": [
      "Stubs simulate graphical user interfaces; Drivers simulate relational database table rows.",
      "Stubs run exclusively in production; Drivers run strictly on local developer workstations.",
      "Stubs are written in assembly; Drivers are compiled exclusively using high-level scripting tools.",
      "Stubs are called BY modules under test; Drivers CALL modules under test to simulate callers."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Entegrasyon testinde: STUB (Aşağıdaki modül gibi davranır, test edilen modül tarafından ÇAĞRILIR). DRIVER (Yukarıdaki modül gibi davranır, test edilen modülü ÇAĞIRIR)."
  },
  {
    "id": 167,
    "chapter": 5,
    "topic": "Integration Test Pyramid Alignment",
    "question": "Where does Integration Testing fit within the Test Pyramid, and what trade-offs does it represent?",
    "options": [
      "The middle layer (20%): more realistic than unit tests, but faster and less brittle than GUI tests.",
      "The base layer (70%): executing the smallest isolated functions within sub-millisecond durations.",
      "The top peak (10%): the slowest and most brittle tests exercising complete end-to-end user flows.",
      "Outside the pyramid: integration tests are strictly informal manual procedures not shown on pyramids."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Test Piramidinde Entegrasyon Testleri orta katmanı (%20) oluşturur. Birim testlerden daha gerçekçidir (modüller arası iletişimi doğrular), ancak GUI testlerine göre çok daha hızlı ve kararlıdır."
  },
  {
    "id": 168,
    "chapter": 6,
    "topic": "Graph Coverage Representation",
    "question": "In Control Flow Graph (CFG) representations of software, what do Nodes and Edges model?",
    "options": [
      "Nodes represent basic blocks or sequential statements; Edges model transfers of control between them.",
      "Nodes represent persistent persistent backend database systems tables; Edges model external foreign key entity constraints.",
      "Nodes represent human development team members; Edges model internal sprint reporting hierarchy.",
      "Nodes represent compiled machine binary files; Edges model physical networking ethernet cables."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Kontrol Akış Graflarında (CFG - Control Flow Graph): Düğümler (Nodes) kodun sıralı temel bloklarını veya komutlarını temsil ederken; Kenarlar (Edges) bu bloklar arasındaki kontrol akışını (dallanmaları, sıçramaları) modeller."
  },
  {
    "id": 169,
    "chapter": 6,
    "topic": "Node Coverage Definition",
    "question": "What is the formal testing requirement defined by Node Coverage (NC) on a control flow graph?",
    "options": [
      "Test paths must evaluate all pairs of edges in sequential order across every branch in the graph.",
      "Test paths must visit every reachable node in the graph at least once (equivalent to statement coverage).",
      "Test paths must traverse all possible execution loops up to their theoretical volatile central processing memory allocations limits.",
      "Test paths must terminate exclusively at the primary initial entry node of the program graph."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Node Coverage (Düğüm Kapsama); test yollarının graftaki erişilebilir her bir düğümü en az bir kez ziyaret etmesini şart koşar. Bu, kaynak koddaki Komut / Satır Kapsamasına (Statement Coverage) birebir denktir."
  },
  {
    "id": 170,
    "chapter": 6,
    "topic": "Edge Coverage Definition",
    "question": "How is Edge Coverage (EC) defined, and to which classic code metric does it directly correspond?",
    "options": [
      "Every loop must be executed zero times and then one hundred times, corresponding to stress testing.",
      "Every arithmetic operation must be executed with negative integers, corresponding to mutation testing.",
      "Every reachable edge in the graph must be traversed at least once, directly corresponding to Branch Coverage.",
      "Every function call must be mocked using dynamic proxy doubles, corresponding to unit isolation across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Edge Coverage (Kenar Kapsama); graftaki her bir yönlendirilmiş kenarın en az bir kez geçilmesini gerektirir ve koddaki Dal / Karar Kapsamasına (Branch Coverage) doğrudan karşılık gelir."
  },
  {
    "id": 171,
    "chapter": 6,
    "topic": "Edge-Pair Coverage Definition",
    "question": "What structural path requirement distinguishes Edge-Pair Coverage (EPC) from simple Edge Coverage?",
    "options": [
      "It requires test paths to verify that incoming and outgoing network bandwidth remain strictly equal.",
      "It requires test paths to execute all conditional branches simultaneously using parallel thread pools.",
      "It requires test paths to visit every node twice before exiting the software method under test.",
      "It requires test paths to traverse every reachable path of length up to 2 (pairs of adjacent edges)."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Edge-Pair Coverage; grafta uzunluğu en fazla 2 olan (yani birbirine bağlı iki ardışık kenardan oluşan) tüm olası yolların testler tarafından geçilmesini gerektirir."
  },
  {
    "id": 172,
    "chapter": 6,
    "topic": "Simple Path Definition",
    "question": "According to graph coverage theory in the lecture slides, what is a 'Simple Path'?",
    "options": [
      "A path where no node appears more than once, with the possible exception of the first and last nodes.",
      "A path that contains exactly one single node and zero outgoing edges connecting to other blocks.",
      "A path that can be executed without evaluating any conditional branching statements in the code.",
      "A path generated by automated random fuzzing tools that terminates within three milliseconds."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Basit Yol (Simple Path); başlangıç ve bitiş düğümünün aynı olabilmesi (döngü oluşturması) haricinde, üzerinde hiçbir düğümün birden fazla kez tekrarlanmadığı yoldur."
  },
  {
    "id": 173,
    "chapter": 6,
    "topic": "Prime Path Definition",
    "question": "What is the rigorous mathematical definition of a 'Prime Path' in graph-based test design?",
    "options": [
      "A path whose total number of traversed nodes equals a prime integer such as 2, 3, 5, or 7.",
      "A simple path that does not appear as a proper subpath of any other simple path in the graph.",
      "A path that begins at an initial node and terminates exclusively at a failure exception state.",
      "A path that bypasses all iterative loops to reach the exit node in the shortest possible distance."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Prime Path (Asal Yol); başka hiçbir basit yolun alt yolu (proper subpath) olmayan maksimum uzunluktaki basit yoldur."
  },
  {
    "id": 174,
    "chapter": 6,
    "topic": "Prime Path Coverage Subsumption",
    "question": "Which statement correctly describes the subsumption relationship regarding Prime Path Coverage (PPC)?",
    "options": [
      "Edge Coverage subsumes Prime Path Coverage because single edges are shorter than paths of length two.",
      "Node Coverage subsumes Prime Path Coverage because nodes outnumber individual graph edges.",
      "Prime Path Coverage subsumes both Edge-Pair Coverage and Edge Coverage (and therefore Node Coverage).",
      "Prime Path Coverage is completely independent and shares zero subsumption relationships with other metrics."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Graf kapsama hiyerarşisinde Prime Path Coverage; Edge-Pair Coverage'ı, dolayısıyla Edge Coverage'ı ve Node Coverage'ı bütünüyle kapsar (subsumes)."
  },
  {
    "id": 175,
    "chapter": 6,
    "topic": "Complete Path Coverage Feasibility",
    "question": "Under what circumstance does Complete Path Coverage (CPC) become theoretically impossible to achieve?",
    "options": [
      "Whenever the test suite executes in continuous delivery pipelines without human supervision.",
      "Whenever the source code is written in an object-oriented language containing abstract interfaces.",
      "Whenever the software application is deployed onto virtualized multi-tenant cloud containers.",
      "Whenever the control flow graph contains at least one cycle or unbounded iterative loop structure."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Koddaki bir döngü grafta bir döngü/çember (cycle) oluşturur. Bir döngünün kaç kez dönebileceğinin sınırı yoksa potansiyel yol sayısı sonsuz olacağından Complete Path Coverage imkansız hale gelir."
  },
  {
    "id": 176,
    "chapter": 6,
    "topic": "Data Flow Testing - Def Definition",
    "question": "In Data Flow Testing theory, what is a 'Definition' (def) of a variable?",
    "options": [
      "A location in the program code where a value is stored into memory or bound to a variable.",
      "A formal dictionary entry written in application documentation explaining a business term.",
      "A function prototype signature declared inside an abstract header interface declaration file.",
      "A configuration setting specified inside environment variable files on deployment servers."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Veri Akış Testinde (Data Flow Testing) bir 'Def' (Tanımlama); bir değişkene bellekte değer atandığı, değerinin yazıldığı veya değiştirildiği (x = 5, input >> x vb.) kod konumudur."
  },
  {
    "id": 177,
    "chapter": 6,
    "topic": "Data Flow Testing - Use Definition",
    "question": "What constitutes a 'Use' of a variable in data flow testing methodology?",
    "options": [
      "The physical installation of software binaries onto customer client computer hardware disks.",
      "A location where the variable's value is accessed, fetched from memory, or referenced in code.",
      "The deletion of legacy test case files from the centralized version control repository branch across enterprise application environments.",
      "A developer typing code keystrokes inside an integrated development environment editor."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. 'Use' (Kullanım); bir değişkenin değerinin bellekten okunduğu, bir hesaplamada veya koşulda başvurulduğu kod konumudur."
  },
  {
    "id": 178,
    "chapter": 6,
    "topic": "Computational Use (c-use)",
    "question": "What is a Computational Use (c-use) of a variable as defined in data flow testing?",
    "options": [
      "A use where the variable stores network packet headers transmitted across external internet sockets.",
      "A use where the variable is tested inside a conditional branch statement to guide control flow.",
      "A use where the variable's value is directly involved in an arithmetic computation or output expression.",
      "A use where the variable is analyzed by static code linters for syntactic stylistic formatting across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. c-use (Computational Use / Hesaplama Kullanımı); değişkenin bir matematiksel hesaplamada, atama ifadesinin sağ tarafında veya çıktı yazdırma işleminde kullanılmasıdır (örn. `y = x + 2`)."
  },
  {
    "id": 179,
    "chapter": 6,
    "topic": "Predicate Use (p-use)",
    "question": "How does a Predicate Use (p-use) differ from a computational use in data flow analysis?",
    "options": [
      "In a p-use, the variable is passed to persistent backend database systems queries to benchmark transactional write speeds.",
      "In a p-use, the variable is permanently converted into an immutable constant by compiler optimizers.",
      "In a p-use, the variable is serialized into JSON format and dispatched to external cloud endpoints.",
      "In a p-use, the variable's value is evaluated inside a decision predicate to direct program execution flow."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. p-use (Predicate Use / Karar Kullanımı); değişkenin bir karar ifadesinde, if veya döngü koşulunda (predicate) kontrol akışını yönlendirmek için kullanılmasıdır (örn. `if (x > 0)`)."
  },
  {
    "id": 180,
    "chapter": 6,
    "topic": "Def-Clear Path Definition",
    "question": "What defines a 'Def-Clear Path' with respect to a variable 'v' between node n_i and node n_j?",
    "options": [
      "A path from n_i to n_j containing no statement that assigns a new or modified value to variable v.",
      "A path where variable v is explicitly assigned a null value at every intermediate graph vertex.",
      "A path where all database memory caches are cleared to prevent uncommitted transaction reads.",
      "A path that executes in zero CPU clock cycles without modifying processor hardware registers."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Def-Clear Yol; $n_i$ düğümündeki bir def'ten $n_j$ düğümündeki bir use'a kadar giden ve yol üzerinde $v$ değişkenine yeni bir değer atanmayan (yani ilk değeri ezilmeyen) yoldur."
  },
  {
    "id": 181,
    "chapter": 6,
    "topic": "du-Path Definition",
    "question": "In data flow testing criteria, what constitutes a definition-use path (du-path) for variable 'v'?",
    "options": [
      "A path where variable v is declared as an unsigned 64-bit integer inside an abstract interface.",
      "A simple path from a node defining variable v to a node using v that is def-clear with respect to v.",
      "A path where variable v is transmitted across encrypted secure socket layer distributed high-speed local network connections connections.",
      "A path that triggers a fatal operating system memory segmentation fault upon first invocation."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. du-path (Definition-Use Path); $v$ değişkeninin tanımlandığı (def) bir düğümden kullanıldığı (use) bir düğüme giden ve $v$ için def-clear olan basit bir yoldur."
  },
  {
    "id": 182,
    "chapter": 6,
    "topic": "All-Defs Coverage Criterion",
    "question": "What testing requirement must be satisfied to achieve All-Defs Coverage in data flow testing?",
    "options": [
      "Every variable definition must be followed immediately by a database commit transaction statement.",
      "Every variable must be defined at least five times using different floating-point numeric precision.",
      "For every definition of every variable, at least one def-clear path to at least one use must be covered.",
      "All variable definitions must be logged to standard output console streams during test runs across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. All-Defs Kriteri; koddaki her bir değişken tanımı (def) için, o tanımdan en az bir kullanıma (use) giden en az bir def-clear yolun testler tarafından çalıştırılmasını şart koşar."
  },
  {
    "id": 183,
    "chapter": 6,
    "topic": "All-Uses Coverage Criterion",
    "question": "How does All-Uses Coverage expand upon the requirements of All-Defs Coverage?",
    "options": [
      "It requires running all isolated automated unit test suites simultaneously across multiple distributed continuous build agents.",
      "It requires executing every function use with random input parameters generated by automated fuzzers.",
      "It requires verifying that all variables are cleared from CPU memory buffers when methods return.",
      "It requires covering at least one def-clear path from every definition to EVERY reachable use of that def."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. All-Uses Kriteri; her bir tanımdan (def), o tanımın ulaşabildiği HER BİR kullanıma (use) giden en az bir def-clear yolun test edilmesini gerektirir."
  },
  {
    "id": 184,
    "chapter": 6,
    "topic": "All-DU-Paths Coverage Criterion",
    "question": "What is the most rigorous standard in the classic data flow coverage hierarchy?",
    "options": [
      "All-DU-Paths Coverage, which requires covering ALL def-clear du-paths from every def to every use.",
      "All-Defs Coverage, which tests only a single isolated definition for each distinct data type.",
      "Statement Coverage, which visits each line of executable code regardless of data dependencies.",
      "Branch Coverage, which evaluates boolean condition outcomes without monitoring variable writes."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Veri akış test hiyerarşisindeki en katı kriter All-DU-Paths Coverage'dır; her bir def-use çifti arasındaki olası TÜM def-clear yolların çalıştırılmasını şart koşar (Hiyerarşi: All-DU-Paths $\\supset$ All-Uses $\\supset$ All-Defs)."
  },
  {
    "id": 185,
    "chapter": 6,
    "topic": "Data Flow Hierarchy Subsumption",
    "question": "Which subsumption sequence accurately represents the data flow coverage hierarchy?",
    "options": [
      "All-Defs Coverage subsumes All-Uses Coverage, which in turn subsumes All-DU-Paths Coverage.",
      "All-DU-Paths Coverage subsumes All-Uses Coverage, which in turn subsumes All-Defs Coverage.",
      "All-Uses Coverage subsumes All-DU-Paths Coverage, while All-Defs is completely disjoint.",
      "Node Coverage subsumes All-DU-Paths Coverage because nodes represent physical statement lines."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Veri akışı kapsama hiyerarşisinde: All-DU-Paths $\\supset$ All-Uses $\\supset$ All-Defs. Yani All-DU-Paths sağlandığında All-Uses ve All-Defs otomatikman sağlanmış olur."
  },
  {
    "id": 186,
    "chapter": 6,
    "topic": "Decision Table - Structure",
    "question": "What are the core structural components that make up a formal Decision Table?",
    "options": [
      "Class diagrams, Sequence diagrams, Entity relationship schemas, and Component deployment nodes.",
      "Hardware processors, Random access memory modules, and Persistent magnetic storage disk platters.",
      "Conditions (inputs/states), Actions (outputs/results), and Rules (columns combining conditions to actions).",
      "Unit assertions, Mock doubles, Integration drivers, and Staging automated continuous integration and continuous delivery pipelines."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Bir Karar Tablosu (Decision Table) temel olarak 3 bileşenden oluşur: Koşullar (Conditions / girdiler), Eylemler (Actions / beklenen çıktılar) ve bu ikisini bağlayan Kurallar (Rules / sütunlar)."
  },
  {
    "id": 187,
    "chapter": 6,
    "topic": "Decision Table - Rule Count",
    "question": "For a decision table with 'k' independent binary (True/False) conditions, how many distinct rules exist?",
    "options": [
      "k! (k factorial) rules, representing all permutations of condition ordering across enterprise application environments.",
      "k * 2 rules, evaluating each condition in isolation from remaining inputs.",
      "k + 1 rules, linear with the number of variables modeled in the table.",
      "2^k rules, representing all combinations of True and False values across the conditions."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Her biri True/False olan $k$ adet bağımsız koşul varsa, doğruluk tablosunda tüm kombinasyonları kapsayan tam $2^k$ adet kural (rule) oluşur."
  },
  {
    "id": 188,
    "chapter": 6,
    "topic": "Decision Table Minimization",
    "question": "When can multiple rules in a decision table be safely collapsed (minimized) into a single rule?",
    "options": [
      "When the outcome action is identical regardless of whether a particular condition is True or False (Don't Care).",
      "When the application production application source code repositories is refactored from an object-oriented to a functional paradigm.",
      "When the testing team decides to skip negative test cases to meet sprint delivery deadlines.",
      "When automated continuous integration builds execute in under thirty seconds on local machines."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Eğer belirli bir koşulun True veya False olması beklenen sonucu (Action) hiçbir şekilde değiştirmiyorsa, o koşul 'Don't Care' (-) olarak işaretlenip kurallar birleştirilerek tablo sadeleştirilebilir."
  },
  {
    "id": 189,
    "chapter": 6,
    "topic": "State Transition Testing - Core Model",
    "question": "Which elements constitute the foundational model of State Transition Testing?",
    "options": [
      "Variables, Functions, Compilers, and Disassemblers, modeling source execution steps.",
      "States (conditions), Transitions (changes between states), Events (triggers), and Actions (outputs).",
      "Routers, Switches, Firewalls, and Gateways, modeling distributed distributed high-speed local network connections packet traffic.",
      "Tables, Views, Indexes, and Triggers, modeling relational database schema structures."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Durum Geçiş Testi (State Transition Testing) modeli; Durumlar (States), Durumlar arası Geçişler (Transitions), geçişi tetikleyen Olaylar (Events/Inputs) ve ortaya çıkan Eylemlerden (Actions/Outputs) oluşur."
  },
  {
    "id": 190,
    "chapter": 6,
    "topic": "0-Switch vs 1-Switch Coverage",
    "question": "In State Transition Testing, what is the operational difference between 0-switch and 1-switch coverage?",
    "options": [
      "0-switch tests invalid transitions only; 1-switch tests valid transitions in customer environments.",
      "0-switch requires zero test cases; 1-switch requires exactly one end-to-end automation test case.",
      "0-switch tests individual valid transitions; 1-switch tests all sequential pairs of two transitions.",
      "0-switch operates on binary hardware; 1-switch operates exclusively on cloud virtual machines across enterprise application environments."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. 0-switch (dal kapsaması gibi); graftaki her bir geçerli tekil geçişin (transition) test edilmesidir. 1-switch ise peş peşe gelen iki geçiş çiftinin (sequences of two transitions) test edilmesini gerektirir."
  },
  {
    "id": 191,
    "chapter": 6,
    "topic": "Invalid State Transitions",
    "question": "Why is testing invalid (negative) state transitions essential when verifying state-dependent systems?",
    "options": [
      "To prove that software algorithms satisfy formal mathematical polynomial time complexity limits across enterprise application environments.",
      "To force web servers to terminate background database connections when user sessions expire.",
      "To ensure that compiled application binary files remain smaller than sixty-four megabytes on disk.",
      "To verify that unexpected events in a given state are rejected gracefully without causing system corruption."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Geçersiz durum geçişlerini test etmek (negatif test); sistemin belirli bir durumdayken beklenmeyen bir girdi veya olay geldiğinde çökmek ya da saçmalamak yerine bu olayı düzgünce reddettiğini (robustness) kanıtlar."
  },
  {
    "id": 192,
    "chapter": 6,
    "topic": "Error Guessing Technique",
    "question": "What is the defining nature of 'Error Guessing' as a software test design technique?",
    "options": [
      "An experience-based approach where testers anticipate common defects based on intuition and past lessons.",
      "A mathematical proof technique based on formal calculus derivations of computational algorithms.",
      "A randomized testing method using machine learning pseudo-random number generator algorithms.",
      "An administrative procedure where managers guess how many bugs developers will fix in a sprint."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Hata Tahmini (Error Guessing); test mühendisinin tecrübesine, sezgilerine ve geçmiş tecrübelerine dayanarak yazılımcıların nerede hata yapabileceğini öngörüp ona göre test senaryoları üretmesidir."
  },
  {
    "id": 193,
    "chapter": 6,
    "topic": "Error Guessing Heuristics",
    "question": "Which scenarios exemplify typical heuristics employed during Error Guessing test design?",
    "options": [
      "Testing only positive integers between 10 and 20 that match valid requirement documentation lines.",
      "Testing null values, empty strings, division by zero, collection boundary limits, and special characters.",
      "Executing the happy-path login workflow repeatedly using identical administrator credentials across enterprise application environments.",
      "Verifying that the application copyright notice displays the current calendar year correctly."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Hata tahmininde kullanılan klasik sezgisel örnekler: Null değerler, boş dizgiler (empty string), sıfıra bölme (division by zero), koleksiyon sınırları, özel karakterler ve SQL/XSS enjeksiyon denemeleridir."
  },
  {
    "id": 194,
    "chapter": 6,
    "topic": "Graph Coverage Subsumption Summary",
    "question": "Which of the following correctly summarizes the structural subsumption hierarchy in graph coverage?",
    "options": [
      "Edge Coverage subsumes Prime Path Coverage while Node Coverage is completely independent.",
      "Node Coverage subsumes Edge Coverage subsumes Prime Path Coverage subsumes Complete Path Coverage.",
      "Complete Path Coverage subsumes Prime Path Coverage subsumes Edge Coverage subsumes Node Coverage.",
      "Complete Path Coverage and Node Coverage are identical metrics that subsume nothing else."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Graf kapsama hiyerarşisi: Complete Path Coverage $\\supset$ Prime Path Coverage $\\supset$ Edge-Pair Coverage $\\supset$ Edge Coverage $\\supset$ Node Coverage."
  },
  {
    "id": 195,
    "chapter": 6,
    "topic": "Best Technique for Complex Logic",
    "question": "When application requirements feature intricate conditional rules with multiple inputs, which technique is optimal?",
    "options": [
      "Error Guessing, because it relies entirely on informal developer intuition rather than tables across enterprise application environments.",
      "Boundary Value Analysis, because it evaluates single numeric boundary limits in isolation.",
      "Statement Coverage, because it executes application source lines without analyzing decisions.",
      "Decision Table Testing, because it systematically models all condition combinations and expected actions."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Karmaşık iş kuralları, birden fazla koşulun etkileşimi ve mantıksal kombinasyonlar söz konusu olduğunda en sistematik ve eksiksiz test tasarım tekniği Karar Tablolarıdır (Decision Table Testing)."
  },
  {
    "id": 196,
    "chapter": 6,
    "topic": "Best Technique for Lifecycle Navigation",
    "question": "When testing a software component with distinct operational modes (e.g., an ATM session or order lifecycle), what technique is ideal?",
    "options": [
      "State Transition Testing, because it systematically validates valid and invalid state sequences.",
      "Equivalence Partitioning, because it partitions single numeric input domains into classes.",
      "Mutation Testing, because it injects artificial arithmetic operators into bytecode instructions.",
      "Multiple Condition Coverage, because it evaluates truth tables for pure boolean variables."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Bir sistemin belirgin durumları (örn. ATM kart takıldı, PIN girildi, bakiye sorgulandı, kart iade edildi gibi durum döngüleri) varsa, en uygun teknik Durum Geçiş Testidir (State Transition Testing)."
  },
  {
    "id": 197,
    "chapter": 6,
    "topic": "Data Flow Anomaly - ur",
    "question": "In static data flow analysis, what dangerous programming defect is indicated by an 'ur' anomaly?",
    "options": [
      "A variable is defined twice consecutively without ever being referenced in any computation.",
      "A variable is Used before it has been assigned a valid value (Undefined Read), risking crashes.",
      "A variable is declared with an overly long identifier name that exceeds coding style rules across enterprise application environments.",
      "A variable is initialized inside a loop construct that executes fewer than three iterations."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. 'ur' anomalisi (Undefined-Read / Uninitialized Read); bir değişkene henüz bir değer atanmadan (def olmadan) değerinin okunmaya/kullanılmaya çalışılmasıdır. NullPointerException veya tanımsız bellek çökmelerine yol açar."
  },
  {
    "id": 198,
    "chapter": 6,
    "topic": "Data Flow Anomaly - du",
    "question": "In data flow analysis terminology, what is a normal, healthy sequence of variable operations?",
    "options": [
      "A 'ud' sequence: a variable is Used before being Defined, causing uninitialized variable crashes.",
      "A 'dd' sequence: a variable is Defined and immediately Defined again, overwriting the first write.",
      "A 'du' sequence: a variable is Defined, and subsequently Used in a computation or decision predicate.",
      "An 'rr' sequence: a variable is Referenced and Released without ever receiving a volatile central processing memory allocations allocation."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. 'du' (Define-Use) dizisi; bir değişkenin önce tanımlanıp (değer atanıp) ardından bu değerin bir hesaplamada veya koşulda kullanıldığı en sağlıklı ve normal program akışıdır."
  },
  {
    "id": 199,
    "chapter": 6,
    "topic": "Cause-Effect Graphing Role",
    "question": "What is the relationship between Cause-Effect Graphing and Decision Table development?",
    "options": [
      "Cause-Effect graphing evaluates whether unit testing assertion statements execute within two seconds across enterprise application environments.",
      "Cause-Effect graphing is an obsolete manual technique replaced entirely by machine learning code models.",
      "Cause-Effect graphing measures physical electrical conductivity across internal computer motherboards.",
      "Cause-Effect graphing models relationships using boolean logic gates to systematically derive Decision Tables."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Neden-Sonuç Grafları (Cause-Effect Graphing); sistem gereksinimlerindeki girdileri (nedenler) ve çıktıları (sonuçlar) mantık kapılarıyla (AND, OR, NOT) modeller ve bu modelden doğrudan Karar Tabloları türetilir."
  },
  {
    "id": 200,
    "chapter": 6,
    "topic": "Comprehensive Test Design Strategy",
    "question": "How do professional test engineers synthesize black-box, white-box, and experience-based techniques?",
    "options": [
      "By combining techniques complementarily: EP/BVA for inputs, Decision/State for logic, and Coverage/RBT for rigor.",
      "By choosing a single arbitrary technique at random and applying it exclusively across the entire software.",
      "By relying entirely on manual exploratory testing while prohibiting the use of automated unit assertions.",
      "By writing tests only after customer production deployments generate high numbers of error tickets."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Yetkin bir test mühendisi teknikleri birbirini tamamlayacak şekilde sentezler: Girdi alanları için EP/BVA, karmaşık mantık ve durumlar için Karar Tabloları ve Durum Geçişleri, kod güvenilirliği için Graf Kapsaması / Mutasyon Testi ve bilinmeyen açıklar için Hata Tahmini kullanılır."
  },
  {
    "id": 201,
    "chapter": 7,
    "topic": "Example-Based vs Property-Based Testing",
    "question": "What limitation of example-based tests (EP, BVA, decision tables) does property-based testing address?",
    "options": [
      "They cannot run automatically in CI pipelines without manual sign-off per case.",
      "They apply only to stateful protocols and cannot check deterministic pure code.",
      "They only test inputs the tester imagined, missing unanticipated corner cases.",
      "They require a formal mathematical proof before choosing any concrete inputs."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 7 Slayt 5'e göre example-based testlerde (EP, BVA, karar tabloları) her girdiyi testçi elle seçer; bu yüzden testçinin aklına gelmeyen veya şartnamede açıkça yazmayan corner case'ler test edilmeden kalır. Property-based testing genel kurallar tanımlayıp yüzlerce/binlerce girdiyi aracın üretmesini sağlar."
  },
  {
    "id": 202,
    "chapter": 7,
    "topic": "Partial Specification Trap",
    "question": "A sort(xs) test only checks out[i] <= out[i+1] for adjacent pairs. Why is this single property insufficient?",
    "options": [
      "PBT engines cannot generate lists longer than two items without a custom seed.",
      "The ordering rule applies only to floats and fails automatically on negatives.",
      "A broken sort always returning [] passes the ordering check without sorting.",
      "Checking adjacent pairs takes exponential time and makes PBT engines time out."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 7 Slayt 6'daki klasik tuzak: Tek bir property sadece kısmi (partial) kontroldür. Her zaman boş liste [] (veya tüm elemanları 0 olan liste) döndüren bozuk bir sort fonksiyonu 'çıktı sıralıdır' kuralından yeşil geçer! Yanına girdiyle aynı elemanları aynı sayıda (multiset/permütasyon) içerdiği kuralı da eklenmelidir."
  },
  {
    "id": 203,
    "chapter": 7,
    "topic": "Sort Properties Completeness",
    "question": "An integer sort passes two checks: non-decreasing order and identical element multiplicities. Can a buggy sort pass both?",
    "options": [
      "Yes, reversing the input keeps multiplicities while looking sorted.",
      "Yes, returning same-length zeros satisfies ordering and multiplicity.",
      "No, PBT tools formally verify the sort's internal loop invariants.",
      "No, a multiset of integers has only one unique non-decreasing order."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 7 Slayt 6 Think sorusunun cevabı: Standart tam sayılar (total order) için belirli bir multiset'in artan (non-decreasing) sıralaması matematiksel olarak tektir (unique). Dolayısıyla hem sıralılık hem de aynı eleman/frekans (Counter/multiset) eşitliğini sağlayan hatalı bir tam sayı sıralayıcısı yazılamaz."
  },
  {
    "id": 204,
    "chapter": 7,
    "topic": "Wlaschin Pattern - Round-Trip",
    "question": "Which Scott Wlaschin property pattern does parse(toJson(x)) == x illustrate?",
    "options": [
      "The more things change, the more they stay the same.",
      "Hard to prove, easy to verify (solution check).",
      "Different paths, same destination (commutativity).",
      "There and back again (round-trip inverse)."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 7 Slayt 7: 'There and back again' kalıbı bir işlemi yapıp tersini uyguladığında orijinal veriye dönmeni bekler (encode/decode, serialize/parse, compress/decompress, reverse(reverse(xs)) == xs)."
  },
  {
    "id": 205,
    "chapter": 7,
    "topic": "Wlaschin Pattern - Idempotence",
    "question": "Which property pattern do sort(sort(xs)) == sort(xs) and normalize(normalize(s)) == normalize(s) illustrate?",
    "options": [
      "Some things never change (structural invariant across inputs).",
      "The more things change, the more they stay the same (idempotence).",
      "The test oracle (comparing against a simpler reference model).",
      "There and back again (encoding and decoding round-trip pair)."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 7 Slayt 7: Bir işlemi iki kez (veya N kez) uygulamanın bir kez uygulamakla aynı sonucu vermesi (f(f(x)) == f(x)) idempotence yani 'The more things change, the more they stay the same' kalıbıdır."
  },
  {
    "id": 206,
    "chapter": 7,
    "topic": "Wlaschin Pattern - Different Paths",
    "question": "Adding soup then kebab must yield the same bill as adding kebab then soup. Which property pattern is this?",
    "options": [
      "Different paths, same destination (commutativity).",
      "There and back again (encode/decode round-trip).",
      "Hard to prove, easy to verify (solution checking).",
      "The test oracle (simpler reference implementation)."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 7 Slayt 7: Aynı hedefe farklı işlem sırasıyla veya farklı yoldan ulaşıldığında sonucun aynı kalması (commutativity / homomorphism) 'Different paths, same destination' kalıbıdır."
  },
  {
    "id": 207,
    "chapter": 7,
    "topic": "Wlaschin Pattern - Hard to Prove Easy to Verify",
    "question": "Finding a maze path is hard, but checking a proposed path reaches the exit validly is trivial. Which pattern is this?",
    "options": [
      "Some things never change.",
      "Different paths, same destination.",
      "Hard to prove, easy to verify.",
      "The more things change, the more they stay the same."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 7 Slayt 7: Çözümü bulmak zor ama verilen bir çözümün geçerliliğini doğrulamak kolaysa (labirent yolu, asal çarpanlara ayırma, denklem kökü) 'Hard to prove, easy to verify' kalıbı kullanılır."
  },
  {
    "id": 208,
    "chapter": 7,
    "topic": "Wlaschin Pattern - Invariant",
    "question": "In split_bill(total_kurus, people, tip), asserting sum(shares) == grand_total and len(shares) == people uses which pattern?",
    "options": [
      "The test oracle (reference model).",
      "Some things never change (invariant).",
      "There and back again (round-trip).",
      "Hard to prove, easy to verify."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 7 Slayt 7: İşlem sonucunda toplam tutar veya eleman sayısı gibi korunması gereken büyüklükler 'Some things never change' (invariant / değişmez) kalıbıdır. Group 1-10'daki splitter.py testleri bunun doğrudan örneğidir."
  },
  {
    "id": 209,
    "chapter": 7,
    "topic": "Pass Is Not Proof",
    "question": "A jqwik property passes all 1,000 generated tries with zero failures. What can you validly conclude?",
    "options": [
      "The implementation is formally proven defect-free across its entire domain.",
      "All example-based unit tests for this function can be deleted as redundant.",
      "No counter-example hit in 1,000 tries, but bugs may hide in unsampled inputs.",
      "Every equivalence partition and boundary value in the spec has been covered."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 7 Slayt 8 & Open Question 1: Rastgele örnekleme exhaustive (tam kapsamlı) değildir. 1.000 denemeden geçmek güveni artırır ama doğruluk kanıtı (proof) değildir; generator'ın nadir ürettiği dar bölgelerde hâlâ bug bulunabilir."
  },
  {
    "id": 210,
    "chapter": 7,
    "topic": "Core Ingredients of PBT",
    "question": "What are the three core ingredients of a property-based testing tool like QuickCheck, jqwik, or Hypothesis?",
    "options": [
      "Generators, properties, and shrinking.",
      "Spiders, passive scanners, and active injectors.",
      "Decision tables, mutants, and control flow graphs.",
      "Mocks, stubs, and code coverage probes."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 7 Slayt 8: Property-based testing araçlarının üç temel bileşeni: rastgele girdi üreten Generators, her girdi için doğru/yanlış kuralı kontrol eden Properties ve fail veren girdiyi en küçük hale indirgeyen Shrinking."
  },
  {
    "id": 211,
    "chapter": 7,
    "topic": "QuickCheck Foundations",
    "question": "In Haskell's QuickCheck (Claessen & Hughes, 2000), what is the role of the Arbitrary typeclass?",
    "options": [
      "Replaces boolean checks with JUnit Jupiter annotations on the JVM.",
      "Forces every property to run exhaustively over all 64-bit values.",
      "Defines how random values are generated and shrunk for a given type.",
      "Tracks branch coverage stats and kills surviving mutants automatically."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 7 Slayt 10-11: QuickCheck'te Arbitrary typeclass'ı her veri tipi için hem rastgele değer üretimini (arbitrary) hem de hata durumunda küçültmeyi (shrink) tanımlar."
  },
  {
    "id": 212,
    "chapter": 7,
    "topic": "QuickCheck Custom Type Shrinking",
    "question": "You write a QuickCheck Arbitrary instance for Order but leave shrink as default. What happens when a 40-item order fails?",
    "options": [
      "No shrinking runs (default shrink returns []), so the full 40-item case is reported.",
      "QuickCheck derives integrated shrinking from the generator and reduces it to one item.",
      "QuickCheck fails to compile until you configure an explicit 10-second shrink timeout.",
      "QuickCheck downgrades the failure to a warning and retries with 1,000 fresh samples."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 7 Slayt 11: QuickCheck'te kendi özel veri tipini yazdığında Arbitrary'nin varsayılan shrink metodu boş liste [] döner. Kendi shrink kodunu yazmazsan küçültme yapılmaz ve devasa ilk hatalı girdi aynen raporlanır."
  },
  {
    "id": 213,
    "chapter": 7,
    "topic": "Checking Generated Data Distribution",
    "question": "A QuickCheck test passes 100 tries, yet you add collect/classify (jqwik Statistics.collect / Hypothesis event()). Why?",
    "options": [
      "CPU thermal throttling across the 100 runs may have slowed random seed initialization.",
      "The compiler or JIT optimizer may have stripped the boolean assertion from bytecode.",
      "The runner may have executed generated cases in alphabetical order instead of randomly.",
      "Skewed inputs (e.g., empty lists or sub-threshold orders) may leave key cases untested."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 7 Slayt 12 & Ödev 2: '100 test geçti' çıktısı üretilen girdilerin neredeyse hepsi boş liste ya da indirim eşiğinin altında kaldıysa yanıltıcıdır. collect/classify/cover (jqwik: Statistics.collect, Hypothesis: event()) üretilen verinin dağılımını denetlemek için kullanılır."
  },
  {
    "id": 214,
    "chapter": 7,
    "topic": "jqwik Architecture on JUnit 5",
    "question": "How does jqwik integrate with JUnit in a Java project?",
    "options": [
      "By bundling a strict assertion library that forbids AssertJ inside properties.",
      "By replacing the JVM verifier and requiring standard Jupiter tests be removed.",
      "As a separate JUnit 5 Platform engine alongside Jupiter, using @Property.",
      "As a Jupiter extension turning every @Test method into 1,000 random runs."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 7 Slayt 13: jqwik, JUnit 5 Platformu üzerinde ayrı bir test engine olarak JUnit Jupiter'in yanında çalışır. @Test yerine @Property ve @ForAll kullanır; kendi assertion sınıfı yoktur (boolean döner veya Jupiter/AssertJ kullanır)."
  },
  {
    "id": 215,
    "chapter": 7,
    "topic": "Default Number of Tries Comparison",
    "question": "What are the default generated test counts per property in QuickCheck, Hypothesis, and jqwik?",
    "options": [
      "QuickCheck: 1,000, Hypothesis: 1,000, jqwik: 100.",
      "QuickCheck: 50, Hypothesis: 500, jqwik: 5,000.",
      "QuickCheck: 100, Hypothesis: 100, jqwik: 1,000.",
      "All three default to exactly 1,000 random tries."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 7 Slayt 11, 15 & Open Question 5: QuickCheck ve Hypothesis varsayılan olarak 100 test koşar; jqwik ise varsayılan olarak 1.000 tries koşar (@Property(tries = ...) ile değiştirilebilir)."
  },
  {
    "id": 216,
    "chapter": 7,
    "topic": "In-Place Mutation Bug in Property Test",
    "question": "In jqwik's reverseTwiceGivesOriginal(@ForAll List<Integer> xs), why copy xs via new ArrayList<>(xs) before reversing twice?",
    "options": [
      "Collections.reverse mutates in-place, so reversing xs makes xs.equals(xs) trivially true.",
      "Collections.reverse accepts only ArrayList and fails to compile on other List types.",
      "jqwik forbids passing generated List instances into standard library methods uncloned.",
      "Cloning disables shrinking and guarantees faster runtime across all 1,000 tries."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 7 Slayt 14: Collections.reverse listeyi yerinde (in-place) değiştirir. Kopya almadan xs'i çevirip xs.equals(xs) dersen, liste daima kendisine eşit olacağı için fonksiyon bozuk olsa bile test her zaman yalandan yeşil geçer!"
  },
  {
    "id": 217,
    "chapter": 7,
    "topic": "jqwik Exhaustive Generation",
    "question": "How does jqwik execute boolean check(@ForAll boolean a, @ForAll boolean b) by default?",
    "options": [
      "Runs 1,000 random tries with replacement and warns that duplicates were discarded.",
      "Tests only (true, true) and (false, false) as edge cases unless @Provide is set.",
      "Runs exhaustive generation over all 4 combinations instead of 1,000 random tries.",
      "Skips the property because primitive booleans cannot be shrunk to smaller values."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 7 Slayt 15: Girdi uzayı yeterince küçük olduğunda (burada 2 × 2 = 4 kombinasyon), jqwik rastgele örnekleme yerine otomatik olarak exhaustive generation (tam tarama) yapar ve tüm kombinasyonları tek tek dener."
  },
  {
    "id": 218,
    "chapter": 7,
    "topic": "jqwik Failure Replay",
    "question": "After a jqwik property fails and shrinks to a minimal sample, what happens on the next run?",
    "options": [
      "It replays the last shrunk sample first to immediately check if the bug is fixed.",
      "It disables edge-case injection until you manually delete jqwik's database file.",
      "It doubles tries from 1,000 to 2,000 to search for unrelated edge bugs first.",
      "It permanently excludes that failing sample so future CI builds can stay green."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 7 Slayt 15: Bir fail sonrasında jqwik son küçültülmüş (shrunk) hatalı örneği saklar ve bir sonraki koşuya doğrudan o örnekle başlar; böylece bug'ın düzelip düzelmediği şansa bırakılmadan anında görülür."
  },
  {
    "id": 219,
    "chapter": 7,
    "topic": "Custom Generator Blind Spot",
    "question": "s.toUpperCase().length() == s.length() passes with .withCharRange('a', 'z'). What happens if that range cap is removed?",
    "options": [
      "Fails on Unicode like German 'ß', whose uppercase 'SS' has length 2 instead of 1.",
      "Fails only on empty strings because their uppercase length is undefined in Java.",
      "Throws an error because jqwik cannot generate non-ASCII strings without a plugin.",
      "Still passes because Java guarantees toUpperCase() keeps length for all UTF-16 chars."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 7 Slayt 17 Think sorusu: Generator sadece 'a'..'z' ürettiği için test yalandan yeşil geçiyordu. Kısıt kaldırılınca Almanca 'ß'.toUpperCase() -> 'SS' (uzunluk 1 -> 2) gelip property'yi patlatır. Dar generator, Week 6'daki eksik equivalence partition hatasıyla aynı kör noktayı yaratır."
  },
  {
    "id": 220,
    "chapter": 7,
    "topic": "Integrated Shrinking vs Type-Based Shrinking",
    "question": "How does jqwik's integrated shrinking improve on QuickCheck's type-based shrink for map/filter generators?",
    "options": [
      "It runs until memory runs out, ignoring jqwik's default 10-second shrink cap.",
      "It finds the global minimum counter-example in guaranteed constant O(1) time.",
      "It eliminates custom @Provide generators for complex domain models and lists.",
      "It shrinks through the generator tree, preserving map and filter constraints."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 7 Slayt 18: QuickCheck tipe göre (shrink metoduyla) küçültürken jqwik (ve Hypothesis) integrated shrinking kullanır — küçültmeyi doğrudan generator ağacı üzerinden yaptığı için map/filter kısıtları küçültme sırasında bozulmaz. (Varsayılan olarak jqwik 10 saniye sonra shrinking'i durdurur.)"
  },
  {
    "id": 221,
    "chapter": 7,
    "topic": "Modulo Property & Language Assumptions",
    "question": "In Java, Assume.that(b != 0); int r = a % b; return r >= 0 && r < b; fails. Why, and does Math.floorMod(a, b) fix it?",
    "options": [
      "% is always non-negative, so it fails only because Assume.that(b != 0) leaves b == 1 included.",
      "% fails only at Integer.MIN_VALUE; replacing it with Math.floorMod fixes all non-zero b values.",
      "Math.floorMod holds for all b != 0, whereas % fails solely due to 32-bit signed rounding rules.",
      "% keeps a's sign (-1 % 2 = -1) and b may be < 0; floorMod still fails for b < 0 (takes b's sign)."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 7 Slayt 19 Think sorusu: Java'da % remainder'dır (işareti a'yı izler: -1 % 2 == -1). Ayrıca Assume.that(b != 0) negatif b'yi elemez (a=0, b=-1 için 0 < -1 yanlıştır). Math.floorMod(a, b) kullansan bile b < 0 iken sonuç negatif çıkar (ör. floorMod(1, -2) == -1), yani r >= 0 && r < b yine patlar! Sadece b > 0 iken tutar."
  },
  {
    "id": 222,
    "chapter": 7,
    "topic": "Discount Threshold Property Trap",
    "question": "Orders >= 200 TL get 10% off. You test 'adding a positive-price dish never lowers the bill.' What happens?",
    "options": [
      "Fails only when 32-bit integer overflow wraps the accumulated order total past the signed limit.",
      "Always passes because adding any positive number to a subtotal strictly increases the final bill.",
      "Fails at 199 TL: adding a 1 TL dish hits 200 TL, triggers 10% off, and drops the bill to 180 TL.",
      "Passes whenever the generator limits dish prices to positive integers and excludes refund items."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 7 Ödev 1 & Group 1-10 bağlantısı: 199 TL'lik siparişe 1 TL'lik yemek ekleyince ara toplam 200 TL olur, %10 indirim devreye girer ve fatura 180 TL'ye düşer! Yani property-based test burada kod bug'ı değil, iş kuralındaki eşik kırılmasını (veya testçinin yanlış varsayımını) yakalar."
  },
  {
    "id": 223,
    "chapter": 7,
    "topic": "jqwik 2026 Maintenance Status",
    "question": "Your new Java project uses JUnit 6.0.0. Based on jqwik 1.10.2's 2026 status, what risk should you weigh?",
    "options": [
      "Switched to a closed commercial license banning use in academic or open-source Java projects.",
      "Pure maintenance mode on JUnit Platform 1.14 plus an Anti-AI clause, risking JUnit 6 breaks.",
      "Merged into JUnit 6.0.0 core as a built-in engine, so adding external jqwik jars causes clashes.",
      "Dropped JVM bytecode support for Haskell and can no longer execute Java @Property test suites."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 7 Slayt 21: jqwik 1.10.2 pure maintenance mode'da, JUnit Platform 1.14 (JUnit 5 hattı) üstüne kurulu ve 1.10'dan beri Anti-AI Usage Clause içeriyor. JUnit 6 kullanan bir projede uyumluluk ve bakım riski mutlaka değerlendirilmeli."
  },
  {
    "id": 224,
    "chapter": 7,
    "topic": "Two Uses of Models in MBT",
    "question": "What are the two main ways a model is used in Model-Based Testing?",
    "options": [
      "Replacing production logic with UML diagrams at runtime and compressing audit logs for storage.",
      "Generating test paths from a state graph (GraphWalker) and acting as an oracle on random ops.",
      "Measuring statement coverage on JVM bytecode and running passive HTTP security scans on APIs.",
      "Scoring endpoints with DREAD risk metrics and estimating hardware wear-out with Weibull curves."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 7 Slayt 24: Model iki biçimde kullanılır: (1) Modelden test üretmek (GraphWalker: random(edge_coverage(100)) gibi graf yürüyüşleri), (2) Modeli oracle olarak kullanmak (stateful PBT: aynı rastgele işlem dizisini hem modele hem gerçek sisteme uygulayıp her adımda karşılaştırmak)."
  },
  {
    "id": 225,
    "chapter": 7,
    "topic": "GraphWalker Edge Coverage",
    "question": "What does GraphWalker's random(edge_coverage(100)) stop condition instruct the tool to do?",
    "options": [
      "Generate 100 invalid boundary values to trigger failures at numeric integer edges.",
      "Run exactly 100 random unit tests and halt immediately regardless of states visited.",
      "Cover 100% of source code branches by instrumenting compiled Java bytecode at runtime.",
      "Walk the state model randomly until every transition (edge) is traversed at least once."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 7 Slayt 24: GraphWalker'da random(edge_coverage(100)), modeldeki her kenardan (edge/geçiş) en az bir kez geçilene kadar rastgele yol yürür — Week 6'daki edge coverage kriterinin model tabanlı karşılığıdır."
  },
  {
    "id": 226,
    "chapter": 7,
    "topic": "Stateful Testing vs Decision Tables",
    "question": "Why can stateful PBT on an Order model catch bugs that a Week 6 decision table misses?",
    "options": [
      "Decision tables handle at most two inputs per rule, whereas stateful models take unlimited args.",
      "Decision tables cannot express boolean conditions, compound predicates, or discount thresholds.",
      "Stateful testing runs without any reference oracle, while decision tables need a live database.",
      "Decision tables check single-step stateless rules; stateful PBT runs sequences like add->pay->add."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 7 Slayt 25 Think sorusu: Decision table durumsuz (stateless) anlık koşul kombinasyonlarını modeller; 'önce yemek ekle, öde, sonra tekrar eklemeyi dene' gibi geçmişe ve sıraya bağlı (stateful) çok adımlı işlem dizilerini üretemez."
  },
  {
    "id": 227,
    "chapter": 7,
    "topic": "Shrunk Sequence as a Bug Report",
    "question": "A 45-step Order API test fails and shrinks to add(soup) -> pay() -> add(tea). What does this expose?",
    "options": [
      "The pay() call miscalculated sales tax on soup before charging the payment method.",
      "The real API wrongly allows adding items to a paid order, diverging from the model.",
      "The reference model lacks a cancel() edge and must be rewritten completely from scratch.",
      "The generator invented an invalid dish name 'tea' that is missing from the menu table."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 7 Slayt 26 (& Group 1-10 BUG-005!): Küçültülmüş işlem dizisi doğrudan bir bug raporu gibi okunur. add(soup) -> pay() -> add(tea) dizisi, gerçek sistemin ödenmiş (PAID) siparişe yeni ürün eklenmesine izin verdiğini anında gösterir."
  },
  {
    "id": 228,
    "chapter": 7,
    "topic": "Amazon S3 ShardStore Case Study",
    "question": "How did Amazon S3 ShardStore (Bornholt et al., SOSP 2021) test crash recovery with stateful PBT?",
    "options": [
      "Swapped the production Rust LSM-tree for an in-memory hash map whenever a simulated crash occurred.",
      "Checked the Rust LSM-tree against a hash map oracle and a weaker model allowing lost recent writes.",
      "Verified crash recovery using 100 hand-written example unit tests without maintaining any model.",
      "Used passive HTTP scanning and bytecode analysis to spot lost writes after node power loss."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 7 Slayt 27: Amazon S3 ShardStore (~40.000 satır Rust) basit bir HashMap referans modeline karşı test edildi. Crash testlerinde ise diske henüz yazılmamış son işlemlerin kaybolabilmesine izin veren daha zayıf bir model (weaker model) kullanıldı; test kodu tabanın ~%12'siydi ve 16 hatanın prod'a çıkmasını engelledi."
  },
  {
    "id": 229,
    "chapter": 7,
    "topic": "Best Fit for PBT vs MBT",
    "question": "Which pairing best matches stateless PBT and stateful MBT to their ideal software targets?",
    "options": [
      "PBT for visual CSS layout and pixel diffs; MBT for stateless math functions without side effects.",
      "PBT for pure functions, data structures, and parsers; MBT for state machines, APIs, and protocols.",
      "PBT for hardware thermal burn-in tests; MBT for static linting of variable naming conventions.",
      "PBT for sustained production stress tests; MBT for passively spotting missing security headers."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 7 Slayt 30: Property-based testing en çok pure function'lar, veri yapıları, string/parser ve algoritmalarda; Model-based testing ise state machine'ler, protokoller, API'ler ve karmaşık iş akışlarında parlar."
  },
  {
    "id": 230,
    "chapter": 7,
    "topic": "Jane Street Empirical Study (ICSE 2024)",
    "question": "In Goldstein et al.'s (ICSE 2024) study of 30 Jane Street developers, what was the hardest part of PBT?",
    "options": [
      "Installing the property-based library in the build tool.",
      "Getting the CI server to run more than 100 iterations.",
      "Writing good properties and good random data generators.",
      "Reading the shrunk counter-example after a test failure."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 7 Slayt 30: Jane Street'teki 30 geliştiriciyle yapılan ICSE 2024 araştırmasında geliştiriciler PBT'nin en zor kısmının 'iyi property'ler ve iyi rastgele veri generator'ları yazmak' olduğunu belirtti."
  },
  {
    "id": 231,
    "chapter": 7,
    "topic": "Combining Examples and Properties",
    "question": "What is the best workflow for combining example-based and property-based tests on a component?",
    "options": [
      "Keep examples for key cases, add properties for rules, and save shrunk fails as regression tests.",
      "Delete all example unit tests once properties pass 1,000 tries so the suite stays minimal and fast.",
      "Run properties only locally on laptops and never convert shrunk counter-examples into unit tests.",
      "Reserve property tests strictly for frontend UI buttons and example tests for sorting algorithms."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 7 Slayt 30 & 32: Example ve property testleri birlikte çalışır. Davranışı dokümante eden örnekleri tut, genel kuralları property olarak ekle ve bulunan her shrunk counter-example'ı kalıcı bir example (regression) testine çevir ki o bug bir daha şansa bırakılmasın!"
  },
  {
    "id": 232,
    "chapter": 7,
    "topic": "Metamorphic Testing",
    "question": "How does Metamorphic Testing help systems with an oracle problem (search engines, ML, route planners)?",
    "options": [
      "Uses an SMT solver to compute the exact optimal output for every real-world user query.",
      "Transforms x into x' and checks a relation between f(x) and f(x') without exact f(x).",
      "Compares production exclusively against a slower reference hash map written in Haskell.",
      "Limits inputs to booleans so exhaustive generation lets engineers verify outputs by hand."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 7 Slayt 33 Open Question 3: Metamorphic testing, tek bir girdi için doğru çıktıyı bilmenin zor olduğu (oracle problemi) sistemlerde x girdisini kontrollü biçimde x''e dönüştürür ve f(x) ile f(x') arasındaki ilişkiyi (ör. filtre ekleyince arama sonuç sayısı artmamalı) kontrol eder."
  },
  {
    "id": 233,
    "chapter": 7,
    "topic": "Finding a Bug in the Model",
    "question": "In stateful MBT, the system and model disagree on a shrunk sequence. How do you tell which one is buggy?",
    "options": [
      "Always blame the real code since reference models are mathematically guaranteed to be bug-free.",
      "Verify the shrunk sequence against the spec, keep the model simple, and unit-test the model.",
      "Disable shrinking so the original 50-step sequence runs unmodified without transient errors.",
      "Raise tries to 10,000; if the mismatch vanishes on rerun, conclude the model was right."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 7 Slayt 33 Open Question 4: Model de hatalı olabilir! Uyuşmazlıkta küçültülmüş diziyi doğrudan ürün şartnamesine (spec) karşı elle doğrularsın; ayrıca modeli küçük/basit tutup review etmek ve modele de bilinen örneklerle unit test yazmak modeldeki bug'ları ortaya çıkarır."
  },
  {
    "id": 234,
    "chapter": 7,
    "topic": "Tuning the Number of Tries",
    "question": "When should you LOWER a property test's try count (e.g., from 1,000 down to 20)?",
    "options": [
      "When many interacting input dimensions hide a rare corner-case production bug.",
      "When you want the property test to act as a formal mathematical correctness proof.",
      "When testing a microsecond pure in-memory function during an overnight build.",
      "When each try is costly (real HTTP/DB calls) or runs per commit in fast PR CI."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 7 Slayt 33 Open Question 5 (& Group 1-10 R2!): Her deneme HTTP/DB/Docker gibi pahalı işlemler yapıyorsa veya her PR'da hızlı geri bildirim gerekiyorsa tries azaltılır (Group 1-10'da max_examples=20 gibi). Saf, mikrosaniyelik fonksiyonlarda ve nightly koşularda ise artırılır."
  },
  {
    "id": 235,
    "chapter": 8,
    "topic": "ISO/IEC 25010:2023 Reliability Change",
    "question": "In ISO/IEC 25010:2023, which 4 sub-characteristics define Reliability, and what replaced 2011's 'maturity'?",
    "options": [
      "Modularity (replacing maturity), reusability, analyzability, and modifiability.",
      "Time behaviour (replacing maturity), resource utilization, capacity, scalability.",
      "Faultlessness (replacing maturity), availability, fault tolerance, recoverability.",
      "Confidentiality (replacing maturity), integrity, non-repudiation, accountability."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 8 Slayt 4: ISO/IEC 25010:2023'te Reliability'nin 4 alt karakteristiği: faultlessness (2011'deki 'maturity' yerine geldi), availability, fault tolerance ve recoverability. Performance efficiency'nin 3 alt karakteristiği ise time behaviour, resource utilization ve capacity'dir."
  },
  {
    "id": 236,
    "chapter": 8,
    "topic": "Measurable Performance Targets",
    "question": "Why is 'The ordering system must respond fast under peak traffic' unusable as a performance target?",
    "options": [
      "ISO/IEC 25010 forbids setting numeric latency or throughput targets for web APIs.",
      "It lacks measurable metrics (load, percentile latency, error cap) to pass or fail.",
      "Load tools only track CPU heat and memory usage, not end-to-end request latency.",
      "Open-source tools like k6 or Locust cannot realistically simulate peak traffic bursts."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 8 Slayt 6: Performans testi başlamadan önce ölçülebilir hedef şarttır ('50 sipariş/sn yükte isteklerin %95'i 300 ms altında onaylanmalı' gibi). 'Sistem hızlı olmalı' ifadesi asla fail veremez."
  },
  {
    "id": 237,
    "chapter": 8,
    "topic": "ISTQB Performance Test Taxonomy - Spike",
    "question": "Concert ticket sales jump traffic from 20 RPS to 2,000 RPS in seconds. Which ISTQB performance test type is this?",
    "options": [
      "Endurance (soak) testing.",
      "Volume testing.",
      "Capacity testing.",
      "Spike testing."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 8 Slayt 7: Ani ve çok kısa sürede fırlayan yük patlamalarını (bilet satışı açılışı, restorana 50 kişilik tur otobüsü girmesi) test etmek Spike testing'dir."
  },
  {
    "id": 238,
    "chapter": 8,
    "topic": "ISTQB Performance Test Taxonomy - Soak",
    "question": "Which test holds a constant realistic load for hours to expose memory leaks and slow degradation?",
    "options": [
      "Endurance (soak) testing.",
      "Spike (burst) testing.",
      "Concurrency (race) testing.",
      "Stress (overload) testing."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 7 & 34: Sabit yükü saatlerce tutarak memory leak, kapanmayan bağlantılar ve software aging'i yakalayan test Endurance (Soak) testidir (restoran analojisi: 12 saatlik düğün)."
  },
  {
    "id": 239,
    "chapter": 8,
    "topic": "ISTQB Taxonomy - Capacity vs Stress vs Volume",
    "question": "Which test uses huge databases in practice yet is NOT among the 7 types in the ISTQB CT-PT syllabus?",
    "options": [
      "Volume testing.",
      "Capacity testing.",
      "Scalability testing.",
      "Concurrency testing."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 7: ISTQB CT-PT'nin 7 performans testi türü: Load, Stress, Spike, Endurance (Soak), Scalability, Capacity ve Concurrency. Volume testing (çok büyük veri setleriyle test) yaygındır ama bu 7'liden biri değildir!"
  },
  {
    "id": 240,
    "chapter": 8,
    "topic": "Performance Metrics - Timeouts",
    "question": "In a load test, 4% of requests exceed the 5s client timeout with no HTTP code. How are they counted?",
    "options": [
      "As failed requests counted directly in the overall error rate.",
      "Counted as successful 200 OK responses with a 0 ms response time.",
      "Excluded from error rate and percentiles since no HTTP body arrived.",
      "Counted solely under resource utilization rather than error rate."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 8 & 32: Error rate başarısız isteklerin oranıdır ve timeout da kesinlikle bir hata (failure) sayılır!"
  },
  {
    "id": 241,
    "chapter": 8,
    "topic": "Why Averages Lie - Percentiles",
    "question": "Of 100 tables, 90 wait 10 min and 10 wait 60 min. What are the average and p95 wait times?",
    "options": [
      "Average = 15 minutes, p95 = 60 minutes.",
      "Average = 15 minutes, p95 = 10 minutes.",
      "Average = 10 minutes, p95 = 15 minutes.",
      "Average = 35 minutes, p95 = 35 minutes."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 9: Ortalama = (90×10 + 10×60)/100 = 15 dk (hiçbir müşteriyi temsil etmez!). 95. sıradaki masa 60 dk bekleyen son 10 masanın içinde olduğundan p95 = 60 dk'dır."
  },
  {
    "id": 242,
    "chapter": 8,
    "topic": "The Tail at Scale Calculation",
    "question": "Each server has a 1% chance (p=0.01) of taking >1s. If a request waits on 100 independent servers, how many exceed 1s?",
    "options": [
      "About 10% (1 - 0.99^10 ≈ 0.096).",
      "About 63% (1 - 0.99^100 ≈ 0.634).",
      "Exactly 1% since all servers run in parallel.",
      "Exactly 100% since 100 × 1% = 100%."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 8 Slayt 9 Think: 100 bağımsız sunucunun hepsinin 1 sn altında kalma olasılığı 0.99^100 ≈ 0.366 (%37). Dolayısıyla en az birinin yavaş kalıp kullanıcıyı >1 sn bekletme olasılığı 1 - 0.99^100 ≈ 0.634 (%63)! (10 sunucu için 1 - 0.99^10 ≈ %9.6'dır.)"
  },
  {
    "id": 243,
    "chapter": 8,
    "topic": "Little's Law Basic Calculation",
    "question": "A stable service gets 200 req/s and holds each request for 0.25 s on average. By Little's Law (L=λW), how many are active?",
    "options": [
      "200 requests in progress.",
      "800 requests in progress.",
      "50 requests in progress.",
      "25 requests in progress."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 8 Slayt 10: Little's Law L = λ × W = 200 req/s × 0.25 s = 50 aktif (in-progress) istek."
  },
  {
    "id": 244,
    "chapter": 8,
    "topic": "Little's Law with Think Time",
    "question": "A closed load test targets 200 orders/s with 0.25 s service time and 2.0 s think time. How many virtual users are needed?",
    "options": [
      "400 virtual users (200 × 2.0 s think).",
      "50 virtual users (200 × 0.25 s service).",
      "450 virtual users (200 × (0.25 + 2.0)).",
      "89 virtual users (200 / (0.25 + 2.0))."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 8 Slayt 10 Think: Bir kullanıcının tam döngüsü W = R + Z = 0.25 + 2.0 = 2.25 saniyedir. Little's Law: N = λ × (R + Z) = 200 × 2.25 = 450 sanal kullanıcı! (50 kullanıcı sadece o an sunucuda aktif olanlardır; 400'ü düşünme aşamasındadır.)"
  },
  {
    "id": 245,
    "chapter": 8,
    "topic": "Closed vs Open Workload & Coordinated Omission",
    "question": "What is 'coordinated omission' in a closed-model performance test?",
    "options": [
      "Slow responses stall fixed virtual users, dropping arrival rate and under-sampling delays.",
      "Skipping the initial warm-up phase produces artificially fast response-time percentiles.",
      "Two load generators accidentally send identical HTTP headers in the same millisecond window.",
      "The monitoring agent drops CPU and memory telemetry during a scheduled database backup."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 10: Closed modelde her sanal kullanıcı cevabı beklemeden yeni istek atmaz; sunucu yavaşlayınca gönderilen yük de düşer ve en yavaş anlarda daha az ölçüm alınır. Bu yanlılığa coordinated omission denir; çözümü sabit varış hızıyla gelen Open Model'dir."
  },
  {
    "id": 246,
    "chapter": 8,
    "topic": "Performance Test Execution Phases",
    "question": "Per the Microsoft Engineering Playbook, what is the proper execution sequence for a performance test?",
    "options": [
      "Ramp down -> warm up -> hold -> tweak three server settings at once.",
      "Warm up -> ramp up to target load -> hold target load -> ramp down.",
      "Spike directly to peak load -> measure 30 seconds -> stop without baseline.",
      "Run on a dev laptop -> check mean latency -> skip resource monitoring."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 8 Slayt 11: Doğru koşu sırası: Warm up (cache/JIT ısınsın) -> Ramp up -> Hold (hedef yükte tut) -> Ramp down. Ayrıca baseline tutulmalı ve her iterasyonda tek seferde tek değişiklik yapılmalıdır."
  },
  {
    "id": 247,
    "chapter": 8,
    "topic": "k6 Thresholds in CI",
    "question": "k6 runs in CI with p(95)<300 and rate<0.01. If p95 hits 420 ms, what happens, and why still run staging load tests?",
    "options": [
      "k6 logs a warning and exits 0, making separate staging load tests unnecessary once CI runs.",
      "k6 exits non-zero to fail CI, yet shared CI hardware differs from prod, needing staging runs.",
      "k6 switches from open to closed workload mode so the latency threshold passes on retry.",
      "k6 auto-scales the CI runner's CPU and memory quota until p95 latency drops under 300 ms."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 8 Slayt 12: Eşik aşılınca k6 non-zero exit code ile çıkar ve pipeline'ı durdurur. Ancak paylaşımlı CI makinesindeki kısa koşu sadece büyük regresyonları yakalar; performans sayıları donanıma bağlı olduğundan prod-benzeri ortamdaki tam testin yerini tutmaz."
  },
  {
    "id": 248,
    "chapter": 8,
    "topic": "Reliability Basic Functions",
    "question": "If T is random time to failure, which formula defines the failure rate (hazard function) λ(t)?",
    "options": [
      "λ(t) = ∫ R(t) dt from 0 to infinity, giving expected mean time to failure.",
      "λ(t) = 1 - R(t), cumulative probability of failing on or before time t.",
      "λ(t) = R(t) / f(t), conditional probability of surviving beyond time t.",
      "λ(t) = f(t) / R(t), instantaneous failure rate at t given survival to t."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 8 Slayt 14: R(t) = P(T > t), F(t) = 1 - R(t), f(t) = dF(t)/dt, MTTF = ∫ R(t)dt ve hazard (arıza hızı) fonksiyonu λ(t) = f(t) / R(t)'dir (t anına kadar hayatta kalanlar içindeki anlık arıza hızı)."
  },
  {
    "id": 249,
    "chapter": 8,
    "topic": "Bathtub Curve Phases",
    "question": "One fan fails after 2 days, another after 9 years. Which bathtub phases are these, and what catches the first?",
    "options": [
      "2 days = infant mortality (caught by burn-in testing); 9 years = wear-out.",
      "Both are useful life because hardware failure rates stay strictly constant.",
      "2 days = wear-out (scheduled replacement); 9 years = useful life phase.",
      "2 days = useful life (modeled exponentially); 9 years = infant mortality."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 16 Think: 2 günde bozulan fan Phase 1 (infant mortality — üretim hatası; fabrikada burn-in testiyle elenir). 9 yılda bozulan fan Phase 3 (wear-out — yaşlanma/aşınma; önleyici değişim gerekir)."
  },
  {
    "id": 250,
    "chapter": 8,
    "topic": "Does the Bathtub Curve Always Hold?",
    "question": "What did Nowlan & Heap (1978) find on aircraft parts, and how does software differ on wear-out?",
    "options": [
      "All parts followed a normal bell curve, whereas software defects surface only during factory burn-in.",
      "Over 95% followed the bathtub curve, and software suffers identical physical wear-out after 3 years.",
      "Only ~4% fit the bathtub (~68% early then flat); software doesn't wear out—code changes shift rate.",
      "Zero parts showed infant mortality, and software failure rates fall monotonically with every release."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 8 Slayt 18: Nowlan & Heap (1978) çalışmasında parçaların sadece ~%4'ü küvet eğrisine uydu; ~%68'i erken arıza sonrası sabit hızda kaldı (wear-out yok!). Yazılım ise fiziksel olarak aşınmaz; arıza hızı kod değiştikçe (fix düşürür, yeni release artırabilir) değişir."
  },
  {
    "id": 251,
    "chapter": 8,
    "topic": "Exponential Distribution Memoryless Property",
    "question": "A unit follows exponential R(t) = e^(-λt) and has run 5 years. How does its failure risk next week compare to a new one?",
    "options": [
      "Identical, because the exponential model is memoryless with constant λ.",
      "Much lower, because surviving five years proves it passed infant mortality.",
      "Five times higher, because five years of operation linearly scales λ.",
      "Nearly zero until the unit reaches its rated mean time to failure."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 19: Üstel (Exponential) dağılımın en kritik özelliği hafızasız (memoryless) olmasıdır — sabit arıza hızı λ yüzünden 5 yıllık cihazın gelecek hafta bozulma olasılığı sıfır cihazla birebir aynıdır."
  },
  {
    "id": 252,
    "chapter": 8,
    "topic": "Weibull Shape Parameter β Trap",
    "question": "In Weibull R(t)=e^(-(t/η)^β), what do β<1, β=1, β>1 mean, and why can't ONE Weibull draw the full bathtub?",
    "options": [
      "β only picks time units (hours vs years), while η controls whether failure rate rises or falls.",
      "β<1 wear-out, β=1 infant, β>1 useful life; a single Weibull draws the full U-shape if η>1.",
      "Weibull models only software aging and cannot represent a constant exponential rate for any β.",
      "β<1 falling, β=1 constant, β>1 rising; one fixed β is monotonic and cannot form a U-shape."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 8 Slayt 19-20 Think: β < 1 azalan (infant mortality), β = 1 sabit (Exponential!), β > 1 artan (wear-out). Tek bir Weibull dağılımı (tek sabit β) ya hep azalır, ya düz kalır ya da hep artar — tüm U şeklindeki küvet eğrisini tek başına üretemez; fazlar ayrı fit edilir."
  },
  {
    "id": 253,
    "chapter": 8,
    "topic": "Surviving to Own MTTF Calculation",
    "question": "A server has constant failure rate and MTTF = 50,000 h. What is its probability of surviving to t = 50,000 h?",
    "options": [
      "100% (1.00), because MTTF is the guaranteed minimum failure-free life.",
      "84% (0.84), because constant rates keep survival high until MTTF.",
      "50% (0.50), because MTTF always equals the median lifetime.",
      "e^(-1) ≈ 37%, so roughly 63% of such servers fail before MTTF."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 8 Slayt 21: R(t) = e^(-λt) ve λ = 1/MTTF olduğundan R(MTTF) = e^(-1) ≈ 0.368 (%37)! Yani üstel dağılımda cihazların ~%63'ü daha kendi MTTF'ine ulaşamadan bozulur."
  },
  {
    "id": 254,
    "chapter": 8,
    "topic": "SSD MTBF Datasheet Misconception",
    "question": "An SSD datasheet quotes MTBF = 2,000,000 hours (~228 years). What can you conclude about your laptop's SSD?",
    "options": [
      "In a fleet during useful life, AFR is ~0.44%/yr—not a guarantee one SSD lasts 228 years.",
      "Your laptop SSD has mathematically zero chance of failing in its first ten years.",
      "Your laptop SSD is statistically guaranteed to run without data loss for 114 years.",
      "The vendor physically stress-tested that SSD model continuously for 228 lab years."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 21 & Open Question 3: 2.000.000 saatlik MTBF büyük bir popülasyonun useful life dönemindeki arıza oranını (8760 / 2.000.000 ≈ %0.44/yıl) gösterir; tek bir SSD'nin wear-out olmadan 228 yıl yaşayacağını asla vadetmez!"
  },
  {
    "id": 255,
    "chapter": 8,
    "topic": "MTBF Two Definitions Double-Counting Trap",
    "question": "Why can't 'MTBF = MTTF + MTTR' and 'A = MTBF / (MTBF + MTTR)' both hold at the same time?",
    "options": [
      "They double-count MTTR: if MTBF=MTTF+MTTR, A=MTTF/MTBF; IEC 60050-192 excludes repair from MTBF.",
      "IEC 60050-192 defines availability as MTTR/(MTTF+MTTR), making both denominators incompatible.",
      "MTBF is always strictly smaller than MTTF whenever component repair takes longer than one minute.",
      "Availability cannot be defined mathematically for repairable systems with non-zero average MTTR."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 24-25: Tam döngü tanımında MTBF = MTTF + MTTR'dir ve A = MTTF / MTBF olmalıdır. IEC 60050-192 tanımında ise MTBF onarım süresini içermez (MTTF'in yerini alır) ve A = MTBF / (MTBF + MTTR) olur. İkisini birlikte yazmak MTTR'yi iki kez sayar!"
  },
  {
    "id": 256,
    "chapter": 8,
    "topic": "Availability Nines Table",
    "question": "In a 365-day year (8,760 h), how much annual downtime do 99.9%, 99.99%, and 99.999% availability allow?",
    "options": [
      "43 minutes, 4.3 minutes, and 26 seconds.",
      "24 hours, 2.4 hours, and 14.4 minutes.",
      "87.6 hours, 8.76 hours, and 52.6 minutes.",
      "8.76 hours, 52.6 minutes, and 5.26 minutes."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 8 Slayt 23-24: 1 yıl = 8.760 saat. %99.9 (0.001 × 8760) = 8.76 saat; %99.99 = 52.6 dakika; %99.999 = 5.26 dakika. (43 dakika 30 günlük %99.9 bütçesidir!)"
  },
  {
    "id": 257,
    "chapter": 8,
    "topic": "SLI, SLO, SLA, and Error Budget",
    "question": "How does Google SRE distinguish SLI, SLO, SLA, and Error Budget?",
    "options": [
      "SLI and SLA both track CPU targets, whereas SLO counts automated unit tests executed in CI.",
      "SLI is the legal contract, SLO hardware failure rate, SLA load script, and Error Budget caps leaks.",
      "SLO is always fixed at 100% uptime, while Error Budget tracks how many backup servers to buy.",
      "SLI is the metric, SLO internal target, SLA contract, and Error Budget (100%-SLO) paces releases."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 8 Slayt 26: SLI = ölçülen metrik, SLO = iç hedef, SLA = yaptırımlı müşteri sözleşmesi, Error Budget = 100% - SLO (bütçe varken hızla release çıkılır, bütçe bitince release yavaşlatılıp güvenilirliğe odaklanılır). Google SRE'ye göre %100 neredeyse asla doğru hedef değildir."
  },
  {
    "id": 258,
    "chapter": 8,
    "topic": "Series System Availability Calculation",
    "question": "A service chains web (0.999), DB (0.9995), and payment (0.998) in series. What is its availability and yearly downtime?",
    "options": [
      "A ≈ 0.9965 (99.65%), roughly 30.6 hours of downtime per year.",
      "A ≈ 0.9980 (99.80%), roughly 17.5 hours of downtime per year.",
      "A ≈ 0.9999 (99.99%), roughly 52.6 minutes of downtime per year.",
      "A ≈ 0.9995 (99.95%), roughly 4.4 hours of downtime per year."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 27 Think: Seri sistemde A = 0.999 × 0.9995 × 0.998 ≈ 0.9965025 (%99.65). Yıllık downtime = (1 - 0.9965025) × 8760 ≈ 30.64 saat! (Seri sistemin güvenilirliği en zayıf bileşenden bile düşüktür.)"
  },
  {
    "id": 259,
    "chapter": 8,
    "topic": "Parallel System Reliability Calculation",
    "question": "Two identical independent units (R = 0.90 each) run in parallel (at least one must work). What is system R?",
    "options": [
      "0.99 (1 - (1 - 0.90)^2).",
      "0.90 (same as one component).",
      "0.81 (0.90 × 0.90).",
      "0.95 ((0.90 + 1.00) / 2)."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 27-28: Özdeş paralel bileşenlerde R_sistem = 1 - (1 - R)^n = 1 - (0.1)^2 = 1 - 0.01 = 0.99."
  },
  {
    "id": 260,
    "chapter": 8,
    "topic": "Common-Cause Failure & Knight-Leveson",
    "question": "Two identical web containers run behind a load balancer. Why is 1 - (1 - R)^2 overly optimistic here?",
    "options": [
      "Common-cause failures break independence: replicas share bugs, load balancer, DNS, certs, or DB.",
      "The parallel formula applies mathematically only when a cluster runs at least three replicas.",
      "Putting a load balancer before two replicas automatically doubles latency on healthy requests.",
      "Running identical container images converts parallel redundancy into a Weibull wear-out curve."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 29 & Open Question 4: Paralel formül bağımsız arızalar varsayar. Aynı yazılım kopyaları aynı bug'ları, aynı load balancer'ı, DB'yi veya DNS'i paylaşır (common-cause failure). Knight & Leveson (1986) bağımsız yazılmış 27 programın bile aynı zor girdilerde ortak hata verdiğini gösterdi."
  },
  {
    "id": 261,
    "chapter": 8,
    "topic": "AWS us-east-1 October 2025 Case Study",
    "question": "What triggered the Oct 2025 AWS us-east-1 outage, and what happened when DynamoDB recovered?",
    "options": [
      "A 10-minute smoke test burned the monthly error budget and triggered an automated region shutdown.",
      "All disks in us-east-1 simultaneously hit their 10-year Backblaze mechanical wear-out peak.",
      "An unpatched Apache Struts flaw let attackers wipe every physical EC2 hypervisor across the region.",
      "A DNS Enactor race emptied DynamoDB's DNS record; recovery backlog caused EC2 congestive collapse."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 8 Slayt 30: Yedekli DNS Enactor'lardan biri yavaşlayıp eski DNS planını yenisinin üstüne yazdı, diğerinin temizliği onu sildi ve DynamoDB DNS kaydı boş kaldı. Geri geldiğinde biriken backlog EC2 DropletWorkflow Manager'ı congestive collapse'a soktu!"
  },
  {
    "id": 262,
    "chapter": 8,
    "topic": "Performability & Retry Storms",
    "question": "How does 'exponential backoff with jitter' stop performance degradation from causing reliability collapse?",
    "options": [
      "Prevents retry storms by spacing retries exponentially with randomness so clients don't pile on.",
      "Turns an open-arrival load test into a closed model so tail percentiles disappear from reports.",
      "Stops memory leaks and open sockets in long-running services by restarting containers every hour.",
      "Guarantees 100% end-to-end availability by routing all failed upstream calls to a local cache."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 32 Think (& Group 1-10 payment_client.py!): Overload -> timeout -> anında retry döngüsü (retry storm) sistemi kilitler. Exponential backoff bekleme süresini üstel artırır, jitter ise binlerce istemcinin aynı milisaniyede senkronize saldırmasını (thundering herd) önler."
  },
  {
    "id": 263,
    "chapter": 8,
    "topic": "Software Aging & Rejuvenation",
    "question": "Long-running services degrade over days despite zero physical wear. What are this effect and Huang et al.'s (1995) fix?",
    "options": [
      "Common-cause failure and N-version coding.",
      "Software aging and software rejuvenation.",
      "Coordinated omission and open-model loading.",
      "Infant mortality and factory burn-in testing."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 8 Slayt 34: Memory leak, kapanmayan bağlantılar ve büyüyen cache'lerle yaşanan yavaş bozulmaya software aging; sakin saatte bilerek yeniden başlatıp temiz duruma döndürmeye software rejuvenation (Huang et al., 1995) denir. Bunu yakalayan test soak testidir."
  },
  {
    "id": 264,
    "chapter": 8,
    "topic": "Detecting Memory Leaks in Soak Tests",
    "question": "In a 4-hour soak test at steady load, errors are 0% but memory and p95 climb continuously. How do you read this?",
    "options": [
      "The rising latency curve is normal JIT warm-up and can be ignored unless errors pass 5%.",
      "The load generator hit coordinated omission and must be switched to a closed test model.",
      "The soak test passed cleanly because the HTTP error rate stayed strictly at 0% for 4 hours.",
      "Steadily climbing memory or p95 signals a defect (aging/leak) even with zero HTTP errors."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 8 Slayt 34: Sabit yük altında bellek, açık bağlantı veya p95 eğrisi sürekli tırmanıyorsa hiçbir istek henüz fail vermemiş olsa bile bu bir defect'tir! 10 dakikalık kısa yük testi bunu neredeyse hiç yakalamaz."
  },
  {
    "id": 265,
    "chapter": 8,
    "topic": "Data Center Case Study Arithmetic Audit",
    "question": "A DC has 10,000 servers (MTBF 50,000 h), N+1 spares, and claims 'Five Nines' at 99.995%. Spot both flaws.",
    "options": [
      "99.995% isn't Five Nines (99.999%), and 10k/50k = 0.2/h (~4.8/day), so one N+1 spare is too few.",
      "10,000 servers at 50,000 h MTBF fail once per year, making N+1 spare capacity unneeded.",
      "N+1 redundancy mathematically guarantees zero daily failures, making 99.995% an underestimate.",
      "50,000-hour server MTBF is physically impossible, and 99.995% already beats Five Nines by 10×."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 8 Slayt 36-37 Think: (1) Five Nines %99.999'dur, %99.995 değildir! (2) 10.000 × (1/50.000) = 0.2 arıza/saat → günde 0.2 × 24 = 4.8 (~5 sunucu arızası/gün)! Günde 5 sunucu patlarken sadece 1 yedek (N+1) yetmez."
  },
  {
    "id": 266,
    "chapter": 8,
    "topic": "Automotive ECU Case Study FIT Audit",
    "question": "An ECU needs <10 FIT (1/10^9 h) over 15 yr (~131k h) but claims 'MTTF > 200,000 h exceeds spec.' Why is this wrong?",
    "options": [
      "15 years equals 1,310,000 hours, so 200,000 h falls short of the life target by only 6.5×.",
      "<10 FIT needs MTTF > 10,000 h, so 200,000 h actually beats the safety requirement by 20×.",
      "FIT measures software latency in ms and cannot be converted into hardware MTTF hours.",
      "<10 FIT needs MTTF > 100M h; 200k h is 5,000 FIT (500× worse) with only ~52% 15-year survival."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 8 Slayt 36 & 38 Think: 1 FIT = 10^-9 arıza/saat. < 10 FIT demek MTTF > 10^9 / 10 = 100.000.000 (100 milyon) saat! Oysa 200.000 saat = 5.000 FIT (hedefin 500 katı kötü!) ve e^(-131.000/200.000) ≈ %52 sağ kalım demektir."
  },
  {
    "id": 267,
    "chapter": 8,
    "topic": "Auditing an Average Latency Report",
    "question": "A report says only: 'Average response time = 120 ms.' Which 3 figures must you ask for first?",
    "options": [
      "Total source lines of code, Cyclomatic complexity score, and latest Git author and branch.",
      "Tail percentiles (p95/p99/max), error/timeout rate, and workload (RPS, duration, hardware).",
      "Container image size in MB, count of GitHub Actions runners, and exact JUnit 5 version.",
      "Weibull shape parameter β, DREAD discoverability score, and total unit test mock count."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 8 Slayt 40 Open Question 1: Tek başına ortalama anlamsızdır! Mutlaka (1) p95/p99/max kuyruk gecikmeleri, (2) hata ve timeout oranı (hızlı dönen 500'ler ortalamayı düşürür!), (3) hangi yük (RPS), süre ve donanımda ölçüldüğü sorulmalıdır."
  },
  {
    "id": 268,
    "chapter": 8,
    "topic": "Laptop Load Generator Pitfalls",
    "question": "Why can a load generator running on a developer's laptop report inaccurate latency percentiles?",
    "options": [
      "Desktop OSes round outbound HTTP latency timestamps to the nearest full minute to save battery power.",
      "Laptop CPU/socket limits bottleneck load, while Wi-Fi jitter, apps, or coordinated omission skew times.",
      "Developer laptops cannot run k6 or Locust load scripts without purchasing an enterprise cloud license.",
      "Local load tools disable TCP timeouts, logging every stalled or dropped request as 0 ms latency."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 8 Slayt 40 Open Question 2: Laptopun kendi CPU/RAM/ağ/soket darboğazı (özellikle SUT ile aynı makinedeyse kaynak yarışı), arka plan işlemleri/Wi-Fi/termal throttling ve coordinated omission sahte gecikmeler üretir."
  },
  {
    "id": 269,
    "chapter": 9,
    "topic": "Combinatorial Explosion",
    "question": "A web app has 5 parameters with 4, 3, 3, 3, and 2 values. How many exhaustive test cases exist?",
    "options": [
      "36 combinations from the three largest parameters (4 × 3 × 3).",
      "12 combinations from the two largest parameters (4 × 3).",
      "216 exhaustive combinations (4 × 3 × 3 × 3 × 2).",
      "15 combinations from summing the values (4 + 3 + 3 + 3 + 2)."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 9 Slayt 6: Toplam kombinasyon sayısı parametrelerin değer sayılarının çarpımıdır: 4 × 3 × 3 × 3 × 2 = 216. (12 = 2-way alt sınırı, 36 = 3-way alt sınırıdır.)"
  },
  {
    "id": 270,
    "chapter": 9,
    "topic": "Massive Combinatorial Space",
    "question": "With 10 parameters of 5 values each, what are the exhaustive count and 2-way lower bound?",
    "options": [
      "9,765,625 total (5^10); 2-way lower bound is 25 tests (5 × 5).",
      "100,000 total (10^5); 2-way lower bound is 125 tests (5^3).",
      "50 total (10 × 5); 2-way lower bound is 10 tests (5 + 5).",
      "9,765,625 total (5^10); 2-way lower bound is 50 tests (10 × 5)."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 9 Slayt 5 & 15: 10 parametre × 5 değer → toplam 5^10 = 9.765.625 kombinasyon! 2-way (pairwise) alt sınırı en büyük iki parametrenin çarpımı: 5 × 5 = 25 test (3-way alt sınırı 5^3 = 125)."
  },
  {
    "id": 271,
    "chapter": 9,
    "topic": "Where Model Values Come From",
    "question": "Screen resolution has hundreds of settings, yet a model lists only three. How are they chosen?",
    "options": [
      "Week 6 partitioning: one value per equivalence class plus boundaries.",
      "Three consecutive pixel widths picked near the highest display setting.",
      "Random floating-point viewport strings fuzzed by the generator at runtime.",
      "Only the three viewport widths that failed during the last stress test."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 9 Slayt 7 & Open Question 3: Sürekli veya çok geniş alanlar Week 6 teknikleriyle (Equivalence Partitioning + Boundary Value Analysis) ayrıklaştırılır. Model yalnızca içine koyduğun değerler kadar iyidir."
  },
  {
    "id": 272,
    "chapter": 9,
    "topic": "NIST Empirical Fault Data",
    "question": "In NIST studies (medical, NASA, Mozilla, Apache), what fault share did 2-way catch, and what was max t?",
    "options": [
      "70%–97% depending on the system; no observed bug needed >6 parameters.",
      "Exactly 90% across all four domains; several bugs needed 12 parameters.",
      "100% of reported failures, showing 3-way suites add zero defect detection.",
      "20%–40% across all four systems; 8-way coverage was needed to reach 80%."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 9 Slayt 8-9: NIST verilerine göre pairwise (en fazla 2 parametre) Apache'de %70, Mozilla'da %76, NASA'da %93, Medical cihazlarda %97 yakalardı (%70–%97 aralığı). Hiçbir hata 6'dan fazla parametre gerektirmedi (Medical/NASA ≤ 4, Mozilla/Apache ≤ 6)."
  },
  {
    "id": 273,
    "chapter": 9,
    "topic": "Misquoting NIST Data Trap",
    "question": "A blog claims 'NIST proved 90% of bugs come from 2-parameter interactions.' What are the TWO flaws?",
    "options": [
      "Counts excluded 1-way faults, and true 2-way faults never occurred in Mozilla or Apache.",
      "Pairwise caught under 15% of faults, and NIST tested only proprietary desktop OSes.",
      "Rates varied (70%–97%) and are cumulative ('at most 2'), so most were 1-way faults.",
      "NIST studied only automotive hardware and measured crash latency instead of bug rates."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 9 Slayt 9 Think tuzağı: (1) Oran sabit %90 değil, sisteme göre %70–%97 arasında değişir. (2) Daha önemlisi, sayılar kümülatiftir ('en fazla 2'); örneğin Medical'daki %97'nin %66'sı zaten 1 parametreli hatadır, sadece %31'i iki parametreli etkileşimdir!"
  },
  {
    "id": 274,
    "chapter": 9,
    "topic": "Counting Total Pairs",
    "question": "Parameters A, B, C each have 2 values (a1/a2, b1/b2, c1/c2). What are the total pairs and min 2-way tests?",
    "options": [
      "8 distinct pairs; minimum 8 tests (one row per full combination).",
      "12 distinct pairs; minimum 4 tests (each row covers 3 pairs).",
      "6 distinct pairs; minimum 2 tests (each row covers 3 pairs).",
      "12 distinct pairs; minimum 3 tests (each row covers 4 pairs)."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 9 Slayt 11-12: (A,B)=4, (A,C)=4, (B,C)=4 → toplam 12 çift. Her test satırı 3 çift kapsar (A-B, A-C, B-C); 4 test × 3 çift = 12 çifti tekrarsız kapsar! 3 test en fazla 3×3=9 çift kapsayabileceğinden 3 testle imkânsızdır."
  },
  {
    "id": 275,
    "chapter": 9,
    "topic": "Checking Pairs Covered by a Row",
    "question": "In a 3-parameter pairwise suite, which exact pairs does Test 3 = (a2, b1, c2) cover?",
    "options": [
      "The three pairs (a1, b1), (a2, c1), and (b1, c2).",
      "The three pairs (a2, b1), (a2, c2), and (b1, c2).",
      "The three pairs (a2, b2), (a2, c2), and (b2, c2).",
      "Only the single 3-tuple (a2, b1, c2) as one pair."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 9 Slayt 12 Think: 3 parametreli bir satır C(3,2) = 3 farklı ikili çifti aynı anda kapsar: (a2, b1), (a2, c2) ve (b1, c2)."
  },
  {
    "id": 276,
    "chapter": 9,
    "topic": "Covering Array Lower Bound (2-way vs 3-way)",
    "question": "Smart Home has Lighting (4), Temp (3), Security (3), and Music (3). What are the 2-way and 3-way lower bounds?",
    "options": [
      "2-way lower bound is 12 tests (4 × 3); 3-way is 36 tests (4 × 3 × 3).",
      "2-way lower bound is 7 tests (4 + 3); 3-way is 10 tests (4 + 3 + 3).",
      "2-way lower bound is 16 tests (4 × 4); 3-way is 108 tests (4 × 3 × 3 × 3).",
      "2-way lower bound is 9 tests (3 × 3); 3-way is 27 tests (3 × 3 × 3)."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 9 Slayt 13 & 31-32: t-way alt sınırı en çok değere sahip t parametrenin değer sayılarının çarpımıdır. 2-way → 4 × 3 = 12; 3-way → 4 × 3 × 3 = 36 (toplam kombinasyon 108)."
  },
  {
    "id": 277,
    "chapter": 9,
    "topic": "Why No Tool Can Beat the Lower Bound",
    "question": "For parameter sizes (4, 3, 3, 3, 2), why can NO tool build a valid 3-way array with fewer than 36 tests?",
    "options": [
      "Each parameter value must appear 12 times to satisfy 3-way orthogonal balance rules.",
      "Greedy array generators require 36 warm-up rows before constraint solving converges.",
      "Valid 3-way covering arrays must be square matrices whose row count is divisible by 6.",
      "The three largest parameters form 4 × 3 × 3 = 36 triples, and each row covers one."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 9 Slayt 13 Think: Sadece en büyük üç parametrenin (4, 3, 3) oluşturduğu 36 benzersiz üçlü vardır ve her test satırı bu üç parametreden yalnızca bir üçlü alabilir — güvercin yuvası ilkesi gereği 36'nın altına inmek matematiksel olarak imkânsızdır."
  },
  {
    "id": 278,
    "chapter": 9,
    "topic": "Adding Parameters vs Adding Values",
    "question": "Why does adding a new parameter cost far fewer extra tests than adding values to existing parameters?",
    "options": [
      "Adding another parameter lowers the minimum because extra columns let pairs be omitted.",
      "Combinatorial tools silently ignore newly added parameters until strength t exceeds 4.",
      "Adding values doubles constraint rules, whereas adding parameters removes constraints.",
      "For fixed t, size grows ~log k with parameters k, but the lower bound grows as v^t."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 9 Slayt 14 & Open Question 2: Sabit t için yeni parametre eklemek test sayısını logaritmik O(log k) yavaş artırır; oysa mevcut parametreye değer eklemek alt sınırı v^t ile patlatır (5 değer → 25, 10 değer → 100 test). Bu yüzden değerleri az ve öz tut, parametre eklemekten korkma!"
  },
  {
    "id": 279,
    "chapter": 9,
    "topic": "Orthogonal Arrays vs Covering Arrays",
    "question": "How does a covering array differ from an orthogonal array in combinatorial testing?",
    "options": [
      "Orthogonal arrays handle only 1-way each-choice, whereas covering arrays start at 3-way.",
      "Orthogonal arrays need equal tuple frequency (often absent for mixed sizes); covering arrays need ≥1.",
      "Covering arrays cannot model mixed domains or constraints, while orthogonal arrays solve both.",
      "Covering arrays forbid repeating any pair across rows, while orthogonal arrays allow duplicates."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 9 Slayt 14: Orthogonal array daha katıdır (her çift tam eşit sayıda geçmeli — her parametre boyutu karışımı için mevcut değildir). Covering array tekrarlara izin verir ('en az 1 kez'), dolayısıyla her karışım için üretilebilir ve pratikte daha küçük/esnektir."
  },
  {
    "id": 280,
    "chapter": 9,
    "topic": "1-Way Coverage vs Smoke Testing",
    "question": "How does 1-way (each-choice) coverage differ in purpose from a smoke test?",
    "options": [
      "1-way covers every pair of parameter values, whereas a smoke test checks every 3-way tuple.",
      "Both are synonymous ISTQB terms for exhaustive execution of all valid input combinations.",
      "1-way runs only against live production traffic, while smoke tests replace unit suites.",
      "1-way covers every modeled parameter value at least once; smoke checks core build health."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 9 Slayt 15 Think: 1-way (each choice) her parametrenin her değerinin en az bir testte görünmesini garanti eden sistematik bir kapsama kriteridir; smoke test ise derlenen/dağıtılan sistemin temel akışlarının ayakta olduğunu doğrulayan hızlı sağlık kontrolüdür."
  },
  {
    "id": 281,
    "chapter": 9,
    "topic": "2-Way vs 3-Way Fault Detection",
    "question": "A bug fires ONLY when dish=mantı, order_type=takeaway, and payment=meal_card. What do 2-way vs 3-way guarantee?",
    "options": [
      "Neither 2-way nor 3-way guarantees catching it; only full exhaustive testing ensures it.",
      "A 1-way suite already guarantees catching it once all three values appear anywhere.",
      "Every valid 2-way suite guarantees catching it because all three sub-pairs are covered.",
      "2-way may hit that triple only by chance; a 3-way suite guarantees catching this 3-way fault."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 9 Slayt 16: Üç parametrenin aynı satırda buluşmasını gerektiren hata bir 3-way fault'tur. 2-way (pairwise) setinde şans eseri denk gelebilir ama garanti değildir; ancak 3-way seti (veya o üç parametreyi içeren @ 3 sub-model) bunu kesin yakalar."
  },
  {
    "id": 282,
    "chapter": 9,
    "topic": "ACTS vs PICT vs allpairspy",
    "question": "Which description accurately matches NIST ACTS, Microsoft PICT, and allpairspy?",
    "options": [
      "ACTS is a pytest plugin; PICT is a JUnit 5 web assertion tool; allpairspy is a DAST proxy.",
      "ACTS uses IPOG (t=2..6); PICT is a CLI with sub-models/weights/seeds/~; allpairspy is a Python lib.",
      "ACTS only handles unconstrained t=2; PICT needs a paid AWS license; allpairspy outputs TLA+.",
      "All three drive headless browsers, replay session cookies, and assert HTTP status codes."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 9 Slayt 18: ACTS (NIST, v3.3, IPOG ailesi, t=2..6), PICT (Microsoft açık kaynak CLI, /o:N, /e:seeds, /r:seed, constraints/weights/sub-models/~invalid), allpairspy (Python kütüphanesi — Group 1-10'da kullanılan)."
  },
  {
    "id": 283,
    "chapter": 9,
    "topic": "Why ACTS and PICT Give Different Suite Sizes",
    "question": "The same model yields 17 tests in ACTS and 19 in PICT. Why do they differ, and is smaller always better?",
    "options": [
      "PICT always appends two synthetic negative rows even when no ~ invalid prefix is declared.",
      "One tool has a bug because every combinatorial model has one unique minimum array size.",
      "Different heuristics (IPOG vs greedy); smaller is cheaper, yet larger can catch extra 3-way tuples.",
      "Smaller is always strictly better because fewer rows mathematically increase 3-way coverage."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 9 Slayt 18 Think: Minimum covering array bulmak zor bir optimizasyon problemidir; ACTS ve PICT farklı sezgisel (heuristic) algoritmalar kullanır. Daha küçük set daha ucuzdur ama her zaman daha iyi değildir (biraz daha büyük set şans eseri daha fazla 3-way etkileşim kapsayabilir)."
  },
  {
    "id": 284,
    "chapter": 9,
    "topic": "PICT CLI Flags",
    "question": "In Microsoft PICT, what do the CLI flags /o:3, /e:seeds.txt, and /r:42 do respectively?",
    "options": [
      "Set 3-way strength, include mandatory seed rows from seeds.txt, and fix random seed 42.",
      "Run 3 constraint passes, export an HTML matrix to seeds.txt, and time out after 42 seconds.",
      "Use 3 solver threads, encrypt the seeds.txt model file, and cap each parameter at 42 values.",
      "Cap output at 3 rows, exclude values in seeds.txt as invalid, and repeat execution 42 times."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 9 Slayt 18 & 22: PICT bayrakları: /o:N gücü (t) belirler (varsayılan 2), /e:file zorunlu seed satırlarını ekler, /r:42 sabit random seed ile tekrarlanabilir üretim yapar."
  },
  {
    "id": 285,
    "chapter": 9,
    "topic": "Deleting Invalid Rows Manually Trap",
    "question": "Why is manually deleting impossible rows like (PayPal, Amex, 3D Secure, Chrome) AFTER generation a mistake?",
    "options": [
      "Removing invalid rows manually forces the remaining table to exceed the exhaustive count.",
      "Pruning impossible rows after generation silently upgrades the remaining matrix to 3-way.",
      "Deleting an impossible row also drops valid pairs inside it (e.g., 3D Secure + Chrome), breaking 2-way.",
      "Post-generation deletion equals modeling constraints and keeps 100% valid pairwise coverage."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 9 Slayt 24: Çok kritik sınav tuzağı! İmkânsız satırı sonradan elinle silersen, o satırın içindeki GEÇERLİ çiftleri de (başka satırda geçmiyorsa) çöpe atmış olursun ve pairwise kapsama bozulur. Constraint'i baştan araca vermelisin!"
  },
  {
    "id": 286,
    "chapter": 9,
    "topic": "Invalid Values (~) and Masking",
    "question": "PICT pairs an invalid value (~-1) ONLY with valid values, never another ~ value. Why?",
    "options": [
      "To avoid masking: two invalid inputs let the first error stop before the second runs.",
      "Because PICT's text parser cannot tokenize more than one ~ marker inside any output row.",
      "To shrink the generated suite below the 2-way lower bound by dropping negative test rows.",
      "To guarantee every negative test row triggers an unhandled HTTP 500 error during execution."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 9 Slayt 21: Masking (maskeleme) etkisi! Bir testte iki geçersiz değer (ör. menüde olmayan yemek + süresi dolmuş kart) birlikte olursa sistem ilk hatada isteği reddeder, ikinci geçersiz değerin kontrolüne hiç ulaşılmaz. Bu yüzden PICT her ~ invalid değeri sadece valid değerlerle eşleştirir."
  },
  {
    "id": 287,
    "chapter": 9,
    "topic": "Other Causes of Masking",
    "question": "Besides two invalid values in one row, what else causes 'masking' in combinatorial testing?",
    "options": [
      "Passing a deterministic random seed like /r:42 when generating the covering array matrix.",
      "Assigning a higher weight like Chrome (10) to prioritize a dominant production browser.",
      "An early 401/403 auth failure, crash, or short-circuit branch before later inputs run.",
      "Exporting the generated combinatorial test table in tab-separated text instead of CSV."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 9 Slayt 21 Think: Bir testte önceki bir adımın yetki reddi (401/403), erken exception/crash ya da short-circuit &&/|| dallanması diğer parametrelerin kodda işlenmesini engellerse aynı şekilde masking (maskeleme) oluşur."
  },
  {
    "id": 288,
    "chapter": 9,
    "topic": "PICT Weights Behavior",
    "question": "In PICT, you write `Browser: Chrome (10), Firefox, Safari, Edge`. What does the weight (10) do?",
    "options": [
      "Multiplies every Chrome row by 10, raising the theoretical pairwise lower bound tenfold.",
      "Forces Chrome into every generated row while dropping Edge from the resulting test suite.",
      "Upgrades Chrome to a 3-way sub-model while downgrading Safari and Edge to 1-way coverage.",
      "Hints PICT to prefer Chrome on free choices without reducing pairwise coverage of other browsers."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 9 Slayt 22: Weight (ağırlık) yalnızca bir ipucudur (hint). PICT serbest seçim yapabildiği satırlarda Chrome'u tercih eder ama coverage'ı ASLA azaltmaz; diğer değerlerin tüm çiftleri yine kapsanır."
  },
  {
    "id": 289,
    "chapter": 9,
    "topic": "PICT Sub-Models",
    "question": "In a 12-parameter app, only Browser, OS, and Resolution need 3-way testing. How does PICT handle this?",
    "options": [
      "Delete the other 9 parameters from the PICT file so the generator models only layout fields.",
      "Prefix Browser, OS, and Resolution values with ~ to isolate them into single-fault rows.",
      "Run PICT with /o:1 globally and manually duplicate every generated Browser row three times.",
      "Define a sub-model { Browser, OS, Resolution } @ 3 while keeping the rest at 2-way."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 9 Slayt 22: Sub-model ({ Browser, OS, Resolution } @ 3) sadece sıkı etkileşen kritik parametre grubunda gücü 3-way'e çıkarıp modelin geri kalanını 2-way tutar — maliyet/risk dengesi için harika bir araçtır."
  },
  {
    "id": 290,
    "chapter": 9,
    "topic": "PICT Seeding",
    "question": "Why pass `/e:seeds.txt` to PICT, and must each seed row specify every parameter?",
    "options": [
      "Forbids invalid combinations from output; every seed row must specify all columns completely.",
      "Attaches expected HTTP oracles per row; leaving any parameter blank triggers a syntax error.",
      "Randomizes CI execution order; supplying a seed file removes the need for input partitioning.",
      "Guarantees critical rows or bug repros appear; partial rows are valid and PICT fills gaps."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 9 Slayt 20 & 22: Seeding (/e:seeds.txt) kritik veya geçmişte bug çıkarmış satırların mutlaka test setinde kalmasını sağlar; araç kalan çiftleri bu satırların etrafına örer. Seed satırları kısmi (partial) de olabilir!"
  },
  {
    "id": 291,
    "chapter": 9,
    "topic": "E-Commerce Case Study Lower Bound",
    "question": "Checkout has Payment (4), Card (4), Bank (3), Currency (3), Auth (3), Browser (3). What are total and 2-way lower bound?",
    "options": [
      "1,296 total combinations; unconstrained 2-way lower bound is 12 tests (4 × 3).",
      "1,296 total combinations; unconstrained 2-way lower bound is 16 tests (4 × 4).",
      "1,296 total combinations; unconstrained 2-way lower bound is 20 tests (sum).",
      "432 total combinations; unconstrained 2-way lower bound is 16 tests (4 × 4)."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 9 Slayt 23-24: Toplam = 4 × 4 × 3 × 3 × 3 × 3 = 1.296. En büyük iki parametre Payment Type (4) ve Card Provider (4) olduğu için unconstrained pairwise alt sınırı 4 × 4 = 16 testtir."
  },
  {
    "id": 292,
    "chapter": 9,
    "topic": "When Combinatorial Testing Is NOT Primary Tool",
    "question": "For which testing problem is combinatorial (pairwise) testing NOT the primary tool?",
    "options": [
      "REST API endpoints accepting many independent query string or JSON body parameters.",
      "Multi-step sequential workflows and state machines where operation order matters.",
      "Complex configuration screens with numerous semi-independent dropdown settings.",
      "Web app compatibility across browsers, operating systems, locales, and UI themes."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 9 Slayt 26-27: Covering array her satırda tek bir andaki değer kümesine bakar ve işlem SIRASINI yok sayar! Sıralı akışlar ve durum makineleri için Week 6 state transition ve Week 7 stateful model-based testing gerekir."
  },
  {
    "id": 293,
    "chapter": 9,
    "topic": "The Oracle Problem in Combinatorial Testing",
    "question": "PICT outputs 180 rows for a pricing API. What crucial piece is missing, and how do teams solve it at scale?",
    "options": [
      "Expected outputs (the oracle); at scale, use Week 7 properties, a reference model, or crash/5xx checks.",
      "Half of the symmetric parameter pairs, which teams recover by executing the matrix twice.",
      "Valid UTF-8 JSON payloads, which teams build by piping PICT output through ZAP passive scan.",
      "Column headers in the generated table, which teams restore by adding the /o:3 CLI flag."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 9 Slayt 27: Covering array sana hangi girdileri koşacağını söyler ama doğru çıktının ne olduğunu söylemez (Oracle problemi!). 20 satır elle yazılabilir; yüzlerce satırda otomatik oracle (Week 7 property'leri, basit referans model veya en azından crash/500 yok kontrolü) gerekir."
  },
  {
    "id": 294,
    "chapter": 9,
    "topic": "Lockheed Martin & NIST Industry Evidence",
    "question": "What did Lockheed Martin and NIST report across eight 2-year pilot projects (Hagar et al., 2015)?",
    "options": [
      "Pairwise suites hit 100% mutation score and replaced all unit and integration tests.",
      "Practical adoption, ~20% lower testing cost, and 20%–50% higher test coverage.",
      "Only 6-way arrays proved practical, whereas 2-way suites detected zero field defects.",
      "Pilot teams dropped combinatorial testing after one month as modeling costs tripled."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 9 Slayt 28: Lockheed Martin & NIST'in 2 yıllık 8 pilot projesinde (Hagar et al., 2015) test maliyetinde ~%20 düşüş ve test kapsamasında %20–%50 artış raporlandı. Endüstride en yaygın kullanım alanı configuration testing'dir."
  },
  {
    "id": 295,
    "chapter": 9,
    "topic": "Interpreting Zero Failures in Pairwise Suite",
    "question": "Your 2-way (pairwise) suite passes with zero failures. What can you NOT conclude?",
    "options": [
      "That every modeled pair of parameter values executed at least once during the run.",
      "Absence of 3-way+ interaction bugs, omitted-value bugs, or sequence/state defects.",
      "That the combinatorial generator met its configured covering strength of t = 2.",
      "That every modeled parameter value appeared in at least one test case in the suite."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 9 Slayt 29 & Open Question 1: Pairwise'ın yeşil geçmesi sadece modele konulan değerlerin tüm 1-way ve 2-way kombinasyonlarının hata vermediğini gösterir; 3-way+ hatalar, modele hiç konmamış değerler ve sıra/state hataları hâlâ saklı olabilir!"
  },
  {
    "id": 296,
    "chapter": 9,
    "topic": "Combining Pairwise with Property-Based Testing",
    "question": "How do pairwise testing (Week 9) and property-based testing (Week 7) best complement each other?",
    "options": [
      "Pairwise systematically covers parameter pairs while Week 7 properties act as automated row oracles.",
      "Restrict Hypothesis generators to 1-way arrays so no two configuration parameters interact.",
      "Use pairwise strictly for pure math functions and PBT solely for browser/OS compatibility.",
      "Replace pairwise constraints with PBT shrinking so impossible configurations still execute."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 9 Slayt 27 & Open Question 4: Pairwise sistematik girdi çiftlerini üretir, Week 7 property'leri (invariant'lar) ise her satır için otomatik oracle olur! Ayrıca her kombinasyonun içindeki veri alanlarını PBT generator'larıyla zenginleştirebilirsin."
  },
  {
    "id": 297,
    "chapter": 9,
    "topic": "Who Writes Constraints & Risk of Wrong Constraints",
    "question": "What happens if a PICT/ACTS constraint is over-constrained, and who should review constraints?",
    "options": [
      "The system under test crashes at runtime; only DAST scanners should infer constraint rules.",
      "Valid combos get excluded (blind spots); testers and devs review rules against the spec.",
      "Faulty constraints have zero impact because PICT ignores constraint clauses during generation.",
      "Covering strength silently jumps from 2-way to 4-way; only backend devs should author rules."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 9 Slayt 30 Open Question 5: Constraint aşırı kısıtlayıcı (over-constrained) yazılırsa gerçekte geçerli olan kombinasyonlar yasaklanır ve oradaki bug'lar hiç test edilmez! Eksik (under-constrained) yazılırsa da imkânsız satırlar çıkar. Testçi ve geliştirici şartnameye göre birlikte review etmelidir."
  },
  {
    "id": 298,
    "chapter": 9,
    "topic": "Handling Continuous Inputs in Combinatorial Models",
    "question": "An order API takes continuous numeric inputs (`total_price`, `delivery_temp`). How do you model them?",
    "options": [
      "Exclude numeric inputs completely because covering arrays apply only to boolean checkboxes.",
      "Enumerate every floating-point value from 0 to 10,000 as an explicit parameter level.",
      "Collapse each range to its arithmetic mean so every numeric parameter has one fixed value.",
      "Discretize each range into equivalence class reps, boundary values, and ~ invalid values."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 9 Slayt 7 & Open Question 3: Sürekli değişkenler (fiyat, sıcaklık) doğrudan sonsuz değer alır; EP ile temsili bölümlere ayrılıp kritik BVA sınır değerleri (ve gerekiyorsa ~ invalid değerler) seçilerek modele konur."
  },
  {
    "id": 299,
    "chapter": 9,
    "topic": "PICT Constraint Syntax",
    "question": "In PICT, which constraint enforces that when `Security` is `'Armed Away'`, `Lighting` must be `'Off'`?",
    "options": [
      "ASSERT [Security] = \"Armed Away\" AND [Lighting] = ~Off;",
      "IF [Security] = \"Armed Away\" THEN [Lighting] = \"Off\";",
      "WHEN Security == Armed Away FORCE Lighting != On;",
      "{ Security, Lighting } @ 3; REQUIRE Lighting = Off;"
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 9 Slayt 20 & 31: PICT constraint sözdizimi köşeli parantezli parametre adlarıyla IF [Param] = \"Val\" THEN [Other] = \"Val\"; biçimindedir."
  },
  {
    "id": 300,
    "chapter": 9,
    "topic": "Group 1-10 Bistro Pairwise Application",
    "question": "Bistro API has `order_type` (3), `payment_method` (3), and `coupon` (2). What are total combos and 2-way lower bound?",
    "options": [
      "18 full combinations (3 × 3 × 2); pairwise lower bound is 9 tests (3 × 3).",
      "8 full combinations (3 + 3 + 2); pairwise lower bound is 6 tests (3 × 2).",
      "18 full combinations (3 × 3 × 2); pairwise lower bound is 6 tests (3 × 2).",
      "27 full combinations (3^3); pairwise lower bound is 9 tests (3 × 3)."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Group 1-10 R2 (allpairspy) & Week 9 Slayt 13: Toplam kombinasyon 3 × 3 × 2 = 18. En büyük iki parametre 3 ve 3 olduğundan pairwise alt sınırı 3 × 3 = 9 testtir!"
  },
  {
    "id": 301,
    "chapter": 9,
    "topic": "Generalization of NIST Studies Question",
    "question": "NIST's fault studies date from 1999–2004. How should you verify if similar t-way strengths hold for your app?",
    "options": [
      "Mandate 6-way covering arrays on every pull request regardless of CI time or cloud budget.",
      "Drop combinatorial testing entirely because cloud and browser stacks evolved after 2004.",
      "Audit your bug tracker and postmortems to measure how many parameters triggered past bugs.",
      "Assume 1-way suffices because modern microservice frameworks prevent multi-parameter faults."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 9 Slayt 28 Think: Eski verileri körü körüne genellemek yerine kendi projenin/kurumunun geçmiş hata raporlarını (bug tracker / postmortem) inceleyip kaç parametrenin hataları tetiklediğini ampirik olarak ölçmek en sağlıklı mühendislik yaklaşımıdır."
  },
  {
    "id": 302,
    "chapter": 10,
    "topic": "IBM Cost of a Data Breach 2026",
    "question": "Per IBM's 2026 report, what is the mean breach identify+contain time, and why does 200 days cost far more than 30?",
    "options": [
      "247 days (183 + 64); longer dwell time widens lateral movement, theft, cleanup, and fines.",
      "365 days (200 + 165); IBM found detection duration has no measurable effect on breach cost.",
      "64 days (32 + 32); healthcare consistently has the lowest average breach cost of all sectors.",
      "24 days (18 + 6); extended breaches mostly raise routine cloud hosting and electricity bills."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 10 Slayt 5 Think: IBM 2026 raporuna göre küresel ortalama maliyet $4.99M (sağlık en pahalı: $6.64M), ortalama tespit+durdurma 247 gün (183 + 64). Saldırgan içeride ne kadar uzun kalırsa o kadar çok sistem/veri ele geçirir, temizlik ve yasal cezalar katlanır."
  },
  {
    "id": 303,
    "chapter": 10,
    "topic": "Four Landmark Breaches Comparison",
    "question": "Among Equifax (2017), SolarWinds (2020), Log4Shell (2021), and MOVEit (2023), which ONE was an own-code bug?",
    "options": [
      "Only SolarWinds came from a custom unit-test gap; Equifax, Log4Shell, and MOVEit were hardware bugs.",
      "Only Equifax involved a custom application bug; SolarWinds, Log4Shell, and MOVEit used stolen backups.",
      "Only MOVEit (SQLi via SAST/DAST); Equifax/Log4Shell needed SCA, SolarWinds needed build integrity.",
      "All four breaches were custom-code SQL injection bugs that a single unauthenticated ZAP scan catches."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 6-7 Think: MOVEit (2023) şirketin kendi kodundaki SQLi açığıydı (SAST/DAST yakalardı). Equifax (Apache Struts) ve Log4Shell (Log4j) 3. parti kütüphane açıklarıydı (SCA + yama yönetimi). SolarWinds ise build pipeline'a enjekte edilen arka kapıydı (supply chain / build güvenliği)!"
  },
  {
    "id": 304,
    "chapter": 10,
    "topic": "Security Across SDLC - SAST vs SCA vs DAST",
    "question": "Which security testing technique inspects third-party dependencies at Build time and would flag Log4Shell?",
    "options": [
      "Manual exploratory UI testing focused on user workflows and layout consistency.",
      "SCA (Software Composition Analysis) checking dependencies against CVE databases.",
      "DAST (Dynamic Application Security Testing) probing the running web application.",
      "SAST (Static Application Security Testing) reading only custom business logic."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 10 Slayt 8: Design → Threat Modeling; Code → SAST (kendi kaynak kodunu çalıştırmadan okur); Build → SCA (3. parti kütüphaneleri CVE veritabanına karşı tarar — Log4Shell!); Test → DAST (çalışan uygulamaya dışarıdan saldırır — ZAP!); Release/Run → Pentest + Logging/Monitoring."
  },
  {
    "id": 305,
    "chapter": 10,
    "topic": "Threat Modeling Four Questions",
    "question": "What are the four classic questions that structure Threat Modeling?",
    "options": [
      "(1) Which browser? (2) What is p95 latency? (3) How many pods run? (4) What is the MTBF?",
      "(1) Who wrote it? (2) How many lines changed? (3) What is DREAD? (4) Is the CI build green?",
      "(1) What is the budget? (2) Which vendor is cheapest? (3) Is Docker up? (4) Are logs zipped?",
      "(1) What are we building? (2) What can go wrong? (3) What will we do? (4) Did we do well?"
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 10 Slayt 10: Threat Modeling 4 döngüsel sorudan oluşur: (1) Ne inşa ediyoruz? (DFD), (2) Ne ters gidebilir? (STRIDE), (3) Ne yapacağız? (Mitigation), (4) İyi iş çıkardık mı? (Doğrulama)."
  },
  {
    "id": 306,
    "chapter": 10,
    "topic": "STRIDE - Spoofing vs Elevation of Privilege",
    "question": "Which pair correctly maps STRIDE threats to the exact security property each breaks?",
    "options": [
      "Spoofing breaks Availability; Elevation of Privilege breaks Non-repudiation.",
      "Spoofing breaks Authentication; Elevation of Privilege breaks Authorization.",
      "Spoofing breaks Authorization; Elevation of Privilege breaks Authentication.",
      "Spoofing breaks Integrity; Elevation of Privilege breaks Confidentiality."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 10 Slayt 12: En çok karıştırılan ikili! Spoofing (kimlik taklidi — 'ben başkasının yerine geçtim') Authentication'ı kırar; Elevation of Privilege (yetki yükseltme — 'normal kullanıcı admin oldu') Authorization'ı kırar!"
  },
  {
    "id": 307,
    "chapter": 10,
    "topic": "STRIDE - Tampering, Repudiation, Info Disclosure, DoS",
    "question": "A user deletes the audit log and denies placing a 2,000 TL order, with no server proof. Which STRIDE threat is this?",
    "options": [
      "Information Disclosure, which breaks the Data Integrity property.",
      "Repudiation, which breaks the Non-repudiation security property.",
      "Tampering, which breaks the system Availability security property.",
      "Denial of Service, which breaks the Confidentiality property."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 10 Slayt 11-12: STRIDE tam tablosu — Spoofing→Authentication, Tampering→Integrity, Repudiation→Non-repudiation, Information Disclosure→Confidentiality, DoS→Availability, Elevation of Privilege→Authorization."
  },
  {
    "id": 308,
    "chapter": 10,
    "topic": "STRIDE - Information Disclosure Example",
    "question": "An HTTP 500 JSON error returns the raw SQL query, table names, and stack trace. Which STRIDE threat is violated?",
    "options": [
      "Elevation of Privilege (breaking Authorization).",
      "Information Disclosure (breaking Confidentiality).",
      "Repudiation (breaking Non-repudiation of actions).",
      "Denial of Service (breaking service Availability)."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 10 Slayt 11-12: Hata mesajlarında hassas veri/stack trace sızdırmak veya fişte tam kart numarası göstermek Information Disclosure (Confidentiality ihlali) örneğidir."
  },
  {
    "id": 309,
    "chapter": 10,
    "topic": "Trust Boundary Threat Analysis",
    "question": "An attacker sends a forged `payment_succeeded` webhook to Web Server posing as Payment Provider. Which boundary & threats?",
    "options": [
      "Browser <-> Payment Provider; Denial of Service (pool exhaustion) and Repudiation only.",
      "Developer <-> CI/CD repository; Repudiation (unsigned git commits) and Privilege Escalation.",
      "Web Server <-> Payment Provider; Spoofing (forged sender) and Tampering (fake payment status).",
      "Web Server <-> Database storage; Information Disclosure (leaked schema) and Availability."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 12 Think: Web Server ↔ Payment Provider güven sınırında imza/HMAC doğrulaması yoksa saldırgan kendini ödeme sağlayıcı gibi tanıtıp (Spoofing) sahte ödeme onayıyla sipariş durumunu bozabilir (Tampering)."
  },
  {
    "id": 310,
    "chapter": 10,
    "topic": "Why Microsoft Abandoned DREAD",
    "question": "Why did Microsoft abandon DREAD by 2008, and which factor sparked the most disagreement?",
    "options": [
      "DREAD's taxonomy could score Denial of Service outages only and omitted injection flaws.",
      "The unweighted average formula across five risk criteria proved mathematically inconsistent.",
      "Evaluators gave wildly different subjective scores to the same threat, especially Discoverability.",
      "Auditors banned DREAD risk matrices under European GDPR and Turkish TCK compliance rules."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 14: DREAD'in aritmetiği değil, içine girilen öznel (subjektif) puanlar sorundu! Farklı kişiler aynı açığa çok farklı puanlar verdi; özellikle Discoverability en çok tartışılan faktördü. Microsoft 2008'de DREAD'i bıraktı."
  },
  {
    "id": 311,
    "chapter": 10,
    "topic": "CVSS vs DREAD",
    "question": "How does CVSS (maintained by FIRST, currently v4.0) improve over DREAD?",
    "options": [
      "Replaces STRIDE threat modeling completely and eliminates DAST scans or pentesting.",
      "Computes a repeatable 0–10 score from defined technical metrics instead of 1–10 guesses.",
      "Automatically generates and deploys production hotfixes without engineering review.",
      "Guarantees identical business-risk impact for any two firms regardless of deployment."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 10 Slayt 14: CVSS (FIRST, güncel v4.0) tanımlı ve nesnel metriklerden 0–10 arası tekrarlanabilir puan üretir (ör. MOVEit SQLi = 9.8). Yine de tek bir skora körü körüne güvenilmemeli, iş bağlamı da dikkate alınmalıdır."
  },
  {
    "id": 312,
    "chapter": 10,
    "topic": "OWASP Top 10:2025 New Categories",
    "question": "Which two categories are NEW in OWASP Top 10:2025 (vs 2021), and where did SSRF move?",
    "options": [
      "A04 Crypto Failures and A07 Auth Failures are new; SSRF merged into A03.",
      "A02 Misconfiguration and A06 Insecure Design are new; SSRF was retired.",
      "A03 Supply Chain Failures and A10 Exceptional Conditions; SSRF merged into A01.",
      "A01 Broken Access Control and A05 Injection are new; SSRF moved to A10."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 16: OWASP Top 10:2025'te A03 (Software Supply Chain Failures — ör. SolarWinds/Log4Shell) ve A10 (Mishandling of Exceptional Conditions) YENİDİR! 2021'de ayrı olan SSRF artık A01 Broken Access Control altındadır; Injection ise A03'ten A05'e kaymıştır!"
  },
  {
    "id": 313,
    "chapter": 10,
    "topic": "OWASP Top 10:2025 Injection Numbering Shift",
    "question": "Old slides list SQL Injection as 'A03'. What is Injection's code in OWASP Top 10:2025?",
    "options": [
      "A05: Injection (A03 is now Software Supply Chain Failures).",
      "A10: Injection (shifted to the bottom of the 2025 ranking).",
      "A03: Injection (its numbering stayed unchanged from 2021).",
      "A01: Injection (replacing Broken Access Control at the top)."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 10 Slayt 16-17: Hoca Slayt 16'da özellikle uyarıyor: Injection 2021'de A03 idi ama 2025 listesinde A05'e taşındı (A03 artık Software Supply Chain Failures!)."
  },
  {
    "id": 314,
    "chapter": 10,
    "topic": "A06 Insecure Design Detection",
    "question": "Why can NO scanner like ZAP reliably find A06: Insecure Design, and what Week 10 activity CAN?",
    "options": [
      "Dynamic scanners cannot decrypt TLS traffic, whereas build-phase SCA flags insecure design.",
      "Insecure design is hardware exhaustion uncovered only by a 24-hour production soak test.",
      "Missing architectural controls, not payload patterns; Threat Modeling catches it.",
      "A06 applies strictly to native Swift mobile apps, while ZAP inspects only compiled Java."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 30 Think: A06 Insecure Design kodlama hatası değil mimari/tasarım eksikliğidir (ör. rate limit hiç tasarlanmamış, güvenlik sorusuyla şifre sıfırlama). Otomatik tarayıcı iş tasarımını bilmediği için bunu bulamaz; tasarım aşamasındaki Threat Modeling yakalar!"
  },
  {
    "id": 315,
    "chapter": 10,
    "topic": "SQL Injection Root Cause & Parameterized Queries",
    "question": "Why do parameterized queries stop SQLi while stripping single quotes (') from input fails?",
    "options": [
      "They encrypt database tables with AES-256 at rest, while quote stripping works only in PostgreSQL.",
      "They separate SQL code from data; stripping quotes misses numeric SQLi (id=1 OR 1=1) and breaks O'Brien.",
      "Quote stripping blocks all SQLi vectors, whereas prepared statements mainly speed up ORDER BY sorts.",
      "Parameterized queries run inside the browser DOM to sanitize forms before requests hit the server."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 10 Slayt 18 & Open Question 2: Parameterized query komut (SQL şablonu) ile veriyi (değer) veritabanına ayrı iletir; girdi asla komut olarak ayrıştırılmaz. Tırnak silmek sayısal enjeksiyonlarda (WHERE id = 1 OR 1=1) işe yaramaz, encoding ile atlatılır ve O'Brien gibi geçerli girdileri bozar."
  },
  {
    "id": 316,
    "chapter": 10,
    "topic": "SQL Injection with AND Password Precedence",
    "question": "In `WHERE username='<in>' AND password='<pwd>'`, why does `' OR '1'='1` alone fail, and what else is needed?",
    "options": [
      "Relational databases automatically reject login predicates containing tautologies like `1`.",
      "Standard SQL forbids mixing OR and AND in one WHERE clause without nested subqueries.",
      "AND binds tighter than OR (password check stays active); a SQL comment (`--`) must drop it.",
      "The attacker must also embed the database host IP and schema name inside the username field."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 18 Think & Slayt 26 Juice Shop Lab #2: SQL'de AND önceliği OR'dan yüksektir! ' OR '1'='1 tek başına AND password = 'x' kısmını devre dışı bırakmaz. Saldırganın sorgunun geri kalanını yorum satırı yapıp yok etmek için '--' (ör. admin'-- veya ' OR 1=1--) eklemesi gerekir."
  },
  {
    "id": 317,
    "chapter": 10,
    "topic": "IDOR (Broken Access Control) Proper Fix",
    "question": "A logged-in user reads another user's profile by changing `GET /api/user/123` to `124` (IDOR). What truly fixes it?",
    "options": [
      "Replace sequential IDs with Base64 tokens while omitting any server-side ownership check.",
      "Move the user ID from the URL path into a POST JSON body so ZAP passive scan stops alerting.",
      "Verify server-side that the logged-in user is authorized for resource 124 before returning.",
      "Store the user ID in a hidden HTML input so casual users cannot edit it in the address bar."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 17-18: ID'yi gizlemek, body'ye taşımak veya zor tahmin edilir yapmak IDOR'u ÇÖZMEZ (security through obscurity)! Tek gerçek çözüm sunucu tarafında (server-side) oturum açmış kullanıcının o kaynağa erişim yetkisini doğrulamaktır."
  },
  {
    "id": 318,
    "chapter": 10,
    "topic": "ZAP Governance & Identity (2026)",
    "question": "Which statement accurately describes ZAP (Zed Attack Proxy) as of 2026?",
    "options": [
      "Commercial closed-source SAST analyzer maintained exclusively inside Microsoft Azure DevOps.",
      "Enterprise SCA proxy that halts Maven and Gradle builds whenever Log4j is absent from POMs.",
      "Apache 2.0 open-source DAST tool; left OWASP in Aug 2023 and joined Checkmarx in Sep 2024.",
      "Open-source Python unit-testing framework built by OWASP to replace pytest in CI pipelines."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 20: ZAP açık kaynak (Apache 2.0) bir DAST aracıdır. Ağustos 2023'te OWASP'tan ayrıldı; Eylül 2024'ten beri çekirdek ekibi Checkmarx bünyesinde ('ZAP by Checkmarx', sürüm 2.17.0, Java 17+)."
  },
  {
    "id": 319,
    "chapter": 10,
    "topic": "Evaluating a Tool After Ownership Change",
    "question": "An open-source security tool in your CI changes sponsor and branding. What should your team verify first?",
    "options": [
      "Ignore the governance shift completely as long as the Docker registry URL and tag stay intact.",
      "Remove the scanner immediately because sponsor transfers automatically revoke Apache 2.0 rights.",
      "Licence stability, new telemetry/data sharing, active security patches, and vendor lock-in.",
      "Replace all automated CI scans permanently with manual DREAD scoring spreadsheets per release."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 20 Think: Bir araç sahip değiştirdiğinde lisans (hâlâ Apache 2.0 mı?), gizli telemetri/veri gönderimi, aktif bakım/güvenlik yamaları ve vendor lock-in riski kontrol edilmelidir."
  },
  {
    "id": 320,
    "chapter": 10,
    "topic": "ZAP Capabilities & SARIF",
    "question": "Which set of capabilities does ZAP provide for security testing and CI integration?",
    "options": [
      "IPOG covering-array generation, Java bytecode mutation scoring, and TLA+ state-trace analysis.",
      "Zero-downtime schema migrations, Kubernetes pod scheduling, and canary production load balancing.",
      "Intercepting proxy, traditional/AJAX spiders, passive/active scans, YAML automation, HTML/JSON/SARIF.",
      "Formal theorem proving, abstract interpretation, OS kernel debugging, and hardware thermal stress."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 21: ZAP intercepting proxy, Spider + AJAX Spider, Passive/Active scan, Docker/GitHub Actions + Automation Framework YAML ve HTML/JSON/XML/Markdown/SARIF rapor çıktıları sunar."
  },
  {
    "id": 321,
    "chapter": 10,
    "topic": "Passive Scan Permission Trap",
    "question": "A dev claims ZAP passive scan sends no payloads, so spidering a competitor needs no consent. Why is this wrong?",
    "options": [
      "Running passive mode requires installing an instrumentation agent directly on the target database.",
      "ZAP passive mode supports only unencrypted localhost traffic and fails with TLS errors on HTTPS.",
      "ZAP silently switches into active SQL injection mode whenever its spider sees an HTML login form.",
      "Spidering still sends traffic and clicks every link (even 'delete'), and unauthorized scanning is illegal."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 10 Slayt 22-23: Kritik nüans! Pasif tarayıcı ekstra saldırı payload'ı yollamaz AMA onu besleyen spider sitedeki her linke (hatta 'delete' linklerine bile!) tıklar. Dolayısıyla pasif tarama bile kesinlikle yazılı izin gerektirir!"
  },
  {
    "id": 322,
    "chapter": 10,
    "topic": "Active Scan Coverage Dependency",
    "question": "Why might ZAP's active scanner miss a critical SQLi on an admin-only endpoint `/api/admin/export`?",
    "options": [
      "Active scanners check missing HTTP security headers only and never inject SQL test payloads.",
      "SQL injection cannot be tested dynamically over HTTP and requires formal TLA+ model checking.",
      "Active scanners only probe URLs and parameters found via spidering or authenticated browsing.",
      "ZAP's default policy excludes any path containing `admin` to prevent false-positive alerts."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 23: Active scanner yalnızca spider'ın veya senin gezinerek keşfettiği sayfa/parametrelere saldırır; hiç görmediği (ör. oturum açılmadığı için ulaşılamayan) bir endpoint'i asla tarayamaz!"
  },
  {
    "id": 323,
    "chapter": 10,
    "topic": "What Automated Scanners Miss",
    "question": "Why do DAST scanners like ZAP rarely catch IDOR or business-logic bugs like paying a negative amount?",
    "options": [
      "IDOR and negative-amount bugs occur strictly in static HTML templates without backend handlers.",
      "DAST tools are legally prohibited from sending negative numbers inside JSON API request bodies.",
      "ZAP's active engine analyzes only client-side CSS and HTML forms while skipping REST JSON APIs.",
      "Scanners match technical patterns and lack knowledge of domain rules or per-user permissions."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 10 Slayt 23 & Open Question 3: Tarayıcılar sadece bilinen teknik kalıpları (pattern) arar; hangi kullanıcının hangi veriye yetkili olduğunu (IDOR / Elevation of Privilege) veya iş kurallarını (negatif ödeme) bilemez — bunlar insan testçi / threat modeling ister!"
  },
  {
    "id": 324,
    "chapter": 10,
    "topic": "Interpreting Zero High-Risk ZAP Alerts",
    "question": "A ZAP scan finishes with zero High-Risk alerts. What can and can you NOT conclude?",
    "options": [
      "The app has zero Medium/Low alerts and no SQL injection flaws in any authenticated or hidden route.",
      "The application demonstrably complies with all ten risk categories in the OWASP Top 10:2025 baseline.",
      "No high-risk hits on reached URLs—NOT full security; unseen paths, IDOR, logic, design, SCA stay.",
      "Engineering can safely skip manual pentesting, code review, and STRIDE threat modeling this release."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 28 Open Question 1: Sıfır high-risk alert uygulamanın güvenli olduğu anlamına GELMEZ! Keşfedilmeyen endpoint'ler, IDOR/yetki hataları, iş mantığı açıkları, A06 Insecure Design ve A03 Supply Chain (SCA) tarayıcının kör noktalarıdır."
  },
  {
    "id": 325,
    "chapter": 10,
    "topic": "STRIDE Categories Missed by Scanners",
    "question": "Which STRIDE categories does an automated DAST scanner like ZAP most rarely detect?",
    "options": [
      "Information Disclosure from missing HTTP security headers and weak TLS cipher suites.",
      "Tampering via reflected cross-site scripting (XSS) on public unauthenticated forms.",
      "Information Disclosure via error-based SQL injection on public query-string fields.",
      "Repudiation (hidden audit logs) and Elevation of Privilege (unknown role/auth rules)."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 10 Slayt 28 Open Question 3: Otomatik DAST tarayıcısı dışarıdan baktığı için içeride audit log tutulup tutulmadığını (Repudiation) ve hangi rolün hangi kaynağa yetkili olduğunu (Elevation of Privilege / IDOR) bilemez."
  },
  {
    "id": 326,
    "chapter": 10,
    "topic": "Professional Security Report Contents",
    "question": "What essential elements turn a raw ZAP alert into an actionable professional security report?",
    "options": [
      "Risk summary, description/impact, affected URL + payload evidence, fixes, CWE links, and re-test.",
      "An unfiltered dump of production env vars, raw database credentials, and unredacted passwords.",
      "One homepage screenshot plus a single DREAD score, omitting affected URLs and remediation steps.",
      "A table of HTTP 200/404/500 counts omitting vulnerable routes, proof-of-concept payloads, and fixes."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 10 Slayt 24 & 27: İyi güvenlik raporu: Risk dağılımlı Executive Summary, Açıklama & Etki, Etkilenen URL & Kanıt (payload), Çözüm Önerisi, CWE referansları — ve düzeltme sonrası mutlaka re-test!"
  },
  {
    "id": 327,
    "chapter": 10,
    "topic": "Legal Context - Turkish Penal Code (TCK)",
    "question": "Under Turkish law cited in Week 10, which articles criminalize unauthorized security testing?",
    "options": [
      "DO-178C (Airborne Software) and DO-333 (Formal Methods Avionics Certification).",
      "ISO/IEC 25010 (Software Quality Model) and IEC 60050-192 (Dependability Terms).",
      "TCK Article 101 (Commercial Contracts) and TCK Article 102 (Tax Compliance).",
      "TCK Article 243 (Unauthorized Access) and TCK Article 244 (System Disruption)."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 10 Slayt 25: İzinsiz güvenlik testi SUÇTUR! Türkiye'de TCK Madde 243 (Bilişim sistemine girme) ve TCK Madde 244 (Sistemi engelleme/bozma); ABD'de CFAA (Computer Fraud and Abuse Act) kapsamındadır."
  },
  {
    "id": 328,
    "chapter": 10,
    "topic": "Scanning a Supplier's Website Ethics",
    "question": "Your manager asks for a quick ZAP scan of a supplier's public site. What must you obtain FIRST?",
    "options": [
      "Only an archived copy of the supplier's privacy policy and TLS certificate showing HTTPS.",
      "No written consent is needed if you limit ZAP to spidering and passive scan in work hours.",
      "Written consent from an authorized supplier rep plus scope (URLs, modes, timing, contacts).",
      "Verbal approval from your own engineering manager is legally sufficient for active partners."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 25 & Open Question 5: Hedef sistem tedarikçiye aittir — kendi yöneticinin izni yasal olarak YETMEZ! Tedarikçinin yetkili temsilcisinden açık yazılı izin ve kapsam (scope) belgesi olmadan tarama yapmak TCK 243/244 kapsamında suçtur."
  },
  {
    "id": 329,
    "chapter": 10,
    "topic": "DOM XSS in Juice Shop Lab",
    "question": "In Juice Shop DOM XSS, `<script>alert(1)</script>` fails in search. Why, and what payload works?",
    "options": [
      "HTML5 skips `<script>` via innerHTML; `<iframe src=\"javascript:alert('xss')\">` or `<img onerror=...>` works.",
      "DOM XSS in SPAs triggers only when an attacker sends HTTP DELETE with an expired JWT token.",
      "Modern browsers disable JavaScript automatically whenever ZAP runs as a local HTTP proxy.",
      "Juice Shop compiles every frontend search string through parameterized SQL before DOM rendering."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 10 Slayt 26 Juice Shop Lab #3: HTML5 standardı gereği innerHTML ile DOM'a sonradan gömülen <script> etiketleri çalıştırılmaz; bunun yerine <iframe src=\"javascript:alert('xss')\"> veya <img src=x onerror=...> gibi payload'lar çalışır!"
  },
  {
    "id": 330,
    "chapter": 10,
    "topic": "A10:2025 Mishandling of Exceptional Conditions",
    "question": "Which earlier-week techniques best target OWASP A10:2025 (Mishandling of Exceptional Conditions)?",
    "options": [
      "BVA, invalid partitions, error guessing, PBT edges, pairwise ~ invalid inputs, and chaos testing.",
      "Happy-path smoke testing using valid authenticated users and pre-seeded staging database fixtures only.",
      "Benchmarking mean HTTP response latency under a steady closed-model workload with zero injected errors.",
      "Automated UI accessibility checks verifying CSS color contrast across three desktop screen resolutions."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 10 Slayt 28 Open Question 4: A10 istisna/hata durumlarının kötü yönetimini (fail-open, stack trace sızdırma, çökme) kapsar; bunu en iyi BVA, invalid EP, error guessing, PBT edge case'leri, pairwise ~ invalid değerleri ve fault injection/chaos testleri yakalar!"
  },
  {
    "id": 331,
    "chapter": 10,
    "topic": "Passive Scan Findings Examples",
    "question": "Which set of issues can a ZAP Passive Scan detect simply by observing normal HTTP traffic?",
    "options": [
      "Blind time-based SQL injection hidden inside an unvisited administrative reporting endpoint.",
      "A multi-region race condition inside an asynchronous distributed DynamoDB DNS replication flow.",
      "Vertical privilege escalation letting a customer delete another user's order via an IDOR route.",
      "Missing headers (CSP, HSTS, X-Frame-Options), weak cookies (HttpOnly/Secure), HTML comments."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 10 Slayt 22: Passive Scan trafiği değiştirmeden dinlediği için eksik güvenlik header'ları, güvensiz cookie bayrakları ve HTML yorumlarındaki hassas bilgiler gibi düşük asılı meyveleri yakalar; SQLi/XSS için Active Scan, IDOR için insan testçi gerekir."
  },
  {
    "id": 332,
    "chapter": 10,
    "topic": "OWASP Top 10:2025 Supply Chain Mapping",
    "question": "Which Part 1 breaches map directly to OWASP Top 10:2025 A03: Software Supply Chain Failures?",
    "options": [
      "Netflix DVD DB corruption (2008, single-DC outage) and MOVEit (2023, own-code SQL injection).",
      "Ariane 5 Flight 501 (1996, integer overflow) and Intel Pentium FDIV (1994, lookup-table flaw).",
      "SolarWinds (2020, poisoned build pipeline) and Log4Shell (2021, vulnerable library).",
      "None of the Part 1 incidents, because A03 covers physical theft of datacenter server hardware."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 10 Slayt 16 Think: A03 Software Supply Chain Failures hem build/dağıtım hattı saldırılarını (SolarWinds) hem de 3. parti bağımlılık açıklarını (Log4Shell, Equifax/Struts) doğrudan kapsar."
  },
  {
    "id": 333,
    "chapter": 10,
    "topic": "OWASP Top 10 Purpose",
    "question": "How should a test engineering team use the OWASP Top 10:2025 in a real project?",
    "options": [
      "As a direct replacement for unit tests, performance benchmarks, and peer code reviews.",
      "As an awareness baseline alongside threat modeling, SAST, SCA, DAST, and manual tests.",
      "Strictly during post-incident breach forensics after customer data has been exfiltrated.",
      "As a binding legal certification proving zero defects once all ten items are checked off."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 10 Slayt 16 & 27: OWASP Top 10 bir farkındalık dokümanı ve kontrol listesidir; tek başına tam güvenlik planı değildir — threat modeling, SAST, SCA, DAST ve manuel testle birlikte kullanılmalıdır."
  },
  {
    "id": 334,
    "chapter": 10,
    "topic": "Group 1-10 Security Testing Practice",
    "question": "In a Bistro microservice, R1 runs ZAP baseline scan and R2 writes a STRIDE model. Why are BOTH needed?",
    "options": [
      "Both tools emit the exact same HTTP alerts, so pairing them only creates duplicate audit documentation.",
      "ZAP checks Python syntax and types statically, while STRIDE benchmarks peak HTTP throughput under load.",
      "STRIDE replaces parameterized SQL statements, while ZAP verifies Docker layer caching and build speed.",
      "ZAP checks live HTTP for config/pattern flaws; STRIDE finds design/auth risks (IDOR, webhooks, logs)."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 10 Slayt 8, 23, 27 & Group 1-10 R1+R2 bağlantısı: ZAP çalışan servisin HTTP yanıtlarında header/config/desen tarar; STRIDE threat model ise tasarım seviyesinde yetki (IDOR), sahte webhook (Spoofing), eksik log (Repudiation) gibi otomatik tarayıcının göremediği riskleri çıkarır."
  },
  {
    "id": 335,
    "chapter": 11,
    "topic": "CrowdStrike July 2024 Outage",
    "question": "What caused the July 2024 CrowdStrike outage (~8.5M devices, ~$5.4B), and how would staged rollout help?",
    "options": [
      "A BGP route hijack broke Microsoft update servers; canary rollout isolates enterprise DNS caches.",
      "A validator missed a 20-vs-21 input mismatch pushed fleet-wide; canary rollout caps blast radius.",
      "Kernel heap exhaustion followed a Windows patch; staged rollout throttles driver startup per CPU core.",
      "An unpatched SQL injection altered Channel File 291; staged rollout blocks unsigned edge payloads."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 5-6 Think: Validator beklenen 21 girdi ile gelen 20 girdi arasındaki uyumsuzluğu kaçırdı ve güncelleme tüm makinelere aynı anda basıldı. Validation test dosyayı hiç yayınlatmazdı; staged rollout (canary) ise hatayı ilk küçük grupta yakalayıp blast radius'u sınırlardı!"
  },
  {
    "id": 336,
    "chapter": 11,
    "topic": "Distributed Failure of Working Parts",
    "question": "Every service passes all unit tests, yet customers still get charged twice. How can working parts fail together?",
    "options": [
      "Unit tests stub TCP sockets, so nginx silently duplicates non-idempotent POST requests across pools.",
      "Async event loops reorder JSON buffers across services, splitting one payload into two checkouts.",
      "A delayed reply arrives after timeout triggers a retry, so both requests process the order twice.",
      "Passing local unit tests disables database primary-key constraints during optimized production builds."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 11 Slayt 7: Dağıtık sistemde gecikmiş bir cevap timeout sonrası retry tetikler; her iki servis de kendi tasarımına göre doğru çalışırken aynı sipariş iki kez işlenir! Çözüm: benzersiz request_id / Idempotency-Key ve her iki tarafta kayıt tutmak."
  },
  {
    "id": 337,
    "chapter": 11,
    "topic": "Distinguishing Delayed Response vs Lost Request",
    "question": "After a client payment timeout, what distinguishes a delayed response from a request that never arrived?",
    "options": [
      "Comparing the client's ephemeral socket port and CPU snapshot against server peak memory logs.",
      "Checking browser HTTP status history alongside the gateway's ten-second requests-per-second count.",
      "Logging a unique Idempotency-Key/request_id with timestamps on both client and server sides.",
      "Recording both container Git commit SHAs and TLS handshake times so proxies cancel duplicates."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 11 Slayt 7 Think (& Group 1-10 payment_client.py!): Benzersiz request_id / Idempotency-Key + timestamp iki tarafta kaydedilir; sunucu aynı anahtarla gelen retry'ın daha önce işlendiğini görüp çifte tahsilatı engeller."
  },
  {
    "id": 338,
    "chapter": 11,
    "topic": "Chaos Engineering Four Steps",
    "question": "What is the correct four-step scientific workflow of a Chaos Engineering experiment?",
    "options": [
      "Silence paging alerts, terminate a production region at peak load, log tickets, restart nodes.",
      "Run a passive ZAP scan on staging, prune PICT tuples, auto-promote builds, archive all timeouts.",
      "Define user-visible steady state, hypothesize it holds, inject realistic faults, compare groups.",
      "Write a TLA+ invariant, generate Hypothesis traces, shrink counterexamples, score risks by DREAD."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 11 Slayt 9-10: Chaos Engineering rastgele sunucu kapatmak değildir; bilimsel deneydir: (1) Steady state tanımla (kullanıcının gördüğü metrikler), (2) Hipotez kur, (3) Gerçekçi hata enjekte et, (4) Kontrol ve deney grubunu kıyaslayıp hipotezi çürütmeye çalış."
  },
  {
    "id": 339,
    "chapter": 11,
    "topic": "Steady State Metric Trap (Mean vs Tail)",
    "question": "A chaos test tracks only 'mean checkout time' and passes because the mean stays flat. What is missed?",
    "options": [
      "Fast HTTP 500 errors lower mean latency, while p95/p99 stay flat whenever throughput is constant.",
      "Mean latency systematically inflates tail delays during partial outages, triggering premature aborts.",
      "Checkout time is an internal counter; steady state should track CPU heat, disk IOPS, and threads.",
      "A slice of users may hit severe delays or timeouts while fast calls hide it — p95/p99 and errors are needed."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 11 Slayt 10 Think: Ortalama (mean) kuyruk gecikmelerini ve belirli bir kesimin yaşadığı timeout'ları gizler! Steady state mutlaka p95/p99 ve hata oranı gibi kullanıcı deneyimini yansıtan metriklerle tanımlanmalıdır."
  },
  {
    "id": 340,
    "chapter": 11,
    "topic": "Minimizing Blast Radius",
    "question": "What is a chaos experiment's 'blast radius', and in what order should production scope expand?",
    "options": [
      "Potential impact scope; test in staging first, then grow container -> pod -> service -> AZ -> region.",
      "Latency gap across data centers; start at the full Region tier first to surface failover limits early.",
      "Share of CI tests broken by fault injection; expand to E2E only after zero surviving mutation cases.",
      "CPU and RAM quota reserved for chaos sidecars; scale linearly once load tests hit 100% cluster load."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 11 Slayt 11-12: Blast radius olası etki alanıdır ('bir şey öğretecek kadar büyük, ama daha büyük değil'). Önce staging'de, prod'da ise Container → Instance/Pod → Service → AZ → Region sırasıyla kontrollü büyütülür."
  },
  {
    "id": 341,
    "chapter": 11,
    "topic": "Stop Condition vs Circuit Breaker",
    "question": "In Week 11, what distinguishes a chaos experiment's 'stop condition' from a 'circuit breaker'?",
    "options": [
      "A stop condition aborts the chaos experiment on limit breach; a circuit breaker lives in app code.",
      "A stop condition is a cloud rack power guard; a circuit breaker is a manual on-call rollback sheet.",
      "They are identical; 'stop condition' is simply Netflix's internal name for a Spinnaker HTTP breaker.",
      "A stop condition bounds TLA+ state search; a circuit breaker cancels queued GitHub Actions deploys."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 11 Slayt 12'nin kritik düzeltmesi: Stop condition (durdurma koşulu) chaos DENEYİNE aittir (limit aşılırsa deneyi kesip replica'yı geri getirir). Circuit breaker ise UYGULAMANIN KENDİ İÇİNDEKİ bir dayanıklılık tasarım desenidir!"
  },
  {
    "id": 342,
    "chapter": 11,
    "topic": "Stopping One Replica at Lunchtime (Peak Load)",
    "question": "Stopping one of two replicas worked at 03:00 AM, but stopping it at lunchtime causes an outage. Why?",
    "options": [
      "Proxies tighten health-check intervals in daytime, marking both replicas down under normal load.",
      "At peak load, one replica cannot absorb doubled traffic, triggering queues, timeouts, and retry storms.",
      "Database pools flush query plans during peak restarts, serializing all traffic behind schema locks.",
      "Docker bridges halve virtual NIC speed above 50% host CPU, dropping connections to the live node."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 12 Think & Open Question 1: Sakin saatte tek replica yükü taşır; ama pik saatte (öğle yoğunluğunda) tüm trafiğin tek replica'ya binmesi kapasiteyi aşar, kuyruklar şişer, timeout ve retry storm ile servis tamamen çöker!"
  },
  {
    "id": 343,
    "chapter": 11,
    "topic": "Netflix Simian Army & Security Monkey Distinction",
    "question": "In Netflix's Simian Army, which tool checks rather than injects faults, and what do Gorilla and Kong simulate?",
    "options": [
      "Latency Monkey passively checks logs; Chaos Gorilla kills one container and Chaos Kong one HTTP thread.",
      "Chaos Monkey 2.0 checks compliance in Spinnaker; Security Monkey injects SQL and Gorilla reboots EC2.",
      "Security Monkey checks configs; Chaos Gorilla simulates an AZ loss and Chaos Kong an AWS Region loss.",
      "Conformity Monkey partitions pods; Chaos Gorilla triggers DNS misses and Chaos Kong throttles host CPU."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 11 Slayt 13-14: Chaos Monkey (instance), Latency Monkey (gecikme), Chaos Gorilla (Availability Zone), Chaos Kong (AWS Region). Security Monkey ise hata enjektörü DEĞİL, güvenlik kontrol aracıdır (checking tool)!"
  },
  {
    "id": 344,
    "chapter": 11,
    "topic": "Region-Loss Exercise vs Single-Instance Loss",
    "question": "What weaknesses can a full Region-loss drill (Chaos Kong) expose that stopping one instance misses?",
    "options": [
      "Python startup syntax errors, stale pip CI caches, and missing type hints in local unit tests.",
      "Slow JVM heap leaks in 5-minute load bursts and unclosed file descriptors in local log folders.",
      "Whether local nginx reloads its upstream pool after stopping one container on a dev laptop.",
      "Regional SPOFs, cross-region replication lag, DNS failover, peer capacity, and hardcoded regions."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 11 Slayt 14 Think: Tek instance kapatmak sadece yerel load balancer failover'ını test eder; Region kaybı ise bölgesel SPOF'ları, cross-region replikasyon/DNS failover gecikmesini, diğer bölgenin kapasitesini ve hardcoded region bağımlılıklarını ortaya çıkarır."
  },
  {
    "id": 345,
    "chapter": 11,
    "topic": "GameDays, Google DiRT, and Runbook Placement",
    "question": "What is a GameDay / Google DiRT, and what fails if the only runbook copy lives on the downed service?",
    "options": [
      "A rack power-redundancy drill; Google DiRT excludes on-call staff so humans do not skew MTTR.",
      "A quarterly onboarding tabletop; disaster runbooks are read only in post-incident retrospectives.",
      "An automated CI restart benchmark without humans; co-locating the runbook cuts lookup latency.",
      "A planned drill of systems and team ('Hope is not a strategy'); responders lose recovery access."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 11 Slayt 15 Think: GameDay (Jesse Robbins, Amazon) ve Google DiRT (2006, Kripa Krishnan) insan + süreç + sistemin birlikte provasıdır ('Hope is not a strategy'). Runbook'un tek kopyası çöken servisteyse kesintide ona da erişemezsin — bağımsız/offline kopya şarttır!"
  },
  {
    "id": 346,
    "chapter": 11,
    "topic": "Improving Availability via Faster MTTR",
    "question": "Given A = MTTF / (MTTF + MTTR), what happens to availability if MTTF stays fixed while MTTR shrinks?",
    "options": [
      "Availability rises because the denominator (MTTF + MTTR) shrinks while MTTF stays constant.",
      "Availability drops slightly because faster automated restarts raise cumulative failure counts.",
      "Availability stays undefined unless MTTR reaches zero or MTTF grows proportionally with speed.",
      "Availability stays unchanged because steady-state uptime depends only on failure rate (MTTF)."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 11 Slayt 17 Think: Paydadaki MTTR küçüldükçe MTTF / (MTTF + MTTR) oranı büyür! Bu yüzden modern SRE'de arızayı sıfırlamaya çalışmak yerine MTTR'yi hızlandırmak (monitoring, otomatik rollback, runbook) çok yüksek getiri sağlar."
  },
  {
    "id": 347,
    "chapter": 11,
    "topic": "DORA Failed Deployment Recovery Time vs Service MTTR",
    "question": "An external DNS outage lasts 45 minutes during a week with NO deployments. Which metric counts it?",
    "options": [
      "DORA's failed deployment recovery time and rework rate, while service MTTR ignores DNS.",
      "Service-wide MTTR (time-to-restore), NOT DORA's failed deployment recovery time.",
      "Only DORA's deployment frequency and lead time, since DNS downtime pauses CI/CD pipelines.",
      "Neither metric, because standard availability formulas exclude third-party vendor outages."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 19 Think: DORA'nın failed deployment recovery time metriği yalnızca hatalı bir deployment sonrası toparlanmayı ölçer! Deployment yapılmadan yaşanan DNS/donanım kesintisi servis geneli MTTR / time-to-restore içine girer, DORA deployment metriğine girmez."
  },
  {
    "id": 348,
    "chapter": 11,
    "topic": "Same Availability, Different User Experience",
    "question": "Two services both hit 99.99% annual availability (~52.6 min downtime). How can user experience still differ?",
    "options": [
      "One may fail 52 minutes during Friday peak vs brief 04:00 AM blips, or return 200 OK with painful tail lag.",
      "Only when one team computes uptime over a 360-day fiscal year while the other uses a 365-day calendar.",
      "Only if one service runs on a JVM with GC pauses while the other runs native C++ with identical uptime.",
      "It cannot differ: 99.99% availability weights every downtime minute equally regardless of traffic load."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 11 Slayt 19 & Open Question 3: Aynı %99.99 bütçesi 1 uzun pik-saat kesintisi veya 52 kısa gece kesintisi olarak harcanabilir; ayrıca ayakta görünüp çok yavaş yanıt veren servisin deneyimi de çok farklıdır."
  },
  {
    "id": 349,
    "chapter": 11,
    "topic": "Choosing the Right Chaos Tool",
    "question": "Which statement accurately describes the modern chaos engineering tools (2025) from Week 11?",
    "options": [
      "LitmusChaos is a Microsoft prover; Gremlin is bare-metal only; Chaos Monkey 2.0 drives Azure zones.",
      "AWS FIS replaces Docker Compose locally; Azure Chaos Studio needs Spinnaker; Chaos Mesh is a firewall.",
      "Chaos Monkey 2.0 runs on K8s without Spinnaker; Litmus targets EC2; AWS FIS and Gremlin are CNCF OSS.",
      "Chaos Monkey 2.0 needs Spinnaker; Litmus/Chaos Mesh are K8s CNCF; AWS FIS/Azure native; Gremlin SaaS."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 11 Slayt 20-21: Chaos Monkey 2.0 sadece Spinnaker ile çalışır! LitmusChaos & Chaos Mesh → CNCF Kubernetes; AWS FIS (2021) → AWS; Azure Chaos Studio → Azure; Gremlin → ticari SaaS. Basit replica testi için lokal docker compose stop bile yeter."
  },
  {
    "id": 350,
    "chapter": 11,
    "topic": "Honeycomb 'Destroy on Friday' Case Study Nuance",
    "question": "What subtle gap did Honeycomb's 2024 AWS FIS AZ drill find on Shepherd, and what graphic advice is corrected?",
    "options": [
      "Shepherd lost telemetry for 14 hours on DNS caching; AWS FIS was replaced by manual shutdown scripts.",
      "A PrivateLink client still hit failed-AZ LB nodes; start in a quieter window with responders, not peak.",
      "The drill found zero issues across all paths, proving Friday peak drills beat off-peak on-call tests.",
      "All three AZs failed via shared route tables; skip staging so production traffic reveals cross-AZ bugs."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 22-23: Görsel 'zero customer impact' ve 'peak traffic' dese de Slayt 23 düzeltiyor: PrivateLink müşterisi çöken AZ'deki load balancer node'larına hâlâ erişebiliyordu (gerçek zayıflık bulundu!) ve deneylere sakin saatte, müdahale ekibi hazırken başlanmalıdır."
  },
  {
    "id": 351,
    "chapter": 11,
    "topic": "Independent Signal When Monitoring Fails",
    "question": "If internal monitoring fails during a chaos test, what independent signal detects customer impact?",
    "options": [
      "External synthetic probes from independent regions, plus support ticket spikes or external status feeds.",
      "Polling localhost health endpoints inside the degraded container so network hops never skew latency.",
      "Treating a lack of red alerts on internal Grafana dashboards as proof that failover protected users.",
      "Checking next quarter's DORA report to see whether deployment frequency dipped during that test week."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 11 Slayt 23 Think & Open Question 2: İç monitoring körleşirse bağımsız altyapıdan koşan dış sentetik problar (external synthetic monitoring), müşteri destek/ticket sıçraması veya harici durum kontrolleri gerekir — zaten monitoring körleşmesi tek başına deneyi durdurma (stop condition) sebebidir!"
  },
  {
    "id": 352,
    "chapter": 11,
    "topic": "When to Stop a Chaos Experiment Even If Requests Succeed",
    "question": "During a chaos test, most requests still return HTTP 200 OK. When must you STILL abort immediately?",
    "options": [
      "When stop conditions breach: p95/error limits, climbing queues/RAM, data inconsistency, or blind monitoring.",
      "Only when 100% of requests return HTTP 500 for five minutes, since partial 200s prove graceful fallback.",
      "Only after the 24-hour soak finishes, because early aborts invalidate control-vs-experiment statistics.",
      "Only if a developer spots a failing linter or compiler warning in GitHub Actions while faults are active."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 11 Slayt 36 Open Question 2: Servis hâlâ 200 OK dönüyor olsa bile p95 sınırı aşılırsa, kuyruk/bellek tehlikeli şişerse, veri tutarsızlığı çıkarsa veya izleme (monitoring) körleşirse stop condition gereği deney derhal durdurulur!"
  },
  {
    "id": 353,
    "chapter": 11,
    "topic": "Dijkstra's Quote & Limits of Formal Proofs",
    "question": "Dijkstra (1970) noted testing only shows bug presence. What key limit still applies to a formal proof?",
    "options": [
      "Formal proofs check at most 1,000 randomized states before solver timeouts fall back to manual review.",
      "Formal proofs check only compile-time syntax types and miss logical flaws even inside the specification.",
      "It holds only under model assumptions — missing features (e.g., refunds) or code drift still allow bugs.",
      "Formal proofs guarantee physical power and NIC hardware, but cannot express at-most-once billing rules."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 11 Slayt 26 Think: Kanıt yalnızca modelin/şartnamenin varsayımları altında geçerlidir! Modelde iade (refund) yoksa kanıt iade hakkında bir şey söylemez; gerçek kod modelle uyuşmuyorsa veya ağ varsayımı prod'da bozuluyorsa kod hâlâ hatalı olabilir."
  },
  {
    "id": 354,
    "chapter": 11,
    "topic": "State Space Explosion Calculation",
    "question": "Testing all 2^64 inputs at 10^9 tests/sec takes how long, and why do distributed designs explode worse?",
    "options": [
      "~1 year; state-space explosion affects only floating-point math and vanishes with bounded IDs.",
      "~585 years; every extra node or in-flight message multiplies the combined global state space.",
      "~585 seconds; distributed systems shrink reachable states because nodes execute in parallel.",
      "~585 hours; adding concurrent nodes and in-flight messages grows global states only linearly."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 27: 2^64 / 10^9 ≈ 1.84 × 10^10 sn ≈ 585 yıl! Dağıtık sistemde bir global state her makinenin yerel durumu + yoldaki mesajların birleşimidir; her yeni makine/mesaj durum sayısını çarpanla patlatır (state-space explosion)."
  },
  {
    "id": 355,
    "chapter": 11,
    "topic": "Formal Methods Spectrum",
    "question": "From 'Automated & Scalable' to 'Highest Guarantee', what is the formal methods spectrum (and enabler)?",
    "options": [
      "Chaos Engineering -> Pairwise Testing -> Unit Testing (enabled by Containerization).",
      "Theorem Proving -> Model Checking -> Static Analysis (enabled by Passive Scanning).",
      "Static Analysis -> Model Checking -> Theorem Proving (enabled by SMT Solving).",
      "Model Checking -> Static Analysis -> Theorem Proving (enabled by Load Generation)."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 11 Slayt 28: Soldan sağa: Static Analysis (otomatik/ölçeklenir, false positive olabilir) → Model Checking (otomatik ama state-space ile sınırlı) → Theorem Proving (sınırsız güç, derin insan uzmanlığı ister). Destekleyici teknoloji: SMT Solving."
  },
  {
    "id": 356,
    "chapter": 11,
    "topic": "How an Explicit-State Model Checker (TLC) Works",
    "question": "What three inputs does TLC take, and what happens if the model omits out-of-order message delivery?",
    "options": [
      "Source code, a Dockerfile, and Locust; TLC injects out-of-order kernel TCP packets even if omitted.",
      "A DREAD table, a PICT model, and a ZAP report; TLC ignores message order by checking syntax trees.",
      "One happy-path trace, a RAM cap, and unit tests; TLC infers missing transitions and patches Java code.",
      "Init, Next, and a property/invariant; omitting reordering restricts TLC to ordered runs and hides those bugs."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 11 Slayt 29 Think: TLC'ye Init, Next ve Property/Invariant verirsin; sonlu modelin izin verdiği tüm interleaving'leri eksiksiz tarar. Ama modelin sırasız mesaj gelişine hiç izin vermiyorsa, o bug modelin dışında kaldığı için TLC yeşil geçer ve sahte güven verir!"
  },
  {
    "id": 357,
    "chapter": 11,
    "topic": "Safety ('Always') vs Liveness ('Eventually')",
    "question": "P1: 'at most one cook holds a ticket'; P2: 'every order eventually leaves.' Classify each and its counterexample.",
    "options": [
      "Both P1 and P2 are safety invariants that cannot be model-checked and require staging load tests instead.",
      "P1 is liveness (infinite loop); P2 is safety (finite trace where an order finishes out of sequence).",
      "Both P1 and P2 are liveness properties refuted only by finite traces without fairness assumptions.",
      "P1 is safety ('always', finite trace); P2 is liveness ('eventually', infinite loop where orders wait)."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 11 Slayt 30: Safety ('Always' — kötü şey asla olmaz) sonlu bir izle (finite trace) çürütülür. Liveness ('Eventually' — iyi şey eninde sonunda olur) ise sonsuz bir döngüyle (infinite loop) çürütülür ve genelde fairness (adalet) varsayımı gerektirir!"
  },
  {
    "id": 358,
    "chapter": 11,
    "topic": "Satisfying Safety While Starving Customers (Deadlock)",
    "question": "Can an ordering system satisfy ALL safety rules (no double-charge, <=1 cook/ticket) yet starve customers forever?",
    "options": [
      "No — safety properties inherently enforce hard latency bounds completing orders under 300 ms.",
      "Yes — a deadlocked system doing nothing trivially satisfies safety while violating liveness.",
      "No — proving every safety invariant mathematically guarantees liveness and order completion.",
      "Yes, but only when strong fairness is enabled in TLC to stop cooks from claiming queued tickets."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 30 Think & Open Question 4: EVET! Hiçbir iş yapmayan / deadlock'a giren bir sistem 'çifte ücret yok', 'en fazla 1 aşçı fiş tutar (0 ≤ 1)' gibi tüm safety kurallarını %100 sağlar ama müşterileri sonsuza dek bekletir (liveness ihlali)!"
  },
  {
    "id": 359,
    "chapter": 11,
    "topic": "Role of Fairness in Liveness",
    "question": "Why does checking liveness ('every accepted order is eventually cooked') often need fairness in TLA+?",
    "options": [
      "Fairness shrinks exponential state graphs to O(1) by pruning interleavings between cooks.",
      "Without fairness, an enabled cook action can stall forever, giving a trivial counterexample.",
      "Fairness is needed primarily for safety invariants like 'big # 4' across disjoint variables.",
      "Fairness enforces round-robin billing so every customer order finishes with identical latency."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 30: Fairness (adalet) olmadan, model bir aksiyonu (ör. aşçının fişi almasını) sonsuza dek erteleyebilir; böylece sistemde gerçek bir deadlock olmasa bile liveness bozulur."
  },
  {
    "id": 360,
    "chapter": 11,
    "topic": "TLA+ at AWS (DynamoDB Replication)",
    "question": "What did Newcombe et al. (2015) report about AWS applying TLA+ and TLC to DynamoDB replication?",
    "options": [
      "939 lines found 3 design bugs (one needing a 35-step trace); engineers got results in 2-3 weeks.",
      "It took millions of lines and 5 years of PhD research before TLC found its first replication bug.",
      "AWS retired integration tests and chaos drills since TLC checks cables, TCP timers, and firmware.",
      "TLC could not model DynamoDB because explicit-state checkers only handle single-threaded programs."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 11 Slayt 31: Leslie Lamport (TLA+, 2013 Turing Ödülü) & Yuan Yu (TLC). AWS'de sadece 939 satır TLA+ DynamoDB replikasyonunda 3 kritik bug buldu; birinin en kısa izi 35 adımdı! Mühendisler 2–3 haftada verimli sonuç aldı."
  },
  {
    "id": 361,
    "chapter": 11,
    "topic": "Model Checking vs Chaos Engineering Roles",
    "question": "When studying a distributed outage, what belongs in a TLA+ model vs a chaos test on a running service?",
    "options": [
      "TLA+: millisecond p95/p99 load latency; chaos: proving liveness across every infinite message trace.",
      "TLA+: protocol logic, interleavings, reordering, deadlocks; chaos: timeouts, health checks, limits, MTTR.",
      "Both cover identical infrastructure layers and faults, so teams should adopt one and drop the other.",
      "TLA+: frontend CSS layout regressions; chaos: automated SQL injection scanning and credential fuzzing."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 31 & Open Question 5: TLA+ tasarım/protokol seviyesinde nadir 35 adımlık interleaving, race condition ve deadlock'ları eksiksiz tarar; chaos ise çalışan sistemdeki gerçek altyapı, timeout, health check, donanım darboğazı ve ekip müdahalesini test eder!"
  },
  {
    "id": 362,
    "chapter": 11,
    "topic": "Local Proxy Chaos Lab Rationale",
    "question": "In the Week 11 nginx+web1+web2 lab, why curl the proxy instead of web1, and what shows when web1 stops?",
    "options": [
      "Proxying bypasses Docker bridge networking; an initial spike means docker stop also paused nginx.",
      "It captures real failover; a brief spike/error reveals how fast nginx detects web1 down and shifts to web2.",
      "Alpine firewalls block direct calls to web1; any delayed reply proves nginx cannot load-balance.",
      "Both replicas share one PID namespace; stopping web1 automatically halts web2 on the same base image."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 32-33 Think: Gerçek istemci proxy'ye vurur; web1 durdurulduğu anda ilk 1-2 istekte gecikme veya hata görülmesi proxy'nin arızayı (timeout / pasif health check ile) nasıl ve ne kadar sürede fark edip web2'ye döndüğünü gösterir."
  },
  {
    "id": 363,
    "chapter": 11,
    "topic": "DieHard TLC Puzzle Trick",
    "question": "In TLA+ DieHard, we check INVARIANT NotSolved (big # 4). Why is a VIOLATED invariant the goal here?",
    "options": [
      "Real distributed systems also treat invariant violations as reachability proofs for protocol states.",
      "TLC marks all valid invariants violated by convention, so .cfg files always invert exit status codes.",
      "DieHard.tla triggers a Java integer overflow in TLC that dumps its BFS queue as a sequence of pours.",
      "Negating the goal makes TLC's shortest counterexample trace give the exact steps to reach 4 gallons."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 11 Slayt 34 Think: Tersinden soruyoruz! 'Büyük sürahi asla 4 galon olmaz (big # 4)' invariant'ını verdiğimizde, TLC bunu bozan en kısa counterexample izini bulur — bu iz doğrudan 4 galona ulaşmanın en kısa adımlar dizisidir!"
  },
  {
    "id": 364,
    "chapter": 11,
    "topic": "Reading a Counterexample Trace Critically",
    "question": "TLC returns a 20-step counterexample breaking your invariant. What must you verify BEFORE rewriting production?",
    "options": [
      "Delete the failing invariant from .cfg and disable liveness to verify the deadlock check still passes.",
      "Raise replicas from 2 to 20 in .cfg so TLC state-space pruning skips deep 20-step interleavings.",
      "Verify each step against production to ensure it is truly possible, not an under-constrained model bug.",
      "Deploy the TLA+ spec into Kubernetes as an admission controller to block invalid runtime interleavings."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 11 Slayt 31 Think & Slayt 35: Counterexample izini adım adım okuyup 'her adım gerçekten bizim inşa ettiğimiz sistemde yaşanabilir mi, yoksa modelde gerçek bir kısıtı unuttuk mu?' diye kontrol etmek şarttır."
  },
  {
    "id": 365,
    "chapter": 11,
    "topic": "Abstraction in TLA+ Modeling",
    "question": "In a small TLA+ model checking duplicate orders from retries, what should you KEEP vs OMIT?",
    "options": [
      "Keep customer names, delivery addresses, and card metadata; omit timeouts and retries to bound states.",
      "Keep order status, idempotency IDs, in-flight/retried messages, retry counts; omit dishes and UI.",
      "Omit all in-flight network messages and idempotency keys, keeping only server nanosecond clocks.",
      "Keep HTML/CSS templates and JSON serializers; omit the state machine since TLC infers transitions."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 27 Think: State-space explosion'dan kaçınmak için yalnızca incelenen hatayı (çifte sipariş) etkileyen durum ve geçişleri (durum, idempotency key, bekleyen/tekrarlanan mesajlar) tutup ilgisiz detayları (yemek adı, adres, renk) soyutlarız!"
  },
  {
    "id": 366,
    "chapter": 11,
    "topic": "Netflix Cloud Migration Catalyst",
    "question": "What 2008 incident drove Netflix from its own data centers to the cloud and later Chaos Engineering?",
    "options": [
      "Missing SRT lookup-table entries inside an Intel floating-point division unit.",
      "An August 2008 database corruption that halted DVD shipping for three days.",
      "An unprotected 64-bit-to-16-bit integer overflow during an Ariane rocket launch.",
      "A faulty Windows kernel sensor update that crashed fleets globally in July 2024."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 11 Slayt 7: Netflix'in Ağustos 2008'de kendi veri merkezinde yaşadığı ve DVD gönderimini 3 gün durduran database corruption olayı bulut göçünü ve ardından Chaos Monkey (2010) kültürünü tetikledi."
  },
  {
    "id": 367,
    "chapter": 11,
    "topic": "DORA 2025 Evolution",
    "question": "What two notable changes did DORA's 2025 'State of AI-assisted Software Development' report introduce?",
    "options": [
      "Replaced Elite/High/Medium/Low tiers with team archetypes and added 'deployment rework rate'.",
      "Mandated automated Continuous Deployment for all teams and banned manual production release gates.",
      "Removed deployment frequency completely and replaced delivery indicators with DREAD threat scores.",
      "Replaced failed deployment recovery time with static branch-coverage percentages measured in CI."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 11 Slayt 19 & Week 12 Slayt 10: DORA 2025 raporu eski performans katmanları (tiers) yerine team archetypes kullanıyor ve prod olaylarından kaynaklanan plansız düzeltmeleri ölçen deployment rework rate metriğini ekliyor."
  },
  {
    "id": 368,
    "chapter": 12,
    "topic": "CI vs Continuous Delivery vs Continuous Deployment",
    "question": "What is the exact difference between Continuous Delivery and Continuous Deployment?",
    "options": [
      "Delivery pushes every green commit automatically; Deployment batches verified builds quarterly.",
      "Delivery runs tests only via local pre-commit hooks; Deployment runs the same suite remotely on GitHub.",
      "Delivery keeps changes releasable behind a manual gate; Deployment ships passing builds automatically.",
      "Delivery packages apps only in Docker containers; Deployment deploys directly onto bare metal."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 12 Slayt 5-6: CI küçük değişiklikleri sık sık ortak branch'e entegre edip otomatik build+test eder. Continuous Delivery her an canlıya çıkmaya hazır tutar ama son onay insandadır; Continuous Deployment testlerden geçen her değişikliği otomatik prod'a basar."
  },
  {
    "id": 369,
    "chapter": 12,
    "topic": "Weekly Releases & Continuous Delivery",
    "question": "Can a team deploying weekly still practice Continuous Delivery, and what evidence confirms it?",
    "options": [
      "No, because any cadence slower than daily deploys is strictly Waterfall with zero CI automation.",
      "Yes, if every commit is auto-built, tested, packaged, and releasable anytime via one-click deploy.",
      "No, because Continuous Delivery requires at least fifty automated production deployments every day.",
      "Yes, even if main stays broken all week and engineers manually patch servers every Friday night."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 12 Slayt 6 Think: Continuous Delivery 'her saat prod'a basmak' değil, 'kodun her an güvenle prod'a basılabilir durumda olması' demektir. İş kararıyla haftada 1 basılsa bile her commit otomatik test edilip paketleniyor ve tek tuşla çıkabiliyorsa bu Continuous Delivery'dir."
  },
  {
    "id": 370,
    "chapter": 12,
    "topic": "Pipeline Test Ordering & Build Once Promote",
    "question": "Why run lint/unit tests before E2E, and why 'build the artefact once and promote through stages'?",
    "options": [
      "Unit tests cannot run with integration tests; rebuilding per stage shrinks Docker layer size.",
      "Unit tests cache E2E browser sessions; building once blocks parallel Git feature branches.",
      "Fast checks fail bad commits fast; building once ensures staging and prod run the exact package.",
      "Linters need live prod services first; promoting one artefact eliminates staging smoke tests."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 12 Slayt 8-9: Ucuz/hızlı kontroller (lint, static analysis, unit) en başta koşar ki hatalar saniyeler içinde görülsün. Paketi 1 kez derleyip staging→prod taşımak ('build once, promote'), test ettiğin paket ile canlıya çıkan paketin birebir aynı kalmasını sağlar!"
  },
  {
    "id": 371,
    "chapter": 12,
    "topic": "Test Pyramid Proportions & E2E Diagnosis",
    "question": "Google's test pyramid suggests 70% unit / 20% integration / 10% E2E. Why do too many E2E tests hurt diagnosis?",
    "options": [
      "E2E spans UI, network, API, and DB at once, so failures are slow, flaky, and hide root cause.",
      "E2E suites check only static HTML/CSS layout without running backend logic, hiding code bugs.",
      "Browser E2E runners hide HTTP error codes and strip backend stack traces from CI job logs.",
      "Too many E2E tests throttle pytest's loop, blocking parallel unit runs and coverage stats."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 12 Slayt 8-9 & Open Question 2: E2E testleri tüm katmanlara aynı anda dokunur; fail verdiğinde kök nedenin UI mı, API mı, DB mi yoksa geçici bir ağ flakiness'i mi olduğu belli olmaz — teşhis (diagnosis) çok zorlaşır."
  },
  {
    "id": 372,
    "chapter": 12,
    "topic": "DORA Delivery Metrics Trap",
    "question": "Deployment Frequency doubles this quarter, but Deployment Rework Rate spikes. What should you check first?",
    "options": [
      "Conclude delivery improved, since higher deployment frequency alone proves both speed and reliability.",
      "Ignore rework rate, because DORA's 2025 framework retired stability metrics for pure commit velocity.",
      "Check Change Fail Rate, incident severity, and recovery time — extra deploys may just be firefighting.",
      "Drop slow unit and integration suites from PR pipelines so lead time shrinks and frequency doubles again."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 12 Slayt 10 Think: Sadece deploy sayısı arttı diye teslimat iyileşmez — rework rate de artıyorsa kendi çıkardığın bozuk sürümleri yamamak için ekstra deploy atıyorsun demektir! Change Fail Rate, incident'lar ve net değer üreten deploy'lara bakılmalıdır."
  },
  {
    "id": 373,
    "chapter": 12,
    "topic": "Docker Container vs Virtual Machine",
    "question": "What is the key architectural difference between a Linux Docker container and a Virtual Machine (VM)?",
    "options": [
      "Linux containers share the host kernel; VMs run a full guest OS kernel (Docker Desktop uses a VM/WSL 2).",
      "Docker Engine is closed-source commercial virtualization; Docker Desktop is public-domain Linux firmware.",
      "Docker containers embed a dedicated Type-1 hypervisor and guest kernel; VMs share one host kernel.",
      "VMs share the host kernel directly for fast boot; Linux containers dual-boot separate disk partitions."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 12 Slayt 12: Linux container'lar ana makinenin Linux kernel'ını paylaşır; VM kendi misafir kernel'ını çalıştırır. (Windows/macOS'ta Docker Desktop arka planda bir Linux VM / WSL 2 kullanır. Ayrıca Docker Engine açık kaynaktır, Docker Desktop büyük kurumlar için ücretli lisans şartlarına sahiptir.)"
  },
  {
    "id": 374,
    "chapter": 12,
    "topic": "Docker Vocabulary & Analogies",
    "question": "Which mapping correctly matches core Docker terms (Dockerfile, Image, Container, Registry, Compose)?",
    "options": [
      "Dockerfile=recipe; Image=template; Container=running instance; Registry=store; Compose=multi-app.",
      "Registry=host kernel; Container=blueprint; Image=TCP socket; Dockerfile=cache; Compose=local shell.",
      "Dockerfile=daemon; Image=CI YAML; Container=remote store; Registry=namespace; Compose=code linter.",
      "Image=mutable volume; Container=Git branch; Dockerfile=pytest check; Registry=mount; Compose=scanner."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 12 Slayt 13-14: Dockerfile = tarif, Image = salt okunur şablon/hazır tabak (class), Container = çalışan izole örnek (object), Registry/Docker Hub = depo, Docker Compose = çoklu servis orkestratörü."
  },
  {
    "id": 375,
    "chapter": 12,
    "topic": "Same Docker Image Passing Locally but Failing in CI",
    "question": "A test uses the exact same Docker image locally and in CI, yet fails only in CI. What can STILL differ?",
    "options": [
      "Nothing can differ — an immutable Docker image guarantees identical results in every runner.",
      "Docker Engine relaxes pytest assertions and swaps DB isolation levels on GitHub runners.",
      "Env vars/secrets, mounted files, external services, CPU arch (ARM/x86_64), limits, or timing.",
      "The pinned Python binary inside the image mutates between Docker Desktop and Ubuntu CI hosts."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 12 Slayt 12 Think & Open Question 3: Docker image dışındaki şeyleri paketlemez! Env değişkenleri, mount edilen dosyalar/veriler, dış servisler, CPU mimarisi ve zamanlama (flaky race condition) yine fark yaratabilir. Ayırt etmek için aynı image digest + aynı veri + aynı env ile lokalde sabit deney yaparsın."
  },
  {
    "id": 376,
    "chapter": 12,
    "topic": "Persisting Database Data Beyond Container Removal",
    "question": "For a Dockerized PostgreSQL DB to keep data after docker compose down / docker rm, where must it live?",
    "options": [
      "Inside the container's local /tmp directory while launching the database with the --rm flag.",
      "Inside the repository's .github/workflows YAML file stored as base64-encoded CI secrets.",
      "In a Docker Volume (or host bind mount) external to the container's ephemeral filesystem.",
      "Inside the Dockerfile's cached RUN layer baked during the initial docker build command."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 12 Slayt 14 Think: Container'ın kendi dosya sistemi geçicidir (silinince gider). Verinin kalıcı olması için Docker Volume veya host bind mount kullanılır."
  },
  {
    "id": 377,
    "chapter": 12,
    "topic": "Dockerfile Layer Caching Order",
    "question": "In a Python Dockerfile, why place 'COPY requirements.txt .' and 'RUN pip install' BEFORE 'COPY . .'?",
    "options": [
      "CMD [\"python\", \"-m\", \"pytest\"] cannot find installed plugins if app files are copied before pip.",
      "Installing requirements first runs CVE vulnerability scanning that strips bad transitive wheels.",
      "Docker rejects copying Python source files until pip initializes a virtual environment in WORKDIR.",
      "For layer caching: code edits reuse the cached pip layer unless requirements.txt actually changes."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 16 Think: Docker katman önbelleği (Layer Caching)! Kodda 1 satır değiştiğinde requirements.txt değişmediği sürece Docker ağır pip install katmanını cache'ten alır ve build saniyeler sürer. En başta COPY . . yapsaydın her kod değişikliğinde tüm paketler baştan kurulurdu."
  },
  {
    "id": 378,
    "chapter": 12,
    "topic": "Container Exit Code in CI",
    "question": "When CI runs docker run --rm cen315-tests (CMD: pytest -q), how does it know whether tests passed?",
    "options": [
      "GitHub Actions scans stdout with a regex for green or red ANSI terminal color escape codes.",
      "The job stays pending until an engineer uploads a JUnit HTML summary artifact to mark it green.",
      "pytest's exit code becomes the container's exit code; a non-zero code fails the CI step.",
      "Docker always returns exit code 0 on shutdown unless the caller adds a --fail-on-error flag."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 12 Slayt 16: Ana süreç olan pytest'in çıkış kodu (0 = pass, non-zero = fail) doğrudan container'ın çıkış kodu olur ve CI adımı buna göre yeşil/kırmızı yanar."
  },
  {
    "id": 379,
    "chapter": 12,
    "topic": "CI Tools & Self-Hosted Runners for Lab Hardware",
    "question": "Your test suite must flash firmware onto a physical microcontroller in a university lab. Which CI runner fits?",
    "options": [
      "GitHub Pages static hosting paired with a scheduled browser job streaming USB commands over HTTPS.",
      "A self-hosted runner (GitHub Actions self-hosted or local Jenkins agent) wired to the lab board.",
      "A passive OWASP ZAP container pulled from Docker Hub and linked via a read-only GitHub token.",
      "A standard GitHub-hosted ubuntu-latest cloud runner with pip caching and privileged Docker mode."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 12 Slayt 18 Think: Buluttaki GitHub-hosted runner (ubuntu-latest) laboratuvardaki fiziksel donanıma (STM32/sensör) bağlı değildir; donanım erişimi gerektiren testlerde self-hosted runner (veya yerel Jenkins agent) gerekir!"
  },
  {
    "id": 380,
    "chapter": 12,
    "topic": "CI Configuration Filenames",
    "question": "Which pairing matches Jenkins, GitLab CI/CD, and GitHub Actions with their pipeline config files?",
    "options": [
      "Jenkins: .jenkins.yaml; GitLab CI/CD: GitLabfile; GitHub Actions: .github/actions.json.",
      "All three CI platforms require one root file named pipeline.ini inside the .ci directory.",
      "Jenkins: Dockerfile; GitLab CI/CD: compose.yaml; GitHub Actions: requirements.txt.",
      "Jenkins: Jenkinsfile; GitLab: .gitlab-ci.yml; GitHub Actions: .github/workflows/*.yml."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 18: Jenkins → Jenkinsfile (pipeline { agent ... stages { ... } }), GitLab CI/CD → .gitlab-ci.yml, GitHub Actions → .github/workflows/*.yml veya .yaml."
  },
  {
    "id": 381,
    "chapter": 12,
    "topic": "GitHub Actions Least Privilege & Order",
    "question": "In GitHub Actions, why set 'permissions: contents: read' and run 'ruff check .' before 'pytest'?",
    "options": [
      "Least privilege (read-only repo access); ruff fails fast on cheap lint/syntax errors before pytest.",
      "It grants repo admin write access; ruff runs first because pytest cannot discover unformatted files.",
      "It blocks workflows on external PRs; ruff replaces unit testing for all syntax and logic paths.",
      "It enables cross-run pip wheel caching; ruff compiles Python source modules into native bytecode."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 12 Slayt 19-20: permissions: contents: read en az yetki (least privilege) prensibidir — job repoyu sadece okur. ruff (lint) ucuz ve saniyelik olduğu için pytest'ten önce koşar, basit hataları anında yakalar."
  },
  {
    "id": 382,
    "chapter": 12,
    "topic": "Action Tag (@v6) vs Full Commit SHA Pinning",
    "question": "Why is pinning a GitHub Action to a full commit SHA (uses: actions/checkout@<sha>) safer than @v6?",
    "options": [
      "Major tags like @v6 are deprecated on ubuntu-latest and fall back to unsigned nightly branches.",
      "Using a commit SHA skips action registry lookups, making pip installation ten times faster.",
      "Tags like @v6 are mutable and can be retargeted to malicious code; a commit SHA is immutable.",
      "Pinning a commit SHA triggers GitHub's SAST/SCA scanners to formally verify transitive packages."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 12 Slayt 20 Think (& Week 10 A03 Supply Chain!): @v6 hareketli (mutable) bir etikettir; hesap ele geçirilirse zararlı koda yönlendirilebilir. Tam commit SHA'ya sabitlemek değiştirilemez (immutable) olduğu için supply-chain riskini keser!"
  },
  {
    "id": 383,
    "chapter": 12,
    "topic": "Netflix Spinnaker/Kayenta & Etsy Deployinator",
    "question": "What does Netflix's Kayenta automate, and which metric hides slow mobile-network pain in a canary?",
    "options": [
      "Fifty unmonitored daily deploys like Deployinator; backend throughput proves mobile speed holds.",
      "Automated canary analysis vs baseline; tracking only server mean latency or HTTP 200 hides client p95/p99.",
      "Migrating Docker workloads to bare-metal VMs; server HTTP 5xx rates catch slow cellular handshakes.",
      "Authenticated SQL injection scans in Spinnaker; client p99 latency hides slow mobile packet loss."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 12 Slayt 21 Think: Netflix Spinnaker + Kayenta (otomatik canary analizi — küçük trafik dilimini baseline ile kıyaslar); Etsy Deployinator (günde ~50 küçük deploy → hızlı geri bildirim). Sadece sunucu ortalaması veya HTTP 200 oranı yavaş bağlantılı müşterilerin p95/p99 sorununu gizler!"
  },
  {
    "id": 384,
    "chapter": 12,
    "topic": "Static Analysis & Abstract Interpretation",
    "question": "How does Abstract Interpretation find integer overflows without running inputs, and what is its trade-off?",
    "options": [
      "It sends random HTTP payloads until HTTP 500 appears, missing silent wrap-around bugs in compiled loops.",
      "It tests every 64-bit integer in a sandbox, avoiding false positives but needing live staging databases.",
      "It scans indentation and naming with regex rules, catching style drift while ignoring arithmetic bounds.",
      "It approximates value sets (intervals) vs type bounds; sound over-approximation yields false positives."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 23-24: Abstract interpretation olası değer kümelerini aralık (interval) gibi özetlerle temsil eder; aralık tip sınırını aşıyorsa taşma uyarısı verir. Sound over-approximation yaptığı için gerçek hatayı kaçırmamak uğruna imkânsız yollarda da false positive üretebilir."
  },
  {
    "id": 385,
    "chapter": 12,
    "topic": "Symbolic Execution Limitation",
    "question": "What major scalability limitation does Symbolic Execution hit as conditional branches accumulate?",
    "options": [
      "Path explosion — symbolic execution paths grow exponentially with conditional branches.",
      "Layer cache invalidation — frequent source edits force Docker to re-download every pip package.",
      "Input masking — two invalid parameter values cancel each other out before reaching a branch.",
      "Coordinated omission — virtual load generators slow request rates when server latency spikes."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 12 Slayt 23-24: Symbolic execution somut değerler yerine sembolik değişkenlerle yolları yürür ama dallar (branches) biriktikçe path explosion (yol patlaması) yaşar."
  },
  {
    "id": 386,
    "chapter": 12,
    "topic": "Ariane 5 Flight 501 Case Study",
    "question": "What caused Ariane 5 Flight 501 to break up at ~37s (1996, ~$370M), and what flagged it afterward?",
    "options": [
      "An SQL injection in ground telemetry altered launch trajectory; passive OWASP ZAP scanning caught it.",
      "An unfreed heap buffer exhausted 64 GB of onboard RAM in 37 seconds; Locust soak testing caught it.",
      "Two guidance computers ran mismatched Ada versions during ascent; pairwise PICT testing caught it.",
      "Reused Ariane 4 code cast 64-bit float to signed 16-bit int unguarded; Polyspace (abstract interp.) caught it."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 25 & Open Question 5: Ariane 4'ten yeniden kullanılan (ve kalkış sonrası gereksiz olan!) hizalama kodu 64-bit float'ı korumasız biçimde 16-bit signed int'e çevirip Ariane 5'in daha hızlı yörüngesinde overflow oldu! Kaza sonrası Polyspace (abstract interpretation) taşmayı otomatik yakaladı."
  },
  {
    "id": 387,
    "chapter": 12,
    "topic": "Hypothesis Counter Property Trap",
    "question": "In test_orders.py, assert Counter(sort_orders(orders)) == Counter(orders) catches which bug and MISSES which?",
    "options": [
      "Catches neither bug because Python's Counter checks only distinct set membership, ignoring counts.",
      "Catches dropped duplicates (sorted(set(orders)) on [0, 0]), but MISSES returning orders unsorted.",
      "Catches unsorted output on [2, 1], but misses implementations that silently drop duplicates on [1, 1].",
      "Catches both unsorted output and dropped duplicates because Counter enforces ascending key order."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 12 Slayt 27 Think, Slayt 33 Lab & Open Question 4: Counter eşitliği eleman/kopya kaybını (ör. sorted(set(orders)) hatasını [0, 0] ile) yakalar, AMA sıralılığı kontrol etmediği için girdiyi değiştirmeden döndüren bozuk kodu ([2, 1]) KAÇIRIR! Yanına all(out[i] <= out[i+1] ...) sıralılık property'si eklenmelidir."
  },
  {
    "id": 388,
    "chapter": 12,
    "topic": "SMT Solvers vs Interactive Theorem Provers",
    "question": "Which pairing accurately classifies Z3, Dafny, Rocq (formerly Coq), and Lean from Week 12?",
    "options": [
      "Dafny and Z3 check HTML/CSS schemas; Coq was renamed to Jenkins in 2025 to unify proofs with CI stages.",
      "Rocq and Lean are zero-guidance linters; Z3 is a manual audit checklist; Dafny is a CI workflow runner.",
      "Z3 is a Python load generator; Dafny is an active DAST proxy; Rocq and Lean are CNCF container registries.",
      "Z3 is an SMT solver; Dafny verifies code via Z3; Rocq (renamed from Coq in 2025) and Lean are proof assistants."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 28-29: Z3 (Microsoft Research) bir SMT solver'dır (bit-vektör vb. kısıt çözücü). Dafny arka planda Z3 kullanarak otomatik kod doğrulaması yapar. Rocq (2025'te Coq'tan yeniden adlandırıldı) ve Lean ise insan rehberliğinde makine onaylı kanıtlar (theorem proving — sonsuz durum uzayı, en güçlü güvence!) sunar."
  },
  {
    "id": 389,
    "chapter": 12,
    "topic": "Pentium FDIV Bug (1994)",
    "question": "Why did random simulation miss the 1994 Pentium FDIV bug ($475M), and how did chipmakers respond?",
    "options": [
      "Burn-in skipped divisions; Intel, AMD, and NVIDIA dropped simulation for passive ZAP and static linters.",
      "It broke every division by 2 without pre-silicon simulation; chipmakers mandated manual RTL reviews.",
      "A Windows 95 leak overwrote CPU microcode; vendors moved floating-point math into OS kernel drivers.",
      "Missing SRT table entries (5 of 16 bad) hit ~1 in 9B divisions; Intel, AMD, NVIDIA adopted formal verification."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 29-30: Pentium FDIV'de SRT bölme tablosunda eksik girdiler vardı (Ken Shirriff 2024: 16 eksik, 5'i yanlış bölüm üretiyor), rastgele 9 milyarda 1 bölmede çıkıyordu → $475M zarar! Sonrasında Intel (Pentium 4 FPU'dan itibaren), AMD ve NVIDIA formal verification'ı standart yaptı."
  },
  {
    "id": 390,
    "chapter": 12,
    "topic": "DO-178C / DO-333 Avionics Standard Nuance",
    "question": "What does DO-178C + DO-333 allow for formal methods in avionics, and what STILL remains mandatory?",
    "options": [
      "Formal methods satisfy some objectives instead of tests, yet target-hardware requirements tests remain.",
      "DO-333 covers ASIL A car brakes and requires formal proofs only when flight code runs inside Linux VMs.",
      "DO-333 removes 100% of target-hardware and integration tests once a TLA+ or PVS model has zero errors.",
      "DO-178C bans formal verification and NASA's PVS in avionics, requiring evidence only from flight trials."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 12 Slayt 30-31: Kritik nüans! DO-178C + DO-333 eki formal yöntemlerin BAZI testlerin yerine belirli doğrulama hedeflerini karşılamasına izin verir; AMA hedef donanım üzerindeki gereksinim bazlı testler (requirements-based testing on target hardware) hâlâ zorunludur! (NASA, SRI International'ın PVS theorem prover'ını kullanır.)"
  },
  {
    "id": 391,
    "chapter": 12,
    "topic": "ISO 26262 vs ISO 21448 (Automotive)",
    "question": "What does ISO 26262 cover (with formal methods at which ASILs), and what does ISO 21448 cover?",
    "options": [
      "ISO 26262 bans formal methods at ASIL D for state limits; SOTIF hazards live in ISO 26262.",
      "ISO 26262 covers car web headers mainly at ASIL A/B; ISO 21448 covers Docker and OTA hazards.",
      "ISO 26262 and DO-178C are identical aviation standards; ISO 21448 covers CPU microcode tests.",
      "ISO 26262 covers E/E faults (formal methods at ASIL C/D); ISO 21448 covers SOTIF hazards."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 31: ISO 26262 karayolu araçlarındaki elektrik/elektronik sistem arızalarını ele alır ve yarı-formal/formal yöntemleri özellikle yüksek güvenlik seviyelerinde (ASIL C ve D) önerir. Arıza olmadan tasarım/algılama kaynaklı tehlikeler (intended-functionality / SOTIF) ise ayrı standart olan ISO 21448'dedir."
  },
  {
    "id": 392,
    "chapter": 12,
    "topic": "Model Verification vs Target Hardware in a Brake Controller",
    "question": "For an automotive brake controller, what is verified on a formal model vs measured on target hardware?",
    "options": [
      "Both discrete control logic and physical thermal/voltage limits are proven in Python Hypothesis suites.",
      "Model: state logic, deadlock freedom, brake priority; hardware: sensor noise, actuator/thermal/voltage timing.",
      "Model: brake-pad friction, hydraulic wear, wet voltage sag; hardware: boolean transitions and priority.",
      "Neither modeling nor bench testing is needed once ruff linting and unit tests hit 100% branch coverage."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 12 Slayt 31 Think: Modelde durum makinesi mantığı, deadlock olmaması ve güvenlik önceliği doğrulanır; gerçek donanımda ise sensör gürültüsü, aktüatör gecikmesi, sıcaklık/voltaj dalgalanması ve gerçek zamanlı tepki süreleri ölçülür!"
  },
  {
    "id": 393,
    "chapter": 12,
    "topic": "Where to Start with Verification & Pipeline Placement",
    "question": "How should verification tools (lint, Hypothesis, Alloy, TLA+, SPIN, Dafny/Lean) be scheduled in CI/CD?",
    "options": [
      "Gate every PR on a six-hour interactive proof build so teams merge monthly with zero unproved diffs.",
      "Run fast checks (lint, static, small property tests) on PRs; schedule heavy model checks/proofs nightly.",
      "Defer linters and Hypothesis to annual audits while running exhaustive TLA+ checks on every push.",
      "Drop unit and integration suites once Alloy or SPIN runs, since models cover runtime config bugs."
    ],
    "answer": 1,
    "explanation": "Doğru Cevap: B. Week 12 Slayt 32: Hızlı ve küçük kontroller (ruff, hızlı static check, küçük property test) her PR'da koşar; pahalı model checking (TLA+, Alloy, SPIN) veya ağır solver/kanıt işleri PR'ı tıkamamak için ayrı zamanlanmış (nightly) pipeline'lara konur."
  },
  {
    "id": 394,
    "chapter": 12,
    "topic": "When Manual Release Approval Is Useful",
    "question": "Even with a green CI/CD pipeline, which change most justifies a manual release gate (Continuous Delivery)?",
    "options": [
      "Reformatting Python imports with ruff check --fix when static diffs confirm zero behavior change.",
      "Adding an IDE folder pattern to .gitignore so temporary editor files stay out of Git and Docker builds.",
      "Fixing a spelling typo inside a private developer comment in a unit test that never ships to prod.",
      "Irreversible DB migrations, payment/security changes, regulated releases, or coordinated launches."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 35 Open Question 1: Geri dönüşü zor DB migration'ları, ödeme/güvenlik kritik değişiklikler, regülasyon/yasal onay gerektiren sürümler ve koordineli büyük lansmanlarda manuel onay kapısı (Continuous Delivery) çok değerlidir."
  },
  {
    "id": 395,
    "chapter": 12,
    "topic": "Blocking Merge on Warnings vs Reviewer Inspection",
    "question": "What risk arises if EVERY static-analysis warning blocks PR merges, and what evidence should guide gating?",
    "options": [
      "Noisy rules cause alert fatigue and bypasses; measure false positives, real catch rate, and speed.",
      "Every CI check — even syntax errors, failing unit tests, and critical CVEs — should stay advisory.",
      "Abstract interpretation never gives false positives, so blocking every warning boosts speed and morale.",
      "Merge-blocking warnings only slow Docker base-layer rebuilds while shrinking images with no downside."
    ],
    "answer": 0,
    "explanation": "Doğru Cevap: A. Week 12 Slayt 24 Think & Slayt 37 Think: Yüksek false-positive üreten gürültülü kurallarla merge'ü bloklamak ekibi bezdirir (alert fatigue) ve kuralları bypass etmeye iter! Önce kuralın false-positive oranı, gerçek bug yakalama başarısı ve hızı ölçülüp yüksek güvenilirlikli olanlar merge-blocking yapılmalı, belirsiz olanlar reviewer incelemesine bırakılmalıdır."
  },
  {
    "id": 396,
    "chapter": 12,
    "topic": "Explicit Input Assumptions (Ariane 5 Lesson)",
    "question": "When reusing a component in a new product (like Ariane 4 -> 5), what engineering habit does Ariane 5 teach?",
    "options": [
      "Ban reusing any library or alignment routine across projects and rewrite everything from scratch.",
      "Disable overflow exceptions globally so arithmetic casts wrap silently instead of halting CPUs.",
      "Make implicit input ranges, cast bounds, active phases, and failure modes explicit in tests.",
      "Skip re-validating reused code because incident-free history in the old product proves safety."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 12 Slayt 25 Think & Open Question 5: 'Eski sistemde zaten sığıyordu' şeklindeki örtük (implicit) varsayımlar felaket doğurur! Yeni sisteme taşırken fiziksel girdi sınırları, taşma koruması, fonksiyonun hangi fazda çalışabileceği ve güvenli hata tepkisi açık kontrole ve teste çevrilmelidir."
  },
  {
    "id": 397,
    "chapter": 12,
    "topic": "Additional Formal Modeling Tools (Alloy & SPIN)",
    "question": "Besides TLA+/TLC, which two modeling tools does Week 12 highlight for shared state and concurrency?",
    "options": [
      "Spinnaker (Netflix) for multi-cloud pipelines, and Deployinator (Etsy) for one-click canary deploys.",
      "PICT (Microsoft) for pairwise combinations, and ACTS (NIST) for higher-strength covering arrays.",
      "JMeter (Apache) for HTTP stress profiles, and Locust (Python) for scripted virtual-user load tests.",
      "Alloy (Daniel Jackson, MIT) for shared-state designs, and SPIN (Gerard Holzmann) for concurrency."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 32: Paylaşımlı state/tasarım için MIT'den Daniel Jackson'ın Alloy aracı; eşzamanlı (concurrent) modeller için Bell Labs'ten Gerard Holzmann'ın SPIN model checker'ı (TLA+/TLC'nin yanında) öne çıkarılır."
  },
  {
    "id": 398,
    "chapter": 12,
    "topic": "Testing Slow Payment Provider in Pipeline",
    "question": "A checkout bug appears ONLY when the external payment API takes 3s. Which stage and setup catches it?",
    "options": [
      "Post-deploy production smoke checks asking real customers to pay whenever the partner bank lags.",
      "The fast PR lint stage using ruff check . with async-timeout rules to spot slow APIs via syntax.",
      "Pure isolated unit tests with zero doubles or simulated delay, asserting math runs under 1 ms.",
      "Integration/staging with a fault-injecting stub controlling delay, timeout, and retry deterministically."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 9 Think (& Group 1-10 payments slow mode!): Gerçek ödeme sağlayıcının şans eseri yavaşlamasını bekleyemezsin; integration/staging aşamasında kontrollü bir stub/fault-injection servisi (ör. payments slow modu) ile gecikme, timeout ve retry davranışını deterministik test edersin."
  },
  {
    "id": 399,
    "chapter": 12,
    "topic": "Running Tests Inside the Built Docker Image in CI",
    "question": "In the Week 12 Lab, why run both ruff and pytest inside the built cen315-tests Docker image in CI?",
    "options": [
      "It removes any need to commit requirements.txt or test_orders.py since Docker Hub stores source.",
      "Running inside a read-only image stops CI from failing when sort_orders drops duplicate entries.",
      "Local devs and CI run ruff and pytest in the exact same pinned environment, ending host drift.",
      "Containerizing pytest lets Hypothesis test all 2^64 list permutations across cores without timeout."
    ],
    "answer": 2,
    "explanation": "Doğru Cevap: C. Week 12 Slayt 33-34: Aynı Docker image'ını hem lokalde hem CI'da koşmak, Python/ruff/pytest/hypothesis sürümlerini sabitleyip 'benim bilgisayarımda çalışıyordu' farkını ortadan kaldırır."
  },
  {
    "id": 400,
    "chapter": 12,
    "topic": "Group 1-10 CI Scope Design",
    "question": "In a microservice repo (Group 1-10 Bistro), why run only tests/unit in PR CI while Locust/ZAP run separately?",
    "options": [
      "Locust and OWASP ZAP are interactive VS Code linters that cannot launch from CLI workflows.",
      "Python branch coverage crashes whenever docker-compose.yml exists, forcing separate repos.",
      "GitHub Actions restricts pytest strictly to tests/unit, blocking load or security scripts.",
      "Unit tests run fast without Docker; Locust needs non-shared HW and ZAP needs the live stack."
    ],
    "answer": 3,
    "explanation": "Doğru Cevap: D. Week 12 Slayt 9, Week 8 Slayt 12 & Group 1-10 R3/R5 ci.yml: Hızlı PR CI sadece servise bağımlı olmayan deterministik unit testleri koşar; Locust paylaşımlı CI donanımında güvenilmez/flaky olur, ZAP ve black-box ise çalışan Docker servis yığınına ihtiyaç duyar."
  }
];
