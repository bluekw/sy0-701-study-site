window.SY0_CHAPTERS_PART3 = [
  {
    id: 13,
    code: "Ch.13",
    titleEn: "Wireless and Mobile Security",
    titleZh: "無線網路安全與行動裝置管理",
    pdfPages: "p.592–629",
    pageCount: 38,
    priority: "重點實務",
    domains: ["2.0", "3.0", "4.0"],
    objectives: ["2.3", "2.4", "3.3", "4.1"],
    summary: "涵蓋企業 Wi-Fi 安全架構（WPA2/WPA3、802.1X/EAP、熱圖場勘與訊號外洩）、無線攻擊（Evil Twin、Rogue AP、Deauth、Jamming），以及行動裝置部署模式（BYOD/COPE/CYOD）與 MDM/UEM 控管。",
    sections: [
      {
        titleEn: "Building Secure Wireless Networks",
        titleZh: "安全無線網路設計、加密與無線攻擊防禦",
        pdfPage: 593,
        keyPoints: [
          "<strong>無線加密演進</strong>：WEP（RC4，秒破已廢）→ WPA（TKIP，已不安全）→ <strong>WPA2（AES-CCMP）</strong>→ <strong>WPA3（SAE 同時等價驗證取代容易離線爆破的 PSK 四次交握，且支援前向保密與開放網路 OWE 加密）</strong>。",
          "<strong>認證模式</strong>：個人版（Personal / PSK-SAE）共用同一組密碼；<strong>企業版（Enterprise / 802.1X + RADIUS）</strong>每位員工獨立帳密或憑證，其中 <strong>EAP-TLS</strong> 採伺服器與用戶端<strong>雙向憑證驗證</strong>，安全性最高；PEAP/EAP-TTLS 則以伺服器憑證建立加密通道再傳送帳號密碼。",
          "<strong>場勘與實體設計</strong>：透過<strong>無線場勘（Site Survey）與熱圖（Heat Map）</strong>調整 AP 擺放、天線方向與發射功率，避免訊號外溢到建築物外停車場；注意「隱藏 SSID」與「MAC 過濾」僅具輕微阻礙，<strong>不能作為真正加密替代品</strong>。",
          "<strong>常見無線攻擊</strong>：<strong>Rogue AP</strong>（員工私接未授權 AP 至公司內網）、<strong>Evil Twin</strong>（攻擊者架設同名假 SSID 誘騙連線，常搭配 <strong>Deauthentication 解除認證攻擊</strong>強迫斷線重連）、<strong>RF Jamming</strong>（無線電干擾造成 DoS）、<strong>Bluejacking（發送垃圾訊息）/ Bluesnarfing（未授權竊取藍牙資料）</strong>。"
        ]
      },
      {
        titleEn: "Managing Secure Mobile Devices",
        titleZh: "行動裝置部署模式與 MDM / UEM 控管",
        pdfPage: 614,
        keyPoints: [
          "<strong>四大部署模式</strong>：<strong>BYOD</strong>（員工自備裝置，隱私與企業資料混合度高，需靠容器化管理）、<strong>CYOD</strong>（從公司核准清單中自選）、<strong>COPE</strong>（公司發配、允許有限個人使用）、<strong>Corporate-Owned / Fully Managed</strong>（公司全權控管，安全性最高）。",
          "<strong>MDM / UEM 核心功能</strong>：強制螢幕鎖與加密、<strong>容器化（Containerization / 分區隔離公私資料）</strong>、<strong>選擇性抹除（Selective Wipe，僅刪公司資料保留私人照片，BYOD 必備）</strong>vs. <strong>全機遠端抹除（Full Remote Wipe，遺失時用）</strong>、<strong>地理圍欄（Geofencing）</strong>、強制停用未授權 Root/Jailbreak 裝置、強制軟體來源與自動更新。",
          "<strong>行動威脅</strong>：<strong>Sideloading</strong>（繞過官方商店安裝未審核 App）、<strong>Rooting（Android）/ Jailbreaking（iOS）</strong>破壞沙箱安全、SIM Swapping（盜辦 SIM 攔截簡訊 OTP）。"
        ]
      }
    ],
    comparisonTable: {
      title: "Wi-Fi 安全協定與行動部署模式速查",
      headers: ["類別", "選項", "核心機制", "考題記憶重點"],
      rows: [
        ["Wi-Fi 加密", "WPA2-Personal / Enterprise", "AES-CCMP", "PSK 易遭截取四次交握離線爆破；企業務必改用 802.1X"],
        ["Wi-Fi 加密", "WPA3-Personal (SAE)", "Simultaneous Authentication of Equals", "抵禦離線字典攻擊＋前向保密（PFS）"],
        ["EAP 驗證", "EAP-TLS", "用戶端＋伺服器雙向憑證（PKI）", "最安全的企業無線驗證標準"],
        ["無線攻擊", "Rogue AP vs. Evil Twin", "內網私接 AP vs. 冒充合法 SSID 釣魚", "Evil Twin 常搭配 Deauth 踢線誘使受害者重連假 AP"],
        ["行動管理", "BYOD + Containerization", "隔離企業 App 與個人資料", "員工離職執行 Selective Wipe，兼顧資料安全與員工隱私"]
      ]
    },
    essentials: [
      "理解 WPA3（SAE）相較 WPA2-PSK 解決了什麼弱點，以及企業環境為何必採 802.1X + RADIUS + EAP-TLS。",
      "分辨 Rogue AP、Evil Twin、Deauthentication、Jamming、Bluejacking 與 Bluesnarfing。",
      "清楚區分 BYOD、CYOD、COPE 與 Corporate-Owned 的所有權與管控強度差異。",
      "掌握 MDM 關鍵功能：Containerization、Selective Wipe（離職 BYOD）、Full Wipe（失竊）與 Geofencing。"
    ],
    terms: [
      { term: "SAE (WPA3)", zh: "同時等價驗證", desc: "WPA3 取代 PSK 的交握機制（Dragonfly），大幅降低離線密碼破解風險。" },
      { term: "EAP-TLS", zh: "雙向憑證擴充驗證協定", desc: "企業 Wi-Fi 最高安全等級驗證方式，需要完整 PKI 佈署用戶端憑證。" },
      { term: "Evil Twin", zh: "邪惡雙胞胎基地台", desc: "偽造與合法 Wi-Fi 相同 SSID 的假熱點，藉此攔截憑證或執行 On-Path 攻擊。" },
      { term: "MDM / UEM", zh: "行動裝置／統一端點管理", desc: "集中派送安全政策、強制加密、容器隔離與遠端資料抹除的平台。" },
      { term: "Selective Wipe", zh: "選擇性抹除", desc: "僅移除行動裝置中企業容器內的資料與郵件，不刪除員工個人照片與聯絡人。" }
    ],
    practicalTip: "做題時看到「員工使用個人手機（BYOD）離職了，要在不侵犯個人隱私下保護公司機密」，首選 **Containerization（容器化）＋ Selective Wipe（選擇性抹除）**！"
  },
  {
    id: 14,
    code: "Ch.14",
    titleEn: "Monitoring and Incident Response",
    titleZh: "安全監控、日誌分析與事故應變（IR）",
    pdfPages: "p.630–676",
    pageCount: 47,
    priority: "高權重（Domain 4）",
    domains: ["2.0", "4.0"],
    objectives: ["2.4", "2.5", "4.4", "4.8", "4.9"],
    summary: "直擊考試最高權重領域（Domain 4 占 28%）：必背 NIST 事故應變六階段流程、SIEM 日誌聚合與關聯、調查資料來源（Firewall/Syslog/NetFlow/PCAP/EDR），以及實戰圍堵、根除與復原步驟。",
    sections: [
      {
        titleEn: "Incident Response Cycle & Process",
        titleZh: "事故應變（IR）六階段與溝通計畫",
        pdfPage: 632,
        keyPoints: [
          "<strong>必背六階段順序（考試高頻排序題）</strong>：<strong>1. 準備（Preparation）</strong>（建政策、組 CSIRT、工具與 Playbook）→ <strong>2. 偵測與分析（Detection & Analysis）</strong>（辨別真偽事件、確認範疇）→ <strong>3. 圍堵（Containment）</strong>（立即隔離受感染網段/主機防止橫向擴散）→ <strong>4. 根除（Eradication）</strong>（清除惡意程式、重灌或修補根本漏洞）→ <strong>5. 復原（Recovery）</strong>（由乾淨備份還原並加強監控上線）→ <strong>6. 事後檢討（Lessons Learned / Post-Incident Activity）</strong>（根因分析 RCA 與更新防禦規則）。",
          "<strong>重要觀念</strong>：發現勒索軟體或入侵正在擴散時，<strong>第一優先是圍堵（隔離網路，非直接拔電源以免遺失記憶體證據！）</strong>；事後檢討階段重在改善流程而非指責個人。"
        ]
      },
      {
        titleEn: "Incident Response Data and Tools",
        titleZh: "SIEM、日誌聚合與調查資料來源",
        pdfPage: 645,
        keyPoints: [
          "<strong>SIEM（安全資訊與事件管理）</strong>：集中收集來自防火牆、AD、OS、EDR、IDS 與應用程式的日誌（Log Aggregation），透過<strong>時間同步（NTP）</strong>與關聯規則（Correlation）偵測跨系統異常並發送告警。",
          "<strong>關鍵調查資料來源（考點 4.9）</strong>：<strong>Firewall / Proxy Logs</strong>（異常對外連線與遭封鎖流量）、<strong>OS Security Logs</strong>（如 Windows Event ID 4624 成功登入 / 4625 登入失敗 / 4688 新行程建立、Linux `/var/log/auth.log`）、<strong>DNS Logs</strong>（偵測 DGA 惡意網域與 DNS Tunneling）、<strong>NetFlow / sFlow</strong>（僅記錄連線 Metadata 如來源/目的 IP、Port 與流量大小，適合看整體異常外傳）、<strong>Full Packet Capture（PCAP）</strong>（完整封包酬載，容量大但最詳盡）。",
          "<strong>日誌完整性</strong>：日誌應即時轉送至獨立的集中 Syslog/SIEM 伺服器（Write-Once / 唯讀），防止攻擊者入侵主機後刪除本機紀錄掩蓋足跡。"
        ]
      },
      {
        titleEn: "Mitigation and Recovery",
        titleZh: "止血、圍堵技術與安全復原",
        pdfPage: 662,
        keyPoints: [
          "<strong>常見圍堵與緩解手段</strong>：<strong>主機網路隔離（Isolation / Quarantine）</strong>（透過 EDR 或切換隔離 VLAN）、封鎖惡意 C2 IP/網域、停用遭盜用帳號並重設所有憑證/Kerberos TGT、套用緊急虛擬修補。",
          "<strong>根因修復與復原驗證</strong>：復原上線前務必確認漏洞已修補、惡意後門與排程均已清除，並在恢復運作後提高監控靈敏度防範攻擊者捲土重來。"
        ]
      }
    ],
    comparisonTable: {
      title: "事故應變（IR）六階段重點行動一覽",
      headers: ["階段", "核心問題", "關鍵執行項目"],
      rows: [
        ["1. Preparation（準備）", "事前準備好了嗎？", "制定 IR Plan/Playbook、組建 CSIRT、準備備份與鑑識工具箱、定期演練"],
        ["2. Detection & Analysis", "真的發生資安事件了嗎？", "檢視 SIEM/EDR 告警、比對 IoC、界定受影響主機範圍與嚴重等級"],
        ["3. Containment（圍堵）", "怎麼馬上止血防擴散？", "網路隔離受感染主機、封鎖惡意 IP、凍結被盜帳號（保留證據不貿然關機）"],
        ["4. Eradication（根除）", "如何徹底清除威脅？", "清除惡意程式、重建/重灌受感染主機（尤其 Rootkit）、修補初始入侵漏洞"],
        ["5. Recovery（復原）", "何時能安全恢復營運？", "從乾淨驗證過的備份還原資料、逐步上線驗證功能並強化監控"],
        ["6. Lessons Learned（檢討）", "下次如何不再發生？", "撰寫事件報告、執行根因分析（RCA）、更新偵測規則、政策與教育訓練"]
      ]
    },
    essentials: [
      "能流暢背出並依情境排序 IR 六大階段：準備 → 偵測分析 → 圍堵 → 根除 → 復原 → 事後檢討。",
      "理解 SIEM 仰賴集中日誌收集與精確時間同步（NTP）才能還原正確攻擊時間軸。",
      "區分 NetFlow（輕量連線摘要 Metadata）與 PCAP（完整封包內容）在事件調查上的互補角色。",
      "知道發現入侵後應優先進行網路隔離（圍堵）而非立刻關機或立刻重灌，以免破壞揮發性證據。"
    ],
    terms: [
      { term: "SIEM", zh: "安全資訊與事件管理", desc: "集中蒐集、正規化與關聯分析企業日誌，提供即時告警與事件調查視圖。" },
      { term: "NetFlow", zh: "網路流量摘要紀錄", desc: "記錄來源/目的 IP、Port、協定與位元組數等 Metadata，不含封包內文。" },
      { term: "Containment", zh: "圍堵止血", desc: "將受害系統隔離以阻止威脅橫向移動，同時保存記憶體與現場證據。" },
      { term: "RCA", zh: "根因分析", desc: "Root Cause Analysis，追查事件真正成因以於根除與檢討階段徹底改善。" },
      { term: "Playbook / Runbook", zh: "應變劇本／操作手冊", desc: "針對特定威脅（如勒索軟體、釣魚）預先定義的標準化處置步驟。" }
    ],
    practicalTip: "務必實作 Lab 2（安全 Log 判讀）與測驗區的 PBQ-2，親自從 Windows Event ID、Apache Log 與 SSH 登入紀錄中揪出入侵者，這正是 SY0-701 Domain 4.9 最愛考的題型！"
  },
  {
    id: 15,
    code: "Ch.15",
    titleEn: "Digital Forensics",
    titleZh: "數位鑑識、證據保存與監管鏈",
    pdfPages: "p.677–709",
    pageCount: 33,
    priority: "流程必背",
    domains: ["4.0"],
    objectives: ["4.8"],
    summary: "專攻數位證據在法庭與內部調查中的「可採信性（Admissibility）」：涵蓋法律保留（Legal Hold）、電子發現（e-Discovery）、證據易失性順序（Order of Volatility）、位元映像擷取、雜湊驗證與監管鏈（Chain of Custody）。",
    sections: [
      {
        titleEn: "Digital Forensic Concepts",
        titleZh: "法律保留、電子發現與證據合法性",
        pdfPage: 678,
        keyPoints: [
          "<strong>法律保留（Legal Hold）</strong>：當面臨潛在訴訟或監管調查時，法務發出正式通知，要求立即暫停相關電子郵件、日誌與檔案的例行自動刪除政策，保存所有潛在證據。",
          "<strong>電子發現（e-Discovery）</strong>：在法律訴訟程序中系統化識別、收集、檢視並提交電子儲存資訊（ESI）。",
          "<strong>監管鏈（Chain of Custody）</strong>：完整記錄每一份證物的<strong>蒐集時間、地點、經手人、移交對象、封存編號與雜湊值</strong>；一旦監管鏈斷裂，證據在法庭上可能喪失證據能力。"
        ]
      },
      {
        titleEn: "Conducting Digital Forensics & Acquisition",
        titleZh: "證據易失性順序（Order of Volatility）與擷取工具",
        pdfPage: 681,
        keyPoints: [
          "<strong>必背：證據易失性順序（RFC 3227，由最易消失 → 最持久）</strong>：<strong>1. CPU 暫存器與快取（Registers / Cache）→ 2. 系統記憶體（RAM、路由表、ARP 快取、執行中行程）→ 3. 暫存檔系統（Swap / Temp）→ 4. 本機硬碟磁碟資料 → 5. 遠端日誌與監控資料 → 6. 實體組態與網路拓撲 → 7. 離線歸檔備份媒體（磁帶/光碟）</strong>。",
          "<strong>正確擷取原則</strong>：<strong>永遠不直接在原始證物磁碟上進行分析！</strong>使用硬體<strong>防寫器（Write Blocker）</strong>保護原碟，透過 <code>dd</code> / <code>FTK Imager</code> 等工具建立<strong>位元級完整映像（Bit-level / Forensic Image）</strong>，再於副本上分析。",
          "<strong>完整性驗證</strong>：擷取前與擷取後立即對原碟與映像檔計算密碼學雜湊（<strong>SHA-256</strong>），證明分析副本與原始證據一字未差。",
          "<strong>行動裝置扣押</strong>：將查扣手機放入<strong>法拉第袋（Faraday Bag）</strong>或開啟飛航模式，防止攻擊者遠端發送 Wipe 指令清除證據。"
        ]
      },
      {
        titleEn: "Reporting & Forensic Intelligence",
        titleZh: "鑑識報告撰寫與情資回饋",
        pdfPage: 701,
        keyPoints: [
          "<strong>時間軸重建（Timeline Reconstruction）</strong>：整合跨主機系統時間（注意時區與 UTC 校正）、檔案 MAC 時間戳（Modified/Accessed/Created）與日誌事件，客觀還原經過。",
          "<strong>鑑識報告原則</strong>：內容須客觀、精確、僅陳述可驗證事實與證據佐證，避免主觀臆測，並區分高層摘要（Executive Summary）與技術附錄（含雜湊值與工具版本）。",
          "將鑑識過程提取的惡意檔案雜湊、C2 網域與手法回饋給 SOC 與 SIEM/EDR 團隊，強化未來防禦。"
        ]
      }
    ],
    comparisonTable: {
      title: "證據易失性順序（Order of Volatility）優先擷取表",
      headers: ["擷取順序", "證據來源", "為何需優先擷取？"],
      rows: [
        ["第 1 優先", "CPU 暫存器與快取（Registers / Cache）", "奈秒級變動，幾乎瞬間覆寫"],
        ["第 2 優先", "RAM 記憶體、執行中行程、網路連線、ARP/路由表", "一斷電立即歸零；內含解密後金鑰與 Fileless 惡意程式"],
        ["第 3 優先", "暫存檔案與分頁檔（Temp / Swap / Pagefile）", "系統運作或重開機時容易被覆蓋"],
        ["第 4 優先", "本機硬碟與非揮發性儲存（HDD / SSD）", "斷電仍保留，須加裝 Write Blocker 做位元映像"],
        ["第 5 優先", "遠端日誌與網路監控資料（Syslog / SIEM）", "儲存於他機，較不易受本機關機影響（但受保留期限限制）"],
        ["第 6 優先", "離線歸檔備份（冷儲存／磁帶／光碟）", "保存最穩定，可留待最後檢視"]
      ]
    },
    essentials: [
      "能精準排列證據易失性順序（CPU 快取 → RAM/網路狀態 → 暫存檔 → 硬碟 → 遠端日誌 → 歸檔媒體）。",
      "牢記鑑識鐵律：使用 Write Blocker、做位元級映像副本分析、全程計算 SHA-256 驗證完整性、維持不斷裂的 Chain of Custody。",
      "理解 Legal Hold（暫停自動刪檔保存證據）與 e-Discovery 的法律意義。",
      "知道查扣行動裝置須以 Faraday Bag 阻隔訊號，防止遠端清除證據。"
    ],
    terms: [
      { term: "Order of Volatility", zh: "證據易失性順序", desc: "決定鑑識蒐證先後次序的準則，從最易消逝的記憶體優先擷取。" },
      { term: "Chain of Custody", zh: "證據監管鏈", desc: "記錄證物自取得至呈堂每一步經手與保管歷史的文件，確保法律證據力。" },
      { term: "Write Blocker", zh: "防寫裝置", desc: "硬體或軟體介面，允許唯讀擷取原始證物硬碟，杜絕任何意外寫入破壞證據。" },
      { term: "Legal Hold", zh: "法律保留", desc: "因應訴訟或調查要求，凍結例行資料銷毀與覆寫排程之正式指令。" },
      { term: "Bit-Level Image", zh: "位元級映像", desc: "逐位元複製整個磁碟（含未配置空間與已刪除殘留資料），有別於一般檔案複製。" }
    ],
    practicalTip: "你先前在 WSL 使用過的 `dd` 指令搭配 `sha256sum`，正是數位鑑識建立位元映像與驗證雜湊的核心基礎！記得到測驗區挑戰 **PBQ-3 易失性順序排序題**。"
  },
  {
    id: 16,
    code: "Ch.16",
    titleEn: "Security Governance and Compliance",
    titleZh: "資安治理、政策文件、變更管理與合規",
    pdfPages: "p.710–768",
    pageCount: 59,
    priority: "核心長章",
    domains: ["1.0", "2.0", "5.0"],
    objectives: ["1.3", "2.5", "5.1", "5.3", "5.4", "5.6"],
    summary: "本書第五大章（59 頁）也是 Domain 5（占 20%）的基石！涵蓋治理文件四階層、變更管理流程（考點 1.3）、人事安全、第三方供應商合約（SLA/MOU/NDA/BAA）、法規合規與資安意識訓練。",
    sections: [
      {
        titleEn: "Security Governance & Policy Documents",
        titleZh: "資安治理與文件四層架構",
        pdfPage: 713,
        keyPoints: [
          "<strong>治理（Governance）vs. 管理（Management）</strong>：董事會與高層制定策略方向與監督（治理）；管理層負責日常執行與落實控制。",
          "<strong>政策文件四階層（強制力高→低）</strong>：<strong>1. Policy（政策，強制）</strong>高層原則方向（如 AUP 可接受使用政策、密碼政策）；<strong>2. Standard（標準，強制）</strong>具體可量化的技術要求（如密碼至少 14 字元、加密必用 AES-256）；<strong>3. Procedure（程序 / SOP，強制）</strong>逐步操作指南；<strong>4. Guideline（指引，非強制）</strong>建議性質的最佳實務。",
          "<strong>例外流程（Exception Process）</strong>：當特定系統（如老舊設備）無法符合政策時，須經書面申請、風險評估、加裝補償控制、高層核准並設定<strong>到期日定期覆核</strong>。"
        ]
      },
      {
        titleEn: "Change Management",
        titleZh: "變更管理流程與資安影響（考點 1.3）",
        pdfPage: 729,
        keyPoints: [
          "<strong>為何變更管理攸關資安？</strong>未經審核的臨時修改最容易造成系統停機（破壞可用性）或誤開防火牆洞口（破壞機密性）。",
          "<strong>標準變更管理要素</strong>：提交變更請求（RFC）→ <strong>影響分析（Impact Analysis）</strong>與風險評估 → <strong>CAB（變更諮詢委員會）核准</strong> → 沙箱測試 → 排定<strong>維護窗口（Maintenance Window）</strong>與通知受影響者 → 準備<strong>回滾計畫（Backout / Rollback Plan）</strong> → 執行變更 → 驗證並更新文件與資產圖表。"
        ]
      },
      {
        titleEn: "Personnel & Third-Party Risk Management",
        titleZh: "人事安全控管與第三方供應鏈合約",
        pdfPage: 735,
        keyPoints: [
          "<strong>人事控制</strong>：背景查核、<strong>職責分離（Separation of Duties）</strong>防單人舞弊、<strong>職務輪調（Job Rotation）</strong>與<strong>強制休假（Mandatory Vacation）</strong>揭露潛在舞弊、離職即時收回權限與門禁。",
          "<strong>第三方與供應商評估</strong>：透過安全問卷、獨立稽核報告（SOC 2）、實地檢查與<strong>稽核權（Right-to-Audit）</strong>評估供應商風險。",
          "<strong>必考合約縮寫</strong>：<strong>NDA</strong>（保密協議）、<strong>SLA</strong>（服務水準協議，明訂可用率與回應時間與罰則）、<strong>MOU / MOA</strong>（合作備忘錄，表達雙方意願與責任分工）、<strong>MSA</strong>（主服務協議）、<strong>SOW</strong>（工作說明書，詳列專案交付與時程）、<strong>ISA</strong>（系統互連安全協議，規範兩組織網路連線技術安全要求）、<strong>BAA</strong>（HIPAA 醫療業務夥伴協議）。"
        ]
      },
      {
        titleEn: "Laws, Frameworks & Security Awareness",
        titleZh: "法規合規、標準框架與資安意識訓練",
        pdfPage: 742,
        keyPoints: [
          "<strong>核心法規與標準</strong>：<strong>GDPR</strong>（歐盟個資法，強調當事人權利與 72 小時通報）、<strong>HIPAA</strong>（美國醫療隱私 PHI）、<strong>PCI-DSS</strong>（信用卡產業安全標準，屬產業自律非法律但具契約罰則）、<strong>SOX</strong>（企業財務內控）。",
          "<strong>主流框架</strong>：<strong>NIST CSF 2.0</strong>（Govern、Identify、Protect、Detect、Respond、Recover）、<strong>NIST RMF</strong>、<strong>ISO/IEC 27001</strong>（ISMS 資訊安全管理系統）、<strong>CIS Controls</strong>。",
          "<strong>資安意識訓練（考點 5.6）</strong>：依角色客製化內容（高管防 Whaling、開發者學安全編碼、一般員工防釣魚），定期舉辦<strong>模擬釣魚演練（Phishing Campaign）</strong>並追蹤點擊率與回報率成效。"
        ]
      }
    ],
    comparisonTable: {
      title: "必背第三方合約文件速查表（Domain 5.3 高頻考點）",
      headers: ["縮寫", "英文全名", "核心用途", "考題關鍵字"],
      rows: [
        ["NDA", "Non-Disclosure Agreement", "保護雙方交換之機密商業資訊不得外洩", "保密、防止資訊外流"],
        ["SLA", "Service Level Agreement", "明訂服務可用率（如 99.9%）、修復時限與違約賠償", "Uptime、回應時間、效能承諾"],
        ["MOU / MOA", "Memorandum of Understanding", "界定雙方合作意向與大方向責任分工", "較正式合約彈性，確認合作意圖"],
        ["ISA", "Interconnection Security Agreement", "規範兩組織 IT 系統互連時之技術安全介面與加密要求", "跨公司網路／系統介接安全"],
        ["SOW", "Statement of Work", "定義特定外包專案之交付標的、範圍、里程碑與費用", "具體專案範圍與交付物"],
        ["MSA", "Master Service Agreement", "長期合作之總架構條款，後續各專案以 SOW 補充", "長期商業合作主約"]
      ]
    },
    essentials: [
      "能區分 Policy、Standard、Procedure 與 Guideline 的強制程度與用途。",
      "熟記變更管理流程必備要素：CAB 審批、影響分析、維護窗口、回滾計畫（Backout Plan）與文件更新。",
      "清楚分辨 NDA、SLA、MOU、ISA、SOW 與 MSA 的適用情境。",
      "理解職務輪調、強制休假與職責分離如何防範與揭露內部舞弊。",
      "辨識 GDPR、HIPAA、PCI-DSS、NIST CSF 與 ISO 27001 的適用領域，以及模擬釣魚訓練指標。"
    ],
    terms: [
      { term: "CAB", zh: "變更諮詢委員會", desc: "Change Advisory Board，跨部門審查重大系統變更的風險與時機。" },
      { term: "Backout Plan", zh: "回滾復原計畫", desc: "系統變更失敗時能迅速退回原始穩定狀態的預先規劃步驟。" },
      { term: "AUP", zh: "可接受使用政策", desc: "Acceptable Use Policy，規範員工使用公司電腦、網路與系統的行為準則。" },
      { term: "ISA", zh: "互連安全協議", desc: "明確定義兩個不同組織系統互連時的加密、防火牆與存取技術規範。" },
      { term: "NIST CSF", zh: "NIST 網路安全框架", desc: "提供企業建置與評估資安計畫的通用核心功能架構（治理/識別/保護/偵測/回應/復原）。" }
    ],
    practicalTip: "你先前研究過的 Smoke Test / Full Test 發布驗證流程，對應的正是本章的 **Change Management（變更管理）＋ 測試環境驗證 ＋ 回滾計畫**！遇到考題問「升級失敗導致業務中斷，最缺少哪項變更管理文件？」，答案就是 **Backout / Rollback Plan**。"
  },
  {
    id: 17,
    code: "Ch.17",
    titleEn: "Risk Management and Privacy",
    titleZh: "風險量化分析、災難復原指標與隱私治理",
    pdfPages: "p.769–807",
    pageCount: 39,
    priority: "公式必考",
    domains: ["3.0", "5.0"],
    objectives: ["3.3", "3.4", "5.1", "5.2"],
    summary: "全書壓軸章節！必考定量風險公式（SLE、ARO、ALE）、風險處置四大策略、風險登錄簿（Risk Register）、業務衝擊分析（BIA）四大時間指標（RTO/RPO/MTTR/MTBF），以及資料角色與隱私治理。",
    sections: [
      {
        titleEn: "Analyzing Risk (Qualitative vs. Quantitative)",
        titleZh: "定性與定量風險分析（必考數學公式）",
        pdfPage: 771,
        keyPoints: [
          "<strong>定性風險分析（Qualitative）</strong>：以主觀等級（高/中/低 或 1–5 分）搭配風險矩陣（發生機率 × 衝擊程度）快速排序，省時且不需精確財務數據。",
          "<strong>定量風險分析（Quantitative，必背公式！）</strong>：<br>• <strong>SLE（單次預期損失）= AV（資產價值）× EF（暴露係數，0%–100%）</strong><br>• <strong>ALE（年度預期損失）= SLE × ARO（年度發生率）</strong><br>範例：伺服器價值 $100,000，火災會損毀 50%（EF = 0.5），每 10 年可能發生 1 次（ARO = 0.1）→ SLE = $50,000，ALE = $5,000。若安全方案年費超過 $5,000，則不具財務效益！",
          "<strong>固有風險 vs. 殘餘風險</strong>：實施控制前為<strong>固有風險（Inherent Risk）</strong>；實施控制後剩餘的為<strong>殘餘風險（Residual Risk）</strong>，須落於組織<strong>風險胃納（Risk Appetite / Tolerance）</strong>內。"
        ]
      },
      {
        titleEn: "Managing & Tracking Risk",
        titleZh: "風險處置四策略與風險登錄簿",
        pdfPage: 780,
        keyPoints: [
          "<strong>四大風險處置策略</strong>：<strong>規避（Avoidance）</strong>（徹底停止高風險業務或撤除系統）、<strong>緩解（Mitigation / Reduction）</strong>（部署安全控制降低機率或衝擊，最常用）、<strong>轉移（Transference）</strong>（購買資安保險或外包給第三方承擔財務風險）、<strong>接受（Acceptance）</strong>（當防護成本高於損失時，經管理層書面核准承擔風險）。",
          "<strong>風險登錄簿（Risk Register）</strong>：集中追蹤每一項已識別風險的描述、風險擁有者（Risk Owner）、固有/殘餘風險等級、處置計畫與檢視狀態；搭配 <strong>KRI（關鍵風險指標）</strong>持續監控風險趨勢。"
        ]
      },
      {
        titleEn: "Disaster Recovery & Business Impact Analysis",
        titleZh: "業務衝擊分析（BIA）與四大時間指標",
        pdfPage: 790,
        keyPoints: [
          "<strong>BIA（業務衝擊分析）</strong>：找出組織最關鍵的業務流程、系統相依性以及能容忍的最大中斷時間，作為 BCP/DRP 設計基礎。",
          "<strong>必考四大指標</strong>：<strong>RTO（復原時間目標）</strong>＝系統當機後必須在多久內恢復運作；<strong>RPO（復原點目標）</strong>＝最多能容忍遺失多少時間的資料（決定備份頻率）；<strong>MTTR（平均修復時間）</strong>＝故障後實際修好平均需時；<strong>MTBF（平均無故障時間）</strong>＝硬體或系統兩次故障間的平均可靠運行時間（越大越可靠）。"
        ]
      },
      {
        titleEn: "Privacy & Data Roles",
        titleZh: "隱私保護、資料分類與資料角色職責",
        pdfPage: 792,
        keyPoints: [
          "<strong>資料分類（Data Classification）</strong>：商業常見（Public / Internal / Confidential / Restricted）；政府軍事（Unclassified / Confidential / Secret / Top Secret）。",
          "<strong>關鍵資料角色（GDPR / 治理必考）</strong>：<strong>Data Owner（資料擁有者）</strong>通常是決定分類與存取權的高層主管；<strong>Data Custodian / Steward（資料保管者）</strong>是執行備份、加密與權限設定的 IT 人員；<strong>Data Controller（資料控管者）</strong>決定個資收集目的與方式（如電商公司）；<strong>Data Processor（資料處理者）</strong>受控管者委託代為處理個資（如雲端薪資或 CRM 廠商）；<strong>Data Subject（資料當事人）</strong>即被收集個資的個人；<strong>DPO（資料保護官）</strong>監督隱私合規。",
          "<strong>資料主權（Data Sovereignty）</strong>：資料受其「實體儲存所在國家/地區」之法律管轄（跨國雲端選區域必看）。"
        ]
      }
    ],
    comparisonTable: {
      title: "BIA 四大復原指標與風險處置四策略速記",
      headers: ["類別", "名詞", "定義重點", "實務對應舉例"],
      rows: [
        ["BIA 指標", "RPO（復原點目標）", "往前看：最多可容忍遺失幾小時的資料", "RPO = 1 小時 → 至少每小時備份／同步一次"],
        ["BIA 指標", "RTO（復原時間目標）", "往後看：中斷後多久內系統須恢復上線", "RTO = 2 小時 → 需採熱站或雲端自動切換"],
        ["BIA 指標", "MTBF（平均無故障時間）", "可靠度指標：設備正常運作的平均間隔", "數值越高代表硬體越穩定耐用"],
        ["BIA 指標", "MTTR（平均修復時間）", "維護指標：故障發生到修好的平均耗時", "準備備品（Spare Parts）可顯著降低 MTTR"],
        ["風險策略", "Transference（轉移）", "將財務損失轉嫁第三方", "購買網路資安保險（Cyber Insurance）"],
        ["風險策略", "Avoidance（規避）", "終止風險來源活動", "關閉無法修補且非核心的舊對外服務"]
      ]
    },
    essentials: [
      "能正確心算定量風險公式：SLE = AV × EF，ALE = SLE × ARO，並依 ALE 判斷控制措施是否具成本效益。",
      "清楚區分風險規避（Avoid）、緩解（Mitigate）、轉移（Transfer）與接受（Accept）。",
      "背熟 RPO（資料遺失容忍度）vs. RTO（停機時間容忍度）與 MTTR vs. MTBF。",
      "精準分辨 Data Owner、Data Custodian、Data Controller、Data Processor 與 DPO 職責。",
      "理解資料主權（Data Sovereignty）與隱私衝擊評估（PIA）在跨國雲端與新系統導入時的重要性。"
    ],
    terms: [
      { term: "ALE = SLE × ARO", zh: "年度預期損失公式", desc: "定量風險分析核心：SLE（單次損失）= 資產價值 × 暴露係數；乘上年度發生次數得 ALE。" },
      { term: "RTO / RPO", zh: "復原時間／復原點目標", desc: "RTO 管「多久修好」，RPO 管「最多掉多少資料（決定備份間隔）」。" },
      { term: "Risk Register", zh: "風險登錄簿", desc: "集中記錄組織所有已識別風險、負責人、嚴重度與緩解追蹤進度的活文件。" },
      { term: "Controller vs. Processor", zh: "資料控管者 vs. 處理者", desc: "控管者決定為何與如何蒐集個資；處理者依控管者指示代為處理（如雲端商）。" },
      { term: "Data Sovereignty", zh: "資料主權", desc: "數位資料受其物理存放地所屬國家法規約束的原則。" }
    ],
    practicalTip: "考試超愛考 RPO 與 RTO 的區分：只要題目提到「**每 4 小時做一次備份，最多允許遺失 4 小時交易資料**」，這叫 **RPO**；提到「**機房停電後 2 小時內網站必須恢復服務**」，這叫 **RTO**！"
  }
];
