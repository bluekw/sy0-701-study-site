window.SY0_CHAPTERS_PART1 = [
  {
    id: 1,
    code: "Ch.01",
    titleEn: "Today's Security Professional",
    titleZh: "現代資安專業與核心控制",
    pdfPages: "p.48–73",
    pageCount: 26,
    priority: "基礎必讀",
    domains: ["1.0", "3.0"],
    objectives: ["1.1", "1.2", "1.4", "3.3"],
    summary: "建立整個 Security+ 考試的語言框架：從 CIA 三要素、不可否認性、安全控制矩陣（4 類別 × 6 功能）到資料三態防護與 DLP，後續所有章節都是本章概念的延伸。",
    sections: [
      {
        titleEn: "Cybersecurity Objectives",
        titleZh: "資安核心目標（CIA 與不可否認性）",
        pdfPage: 49,
        keyPoints: [
          "<strong>機密性（Confidentiality）</strong>：確保只有經授權的主體能讀取資料；主要手段包含加密（Encryption）、存取控制（ACL）與身分驗證。",
          "<strong>完整性（Integrity）</strong>：確保資料在儲存與傳輸過程中未被未經授權竄改；常用雜湊（Hashing）、數位簽章與檔案完整性監控（FIM）。",
          "<strong>可用性（Availability）</strong>：確保授權者在需要時能穩定存取系統；依賴備援（Redundancy）、修補管理與 DDoS 防護。",
          "<strong>不可否認性（Non-repudiation）</strong>：防止發送者事後否認曾執行過特定行為或簽署訊息，實務上透過非對稱加密之<strong>數位簽章</strong>與安全稽核日誌達成。"
        ]
      },
      {
        titleEn: "Data Breach Risks",
        titleZh: "資料外洩風險與衝擊面向",
        pdfPage: 51,
        keyPoints: [
          "資料外洩的衝擊遠不止直接金錢損失，還涵蓋<strong>商譽受損（Reputational Damage）</strong>、客戶流失、營運中斷、智慧財產權外流與法規鉅額罰款。",
          "區分受保護資料類型：<strong>PII</strong>（個人識別資訊）、<strong>PHI</strong>（受保護健康資訊）、財務與支付卡資料（PCI），以及企業機密（IP）。",
          "<strong>差異分析（Gap Analysis）</strong>：比對「現行資安狀態」與「目標框架/法規要求」之間的落差，排出改善優先順序。"
        ]
      },
      {
        titleEn: "Implementing Security Controls",
        titleZh: "安全控制分類（機制類別 × 控制意圖）",
        pdfPage: 57,
        keyPoints: [
          "依<strong>實作機制（Category）</strong>分四大類：<strong>技術性（Technical）</strong>（防火牆/加密/AV）、<strong>管理性（Managerial）</strong>（政策/風險評估）、<strong>運作性（Operational）</strong>（資安訓練/警衛巡邏）、<strong>實體性（Physical）</strong>（門禁/圍籬/監視器）。",
          "依<strong>控制功能（Type）</strong>分六種：<strong>預防（Preventive）</strong>、<strong>嚇阻（Deterrent）</strong>、<strong>偵測（Detective）</strong>、<strong>矯正（Corrective）</strong>、<strong>補償（Compensating）</strong>與<strong>指導（Directive）</strong>。",
          "<strong>零信任架構（Zero Trust）</strong>：打破「內網即安全」假設，區分<strong>控制平面（Control Plane：策略引擎/管理員）</strong>與<strong>資料平面（Data Plane：策略執行點 PEP）</strong>，每次連線皆持續驗證。"
        ]
      },
      {
        titleEn: "Data Protection",
        titleZh: "資料三態保護與防外洩（DLP）",
        pdfPage: 61,
        keyPoints: [
          "<strong>資料三態</strong>：靜態資料（<strong>Data at Rest</strong>，硬碟/資料庫加密）、傳輸中資料（<strong>Data in Transit</strong>，TLS/IPsec）、使用中資料（<strong>Data in Use</strong>，記憶體安全區 Enclave/機密運算）。",
          "<strong>資料外洩防護（DLP）</strong>：監控端點（USB/列印）與網路出口（Email/HTTP），依內容關鍵字或正則表達式自動阻擋或告警敏感資料外傳。",
          "<strong>資料最小化（Data Minimization）</strong>與去識別化（遮罩 Masking、代碼化 Tokenization、匿名化）：不保存不必要的敏感資料是降低外洩風險最根本的策略。"
        ]
      }
    ],
    comparisonTable: {
      title: "SY0-701 必考：安全控制 6 大功能快速對照",
      headers: ["控制功能", "核心目的", "技術性範例", "實體／管理範例"],
      rows: [
        ["預防（Preventive）", "事前阻擋威脅發生", "防火牆規則、MFA、檔案權限", "門禁刷卡、旋轉門（Mantrap）"],
        ["嚇阻（Deterrent）", "降低攻擊者嘗試意願", "登入警語 Banner", "「內有監視錄影」告示、強光照明"],
        ["偵測（Detective）", "事中或事後發現異常", "IDS、SIEM 告警、FIM", "監視器錄影、紅外線動作感測"],
        ["矯正（Corrective）", "事件發生後修復與止血", "防毒隔離清除、備份還原、Patch", "消防灑水系統、事故應變隔離"],
        ["補償（Compensating）", "主控制無法實施時的替代方案", "對無法修補的舊設備加裝 IPS/虛擬修補", "系統權限無法細分時改由雙人覆核"],
        ["指導（Directive）", "以規則與政策引導合規行為", "群組原則提示、合規設定範本", "安全政策、SOP、逃生出口標示"]
      ]
    },
    essentials: [
      "能區分機密性（C）、完整性（I）、可用性（A）與不可否認性（Non-repudiation）的對應技術。",
      "能正確將情境中的控制措施分類為技術/管理/運作/實體，以及預防/嚇阻/偵測/矯正/補償/指導。",
      "了解資料外洩對企業造成的多重衝擊（營運、財務、商譽與法遵）。",
      "熟記資料三態（靜態、傳輸中、使用中）各自對應的保護機制。",
      "理解 DLP 如何偵測並攔截未授權資料外傳，以及資料最小化與遮罩/代碼化差異。"
    ],
    terms: [
      { term: "CIA Triad", zh: "資安金三角", desc: "Confidentiality（機密）、Integrity（完整）、Availability（可用）。" },
      { term: "Non-repudiation", zh: "不可否認性", desc: "透過數位簽章證明發送者身分與內容未改，無法事後否認。" },
      { term: "Compensating Control", zh: "補償性控制", desc: "當主要控制不可行（例如老舊工控 HMI 無法裝 AV）時採用的替代防護。" },
      { term: "Zero Trust", zh: "零信任", desc: "Never trust, always verify；依身分、設備狀態與最小權限動態放行。" },
      { term: "DLP", zh: "資料外洩防護", desc: "Data Loss Prevention，監控並阻斷敏感資料透過網路或端點流出。" },
      { term: "Tokenization", zh: "代碼化", desc: "以無意義隨機代碼取代信用卡號等敏感值，原值另存安全保管庫。" }
    ],
    practicalTip: "在 OT/工控場域（如 HMI / PLC）常因系統老舊或認證限制無法即時修補，這正是考題最常出現的「補償性控制（Compensating Control）」場景——改用網路分段、白名單與監控替代直接修補。"
  },
  {
    id: 2,
    code: "Ch.02",
    titleEn: "Cybersecurity Threat Landscape",
    titleZh: "資安威脅態勢與情資分析",
    pdfPages: "p.74–108",
    pageCount: 35,
    priority: "高頻考點",
    domains: ["2.0", "4.0"],
    objectives: ["2.1", "2.2", "2.3", "4.3"],
    summary: "拆解「誰在攻擊我們、為什麼攻擊、從哪裡進來」，以及防禦端如何運用開源情資（OSINT）、情資共享標準（STIX/TAXII）與供應鏈風險管理提前掌握威脅。",
    sections: [
      {
        titleEn: "Exploring Cybersecurity Threats",
        titleZh: "威脅行為者、動機與攻擊向量",
        pdfPage: 76,
        keyPoints: [
          "<strong>威脅行為者屬性</strong>：區分內部/外部（Internal vs. External）、資源與資金多寡、技術熟練度（Sophistication）。",
          "<strong>常見行為者類型</strong>：<strong>國家級（Nation-State / APT）</strong>資源最豐富且長期潛伏；<strong>組織犯罪（Organized Crime）</strong>以勒索與金錢獲利為主；<strong>駭客行動主義（Hacktivist）</strong>具政治/社會訴求；<strong>內部威脅（Insider Threat）</strong>最難防因已具合法權限；<strong>影子 IT（Shadow IT）</strong>屬非惡意但擴大攻擊面的內部風險；<strong>腳本小子（Script Kiddie）</strong>依賴現成工具。",
          "<strong>初始入侵向量（Threat Vectors）</strong>：電子郵件釣魚、未修補對外服務、弱憑證/預設密碼、惡意 USB/隨身碟、受感染的第三方套件與供應鏈更新機制。"
        ]
      },
      {
        titleEn: "Threat Data and Intelligence",
        titleZh: "威脅情報來源、共享與供應鏈風險",
        pdfPage: 91,
        keyPoints: [
          "<strong>情資來源</strong>：付費商業情資、開源情資（<strong>OSINT</strong>）、產業資訊分享中心（<strong>ISAC</strong>，如金融 FS-ISAC、工控 ICS-ISAC）、暗網監控與政府公告（CISA）。",
          "<strong>自動化交換標準</strong>：<strong>STIX</strong>（描述威脅情資的結構化語言格式）搭配 <strong>TAXII</strong>（傳輸 STIX 情資的應用層協定）。",
          "<strong>威脅分析框架</strong>：<strong>MITRE ATT&CK</strong>（戰術與技術矩陣）、<strong>Cyber Kill Chain</strong>（偵察→武器化→投遞→利用→安裝→C2→行動）、<strong>Diamond Model</strong>（敵手、能力、基礎設施、受害者）。",
          "<strong>供應鏈攻擊（Supply Chain Attack）</strong>：攻擊者入侵上游軟體商或硬體代工廠，透過合法簽章更新檔或預載元件滲透大量下游客戶（如 SolarWinds 案例）。"
        ]
      }
    ],
    comparisonTable: {
      title: "威脅行為者屬性快速比較表",
      headers: ["威脅行為者", "來源", "資源／技術能力", "典型動機"],
      rows: [
        ["國家級（Nation-State / APT）", "外部", "極高（國家資金、0-day 研發）", "間諜活動、關鍵基礎設施破壞、地緣政治"],
        ["組織犯罪（Organized Crime）", "外部", "高（企業化運作、RaaS）", "直接財務獲利（勒索軟體、竊取資料變現）"],
        ["駭客行動主義（Hacktivist）", "外部", "中～高", "政治、意識形態抗議、網站竄改與 DDoS"],
        ["內部威脅（Insider Threat）", "內部", "低～高（已有合法存取權）", "報復、財務誘因、或疏忽誤操作"],
        ["腳本小子（Script Kiddie）", "外部", "低（套用公開滲透工具）", "炫耀、好奇、製造混亂"],
        ["影子 IT（Shadow IT）", "內部", "視員工而定（無惡意）", "追求工作效率而私自啟用未核准雲端/軟體"]
      ]
    },
    essentials: [
      "能依情境（資金、技術、持續時間、目標）精準辨別威脅行為者類型。",
      "理解內部威脅與影子 IT 在風險本質上的差異（惡意/權限濫用 vs. 未受控管資產）。",
      "能列舉常見攻擊面：訊息平台、對外服務、無線網路、未受管端點與供應鏈。",
      "區分 STIX（資料格式）與 TAXII（傳輸協定），以及 ISAC 產業情資共享的角色。",
      "理解供應鏈風險為何特別棘手（信任邊界被繞過）及基礎防範做法（驗證雜湊/SBOM/供應商稽核）。"
    ],
    terms: [
      { term: "APT", zh: "進階持續性威脅", desc: "Advanced Persistent Threat，具高隱蔽性與長期潛伏特徵，多為國家級團隊。" },
      { term: "OSINT", zh: "開源情資", desc: "Open-Source Intelligence，從公開來源蒐集威脅與攻擊面資訊。" },
      { term: "ISAC", zh: "資訊分享與分析中心", desc: "特定產業共享威脅情資與防禦經驗的組織平台。" },
      { term: "STIX / TAXII", zh: "情資結構與交換標準", desc: "STIX 定義情資 JSON 格式，TAXII 負責以 HTTPS 交換 STIX 資料。" },
      { term: "Attack Surface", zh: "攻擊面", desc: "系統暴露在外可被攻擊者利用的所有入口點總和。" }
    ],
    practicalTip: "在檢視組織外部攻擊面時，可結合 OSINT 檢查暴露在外的連接埠與憑證資訊；若是工控設備供應鏈，務必在更新韌體前比對官方 SHA-256 雜湊值與數位簽章。"
  },
  {
    id: 3,
    code: "Ch.03",
    titleEn: "Malicious Code",
    titleZh: "惡意程式分類與入侵指標",
    pdfPages: "p.109–131",
    pageCount: 23,
    priority: "高頻考點",
    domains: ["2.0"],
    objectives: ["2.4"],
    summary: "深入辨識各類惡意軟體的傳播行為、隱藏手法與入侵徵兆（IoC），包含近年考題重點：勒索軟體、無檔案惡意程式（Fileless）、Rootkit 與殭屍網路。",
    sections: [
      {
        titleEn: "Malware",
        titleZh: "惡意軟體類型、行為特徵與緩解措施",
        pdfPage: 109,
        keyPoints: [
          "<strong>病毒（Virus）vs. 蠕蟲（Worm）</strong>：病毒需要宿主檔案與人為觸發才能感染；<strong>蠕蟲可自我複製並透過網路弱點自動橫向擴散</strong>（無須使用者互動）。",
          "<strong>木馬（Trojan）與 RAT</strong>：偽裝成正常軟體誘騙安裝，<strong>遠端存取木馬（RAT）</strong>提供攻擊者完整遠端控制能力；<strong>邏輯炸彈（Logic Bomb）</strong>平時潛伏，待特定日期或事件（如員工離職帳號被刪）才引爆。",
          "<strong>勒索軟體（Ransomware）</strong>：加密受害者檔案或鎖定系統要求贖金，現代變種常採「雙重勒索」（先竊取機密再加密）。最有效防禦為<strong>離線/不可變備份（Immutable Backup）</strong>與最小權限。",
          "<strong>Rootkit 與無檔案惡意程式（Fileless Malware）</strong>：Rootkit 潛伏於作業系統核心（Kernel）或韌體（UEFI）隱藏行程與檔案；Fileless 則直接常駐記憶體並濫用合法工具（<strong>Living off the Land</strong>，如 PowerShell/WMI）逃避傳統特徵碼防毒。",
          "<strong>間諜軟體（Spyware）、鍵盤側錄（Keylogger）、廣告軟體（Adware）與膨脹軟體（Bloatware）</strong>：重點在於是否竊取憑證/隱私或消耗資源；<strong>殭屍網路（Botnet）</strong>受 C2 伺服器指揮發動 DDoS 或挖礦（Cryptojacking）。",
          "<strong>常見惡意活動指標（IoC）</strong>：CPU/網路異常飆高、大量無法開啟且副檔名遭更改的檔案、防毒服務被關閉、異常對外 Beaconing 連線、系統出現未知排程工作或登錄檔自啟動項目。"
        ]
      }
    ],
    comparisonTable: {
      title: "常見惡意程式行為特徵與關鍵辨識點",
      headers: ["類型", "是否需人為觸發", "主要特徵 / IoC", "核心防禦與處置"],
      rows: [
        ["Worm（蠕蟲）", "否（自動擴散）", "網路流量暴增、大量掃描 SMB/RDP 等 Port", "網路分段、即時修補、關閉不必要 Port"],
        ["Trojan / RAT", "是（偽裝誘導）", "異常對外 C2 連線、未授權遠端控制與提權", "應用程式白名單、EDR、出站流量控管"],
        ["Ransomware", "視投遞方式", "大量檔案副檔名被改、出現勒索信、Volume Shadow Copy 被刪", "離線／不可變備份、立刻網路隔離、不輕易付贖"],
        ["Rootkit", "視入侵方式", "隱藏行程與檔案、一般工作管理員看不見", "Secure Boot、TPM、重灌系統（難以徹底清除）"],
        ["Fileless Malware", "常由釣魚巨集觸發", "無磁碟惡意檔，PowerShell 執行加密混淆指令", "EDR 行為監控、PowerShell 腳本區塊日誌與受限模式"],
        ["Logic Bomb", "否（條件觸發）", "特定時間點或事件發生後突然刪檔/破壞", "程式碼審查、職責分離、檔案完整性監控"]
      ]
    },
    essentials: [
      "能快速分辨 Virus、Worm、Trojan、Ransomware、Rootkit、Spyware、Keylogger、Logic Bomb 與 Botnet。",
      "理解 Fileless Malware 與 Living-off-the-Land（濫用 PowerShell/WMI）為何能繞過傳統特徵碼防毒。",
      "能從系統效能、檔案變更、異常外連與排程項目等線索判讀惡意活動指標（IoC）。",
      "熟記各類惡意程式的最佳緩解手段：離線備份防勒索、EDR 防行為型惡意程式、Secure Boot/重灌處理 Rootkit。"
    ],
    terms: [
      { term: "IoC", zh: "入侵指標", desc: "Indicator of Compromise，證實系統已被攻陷的跡象（雜湊、惡意 IP、異常行程）。" },
      { term: "C2 / C&C", zh: "命令與控制伺服器", desc: "Command and Control，攻擊者用來遠端遙控 Botnet 或木馬的主機。" },
      { term: "Fileless Malware", zh: "無檔案惡意程式", desc: "不寫入硬碟執行檔，直接駐留 RAM 並利用系統內建工具執行。" },
      { term: "Living off the Land", zh: "就地取材攻擊", desc: "濫用系統原生合法工具（PowerShell、certutil、WMI）以規避偵測。" },
      { term: "Rootkit", zh: "核心隱藏程式", desc: "竄改作業系統底層或開機區以隱藏惡意存在，通常須透過重灌徹底根除。" }
    ],
    practicalTip: "做題時看到「系統重開機後惡意程式仍在，防毒掃不到、檔案清單看不到異常，或需重建系統」優先聯想 Rootkit；看到「PowerShell 出現 `-EncodedCommand` 且硬碟無新檔」則是 Fileless Malware。"
  },
  {
    id: 4,
    code: "Ch.04",
    titleEn: "Social Engineering and Password Attacks",
    titleZh: "社交工程與密碼攻擊手法",
    pdfPages: "p.132–149",
    pageCount: 18,
    priority: "高投資報酬",
    domains: ["2.0"],
    objectives: ["2.2", "2.4"],
    summary: "本書篇幅最精煉（僅 18 頁）但考點密集度極高！完整覆蓋心理操縱原則、各種變形釣魚攻擊與密碼破解技術（暴力、字典、彩虹表、憑證填充與密碼噴灑）。",
    sections: [
      {
        titleEn: "Social Engineering and Human Vectors",
        titleZh: "社交工程心理原則與常見手法",
        pdfPage: 132,
        keyPoints: [
          "<strong>六大心理操縱原則</strong>：<strong>權威（Authority）</strong>（冒充 CEO/IT 主管）、<strong>緊急性（Urgency）</strong>（限時 1 小時停權）、<strong>稀缺性（Scarcity）</strong>、<strong>恐嚇（Intimidation）</strong>、<strong>熟悉感/信任（Familiarity）</strong>、<strong>從眾/共識（Consensus）</strong>。",
          "<strong>釣魚家族分辨</strong>：<strong>Phishing</strong>（廣撒 Email）、<strong>Spear Phishing</strong>（針對特定人員客製化）、<strong>Whaling</strong>（鎖定高階主管 C-Level）、<strong>Vishing</strong>（語音電話）、<strong>Smishing</strong>（簡訊 SMS）、<strong>BEC</strong>（商業電子郵件詐騙，如假冒主管指示匯款）。",
          "<strong>其他誘騙手法</strong>：<strong>Pretexting</strong>（編造合理背景故事套話）、<strong>Watering Hole（水坑攻擊）</strong>（入侵目標常瀏覽的網站）、<strong>Typosquatting</strong>（註冊近似拼錯網域如 `micorsoft.com`）、<strong>Brand Impersonation</strong>（假冒知名品牌）、<strong>Misinformation/Disinformation</strong>（錯誤/蓄意假訊息）。"
        ]
      },
      {
        titleEn: "Password Attacks",
        titleZh: "密碼竊取與破解攻擊比較",
        pdfPage: 140,
        keyPoints: [
          "<strong>暴力破解（Brute Force）</strong>：窮舉所有字元組合，速度慢但理論上必解；<strong>字典攻擊（Dictionary Attack）</strong>：使用常見密碼清單加速猜測。",
          "<strong>密碼噴灑（Password Spraying）</strong>：用<strong>少數幾個常見密碼</strong>（如 `Winter2026!`）橫向嘗試<strong>大量不同帳號</strong>，刻意避開單一帳號連續輸錯被鎖定（Account Lockout）的機制！",
          "<strong>憑證填充（Credential Stuffing）</strong>：拿 A 網站外洩的「帳密配對」直接自動化嘗試登入 B 網站（針對使用者重複使用密碼的習慣）。",
          "<strong>離線破解與彩虹表（Rainbow Table）</strong>：當攻擊者取得密碼雜湊檔後離線比對預先算好的雜湊表；最佳防禦為對每個密碼加上隨機 <strong>Salt（加鹽）</strong> 並使用慢速雜湊演算法（如 Argon2 / bcrypt / PBKDF2）。"
        ]
      }
    ],
    comparisonTable: {
      title: "密碼攻擊四大常考題型快速區分",
      headers: ["攻擊名稱", "測試方式（帳號 × 密碼）", "主要目的 / 特徵", "最佳防禦控制"],
      rows: [
        ["Brute Force / Dictionary", "單一帳號 × 大量密碼", "容易觸發單一帳號鎖定告警", "帳戶鎖定門檻、MFA、長密碼"],
        ["Password Spraying", "大量帳號 × 少數常見密碼", "規避單一帳號鎖定閾值", "MFA、禁用常見弱密碼清單、偵測同 IP 跨帳號失敗"],
        ["Credential Stuffing", "外洩帳密組合 × 跨站登入", "利用使用者跨站共用密碼", "MFA、禁止重複使用密碼、異常登入偵測"],
        ["Rainbow Table", "離線查表反推雜湊明文", "需先竊得雜湊資料庫（如 SAM / shadow）", "加鹽（Salting）＋ 慢速金鑰延伸（bcrypt / Argon2）"]
      ]
    },
    essentials: [
      "能從情境描述分辨 Phishing、Spear Phishing、Whaling、Vishing、Smishing、Pretexting、BEC 與 Watering Hole。",
      "能辨識攻擊者使用的心理話術原則（權威、緊急性、恐嚇、稀缺、熟悉、共識）。",
      "精準區分 Password Spraying（多帳號少密碼）與 Brute Force / Credential Stuffing 的差異。",
      "理解 Rainbow Table 攻擊原理，以及為何「加鹽（Salting）」能徹底使其失效。"
    ],
    terms: [
      { term: "Password Spraying", zh: "密碼噴灑", desc: "以 1～2 組常見密碼橫掃大量帳號，避免觸發單一帳號鎖定。" },
      { term: "Credential Stuffing", zh: "憑證填充", desc: "將其他網站外洩的帳密自動化套用到目標系統嘗試登入。" },
      { term: "Watering Hole", zh: "水坑攻擊", desc: "先入侵目標族群常造訪的合法網站，靜待目標上鉤感染。" },
      { term: "Typosquatting", zh: "錯字網域搶註", desc: "註冊與知名網站極度相似的拼錯網域誘導誤入或釣魚。" },
      { term: "BEC", zh: "商業電子郵件詐騙", desc: "Business Email Compromise，冒充高層或供應商誘騙轉帳或外洩資料。" }
    ],
    practicalTip: "記住考試口訣：只要題目提到「攻擊者為了避開 Account Lockout 政策，對公司全體員工各試一次 `Welcome123`」，答案 100% 是 **Password Spraying**；若提到「拿他站外洩資料庫重試登入」，則是 **Credential Stuffing**。"
  },
  {
    id: 5,
    code: "Ch.05",
    titleEn: "Security Assessment and Testing",
    titleZh: "弱點管理、滲透測試與稽核",
    pdfPages: "p.150–217",
    pageCount: 68,
    priority: "核心長章",
    domains: ["4.0", "5.0"],
    objectives: ["4.3", "4.4", "5.5"],
    summary: "全書第二長章節（68 頁），涵蓋 Domain 4.3 弱點管理全生命週期：從資產盤點、弱點掃描（認證/非認證）、CVSS 風險分級、滲透測試（黑/灰/白箱）到內外部稽核與賞金計畫。",
    sections: [
      {
        titleEn: "Vulnerability Management",
        titleZh: "弱點識別、威脅獵捕與掃描模式",
        pdfPage: 152,
        keyPoints: [
          "<strong>認證掃描（Credentialed Scan）vs. 非認證掃描（Non-credentialed）</strong>：非認證掃描模擬外部攻擊者視角，僅見開放服務與版本；<strong>認證掃描</strong>具讀取權限可深入檢查本機修補狀態與組態，準確率高、誤報低。",
          "<strong>主動（Active）vs. 被動（Passive）</strong>：主動掃描會發送探測封包，對老舊或敏感 <strong>OT/工控設備</strong>可能造成當機；被動監聽網路流量（如 Mirror Port）不干擾生產設備。",
          "<strong>誤報與漏報</strong>：<strong>False Positive（誤報）</strong>是安全卻報有漏洞，消耗人力；<strong>False Negative（漏報）</strong>是有漏洞卻未報，風險最高。",
          "<strong>威脅獵捕（Threat Hunting）</strong>：不等待告警觸發，主動假設已遭入侵並依情資與假說在日誌與端點中搜尋潛伏威脅。"
        ]
      },
      {
        titleEn: "Vulnerability Classification",
        titleZh: "弱點分類、CVE 與 CVSS 評分判讀",
        pdfPage: 182,
        keyPoints: [
          "<strong>CVE（Common Vulnerabilities and Exposures）</strong>：全球統一的公開弱點編號（如 `CVE-2024-xxxx`）；<strong>CWE</strong> 則是底層弱點類型分類。",
          "<strong>CVSS（Common Vulnerability Scoring System）</strong>：0.0–10.0 分數（Low 0.1–3.9、Medium 4.0–6.9、High 7.0–8.9、Critical 9.0–10.0），向量字串如 `AV:N/AC:L/PR:N/UI:N` 代表可遠端網路、低複雜度、免權限、免互動利用，危急程度極高。",
          "<strong>優先順序決策（Prioritization）</strong>：除 CVSS 基礎分數外，實務必須結合<strong>資產暴露度（是否面向網際網路）、業務關鍵性、以及是否已有公開 Exploit（如 CISA KEV）</strong>決定修補順序。"
        ]
      },
      {
        titleEn: "Penetration Testing",
        titleZh: "滲透測試模式與紅藍紫隊",
        pdfPage: 189,
        keyPoints: [
          "<strong>三種知情程度</strong>：<strong>未知環境（Unknown / Black Box）</strong>模擬真實外部駭客；<strong>已知環境（Known / White Box）</strong>提供架構圖與原始碼，深度最廣；<strong>部分已知（Partially Known / Gray Box）</strong>兼顧效率與真實性。",
          "<strong>攻防演練角色</strong>：<strong>紅隊（Red Team）</strong>模擬攻擊、<strong>藍隊（Blue Team）</strong>負責防禦監控、<strong>紫隊（Purple Team）</strong>促進紅藍雙方協作以優化偵測規則、<strong>白隊（White Team）</strong>擔任裁判與規則制定者。",
          "<strong>測試前必備文件</strong>：<strong>Rules of Engagement（RoE，交戰規則）</strong>明確界定允許測試範圍（Scope）、時間窗口與禁止項目，避免法律風險或癱瘓正式環境。",
          "<strong>Bug Bounty（漏洞賞金計畫）</strong>：邀請外部白帽研究員依規範回報漏洞並給予獎金，擴展安全測試覆蓋率。"
        ]
      },
      {
        titleEn: "Audits and Assessments",
        titleZh: "資安稽核與合規評估",
        pdfPage: 199,
        keyPoints: [
          "<strong>內部稽核（Internal Audit）</strong>：由組織內部獨立稽核單位執行，用於自我檢視與改善。",
          "<strong>外部稽核（External / Third-Party Audit）</strong>：由獨立第三方執行（如 ISO 27001 認證、PCI-DSS QSA、SOC 2 報告），具備對外公信力與<strong>合規證明（Attestation）</strong>。",
          "<strong>SCAP（Security Content Automation Protocol）</strong>：結合 CVE、CVSS、OVAL、XCCDF 等標準自動化檢查系統是否符合安全基線。"
        ]
      },
      {
        titleEn: "Vulnerability Life Cycle",
        titleZh: "弱點管理完整生命週期",
        pdfPage: 206,
        keyPoints: [
          "標準閉環流程：<strong>1. 識別與掃描（Identification）→ 2. 分析與確認（Analysis / 排除誤報）→ 3. 風險評估與排序（Prioritization）→ 4. 處置與修復（Remediation / Patching / 補償控制 / 風險接受）→ 5. 重新掃描驗證（Verification / Rescan）→ 6. 報告與追蹤</strong>。",
          "若暫無法套用官方 Patch（例如 Zero-Day 或工控系統需停機窗口），可先採 <strong>Mitigation / 補償控制</strong>（如 WAF/IPS 虛擬修補、限制來源 IP、暫停受影響服務）。"
        ]
      }
    ],
    comparisonTable: {
      title: "弱點掃描 vs. 滲透測試 vs. 資安稽核",
      headers: ["項目", "弱點掃描（Vuln Scan）", "滲透測試（Pen Test）", "資安稽核（Audit）"],
      rows: [
        ["核心目的", "自動化找出已知弱點與組態缺失", "實際嘗試利用漏洞驗證可被攻破程度", "驗證流程與系統是否符合法規或標準"],
        ["執行方式", "自動化工具定期執行（如 Nessus/OpenVAS）", "人工主導＋工具輔助，深度串聯漏洞", "文件審查、訪談、抽樣證據檢核"],
        ["對系統影響", "低（但主動掃描仍可能影響老舊設備）", "中～高（需嚴格遵循 RoE 範圍）", "極低"],
        ["關鍵產出", "弱點清單與 CVSS 優先修補建議", "攻擊路徑驗證報告與修復建議", "合規報告、不符合項與改善矯正計畫"]
      ]
    },
    essentials: [
      "能區分認證 vs. 非認證、主動 vs. 被動弱點掃描的適用情境（特別是高敏感系統）。",
      "能判讀 CVSS 向量指標（AV/AC/PR/UI），並結合資產重要性決定修補優先順序。",
      "清楚區分 False Positive（誤報）與 False Negative（漏報）的實務風險。",
      "熟記黑/灰/白箱滲透測試、RoE 交戰規則與紅/藍/紫隊職責。",
      "掌握弱點生命週期最後一定要進行「重新掃描驗證（Verification）」確認修復生效。"
    ],
    terms: [
      { term: "CVSS", zh: "通用弱點評分系統", desc: "以 0–10 分量化弱點嚴重性，常考 AV:N（網路可利用）與 PR:N（免權限）。" },
      { term: "False Negative", zh: "漏報", desc: "實際存在弱點卻未被掃描器回報，最具潛在危害。" },
      { term: "RoE", zh: "交戰規則", desc: "Rules of Engagement，滲透測試前雙方簽署的授權範圍與限制文件。" },
      { term: "Threat Hunting", zh: "威脅獵捕", desc: "主動搜尋尚未觸發既有告警的潛伏攻擊跡象。" },
      { term: "Zero-Day", zh: "零日漏洞", desc: "尚未有官方修補程式或剛曝光即遭利用的新漏洞。" }
    ],
    practicalTip: "在實體工控環境（如 PLC / HMI 網段）切勿直接執行高速主動弱點掃描，考題與實務都會選擇「被動監聽（Passive Scanning）＋ Port Mirroring」或先在測試機驗證，以免老舊嵌入式 TCP 堆疊當機。"
  },
  {
    id: 6,
    code: "Ch.06",
    titleEn: "Application Security",
    titleZh: "應用程式安全、網頁漏洞與自動化",
    pdfPages: "p.218–277",
    pageCount: 60,
    priority: "核心長章",
    domains: ["2.0", "4.0"],
    objectives: ["2.3", "2.4", "4.1", "4.3", "4.7"],
    summary: "本書第四大章（60 頁），整合安全軟體開發（SDLC / DevSecOps）、SAST/DAST 測試、OWASP 常見注入與網頁攻擊（SQLi、XSS、CSRF、Buffer Overflow），以及 Domain 4.7 必考的資安自動化與 SOAR。",
    sections: [
      {
        titleEn: "Software Assurance & Secure Coding",
        titleZh: "安全軟體開發生命週期（SDLC）與安全編碼",
        pdfPage: 220,
        keyPoints: [
          "<strong>左移安全（Shift Left）</strong>：在設計與開發初期即導入資安檢查，修復成本遠低於上線後。",
          "<strong>開發環境隔離</strong>：嚴格區隔 <strong>Development（開發）→ Testing/QA → Staging（預備）→ Production（正式）</strong>，正式機敏感資料不可直接複製到開發環境。",
          "<strong>安全編碼核心原則</strong>：<strong>輸入驗證（Input Validation）</strong>、<strong>參數化查詢（Parameterized Queries / Prepared Statements）</strong>、輸出編碼（Output Encoding）、避免硬編碼密碼（Hardcoded Credentials）、適當錯誤處理（不洩漏 Stack Trace）。"
        ]
      },
      {
        titleEn: "Software Security Testing",
        titleZh: "靜態、動態與模糊測試",
        pdfPage: 228,
        keyPoints: [
          "<strong>SAST（靜態應用程式安全測試）</strong>：白箱分析原始碼，不執行程式即可在 CI 階段抓出不安全寫法。",
          "<strong>DAST（動態應用程式安全測試）</strong>：黑箱對執行中的應用程式發送惡意請求測試漏洞。",
          "<strong>Fuzzing（模糊測試）</strong>：自動灌入大量隨機、畸形或極端邊界輸入，偵測崩潰與記憶體緩衝區溢位漏洞。",
          "<strong>軟體組成分析（SCA）與 SBOM</strong>：檢查第三方開源套件是否含已知 CVE 漏洞。"
        ]
      },
      {
        titleEn: "Injection, Auth & Web Vulnerabilities",
        titleZh: "注入、驗證授權與網頁漏洞判讀",
        pdfPage: 231,
        keyPoints: [
          "<strong>SQL Injection（SQLi）</strong>：未過濾的使用者輸入直接拼接 SQL 指令（如 `' OR '1'='1`），可竊取或刪除資料庫；<strong>根本解法為參數化查詢</strong>。",
          "<strong>Cross-Site Scripting（XSS）</strong>：在網頁注入惡意 JavaScript（分 Stored 儲存型、Reflected 反射型、DOM 型），於受害者瀏覽器執行以竊取 Cookie/Session；防禦靠<strong>輸入驗證＋輸出 HTML 編碼＋CSP 標頭</strong>。",
          "<strong>CSRF / XSRF（跨站請求偽造）</strong>：誘使已登入受害者的瀏覽器自動發送未授權狀態變更請求；防禦靠 <strong>Anti-CSRF Token</strong> 與 <code>SameSite</code> Cookie 屬性。",
          "<strong>記憶體與邏輯漏洞</strong>：<strong>Buffer Overflow（緩衝區溢位）</strong>寫入超出記憶體配置空間覆蓋返回位址（防禦：邊界檢查、ASLR、DEP/NX）；<strong>Race Condition（競爭條件 / TOCTOU）</strong>利用檢查與使用間的時間差；<strong>Directory Traversal</strong>（`../../etc/passwd`）；<strong>Privilege Escalation</strong>（水平/垂直越權）。"
        ]
      },
      {
        titleEn: "Application Security Controls & Automation",
        titleZh: "應用防護控制與自動化協作（SOAR）",
        pdfPage: 253,
        keyPoints: [
          "<strong>WAF（網頁應用程式防火牆）</strong>：運作於 OSI Layer 7，可即時攔截 SQLi、XSS、惡意 Bot 與 API 濫用。",
          "<strong>程式碼簽章（Code Signing）</strong>：驗證執行檔或腳本來源與完整性，防止遭竄改。",
          "<strong>自動化與協作（Automation & Orchestration / SOAR）</strong>：透過 Playbook 與腳本自動執行「帳號佈建、威脅情資查詢、封鎖惡意 IP、工單建立與修補驗證」。",
          "<strong>自動化利弊分析（考點 4.7）</strong>：優點為加快應變速度、減少人為錯誤、確保規則一致性；缺點為維護複雜度高、<strong>單點故障或錯誤腳本會高速放大災情</strong>，且初期建置成本較高。"
        ]
      }
    ],
    comparisonTable: {
      title: "必考網頁與記憶體攻擊：徵兆 vs. 根本修復",
      headers: ["漏洞名稱", "Log／特徵字串", "攻擊對象", "最佳根本防禦"],
      rows: [
        ["SQL Injection", "`' OR 1=1 --`、`UNION SELECT`", "後端資料庫", "參數化查詢（Prepared Statements）＋最小權限 DB 帳號"],
        ["XSS（跨站腳本）", "`<script>alert(1)</script>`", "其他使用者的瀏覽器", "輸出編碼（Output Encoding）、CSP、HttpOnly Cookie"],
        ["CSRF", "跨來源偽造狀態變更表單請求", "使用者已驗證之 Session", "Anti-CSRF Token、SameSite Cookie、重新驗證"],
        ["Directory Traversal", "`../../../../etc/passwd`", "伺服器檔案系統", "路徑正規化白名單、Chroot/隔離根目錄"],
        ["Buffer Overflow", "超長字串導致崩潰或植入 Shellcode", "應用程式記憶體", "安全記憶體語言/邊界檢查、ASLR、DEP"]
      ]
    },
    essentials: [
      "能區分 SAST（白箱原始碼）、DAST（黑箱執行期）與 Fuzzing（畸形輸入測崩潰）。",
      "看到 Log 中的攻擊字串時，能立即辨認 SQLi、XSS、Directory Traversal 與 Command Injection。",
      "牢記每種漏洞的「根本程式碼修復」：SQLi 用參數化查詢、XSS 用輸出編碼/輸入清理、CSRF 用 Anti-CSRF Token。",
      "理解 Buffer Overflow 防禦機制：ASLR（記憶體位址隨機化）與 DEP/NX（資料區不可執行）。",
      "掌握自動化與 SOAR 的優缺點與適用場景（標準化重複任務 vs. 腳本失控放大風險）。"
    ],
    terms: [
      { term: "Parameterized Query", zh: "參數化查詢", desc: "將 SQL 結構與使用者資料分離，是根除 SQL Injection 的首選做法。" },
      { term: "SAST / DAST", zh: "靜態／動態應用測試", desc: "SAST 掃原始碼；DAST 測執行中系統行為。" },
      { term: "ASLR / DEP", zh: "位址隨機化／資料執行防止", desc: "作業系統層級阻擋緩衝區溢位執行惡意程式碼的雙核心機制。" },
      { term: "WAF", zh: "網頁應用防火牆", desc: "Web Application Firewall，針對 HTTP/HTTPS Layer 7 內容過濾攻擊。" },
      { term: "SOAR", zh: "安全協作自動化與應變", desc: "Security Orchestration, Automation, and Response，以劇本串聯自動化處置。" }
    ],
    practicalTip: "在 Lab 區我們準備了真實的 Apache/Nginx Access Log 範例，讓你實際用眼睛與指令辨識 SQLi、XSS 與路徑遍歷攻擊（對應考點 2.4 與 4.9）！"
  }
];
