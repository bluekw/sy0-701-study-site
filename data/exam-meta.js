window.SY0_META = {
  book: {
    title: "CompTIA Security+ Study Guide with over 500 Practice Test Questions: Exam SY0-701",
    edition: "9th Edition (Sybex / Wiley)",
    authors: "Mike Chapple, David Seidl",
    isbn: "978-1394211418",
    pdfPages: 936,
    chapterCount: 17,
    bodyPageRange: "p.48 – p.807",
    disclaimer: "本網站依書本 17 章結構與 CompTIA 官方 SY0-701 考綱原創編寫繁體中文教材、實作 Lab 與情境試題，不包含原書版權內文與 Sybex 原版題庫。"
  },
  exam: {
    code: "SY0-701",
    maxQuestions: 90,
    durationMinutes: 90,
    passingScore: 750,
    maxScore: 900,
    questionTypes: "選擇題（單選/複選）＋ PBQ 實作模擬題"
  },
  domains: [
    {
      id: "1.0",
      nameEn: "General Security Concepts",
      nameZh: "一般資安概念",
      weight: 12,
      color: "#38bdf8",
      chapters: [1, 7, 8, 9, 11, 12, 16],
      desc: "安全控制分類、CIA 三要素、Zero Trust 零信任、變更管理與密碼學解決方案。"
    },
    {
      id: "2.0",
      nameEn: "Threats, Vulnerabilities, and Mitigations",
      nameZh: "威脅、弱點與緩解",
      weight: 22,
      color: "#f43f5e",
      chapters: [2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16],
      desc: "威脅行為者與動機、攻擊向量、系統與應用弱點、惡意活動指標（IoC）與企業緩解措施。"
    },
    {
      id: "3.0",
      nameEn: "Security Architecture",
      nameZh: "資安架構",
      weight: 18,
      color: "#a855f7",
      chapters: [1, 9, 10, 11, 12, 13, 17],
      desc: "雲端/混合/無伺服器/ICS 等架構安全、企業網路基礎建設設計、資料保護策略與高韌性復原。"
    },
    {
      id: "4.0",
      nameEn: "Security Operations",
      nameZh: "資安維運",
      weight: 28,
      color: "#10b981",
      chapters: [2, 5, 6, 8, 10, 11, 12, 13, 14, 15],
      desc: "考試占比最高（28%）：端點與網路強化、資產與弱點管理、SIEM 監控、IAM、自動化、事故應變與數位鑑識。"
    },
    {
      id: "5.0",
      nameEn: "Security Program Management and Oversight",
      nameZh: "資安計畫管理與治理",
      weight: 20,
      color: "#f59e0b",
      chapters: [5, 16, 17],
      desc: "資安治理政策、風險管理與量化計算、第三方供應鏈評估、法規合規、稽核與資安意識訓練。"
    }
  ],
  objectives: [
    { id: "1.1", domain: "1.0", en: "Compare and contrast various types of security controls", zh: "比較各類安全控制（類別與功能）", chapters: [1] },
    { id: "1.2", domain: "1.0", en: "Summarize fundamental security concepts", zh: "歸納資安核心觀念（CIA、AAA、Zero Trust、實體安全）", chapters: [1, 8, 9, 12] },
    { id: "1.3", domain: "1.0", en: "Explain the importance of change management processes and the impact to security", zh: "說明變更管理流程與其資安影響", chapters: [16] },
    { id: "1.4", domain: "1.0", en: "Explain the importance of using appropriate cryptographic solutions", zh: "說明選用適當密碼學與 PKI 方案的重要性", chapters: [1, 7, 11] },

    { id: "2.1", domain: "2.0", en: "Compare and contrast common threat actors and motivations", zh: "比較常見威脅行為者屬性與動機", chapters: [2] },
    { id: "2.2", domain: "2.0", en: "Explain common threat vectors and attack surfaces", zh: "說明常見威脅向量與攻擊面", chapters: [2, 4] },
    { id: "2.3", domain: "2.0", en: "Explain various types of vulnerabilities", zh: "說明應用、OS、硬體、雲端與供應鏈弱點", chapters: [2, 6, 7, 10, 11, 13] },
    { id: "2.4", domain: "2.0", en: "Given a scenario, analyze indicators of malicious activity", zh: "依情境分析惡意程式、網路與應用攻擊指標", chapters: [3, 4, 6, 9, 12, 13, 14] },
    { id: "2.5", domain: "2.0", en: "Explain the purpose of mitigation techniques used to secure the enterprise", zh: "說明企業常用緩解與防禦技術之目的", chapters: [8, 11, 12, 14, 16] },

    { id: "3.1", domain: "3.0", en: "Compare and contrast security implications of different architecture models", zh: "比較雲端、虛擬化、微服務與 ICS/SCADA 架構安全意涵", chapters: [9, 10, 11, 12] },
    { id: "3.2", domain: "3.0", en: "Given a scenario, apply security principles to secure enterprise infrastructure", zh: "依情境套用企業網路與設備安全配置原則", chapters: [12] },
    { id: "3.3", domain: "3.0", en: "Compare and contrast concepts and strategies to protect data", zh: "比較資料分類、三態保護與防外洩策略", chapters: [1, 10, 13, 17] },
    { id: "3.4", domain: "3.0", en: "Explain the importance of resilience and recovery in security architecture", zh: "說明高可用性、備份與災難復原架構之重要性", chapters: [9, 17] },

    { id: "4.1", domain: "4.0", en: "Given a scenario, apply common security techniques to computing resources", zh: "依情境對運算資源套用安全強化技術", chapters: [6, 10, 11, 12, 13] },
    { id: "4.2", domain: "4.0", en: "Explain the security implications of proper hardware, software, and data asset management", zh: "說明軟硬體與資料資產生命週期管理之資安意涵", chapters: [11] },
    { id: "4.3", domain: "4.0", en: "Explain various activities associated with vulnerability management", zh: "說明弱點掃描、分級（CVSS）、修補與驗證活動", chapters: [2, 5, 6] },
    { id: "4.4", domain: "4.0", en: "Explain security alerting and monitoring concepts and tools", zh: "說明資安告警、SIEM、EDR 與監控工具概念", chapters: [5, 11, 12, 14] },
    { id: "4.5", domain: "4.0", en: "Given a scenario, modify enterprise capabilities to enhance security", zh: "依情境調整防火牆、IDS/IPS、DLP 與端點能力以強化安全", chapters: [11, 12] },
    { id: "4.6", domain: "4.0", en: "Given a scenario, implement and maintain identity and access management", zh: "依情境建置與維護 IAM（SSO、MFA、PAM、存取控制）", chapters: [8] },
    { id: "4.7", domain: "4.0", en: "Explain the importance of automation and orchestration related to secure operations", zh: "說明自動化腳本與 SOAR 協作於資安維運的角色", chapters: [6] },
    { id: "4.8", domain: "4.0", en: "Explain appropriate incident response activities", zh: "說明事故應變流程與數位鑑識處置活動", chapters: [14, 15] },
    { id: "4.9", domain: "4.0", en: "Given a scenario, use data sources to support an investigation", zh: "依情境運用 Log、NetFlow、封包與端點資料協助調查", chapters: [14] },

    { id: "5.1", domain: "5.0", en: "Summarize elements of effective security governance", zh: "歸納有效資安治理之政策、標準與角色職責", chapters: [16, 17] },
    { id: "5.2", domain: "5.0", en: "Explain elements of the risk management process", zh: "說明風險識別、評估（定量/定性）與處置流程", chapters: [17] },
    { id: "5.3", domain: "5.0", en: "Explain the processes associated with third-party risk assessment and management", zh: "說明供應商與第三方風險評估與合約控管流程", chapters: [16] },
    { id: "5.4", domain: "5.0", en: "Summarize elements of effective security compliance", zh: "歸納法規合規報告、罰則與隱私遵循要件", chapters: [16] },
    { id: "5.5", domain: "5.0", en: "Explain types and purposes of audits and assessments", zh: "說明內部/外部稽核、滲透測試與合規評估之目的", chapters: [5] },
    { id: "5.6", domain: "5.0", en: "Given a scenario, implement security awareness practices", zh: "依情境推動釣魚演練與資安意識教育訓練", chapters: [16] }
  ]
};
