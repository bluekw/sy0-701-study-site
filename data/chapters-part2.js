window.SY0_CHAPTERS_PART2 = [
  {
    id: 7,
    code: "Ch.07",
    titleEn: "Cryptography and the PKI",
    titleZh: "密碼學、數位簽章與 PKI 基礎建設",
    pdfPages: "p.278–338",
    pageCount: 61,
    priority: "核心長章",
    domains: ["1.0", "2.0"],
    objectives: ["1.4", "2.3"],
    summary: "本書第三大章（61 頁），深入拆解現代密碼學：對稱/非對稱加密、雜湊、數位簽章、X.509 憑證與 PKI 驗證（CRL/OCSP/Stapling）、密碼攻擊，以及後量子密碼（PQC）與同態加密等新興議題。",
    sections: [
      {
        titleEn: "Goals & Concepts of Cryptography",
        titleZh: "密碼學四大目標與核心概念",
        pdfPage: 280,
        keyPoints: [
          "<strong>四大目標</strong>：<strong>機密性</strong>（加密）、<strong>完整性</strong>（雜湊）、<strong>驗證</strong>（數位簽章/憑證）、<strong>不可否認性</strong>（發送者私鑰簽章）。",
          "<strong>Kerckhoffs 原則</strong>：密碼系統的安全性應完全取決於<strong>金鑰保密</strong>，而非演算法保密（反面教材即 Security through Obscurity）。",
          "<strong>核心術語</strong>：<strong>明文（Plaintext）</strong>、<strong>密文（Ciphertext）</strong>、<strong>鹽值（Salt，防彩虹表）</strong>、<strong>初始向量（IV / Nonce，確保同明文每次加密結果不同）</strong>、<strong>金鑰延伸（Key Stretching：PBKDF2/bcrypt/Argon2）</strong>。"
        ]
      },
      {
        titleEn: "Symmetric vs. Asymmetric Cryptography",
        titleZh: "對稱加密 vs. 非對稱加密演算法",
        pdfPage: 303,
        keyPoints: [
          "<strong>對稱加密（Symmetric）</strong>：加解密使用<strong>同一把共享金鑰</strong>，運算速度快、適合大量資料加密（如磁碟/TLS 傳輸內容）；缺點是金鑰交換困難與金鑰數量暴增。必背演算法：<strong>AES（128/192/256-bit，現代標準，GCM 模式兼具加密與驗證）</strong>、ChaCha20；已淘汰/弱：DES、3DES、RC4。",
          "<strong>非對稱加密（Asymmetric / Public-Key）</strong>：使用公鑰＋私鑰成對金鑰，解決金鑰交換問題並支援數位簽章，但運算速度慢。必背演算法：<strong>RSA</strong>（大質數因數分解）、<strong>ECC（橢圓曲線，較短金鑰即達高強度，適合行動與 IoT）</strong>、<strong>Diffie-Hellman（DH/ECDHE 金鑰交換，搭配臨時金鑰達成 PFS 完美前向保密）</strong>。",
          "<strong>混合式加密（Hybrid，如 TLS）</strong>：先用非對稱（RSA/ECDHE）安全交換對稱會話金鑰（Session Key），再用對稱（AES-GCM）高速加密實際資料。"
        ]
      },
      {
        titleEn: "Hash Functions & Digital Signatures",
        titleZh: "雜湊函式與數位簽章運作流程",
        pdfPage: 310,
        keyPoints: [
          "<strong>雜湊（Hashing）</strong>：單向不可逆、輸入任意長度皆產生固定長度摘要（Digest），具抗碰撞性（Collision Resistance）。安全標準：<strong>SHA-256 / SHA-384 / SHA-512 / SHA-3</strong>；已不安全（存在碰撞弱點）：<strong>MD5、SHA-1</strong>。",
          "<strong>HMAC</strong>：結合密鑰與雜湊值，同時驗證完整性與發送者身分。",
          "<strong>數位簽章（Digital Signature）運作</strong>：發送者計算訊息雜湊 → 用<strong>發送者私鑰</strong>加密雜湊產生簽章 → 接收者用<strong>發送者公鑰</strong>解密簽章並比對自行計算的雜湊值 → 達成<strong>完整性＋身分驗證＋不可否認性</strong>。"
        ]
      },
      {
        titleEn: "Public Key Infrastructure (PKI) & Hardware",
        titleZh: "公開金鑰基礎建設（PKI）與硬體安全模組",
        pdfPage: 316,
        keyPoints: [
          "<strong>PKI 角色</strong>：<strong>CA（憑證授權機構）</strong>簽發與撤銷憑證、<strong>RA（註冊機構）</strong>核驗申請者身分、<strong>CSR（憑證簽署請求）</strong>內含公鑰與網域資訊。",
          "<strong>憑證類型</strong>：單網域、<strong>Wildcard（`*.example.com`）</strong>、<strong>SAN（多主體別名）</strong>、<strong>Self-Signed（自簽憑證，限內部測試）</strong>、Code Signing 憑證。",
          "<strong>撤銷檢查機制</strong>：<strong>CRL（憑證撤銷清冊）</strong>定期下載列表較具延遲；<strong>OCSP</strong> 即時查詢 CA 狀態；<strong>OCSP Stapling</strong> 由伺服器預先向 CA 取得簽章狀態一併回傳用戶端，兼顧效能與隱私。",
          "<strong>硬體金鑰保護</strong>：<strong>TPM（信賴平台模組）</strong>焊於主機板支援 BitLocker 與 Secure Boot；<strong>HSM（硬體安全模組）</strong>為企業級防竄改金鑰保管設備；<strong>Key Escrow（金鑰託管）</strong>確保離職或遺失時組織可合法復原資料。"
        ]
      },
      {
        titleEn: "Cryptographic Attacks & Emerging Issues",
        titleZh: "密碼學攻擊與新興技術",
        pdfPage: 325,
        keyPoints: [
          "<strong>常見密碼攻擊</strong>：<strong>降級攻擊（Downgrade Attack）</strong>強迫連線退回舊版弱演算法（如 TLS 1.0）、<strong>生日攻擊（Birthday Attack）</strong>尋找雜湊碰撞、側信道攻擊（Side-Channel，分析功耗/時間差）。",
          "<strong>新興技術（SY0-701 新增重點）</strong>：<strong>後量子密碼（Post-Quantum Cryptography, PQC）</strong>抵禦量子電腦破解 RSA/ECC；<strong>同態加密（Homomorphic Encryption）</strong>允許雲端直接對密文運算而無需解密；<strong>區塊鏈（Blockchain）</strong>提供去中心化不可竄改公開帳本；<strong>輕量級密碼（Lightweight Cryptography）</strong>專為算力受限的 IoT 與嵌入式感測器設計。"
        ]
      }
    ],
    comparisonTable: {
      title: "對稱加密 vs. 非對稱加密 vs. 雜湊函式",
      headers: ["比較維度", "對稱加密（Symmetric）", "非對稱加密（Asymmetric）", "雜湊函式（Hashing）"],
      rows: [
        ["金鑰數量", "1 把共享密鑰", "2 把（公鑰＋私鑰）", "無金鑰（HMAC 才加密鑰）"],
        ["運算速度", "極快（適合大量資料）", "較慢（適合少量資料/金鑰交換）", "極快"],
        ["可否還原明文", "可解密還原", "可解密還原", "不可逆（單向摘要）"],
        ["主要提供安全目標", "機密性", "機密性、身分驗證、不可否認性", "完整性"],
        ["代表安全標準", "AES-256、ChaCha20", "RSA-2048+、ECC、ECDHE", "SHA-256、SHA-3（避用 MD5/SHA-1）"]
      ]
    },
    essentials: [
      "能立即判斷情境該選對稱（AES）、非對稱（RSA/ECC）或雜湊（SHA-256）。",
      "背熟數位簽章金鑰方向：發送者「私鑰」簽署、接收者「公鑰」驗證；加密保密則相反（收件者「公鑰」加密、收件者「私鑰」解密）。",
      "理解 CRL、OCSP 與 OCSP Stapling 差異，以及 Wildcard 與 SAN 憑證用途。",
      "區分 TPM（端點主機板晶片）與 HSM（高安全企業金鑰伺服器）。",
      "認識 SY0-701 新興密碼名詞：PQC、同態加密、輕量級密碼（IoT）與區塊鏈。"
    ],
    terms: [
      { term: "PFS", zh: "完美前向保密", desc: "Perfect Forward Secrecy，每次連線產生獨立臨時會話金鑰（如 ECDHE），私鑰日後外洩也不會解密過去流量。" },
      { term: "OCSP Stapling", zh: "OCSP 裝訂", desc: "由 Web 伺服器代為向 CA 取得已簽章的憑證狀態並隨 TLS 握手回傳，減少延遲。" },
      { term: "TPM / HSM", zh: "信賴平台模組／硬體安全模組", desc: "TPM 用於單機硬體信任根與磁碟加密；HSM 用於大型企業與 CA 金鑰防竄改保管。" },
      { term: "Homomorphic Encryption", zh: "同態加密", desc: "無須解密即可直接對加密資料進行運算，保護雲端使用中資料隱私。" },
      { term: "CSR", zh: "憑證簽署請求", desc: "Certificate Signing Request，申請憑證時送給 CA 的公鑰與主體資訊檔案。" }
    ],
    practicalTip: "去 Lab 區試跑 OpenSSL 指令（產生 SHA-256、用 AES-256-CBC 加解密檔案、自簽 X.509 憑證並解析憑證欄位），動手跑過一次，Ch.07 的 PKI 題目就完全不會搞混！"
  },
  {
    id: 8,
    code: "Ch.08",
    titleEn: "Identity and Access Management",
    titleZh: "身分驗證、聯邦單一登入與存取控制",
    pdfPages: "p.339–382",
    pageCount: 44,
    priority: "重點實務",
    domains: ["1.0", "2.0", "4.0"],
    objectives: ["1.2", "2.5", "4.6"],
    summary: "對應 Domain 4.6 核心：涵蓋 AAA 框架、驗證三因素（MFA）、生物辨識指標（FAR/FRR/CER）、SSO/Federation 協定（SAML/OAuth/OIDC/RADIUS/TACACS+/Kerberos）、特權帳號管理（PAM）與 6 種存取控制模型。",
    sections: [
      {
        titleEn: "Identity, Authentication & Authorization",
        titleZh: "AAA 框架與聯邦身分驗證（SSO / Federation）",
        pdfPage: 341,
        keyPoints: [
          "<strong>AAA 四步驟</strong>：Identification（識別：我是誰）→ <strong>Authentication（驗證：證明我是誰）</strong>→ <strong>Authorization（授權：我能做什麼）</strong>→ <strong>Accounting（稽核記帳：我做了什麼）</strong>。",
          "<strong>網路驗證協定</strong>：<strong>RADIUS</strong>（UDP 1812/1813，僅加密密碼，合併驗證與授權，常用於 Wi-Fi/VPN）；<strong>TACACS+</strong>（TCP 49，加密整個封包，AAA 三權分離，常用於 Cisco/網路設備管理）；<strong>Kerberos</strong>（TCP/UDP 88，以票證 TGT/ST 達成 AD 單一登入）；<strong>LDAP/LDAPS</strong>（TCP 389/636，目錄服務查詢）。",
          "<strong>雲端聯邦協定</strong>：<strong>SAML 2.0</strong>（XML，企業級 IdP→SP 單一登入）、<strong>OAuth 2.0</strong>（JSON，專責<strong>委派授權</strong>，不代表登入身分）、<strong>OpenID Connect（OIDC）</strong>（建構於 OAuth 2.0 之上的現代<strong>身分驗證</strong>層）。"
        ]
      },
      {
        titleEn: "Authentication Methods & MFA",
        titleZh: "多因素驗證（MFA）、無密碼與生物辨識指標",
        pdfPage: 352,
        keyPoints: [
          "<strong>真正 MFA 必須跨類別</strong>：<strong>所知（Something you know：密碼/PIN）</strong>、<strong>所有（Something you have：硬體金鑰 FIDO2/智慧卡/TOTP App）</strong>、<strong>所是（Something you are：指紋/虹膜）</strong>，外加情境因素（所在位置/行為模式）。注意：「密碼＋安全問題」都是「所知」，<strong>不是</strong> MFA！",
          "<strong>OTP 種類</strong>：<strong>TOTP</strong>（時間同步，每 30 秒變換，如 Authenticator App）與 <strong>HOTP</strong>（計數器遞增）。",
          "<strong>生物辨識錯誤率</strong>：<strong>FAR（錯誤接受率）</strong>讓壞人通過（最危險）；<strong>FRR（錯誤拒絕率）</strong>讓合法者被擋；<strong>CER / EER（交叉錯誤率）</strong>為 FAR = FRR 的平衡點，<strong>CER 越低代表系統越準確</strong>。"
        ]
      },
      {
        titleEn: "Accounts & Privileged Access Management",
        titleZh: "帳號生命週期與特權存取管理（PAM）",
        pdfPage: 367,
        keyPoints: [
          "<strong>帳號治理</strong>：區分一般使用者、共用帳號（應盡量避免因破壞問責）、服務帳號（Service Account，需最小權限與定期輪換金鑰）與特權管理員帳號。",
          "<strong>PAM 與 JIT</strong>：透過<strong>特權存取管理（PAM）</strong>搭配<strong>即時權限（Just-in-Time, JIT）</strong>與<strong>足夠管理權限（JEA）</strong>，平時為零常駐特權（Zero Standing Privileges），有需求才核准限時提權並全程錄影稽核。",
          "<strong>入離職與調職（Provisioning / Deprovisioning）</strong>：員工調部門須即時收回舊權限，避免<strong>權限蔓延（Privilege Creep）</strong>。"
        ]
      },
      {
        titleEn: "Access Control Schemes",
        titleZh: "六大存取控制模型比較",
        pdfPage: 371,
        keyPoints: [
          "<strong>MAC（強制存取控制）</strong>：由系統依安全機密標籤（Top Secret/Secret）與使用者 Clearance 強制決策，資源擁有者無權更改，見於軍事與高機密環境。",
          "<strong>DAC（自主存取控制）</strong>：由檔案/資源擁有者（Owner）自行決定存取控制清單（ACL），彈性最高（如 Windows/Linux 一般檔案權限）。",
          "<strong>RBAC（角色導向存取控制）</strong>：依職務角色指派權限（如財務部、維運工程師），最符合企業規模管理。",
          "<strong>ABAC（屬性導向存取控制）</strong>：動態評估多重屬性組合（使用者部門＋設備合規＋時間＋地點），最契合 Zero Trust 政策引擎。",
          "<strong>Rule-based（規則導向，如防火牆 ACL）</strong>與 <strong>Time-of-day（時段限制）</strong>：搭配最小權限（Least Privilege）與職責分離（Separation of Duties）。"
        ]
      }
    ],
    comparisonTable: {
      title: "必考驗證與聯邦協定速查表",
      headers: ["協定", "預設 Port / 格式", "核心用途", "考題記憶關鍵字"],
      rows: [
        ["RADIUS", "UDP 1812 / 1813", "Wi-Fi（802.1X）/ VPN 集中驗證", "僅加密密碼、A+A 合併、開放標準"],
        ["TACACS+", "TCP 49", "路由器／交換器設備管理員登入", "加密完整封包、AAA 分離、設備管理"],
        ["Kerberos", "TCP/UDP 88", "Windows AD 網域內部 SSO", "TGT 票證、KDC、高度依賴時間同步（NTP）"],
        ["SAML 2.0", "HTTPS / XML", "企業雲端 SaaS 單一登入（IdP→SP）", "XML Assertion、企業聯邦 SSO"],
        ["OAuth 2.0", "HTTPS / JSON", "第三方應用程式委派授權（API Token）", "Authorization（授權）而非登入驗證"],
        ["OIDC", "HTTPS / JSON (JWT)", "現代行動／網頁應用程式 SSO 登入", "建在 OAuth 2.0 上的 Authentication 層"]
      ]
    },
    essentials: [
      "能分辨哪些驗證組合屬於真正 MFA（必須跨越「所知/所有/所是」至少兩類）。",
      "熟記 RADIUS vs. TACACS+ 與 SAML vs. OAuth 2.0 vs. OIDC 的考點區別。",
      "理解生物辨識指標 FAR、FRR 與 CER（越低越佳）。",
      "掌握 PAM、JIT（即時提權）與防止權限蔓延（Privilege Creep）的帳號生命週期管控。",
      "能依情境精準選出 MAC、DAC、RBAC、ABAC 與 Rule-based 存取控制模型。"
    ],
    terms: [
      { term: "Federation / SSO", zh: "身分聯邦／單一登入", desc: "跨組織信任 IdP，讓使用者以單一身分存取多個雲端與內部系統。" },
      { term: "PAM / JIT", zh: "特權存取管理／即時權限", desc: "僅於核准任務期間短暫授予系統管理員權限，降低憑證被竊危害。" },
      { term: "CER / EER", zh: "交叉錯誤率", desc: "FAR 與 FRR 相等的交點；用來比較不同生物辨識系統整體精準度（越低越好）。" },
      { term: "ABAC", zh: "屬性導向存取控制", desc: "依主體、資源、環境時間與裝置合規狀態動態判斷放行。" },
      { term: "Privilege Creep", zh: "權限蔓延", desc: "員工歷經多次轉調卻未撤銷舊權限，累積超出職務所需的過度權限。" }
    ],
    practicalTip: "考題最愛考 OAuth 2.0 vs. SAML vs. OIDC：看到「授權第三方 App 存取 Google Drive 檔案」選 **OAuth 2.0**；看到「企業員工用公司 AD 登入多個雲端 SaaS（XML）」選 **SAML**；看到「以 OAuth 基礎提供現代行動端登入驗證」選 **OIDC**。"
  },
  {
    id: 9,
    code: "Ch.09",
    titleEn: "Resilience and Physical Security",
    titleZh: "系統韌性、高可用性與實體安全",
    pdfPages: "p.383–421",
    pageCount: 39,
    priority: "架構必背",
    domains: ["1.0", "2.0", "3.0"],
    objectives: ["1.2", "2.4", "3.1", "3.4"],
    summary: "對應 Domain 3.4 與 1.2：從硬體與系統高可用設計（RAID、負載平衡、UPS/發電機）、備份策略、異地災難復原站點（熱/溫/冷站）到實體防禦縱深（圍籬、門禁、旋轉門、感測器與環境控管）。",
    sections: [
      {
        titleEn: "Resilience & Recovery in Security Architectures",
        titleZh: "高可用性（HA）、備援與備份策略",
        pdfPage: 385,
        keyPoints: [
          "<strong>消除單點故障（SPOF）</strong>：透過<strong>負載平衡（Load Balancing）</strong>、主動-主動（Active-Active）或主動-被動（Active-Passive）叢集、雙電源供應與多 ISP 路由提升可用性。",
          "<strong>磁碟陣列（RAID）</strong>：<strong>RAID 0</strong> 僅條帶加速、無容錯；<strong>RAID 1</strong> 鏡像（可壞 1 顆，50% 空間）；<strong>RAID 5</strong> 單一分散同位檢查（至少 3 顆，可壞 1 顆）；<strong>RAID 6</strong> 雙同位檢查（至少 4 顆，可壞 2 顆）；<strong>RAID 10</strong> 先鏡像再條帶（至少 4 顆，效能與容錯兼具）。注意：<strong>RAID 是高可用，不是備份！</strong>",
          "<strong>備份類型與 3-2-1 原則</strong>：<strong>完整（Full）</strong>、<strong>增量（Incremental，備份最快、還原需完整＋所有增量）</strong>、<strong>差異（Differential，備份自上次完整以來所有異動，還原只需完整＋最新差異）</strong>；搭配<strong>離線/不可變異備份（Offline / Immutable）</strong>抵禦勒索軟體加密備份。",
          "<strong>電力韌性</strong>：<strong>UPS（不斷電系統）</strong>提供短時電池切換供安全關機或銜接<strong>備用發電機（Generator）</strong>長時間供電。"
        ]
      },
      {
        titleEn: "Response and Recovery Controls",
        titleZh: "復原站點類型與演練方式",
        pdfPage: 398,
        keyPoints: [
          "<strong>三大異地復原站點</strong>：<strong>熱站（Hot Site）</strong>完整硬體＋即時資料同步，RTO 最短（分鐘～小時）但成本最高；<strong>溫站（Warm Site）</strong>具硬體與網路但需匯入最新備份，RTO 數小時～數天；<strong>冷站（Cold Site）</strong>僅有空場地與水電，成本最低但 RTO 需數週。",
          "<strong>雲端災備與地理分散（Geographic Dispersion）</strong>：跨區域（Multi-Region）部署與自動化 IaC 重建大幅降低傳統熱站成本。",
          "<strong>測試與演練強度（低→高）</strong>：<strong>檢核清單（Checklist）→ 桌上推演（Tabletop Exercise）→ 模擬演練（Simulation）→ 平行測試（Parallel Test）→ 全中斷實測（Full Interruption Test，風險最高）</strong>。"
        ]
      },
      {
        titleEn: "Physical Security Controls",
        titleZh: "實體安全控制與環境防護",
        pdfPage: 405,
        keyPoints: [
          "<strong>外圍防禦</strong>：圍籬（Fencing）、防衝撞柱（<strong>Bollards</strong>，防止車輛衝撞）、照明（Lighting，嚇阻與輔助攝影）、監視器（CCTV）與警衛。",
          "<strong>出入口管制</strong>：門禁卡＋生物辨識、<strong>存取控制玄關（Access Control Vestibule / Mantrap）</strong>防止<strong>尾隨（Tailgating / Piggybacking）</strong>，每次只開一道門。",
          "<strong>法拉第籠（Faraday Cage）與防窺片</strong>：法拉第籠阻隔無線電磁訊號防止竊聽或遠端清除證物手機；<strong>硬體安全鎖（Cable Lock）</strong>與 USB 埠封鎖防止實體竊盜。",
          "<strong>環境控制（HVAC 與消防）</strong>：機房冷熱通道維持溫濕度（太乾生靜電 ESD、太濕生腐蝕）；<strong>濕式/乾式/預動作式灑水</strong>與無殘留<strong>潔淨氣體滅火（如 FM-200 / Halon 替代品）</strong>保護伺服器硬體。"
        ]
      }
    ],
    comparisonTable: {
      title: "備份類型與復原站點高頻考題對照",
      headers: ["比較類別", "項目", "速度／成本", "復原特性（考點核心）"],
      rows: [
        ["備份類型", "Full（完整）", "備份最慢／佔空間最大", "還原最快，只需單一完整備份檔"],
        ["備份類型", "Incremental（增量）", "備份最快／佔空間最小", "還原最慢，需「最新完整＋逐日所有增量」"],
        ["備份類型", "Differential（差異）", "備份居中／逐日變大", "還原次快，只需「最新完整＋最新一份差異」"],
        ["復原站點", "Hot Site（熱站）", "建置與維護成本最高", "近即時切換（最低 RTO/RPO）"],
        ["復原站點", "Warm Site（溫站）", "成本居中", "已有設備但需載入最新備份資料"],
        ["復原站點", "Cold Site（冷站）", "成本最低", "僅有場地水電空調，需臨時採購與架設硬體"]
      ]
    },
    essentials: [
      "能區分 RAID 0/1/5/6/10 容錯能力，並牢記「RAID 無法取代備份」。",
      "比較完整、增量與差異備份在「備份時間」與「還原所需檔案數量」的權衡。",
      "依企業預算與 RTO/RPO 要求選出最適當的熱站、溫站或冷站。",
      "分辨各種實體防禦機制對應的威脅（如 Bollards 防車輛衝撞、Mantrap 防尾隨、Faraday Cage 防 RF 訊號外洩/遠端抹除）。"
    ],
    terms: [
      { term: "SPOF", zh: "單點故障", desc: "Single Point of Failure，單一元件失效即導致整體服務中斷的風險點。" },
      { term: "Access Control Vestibule", zh: "雙門門禁玄關（Mantrap）", desc: "需驗證第一道門關閉後才開啟第二道門，最有效防範尾隨闖入。" },
      { term: "Bollards", zh: "防撞柱", desc: "設置於建築出入口阻擋車輛衝撞的實體預防控制。" },
      { term: "Tabletop Exercise", zh: "桌上推演", desc: "團隊以口頭討論模擬災難或資安事件處置流程，零系統中斷風險。" },
      { term: "Faraday Cage", zh: "法拉第籠", desc: "金屬屏蔽網/袋，阻絕電磁波與無線通訊（鑑識扣押手機必備）。" }
    ],
    practicalTip: "做題口訣：要求「**最省備份時間**」選 Incremental；要求「**折衷備份與較快還原（只要兩份檔）**」選 Differential；看到「**防範勒索軟體同時加密線上備份**」必選 Offline / Air-gapped / Immutable Backup。"
  },
  {
    id: 10,
    code: "Ch.10",
    titleEn: "Cloud and Virtualization Security",
    titleZh: "雲端架構、虛擬化與容器安全",
    pdfPages: "p.422–469",
    pageCount: 48,
    priority: "重點實務",
    domains: ["2.0", "3.0", "4.0"],
    objectives: ["2.3", "3.1", "3.3", "4.1"],
    summary: "對應 Domain 3.1：完整解析 IaaS/PaaS/SaaS 與公私混雲、最常考的責任共擔模型（Shared Responsibility）、虛擬機逃逸、容器與 Serverless 架構、IaC 基礎設施即程式碼、CASB 與 SASE。",
    sections: [
      {
        titleEn: "Exploring the Cloud & Shared Responsibility",
        titleZh: "雲端服務模式、部署模式與責任共擔模型",
        pdfPage: 423,
        keyPoints: [
          "<strong>三大服務模式</strong>：<strong>IaaS</strong>（租虛擬機/網路/儲存，如 EC2，客戶負責 OS 修補到應用程式）、<strong>PaaS</strong>（租執行平台/託管資料庫，客戶專注程式碼與資料安全）、<strong>SaaS</strong>（直接使用軟體，如 M365，供應商負責絕大多數底層，但<strong>客戶永遠負責資料保護、帳號權限與端點安全</strong>）。",
          "<strong>四大部署模式</strong>：公有雲（Public）、私有雲（Private）、混合雲（Hybrid，整合地端與公有雲）、社群雲（Community，同產業/政府共享合規基礎設施）。",
          "<strong>無伺服器架構（Serverless / FaaS）</strong>：僅於事件觸發時執行函式，免管理 OS，但須防範 API 權限過大、函式注入與第三方相依套件漏洞。"
        ]
      },
      {
        titleEn: "Virtualization & Containers",
        titleZh: "虛擬化（Hypervisor）與容器安全",
        pdfPage: 441,
        keyPoints: [
          "<strong>Type 1（裸機 Bare-Metal，如 ESXi/Hyper-V）vs. Type 2（寄宿型，如 VirtualBox）</strong>：企業正式環境優先採用 Type 1 以縮小攻擊面並提升效能。",
          "<strong>虛擬化特有威脅</strong>：<strong>VM Escape（虛擬機逃逸）</strong>指攻擊者突破 Guest OS 直接控制底層 Hypervisor 進而入侵所有同主機 VM；<strong>VM Sprawl（虛擬機蔓延）</strong>指過度建立無人維護、未修補的閒置 VM。",
          "<strong>容器（Containers）與微服務</strong>：多個容器共享主機 OS 核心，部署輕量快速，但若核心有洞或使用特權容器（root）易影響同主機其他容器；務必掃描映像檔（Image Scanning）與套用最小基底映像。"
        ]
      },
      {
        titleEn: "Cloud Infrastructure, Security Issues & Hardening",
        titleZh: "雲端元件、IaC、常見錯誤組態與雲端強化",
        pdfPage: 443,
        keyPoints: [
          "<strong>雲端基礎設施與 IaC</strong>：<strong>VPC（虛擬私有雲）</strong>與 Security Group 實作邏輯隔離；<strong>IaC（Infrastructure as Code，如 Terraform）</strong>以版本控制程式碼一致部署雲端環境，減少手動組態飄移（Configuration Drift），但模板若有錯誤會瞬間複製到所有環境。",
          "<strong>頭號雲端風險：組態錯誤（Misconfiguration）</strong>：如公開的物件儲存桶（S3 Bucket Public Access）、過寬的 IAM Role、硬編碼 API Key 上傳 GitHub。",
          "<strong>雲端安全控制工具</strong>：<strong>CASB（雲端存取安全代理）</strong>可視化並控管員工使用 Shadow IT 與 SaaS 資料外洩；<strong>CSPM</strong> 自動檢查雲端組態合規；<strong>SASE / SSE</strong> 將 SD-WAN 與雲端邊緣安全（ZTNA/SWG/CASB/FWaaS）整合交付。"
        ]
      }
    ],
    comparisonTable: {
      title: "雲端責任共擔模型（誰負責什麼？）",
      headers: ["安全責任層級", "地端（On-Prem）", "IaaS", "PaaS", "SaaS"],
      rows: [
        ["資料、身分驗證與存取權限", "客戶", "客戶", "客戶", "客戶"],
        ["應用程式程式碼與組態", "客戶", "客戶", "客戶", "雲端商"],
        ["作業系統（OS）修補與防火牆", "客戶", "客戶", "雲端商", "雲端商"],
        ["虛擬化層（Hypervisor）與網路底層", "客戶", "雲端商", "雲端商", "雲端商"],
        ["實體機房、硬體與電力環境", "客戶", "雲端商", "雲端商", "雲端商"]
      ]
    },
    essentials: [
      "能立即說出在 IaaS、PaaS、SaaS 下，「誰負責 OS 修補」與「誰負責資料/IAM 權限」。",
      "分辨 Type 1 與 Type 2 Hypervisor、VM Escape 與 VM Sprawl 的意義與緩解措施。",
      "理解容器與傳統 VM 架構差異（共享 Host OS Kernel vs. 獨立 Guest OS）。",
      "熟記 CASB（控管 SaaS 與發現 Shadow IT）、IaC（標準化重複部署）與 SASE（雲端交付網路安全）的功能定位。"
    ],
    terms: [
      { term: "Shared Responsibility", zh: "責任共擔模型", desc: "雲端商負責雲本身安全（Security OF the Cloud），客戶永遠負責雲內資料與存取安全（Security IN the Cloud）。" },
      { term: "VM Escape", zh: "虛擬機逃逸", desc: "惡意程式突破單一 VM 隔離，進而取得 Hypervisor 或其他租戶 VM 控制權。" },
      { term: "IaC", zh: "基礎設施即程式碼", desc: "Infrastructure as Code，透過程式碼自動佈建網路與主機，強化一致性與可稽核性。" },
      { term: "CASB", zh: "雲端存取安全代理", desc: "Cloud Access Security Broker，監控並強制執行企業存取外部 SaaS 之安全與 DLP 政策。" },
      { term: "SASE", zh: "安全存取服務邊緣", desc: "結合 SD-WAN 與零信任/雲端防火牆/SWG，為分散式與遠端辦公提供統一安全存取。" }
    ],
    practicalTip: "考試黃金法則：不論選 IaaS、PaaS 還是 SaaS，**「資料保護」與「帳號存取管理（IAM）」永遠是客戶（Customer）的責任**，絕不會完全外包給雲端商！"
  },
  {
    id: 11,
    code: "Ch.11",
    titleEn: "Endpoint Security",
    titleZh: "端點強化、嵌入式系統與工控（ICS/OT）安全",
    pdfPages: "p.470–520",
    pageCount: 51,
    priority: "實務重鎮",
    domains: ["1.0", "2.0", "3.0", "4.0"],
    objectives: ["1.4", "2.3", "2.5", "3.1", "4.1", "4.2", "4.4", "4.5"],
    summary: "本書第六大章（51 頁），同時橫跨四大 Domain！包含 OS/硬體/韌體弱點、EDR/XDR 與應用程式白名單、系統強化基線、**ICS/SCADA/HMI/IoT 嵌入式與工控安全**，以及資產生命週期與資料銷毀。",
    sections: [
      {
        titleEn: "OS & Hardware Vulnerabilities",
        titleZh: "作業系統與硬體／韌體弱點",
        pdfPage: 473,
        keyPoints: [
          "<strong>OS 與 End-of-Life（EOL）弱點</strong>：停止官方支援的系統（EOL / EOSL）不再有安全更新，暴露於永久已知漏洞，需隔離分段或升級。",
          "<strong>硬體與韌體威脅</strong>：BIOS/UEFI 韌體植入惡意程式（Bootkit）、USB 惡意裝置注入、記憶體/CPU 側信道弱點，以及缺乏簽章驗證的韌體刷寫（Firmware Tampering）。"
        ]
      },
      {
        titleEn: "Protecting Endpoints & Hardening Techniques",
        titleZh: "端點防護工具與系統強化基線",
        pdfPage: 476,
        keyPoints: [
          "<strong>現代端點偵測</strong>：傳統防毒（AV）仰賴特徵碼；<strong>EDR（端點偵測與回應）</strong>監控行程行為並支援遠端隔離；<strong>XDR</strong> 更跨端點、網路、Email 與雲端關聯分析；<strong>HIDS / HIPS</strong> 與主機防火牆保護單機進出流量。",
          "<strong>系統強化（Hardening）核心</strong>：關閉非必要服務與 Port、移除預設帳密、最小權限、啟用 <strong>UEFI Secure Boot + TPM</strong>、<strong>應用程式允許清單（Application Allowlisting）</strong>、套用 <strong>CIS Benchmarks / DISA STIGs</strong> 安全基線與 <strong>GPO（群組原則）</strong>統一控管。",
          "<strong>全磁碟加密（FDE，如 BitLocker / FileVault / LUKS）</strong>：防止筆電或硬碟遭實體竊取後直接讀取靜態資料。"
        ]
      },
      {
        titleEn: "Securing Embedded and Specialized Systems",
        titleZh: "嵌入式系統、IoT 與 ICS / SCADA / OT 工控安全",
        pdfPage: 499,
        keyPoints: [
          "<strong>特殊系統類別</strong>：<strong>ICS（工業控制系統）</strong>、<strong>SCADA（監控與資料採集系統）</strong>、<strong>PLC（可程式邏輯控制器）</strong>、<strong>HMI（人機介面）</strong>、<strong>RTOS（即時作業系統）</strong>、<strong>SoC</strong> 與 <strong>IoT 感測器</strong>。",
          "<strong>IT vs. OT 優先順序反轉</strong>：傳統 IT 重視 <strong>CIA（機密優先）</strong>；工控 OT 環境直接關聯人員安全與產線連續運轉，優先順序為 <strong>安全性（Safety）與可用性（Availability）→ 完整性（Integrity）→ 機密性（Confidentiality）</strong>。",
          "<strong>OT 獨特限制與緩解</strong>：算力低無法跑防毒、使用明文協定（如 <strong>Modbus TCP / Serial RS-485</strong>）、不可隨意重啟修補、生命週期長達 10–20 年；防護仰賴 <strong>實體氣隙（Air-Gap）或嚴格 DMZ/VLAN 隔離</strong>、單向閘道（Data Diode）、跳板機（Jump Server）、白名單控管與<strong>韌體完整性驗證（雜湊/簽章）</strong>。"
        ]
      },
      {
        titleEn: "Asset Management & Data Sanitization",
        titleZh: "軟硬體資產生命週期與資料銷毀",
        pdfPage: 509,
        keyPoints: [
          "<strong>資產全生命週期（考點 4.2）</strong>：採購（Acquisition）→ 標記盤點（Assignment / Inventory）→ 監控追蹤（Monitoring）→ 報廢處置（Disposal / Decommissioning）。沒有完整資產清冊就無法落實修補與資安防禦。",
          "<strong>媒體清理與銷毀方法（由低至高）</strong>：<strong>清除/覆寫（Clearing / Overwriting）</strong>（注意 SSD 磨損均衡導致覆寫未必徹底）、<strong>淨化/消磁（Purging / Degaussing，僅適用傳統磁碟，對 SSD 無效！）</strong>、<strong>密碼抹除（Cryptographic Erase，銷毀 FDE 加密金鑰，最適合 SSD）</strong>、<strong>實體銷毀（Destruction：碎紙、粉碎 Shredding、焚化）</strong>，並留存<strong>銷毀證明（Certificate of Destruction）</strong>。"
        ]
      }
    ],
    comparisonTable: {
      title: "IT 企業端點 vs. OT / ICS 工控設備安全對照（實務重點）",
      headers: ["比較項目", "傳統 IT 端點（PC / Server）", "OT / ICS 設備（HMI / PLC / RTOS）"],
      rows: [
        ["核心優先目標", "機密性 → 完整性 → 可用性（CIA）", "人員安全（Safety）→ 可用性 → 完整性（AIC）"],
        ["修補與重開機", "每月定期 Patch（如 Patch Tuesday）", "停機成本極高，需先離線驗證與排定歲修窗口"],
        ["常見通訊協定", "HTTPS、SSH、SMB、Kerberos（加密）", "Modbus TCP/RTU、DNP3、OPC UA、PROFINET（多為明文）"],
        ["首選防禦手段", "EDR、全磁碟加密、即時修補、MFA", "網路分段/DMZ/Air-Gap、Jump Host、被動監聽、白名單"],
        ["硬碟報廢方式", "Cryptographic Erase（SSD）或粉碎", "連同嵌入式 Flash/韌體確認清零或實體銷毀並留存證明"]
      ]
    },
    essentials: [
      "能列舉系統強化核心手法：移除不必要軟體/Port、停用預設帳號、Secure Boot、FDE 與套用 CIS/STIG 基線。",
      "區分 AV、EDR、XDR、HIDS 與 Application Allowlisting 的能力差異。",
      "理解 ICS/SCADA/PLC/HMI/RTOS/IoT 的獨特限制（低算力、高可用需求、長壽命、修補困難）與對應隔離防護。",
      "熟記 SSD 銷毀不可依賴消磁（Degaussing 僅對磁性媒體有效），應採 Cryptographic Erase 或實體粉碎。",
      "理解軟硬體資產盤點、歸屬與報廢處置在整個生命週期中的資安意義。"
    ],
    terms: [
      { term: "EDR / XDR", zh: "端點／延伸偵測與回應", desc: "持續監控端點行為、分析威脅並支援即時主機網路隔離。" },
      { term: "ICS / SCADA / RTOS", zh: "工控系統／監控採集／即時作業系統", desc: "工廠與關鍵基礎設施之控制核心，高度重視即時性與可用性。" },
      { term: "Allowlisting", zh: "應用程式白名單", desc: "預設拒絕，僅允許經簽章或核准的程式執行，非常適合固定用途的 HMI/Kiosk。" },
      { term: "Degaussing", zh: "消磁", desc: "以強磁場破壞傳統 HDD 磁碟資料，對 SSD 固態硬碟完全無效！" },
      { term: "Cryptographic Erase", zh: "密碼抹除", desc: "刪除全磁碟加密金鑰使密文永久無法還原，適合 SSD 與雲端儲存快速安全報廢。" }
    ],
    practicalTip: "你平常接觸的 **iFACE HMI、Modbus TCP/RS-485、韌體 `.fmw` 驗證與隔離網段** 全都在本章考點內！建議同步查看 Lab 5「ICS/SCADA/HMI 工控安全實務對照」把工作經驗直接轉換成高分武器。"
  },
  {
    id: 12,
    code: "Ch.12",
    titleEn: "Network Security",
    titleZh: "網路安全架構、安全協定與網路攻擊",
    pdfPages: "p.521–591",
    pageCount: 71,
    priority: "全書最重（71頁）",
    domains: ["1.0", "2.0", "3.0", "4.0"],
    objectives: ["1.2", "2.4", "2.5", "3.1", "3.2", "4.1", "4.4", "4.5"],
    summary: "全書份量最重（71 頁）的王者章節！涵蓋網路分段（VLAN/DMZ/Zero Trust/Jump Server）、安全設備（NGFW/IDS/IPS/Proxy/VPN/NAC）、安全協定與常考 Port、DNS 安全與各類 L2–L7 網路攻擊。",
    sections: [
      {
        titleEn: "Designing Secure Networks & Appliances",
        titleZh: "安全網路設計、分段與網路防禦設備",
        pdfPage: 524,
        keyPoints: [
          "<strong>網路分段（Segmentation）</strong>：利用 <strong>VLAN</strong>（802.1Q）、子網路與防火牆切分信任區域；對外服務置於 <strong>Screened Subnet（DMZ）</strong>；敏感內網（如工控/管理網）採 <strong>Air-Gap</strong> 或透過 <strong>Jump Server（跳板機 / Bastion Host）</strong>單一入口控管。",
          "<strong>防火牆演進與規則邏輯</strong>：Stateless（無狀態封包過濾）→ Stateful（追蹤連線狀態）→ <strong>NGFW（次世代防火牆，具 DPI 應用識別與整合 IPS）</strong>→ <strong>WAF（L7 網頁應用防火牆）</strong>。ACL 規則皆採 <strong>Top-Down（由上往下首次命中即執行）</strong>，末尾必有 <strong>Implicit Deny（預設全拒絕）</strong>。",
          "<strong>IDS vs. IPS 部署位置</strong>：<strong>IDS（偵測）</strong>採旁路（Out-of-Band / TAP / Switch Port Mirror）僅發告警不阻斷；<strong>IPS（防禦）</strong>採串接（Inline）可即時丟棄惡意封包。",
          "<strong>Proxy、VPN 與 NAC</strong>：<strong>Forward Proxy</strong> 代表內網用戶對外上網並過濾內容；<strong>Reverse Proxy</strong> 保護後端伺服器並執行 TLS 卸載；<strong>VPN（IPsec Tunnel/Transport、SSL/TLS VPN、Always-On vs. Split Tunnel）</strong>保護遠端加密通道；<strong>NAC（802.1X）</strong>驗證接入裝置合規狀態，不合規者導向隔離 VLAN。"
        ]
      },
      {
        titleEn: "Secure Protocols",
        titleZh: "安全傳輸協定與明文替代方案",
        pdfPage: 567,
        keyPoints: [
          "<strong>務必以加密協定取代明文協定</strong>：Telnet (23) → <strong>SSH (22)</strong>；HTTP (80) → <strong>HTTPS / TLS (443)</strong>；FTP (20/21) → <strong>SFTP (22) / FTPS (989/990)</strong>；LDAP (389) → <strong>LDAPS (636)</strong>；SNMPv1/v2c → <strong>SNMPv3（支援驗證＋加密）</strong>；POP3/IMAP → <strong>POP3S (995) / IMAPS (993)</strong>。",
          "<strong>DNS 與 Email 安全紀錄</strong>：<strong>DNSSEC</strong> 透過數位簽章防止 DNS 偽造；<strong>DoH (443) / DoT (853)</strong> 加密 DNS 查詢內容；Email 三劍客：<strong>SPF</strong>（授權寄信伺服器 IP 清單）、<strong>DKIM</strong>（郵件數位簽章防竄改）、<strong>DMARC</strong>（定義 SPF/DKIM 驗證失敗時之拒收/隔離策略與報告）。"
        ]
      },
      {
        titleEn: "Network Attacks",
        titleZh: "各層級網路攻擊手法與緩解對策",
        pdfPage: 573,
        keyPoints: [
          "<strong>Layer 2 區域網路攻擊</strong>：<strong>ARP Poisoning / Spoofing</strong>（偽造 MAC-IP 對應發動中間人 On-Path 攻擊，防禦：DAI 動態 ARP 檢查）；<strong>MAC Flooding</strong>（灌爆交換器 CAM 表使其退化為 Hub 廣播，防禦：<strong>Port Security</strong>）；<strong>VLAN Hopping</strong>（利用未關閉 DTP 或雙重標籤跨 VLAN）。",
          "<strong>Layer 3/4 與 DoS/DDoS 攻擊</strong>：<strong>SYN Flood</strong>（大量半開 TCP 連線耗盡資源，防禦：SYN Cookies）；<strong>放大反射攻擊（DNS / NTP Amplification）</strong>（偽造受害者來源 IP 發送小請求誘發超大回應）；<strong>IP Spoofing</strong>。",
          "<strong>DNS 與應用層網路攻擊</strong>：<strong>DNS Poisoning</strong>（竄改快取導向釣魚站，防禦：DNSSEC）；<strong>Domain Hijacking</strong>；<strong>On-Path（舊稱 MITM）</strong>與 <strong>SSL Stripping</strong>（降級 HTTPS 為 HTTP，防禦：HSTS）；<strong>Replay Attack</strong>（重送擷取封包，防禦：Timestamp / Nonce）。"
        ]
      }
    ],
    comparisonTable: {
      title: "網路防禦設備部署位置與角色速記",
      headers: ["設備／技術", "部署模式", "核心功能", "考題關鍵情境"],
      rows: [
        ["IDS（入侵偵測）", "Out-of-Band（Port Mirror / TAP）", "被動分析封包、發出告警，不影響連線延遲", "不允許誤阻斷正常流量（如產線監測）"],
        ["IPS（入侵防禦）", "Inline（串接於路徑中）", "主動阻斷、丟棄惡意流量或重設連線", "需即時阻攔已確認之攻擊特徵"],
        ["Forward Proxy", "內部用戶出口前", "快取、網址過濾、隱藏內網用戶 IP", "管控員工上網與封鎖惡意網域"],
        ["Reverse Proxy", "對外伺服器前端（DMZ）", "隱藏後端實機、負載平衡、TLS 終止", "保護內部 Web 伺服器不直接暴露"],
        ["Jump Server", "管理邊界節點", "唯一強化跳板入口，集中稽核管理連線", "存取高敏感區（DMZ / 資料庫 / OT 網段）"],
        ["NAC（802.1X）", "交換器／AP 接入點", "檢查端點憑證與健康狀態，不符者隔離", "防止未授權或未裝防毒筆電插線入網"]
      ]
    },
    essentials: [
      "能讀懂 Top-Down 防火牆 ACL 規則與 Implicit Deny，並設計正確規則順序（PBQ 高頻必考）。",
      "精準區分 IDS（旁路告警）vs. IPS（串接阻斷）、Forward Proxy vs. Reverse Proxy、Split Tunnel vs. Full Tunnel VPN。",
      "熟記常見明文協定對應的加密安全協定與 Port（如 SSH 22、HTTPS 443、SNMPv3 161、LDAPS 636、RDP 3389）。",
      "背熟 Email 防偽三協定：SPF（驗寄件主機 IP）、DKIM（驗數位簽章）、DMARC（定處置政策）。",
      "對應各類網路攻擊的最佳緩解：MAC Flooding → Port Security、ARP Spoofing → DAI、DNS Poisoning → DNSSEC、SYN Flood → SYN Cookies。"
    ],
    terms: [
      { term: "Screened Subnet (DMZ)", zh: "非軍事區／篩選子網路", desc: "位於內外防火牆之間的緩衝網段，專放對外 Web/Mail 伺服器。" },
      { term: "Implicit Deny", zh: "預設隱含拒絕", desc: "防火牆 ACL 最底層的隱藏規則，凡未明確放行之流量一律丟棄。" },
      { term: "SPF / DKIM / DMARC", zh: "電子郵件防偽驗證機制", desc: "發佈於 DNS TXT 紀錄，共同防堵網域偽造與釣魚郵件。" },
      { term: "On-Path Attack", zh: "路徑中攻擊（原 MITM）", desc: "攻擊者插入通訊雙方之間竊聽或竄改流量（如 ARP Spoofing）。" },
      { term: "Port Security / DAI", zh: "連接埠安全／動態 ARP 檢查", desc: "Switch Layer 2 防禦機制，分別對抗 MAC Flooding 與 ARP 欺騙。" }
    ],
    practicalTip: "你平常使用的 **TP-Link Port Mirroring + Wireshark** 就是最標準的 **Out-of-Band IDS 被動監控架構**！記得去「模擬測驗 → PBQ-1」實際練習防火牆 ACL 規則判讀，並到 Lab 1 複習 Wireshark 過濾語法。"
  }
];
