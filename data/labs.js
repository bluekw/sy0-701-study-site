window.SY0_LABS = [
  {
    id: "lab-1",
    title: "Lab 1：Wireshark 封包分析與異常流量過濾實戰",
    chapters: [12, 14],
    objectives: ["2.4", "3.2", "4.9"],
    env: "Wireshark（Windows / Linux）",
    goal: "將 Ch.12 網路攻擊與安全協定考點轉化為實際 Wireshark Display Filter 操作，學會一眼抓出明文協定、SYN Flood、ARP 異常與工控 Modbus 流量。",
    steps: [
      {
        stepTitle: "步驟 1：找出所有不安全的明文傳輸協定（Telnet / HTTP / FTP / Modbus）",
        env: "Wireshark Display Filter",
        cmd: "http || ftp || telnet || modbus",
        purpose: "快速過濾出未加密傳輸的封包，驗證網路中是否仍殘留會洩漏帳密或工控指令的明文服務（對應 Ch.12 Secure Protocols）。"
      },
      {
        stepTitle: "步驟 2：偵測疑似 TCP SYN Flood 或連接埠掃描（僅有 SYN、無 ACK）",
        env: "Wireshark Display Filter",
        cmd: "tcp.flags.syn == 1 && tcp.flags.ack == 0",
        purpose: "過濾出所有發起連線的 TCP SYN 封包；若單一來源 IP 在數秒內送出大量目標 Port 不同的 SYN，即可判讀為 Port Scan 或 SYN Flood。"
      },
      {
        stepTitle: "步驟 3：偵測區域網路 ARP Spoofing（重複 IP 對應異常 MAC）",
        env: "Wireshark Display Filter",
        cmd: "arp.duplicate-address-detected || arp.opcode == 2",
        purpose: "檢視免費或異常的 ARP Reply（opcode=2）與 IP 衝突告警，抓出企圖發動 On-Path（MITM）中間人攻擊的主機。"
      },
      {
        stepTitle: "步驟 4：檢視 DNS 查詢與追蹤異常外連（C2 / DNS Tunneling 排查）",
        env: "Wireshark Display Filter",
        cmd: "dns.qry.name && !dns.flags.response",
        purpose: "只列出 DNS 查詢封包，檢查是否出現亂碼長網域（DGA / DNS Tunneling）或連向已知惡意 C2 網域。"
      }
    ],
    takeaway: "SY0-701 考題常問「如何被動監控且不干擾現網流量」：實務作法即在交換器設定 **Port Mirroring（SPAN）** 或架設實體 **Network TAP**，再以 Wireshark 或 Out-of-Band IDS 分析鏡像封包。"
  },
  {
    id: "lab-2",
    title: "Lab 2：安全 Log 判讀與入侵指標（IoC）排查",
    chapters: [3, 4, 6, 14],
    objectives: ["2.4", "4.4", "4.9"],
    env: "Windows PowerShell / Ubuntu WSL",
    goal: "演練 Domain 4.9 核心技能：從 Windows Security Event Log 與 Linux Auth/Web Log 中快速揪出暴力破解、密碼噴灑、異常行程與 SQLi 攻擊。",
    steps: [
      {
        stepTitle: "步驟 1：查詢 Windows 近期登入失敗事件（Event ID 4625）",
        env: "Windows PowerShell（系統管理員）",
        cmd: "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625} -MaxEvents 20 | Format-Table TimeCreated, Id, Message -Wrap",
        purpose: "快速列出最近 20 筆登入失敗紀錄（4625）；搭配檢查來源 IP 與帳號分布，可立即辨識是針對單一帳號的暴力破解，還是跨多帳號的 Password Spraying。"
      },
      {
        stepTitle: "步驟 2：檢視本機目前異常外連與對應行程 PID（抓出疑似 RAT / C2）",
        env: "Windows PowerShell",
        cmd: "Get-NetTCPConnection -State Established | Select-Object LocalAddress, LocalPort, RemoteAddress, RemotePort, OwningProcess | Format-Table -AutoSize",
        purpose: "列出所有已建立的 TCP 連線與對應行程 PID，再透過 `Get-Process -Id <PID>` 追查是否有異常背景程式持續對外 Beaconing。"
      },
      {
        stepTitle: "步驟 3：在 Linux / WSL 檢查 SSH 暴力破解來源 IP 排行",
        env: "Ubuntu / WSL",
        cmd: "grep \"Failed password\" /var/log/auth.log | awk '{print $(NF-3)}' | sort | uniq -c | sort -nr | head -n 10",
        purpose: "從 `/var/log/auth.log` 統計 SSH 登入失敗次數前 10 名的外部 IP，供後續防火牆封鎖或匯入 SIEM 黑名單。"
      },
      {
        stepTitle: "步驟 4：從 Apache / Nginx Access Log 篩出 SQLi 與路徑遍歷攻擊",
        env: "Ubuntu / WSL",
        cmd: "grep -iE \"union.*select|etc/passwd|%2e%2e|<script>\" /var/log/nginx/access.log | head -n 20",
        purpose: "以正規表達式快速比對 Web Log 中的 SQLi、Directory Traversal 與 XSS 常見攻擊特徵字串。"
      }
    ],
    takeaway: "牢記必考 Windows Event ID：**4624（登入成功）**、**4625（登入失敗）**、**4688（新行程建立）**、**4720（新建使用者帳號）**、**1102（稽核日誌遭清除，高度疑似入侵掩滅證據！）**。"
  },
  {
    id: "lab-3",
    title: "Lab 3：OpenSSL 密碼學、雜湊與 PKI X.509 憑證實作",
    chapters: [7],
    objectives: ["1.4"],
    env: "Ubuntu / WSL（或已安裝 OpenSSL 之 Windows PowerShell）",
    goal: "親手操作雜湊計算（完整性）、AES-256 對稱加密（機密性）、RSA 金鑰與自簽憑證檢視（PKI），徹底消化全書 61 頁的 Ch.07。",
    steps: [
      {
        stepTitle: "步驟 1：計算檔案 SHA-256 雜湊值（驗證完整性與韌體比對）",
        env: "Ubuntu / WSL",
        cmd: "sha256sum sample.bin\n# Windows PowerShell 對應指令：\nGet-FileHash .\\sample.bin -Algorithm SHA256",
        purpose: "產生 256-bit 不可逆指紋摘要；只要檔案任一 bit 被改動，雜湊值就會完全改變（Avalanche Effect）。"
      },
      {
        stepTitle: "步驟 2：使用 AES-256-CBC 加鹽（Salt）對檔案進行對稱加密與解密",
        env: "Ubuntu / WSL",
        cmd: "openssl enc -aes-256-cbc -pbkdf2 -salt -in secret.txt -out secret.enc\nopenssl enc -d -aes-256-cbc -pbkdf2 -in secret.enc -out secret_dec.txt",
        purpose: "實作對稱加密保護靜態資料（Data at Rest），加上 `-pbkdf2 -salt` 進行金鑰延伸與加鹽防禦字典/彩虹表破解。"
      },
      {
        stepTitle: "步驟 3：產生 RSA 2048-bit 私鑰與自簽 X.509 測試憑證",
        env: "Ubuntu / WSL",
        cmd: "openssl req -x509 -newkey rsa:2048 -keyout server.key -out server.crt -days 365 -nodes -subj \"/CN=lab.local\"",
        purpose: "體驗 PKI 非對稱金鑰對與憑證產生過程（正式上線須先產生 CSR 交由受信任 CA 簽署，不可用自簽憑證）。"
      },
      {
        stepTitle: "步驟 4：檢視 X.509 憑證內容（簽發者、有效期限、SAN 與公鑰演算法）",
        env: "Ubuntu / WSL",
        cmd: "openssl x509 -in server.crt -text -noout | head -n 25",
        purpose: "解讀憑證的主體（Subject）、簽發者（Issuer）、效期（Validity）與簽章演算法，實戰排查 HTTPS 憑證錯誤。"
      }
    ],
    takeaway: "考試遇到憑證鏈與加密考題時，記得對照這個實作：`.key` 是絕對保密的私鑰；`.csr` 是送給 CA 的簽署請求；`.crt/.pem` 是內含公鑰與 CA 簽章的公開憑證。"
  },
  {
    id: "lab-4",
    title: "Lab 4：授權環境服務盤點與 CVSS 弱點分級實務",
    chapters: [5, 12],
    objectives: ["4.3", "5.5"],
    env: "Ubuntu / WSL / Windows PowerShell（限本機或合法授權測試網段）",
    goal: "練習辨識開放連接埠與服務版本（非認證掃描視角），並理解為何在執行任何掃描前必須有書面授權（RoE）且對敏感設備須調整掃描強度。",
    steps: [
      {
        stepTitle: "步驟 1：本機免掃描器盤點自身監聽中的 TCP 連接埠（防禦者視角）",
        env: "Windows PowerShell",
        cmd: "Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess | Sort-Object LocalPort | Format-Table -AutoSize",
        purpose: "不發送任何網路探測封包，直接從本機檢視所有對外監聽的服務埠，找出應關閉的非必要攻擊面（Hardening）。"
      },
      {
        stepTitle: "步驟 2：在授權測試機（Loopback 127.0.0.1）執行基本 TCP 服務與版本識別",
        env: "Ubuntu / WSL（已安裝 nmap）",
        cmd: "nmap -sV -Pn 127.0.0.1",
        purpose: "模擬外部非認證掃描（Non-credentialed），偵測開放 Port 與服務 Banner 版本（切勿對未經書面授權的外部主機或正式產線執行！）。"
      },
      {
        stepTitle: "步驟 3：依 CVSS 3.1 與資產暴露度決定修補優先順序（演練清單）",
        env: "評估分析步驟",
        cmd: "優先度公式思維：\n1. CVSS >= 9.0 + 對外公開網際網路 + 已有公開 Exploit (CISA KEV) → 24h 緊急修補\n2. 內部隔離網段 / 無法立即停機 (OT) → 套用補償控制 (IPS/白名單/ACL) + 排入維護窗口",
        purpose: "SY0-701 非常強調「不能只看 CVSS 單一分數」，必須同時評估資產關鍵性、暴露程度與風險承受度。"
      }
    ],
    takeaway: "記住 **弱點生命週期最後一步永遠是 Rescan / Verification**：修補或套用補償控制後，一定要重新掃描確認弱點確實已關閉。"
  },
  {
    id: "lab-5",
    title: "Lab 5：ICS / SCADA / HMI 工控安全與 Purdue 分段實務對照",
    chapters: [11, 12, 16],
    objectives: ["1.1", "3.1", "3.2", "4.1"],
    env: "工控網路架構（HMI / PLC / Switch / Firewall）",
    goal: "將速博康 iFACE HMI、Modbus TCP/RS-485、VNC 遠端維護與韌體分析等第一線工控經驗，精準對接到 Security+ SY0-701 的 OT/ICS 考點！",
    steps: [
      {
        stepTitle: "步驟 1：對照 Purdue Model 工控網路分層與 DMZ 隔離",
        env: "架構設計檢核",
        cmd: "Level 4/5：企業辦公 IT 網段（ERP / Email）\n   ═══ [IT/OT 防火牆 + IDMZ 跳板機] ═══\nLevel 3：工廠製造執行與 Historian 資料彙整\nLevel 2：SCADA / HMI 人機介面（如 iFACE）\nLevel 1/0：PLC 控制器與現場感測器（Modbus RTU / RS-485）",
        purpose: "徹底禁止 IT 網段直通 Level 1/2 設備；所有維護需透過 IDMZ（工業非軍事區）Jump Server 並啟用 MFA。"
      },
      {
        stepTitle: "步驟 2：檢查工控明文協定風險（Modbus TCP 502 / VNC 5900）",
        env: "Wireshark / 網路盤點",
        cmd: "Wireshark 過濾檢核：\nmodbus || tcp.port == 502 || tcp.port == 5900",
        purpose: "Modbus TCP 預設「無身分驗證、無加密」，任何能連上 Port 502 的主機都能直接寫入 Coil/Register；遠端 VNC 若暴露在外更是極高風險，必須強制走 VPN + 防火牆白名單 IP。"
      },
      {
        stepTitle: "步驟 3：韌體更新與供應鏈完整性檢查（對照 Ch.02 & Ch.11）",
        env: "Ubuntu / WSL",
        cmd: "sha256sum Release2007.fmw\nbinwalk Release2007.fmw | head -n 20",
        purpose: "部署任何 HMI/PLC 韌體前先核對官方 SHA-256 雜湊值防範供應鏈竄改；透過 Binwalk 等檢視封裝結構確認無異常植入或硬編碼憑證。"
      },
      {
        stepTitle: "步驟 4：制定工控 Smoke Test → Full Test 變更與回滾規範（對照 Ch.16）",
        env: "變更管理（CAB / Change Management）",
        cmd: "1. 離線測試機驗證（Smoke → Full Test）\n2. 備份既有 HMI 專案與穩定版韌體（Backout Plan）\n3. 排定產線維護窗口更新並驗證通訊正常",
        purpose: "完美呼應 SY0-701 Domain 1.3 Change Management：降低更新造成產線停機的可用性風險。"
      }
    ],
    takeaway: "你在實務上對 **HMI、Modbus、Port Mirroring、Binwalk 韌體分析與 Smoke/Full 測試流程** 的經驗，橫跨了 SY0-701 的 Ch.01、Ch.02、Ch.11、Ch.12 與 Ch.16 五大章節！"
  },
  {
    id: "lab-6",
    title: "Lab 6：數位鑑識證據擷取與端點基線盤點指令",
    chapters: [11, 15],
    objectives: ["4.1", "4.8"],
    env: "Ubuntu / WSL 與 Windows PowerShell",
    goal: "熟練數位鑑識擷取揮發性狀態、建立唯讀位元級映像與雜湊驗證（Chain of Custody），呼應 Ch.15 與 PBQ-3。",
    steps: [
      {
        stepTitle: "步驟 1：擷取高易失性狀態（執行中行程、網路連線、ARP 快取與路由表）",
        env: "Windows PowerShell",
        cmd: "Get-Date -Format o\nGet-NetNeighbor | Select-Object IPAddress, LinkLayerAddress, State\nGet-NetRoute | Select-Object -First 15 DestinationPrefix, NextHop, InterfaceAlias",
        purpose: "依 Order of Volatility 優先記錄當前精準時間（ISO 8601）、ARP 快取表與路由表，避免斷電後證據消逝。"
      },
      {
        stepTitle: "步驟 2：使用 dd 建立位元級映像並即時比對雜湊（模擬 Write Blocker 擷取）",
        env: "Ubuntu / WSL",
        cmd: "dd if=evidence_disk.raw of=forensic_copy.img bs=4M status=progress\nsha256sum evidence_disk.raw forensic_copy.img",
        purpose: "逐位元建立精確映像副本並核對來源與副本 SHA-256 完全一致；所有後續分析皆在副本進行，絕不碰觸原始證物。"
      },
      {
        stepTitle: "步驟 3：檢查 Windows 端點安全基線（BitLocker 全磁碟加密與 Secure Boot 狀態）",
        env: "Windows PowerShell（系統管理員）",
        cmd: "Confirm-SecureBootUEFI\nGet-BitLockerVolume | Select-Object MountPoint, VolumeStatus, ProtectionStatus",
        purpose: "驗證端點是否已落實 Ch.11 核心硬體與靜態資料防護：UEFI Secure Boot（防 Bootkit）與 BitLocker（防筆電失竊資料外洩）。"
      }
    ],
    takeaway: "數位鑑識兩大黃金法則：**1. 先易失、後持久（Order of Volatility）**；**2. 永不直接分析原碟（Write Blocker + 位元映像 + SHA-256 + Chain of Custody）**。"
  }
];

window.SY0_PORTS = [
  { port: "20 / 21", proto: "TCP", service: "FTP", secure: false, note: "明文檔案傳輸（21 控制 / 20 資料）；建議改用 SFTP (22) 或 FTPS (989/990)" },
  { port: "22", proto: "TCP", service: "SSH / SCP / SFTP", secure: true, note: "加密遠端登入與安全檔案傳輸，取代 Telnet 與 FTP" },
  { port: "23", proto: "TCP", service: "Telnet", secure: false, note: "明文遠端登入（帳密可被 Wireshark 直接看光），務必停用" },
  { port: "25", proto: "TCP", service: "SMTP", secure: false, note: "伺服器間郵件傳送（明文）；加密送信用 465 / 587 (STARTTLS)" },
  { port: "49", proto: "TCP", service: "TACACS+", secure: true, note: "網路設備管理 AAA 驗證協定，完整封包加密且 AAA 分離" },
  { port: "53", proto: "UDP / TCP", service: "DNS", secure: false, note: "網域名稱解析（UDP 查詢、TCP 區域傳輸）；加密用 DoT(853) / DoH(443)" },
  { port: "67 / 68", proto: "UDP", service: "DHCP", secure: false, note: "自動配發 IP（67 Server / 68 Client）；防範 Rogue DHCP 用 DHCP Snooping" },
  { port: "69", proto: "UDP", service: "TFTP", secure: false, note: "極簡無驗證檔案傳輸，常用於網路設備開機映像，安全風險高" },
  { port: "80", proto: "TCP", service: "HTTP", secure: false, note: "明文網頁傳輸，易受竊聽與 SSL Stripping" },
  { port: "88", proto: "TCP / UDP", service: "Kerberos", secure: true, note: "Windows AD 票證式單一登入（KDC / TGT），高度依賴 NTP 時間同步" },
  { port: "110 / 995", proto: "TCP", service: "POP3 / POP3S", secure: true, note: "收信協定（110 明文，995 為 TLS 加密版）" },
  { port: "123", proto: "UDP", service: "NTP", secure: false, note: "網路時間同步（SIEM 日誌關聯與 Kerberos 必備）；易被用於放大 DDoS" },
  { port: "143 / 993", proto: "TCP", service: "IMAP / IMAPS", secure: true, note: "同步型收信協定（143 明文，993 為 TLS 加密版）" },
  { port: "161 / 162", proto: "UDP", service: "SNMP / Trap", secure: true, note: "網路設備監控（161 查詢 / 162 告警 Trap）；務必升級至加密版 SNMPv3" },
  { port: "389 / 636", proto: "TCP", service: "LDAP / LDAPS", secure: true, note: "目錄服務存取（389 明文，636 為 TLS 加密 LDAPS）" },
  { port: "443", proto: "TCP", service: "HTTPS / TLS / DoH", secure: true, note: "加密網頁與現代 API / SSL VPN / DNS-over-HTTPS 標準埠" },
  { port: "445", proto: "TCP", service: "SMB / CIFS", secure: false, note: "Windows 檔案與印表機分享，勒索軟體與蠕蟲橫向擴散頭號目標" },
  { port: "502", proto: "TCP", service: "Modbus TCP（OT 實務）", secure: false, note: "工業自動化 PLC/HMI 常見協定，無內建驗證與加密，務必隔離網段" },
  { port: "514 / 6514", proto: "UDP / TCP", service: "Syslog / Syslog-TLS", secure: true, note: "集中式日誌轉送（514 UDP 明文，6514 TCP 採 TLS 加密傳輸）" },
  { port: "587", proto: "TCP", service: "SMTP Submission (TLS)", secure: true, note: "郵件用戶端加密寄信標準埠（搭配 STARTTLS）" },
  { port: "853", proto: "TCP", service: "DoT (DNS over TLS)", secure: true, note: "將 DNS 查詢封裝於獨立 TLS 通道中防止竊聽與竄改" },
  { port: "1812 / 1813", proto: "UDP", service: "RADIUS", secure: true, note: "Wi-Fi (802.1X) 與 VPN 集中驗證與記帳（僅加密密碼欄位）" },
  { port: "3389", proto: "TCP / UDP", service: "RDP", secure: true, note: "Windows 遠端桌面，切勿直接對網際網路開放，應走 VPN / Jump Host" },
  { port: "5900", proto: "TCP", service: "VNC（遠端畫面）", secure: false, note: "跨平台與 HMI 常見遠端桌面協定，預設弱驗證／明文，建議經 SSH/VPN 通道" }
];

window.SY0_ACRONYMS = [
  { abbr: "AAA", full: "Authentication, Authorization, Accounting", zh: "驗證、授權、稽核記帳", ch: 8 },
  { abbr: "ABAC", full: "Attribute-Based Access Control", zh: "屬性導向存取控制（Zero Trust 核心）", ch: 8 },
  { abbr: "ACL", full: "Access Control List", zh: "存取控制清單（Top-Down 匹配規則）", ch: 12 },
  { abbr: "AES", full: "Advanced Encryption Standard", zh: "進階加密標準（現代對稱加密首選）", ch: 7 },
  { abbr: "ALE", full: "Annualized Loss Expectancy", zh: "年度預期損失（SLE × ARO）", ch: 17 },
  { abbr: "APT", full: "Advanced Persistent Threat", zh: "進階持續性威脅（高資源長期潛伏）", ch: 2 },
  { abbr: "ASLR", full: "Address Space Layout Randomization", zh: "位址空間配置隨機載入（防緩衝區溢位）", ch: 6 },
  { abbr: "AUP", full: "Acceptable Use Policy", zh: "可接受使用政策", ch: 16 },
  { abbr: "BCP / DRP", full: "Business Continuity / Disaster Recovery Plan", zh: "營運持續計畫／災難復原計畫", ch: 17 },
  { abbr: "BEC", full: "Business Email Compromise", zh: "商業電子郵件詐騙", ch: 4 },
  { abbr: "BIA", full: "Business Impact Analysis", zh: "業務衝擊分析（決定 RTO/RPO）", ch: 17 },
  { abbr: "BYOD", full: "Bring Your Own Device", zh: "員工自備行動裝置（需容器化與選擇性抹除）", ch: 13 },
  { abbr: "CAB", full: "Change Advisory Board", zh: "變更諮詢委員會", ch: 16 },
  { abbr: "CASB", full: "Cloud Access Security Broker", zh: "雲端存取安全代理（控管 Shadow IT/SaaS）", ch: 10 },
  { abbr: "CER / EER", full: "Crossover / Equal Error Rate", zh: "生物辨識交叉錯誤率（越低越準確）", ch: 8 },
  { abbr: "CIA", full: "Confidentiality, Integrity, Availability", zh: "機密性、完整性、可用性", ch: 1 },
  { abbr: "CRL / OCSP", full: "Certificate Revocation List / Online Cert Status Protocol", zh: "憑證撤銷清冊／線上憑證狀態協定", ch: 7 },
  { abbr: "CSRF", full: "Cross-Site Request Forgery", zh: "跨站請求偽造（防禦：Anti-CSRF Token）", ch: 6 },
  { abbr: "CVSS", full: "Common Vulnerability Scoring System", zh: "通用弱點評分系統（0.0–10.0）", ch: 5 },
  { abbr: "DAC / MAC", full: "Discretionary / Mandatory Access Control", zh: "自主式／強制式存取控制", ch: 8 },
  { abbr: "DAI", full: "Dynamic ARP Inspection", zh: "動態 ARP 檢查（防禦 ARP Spoofing）", ch: 12 },
  { abbr: "DLP", full: "Data Loss Prevention", zh: "資料外洩防護系統", ch: 1 },
  { abbr: "DMARC", full: "Domain-based Message Authentication, Reporting & Conformance", zh: "網域郵件驗證報告與合規政策", ch: 12 },
  { abbr: "EAP-TLS", full: "Extensible Authentication Protocol - TLS", zh: "雙向憑證無線網路驗證（最安全）", ch: 13 },
  { abbr: "EDR / XDR", full: "Endpoint / Extended Detection and Response", zh: "端點／延伸偵測與回應", ch: 11 },
  { abbr: "FIM", full: "File Integrity Monitoring", zh: "檔案完整性監控（偵測未授權竄改）", ch: 1 },
  { abbr: "HSM / TPM", full: "Hardware Security Module / Trusted Platform Module", zh: "企業硬體安全模組／主機板信賴平台晶片", ch: 7 },
  { abbr: "IaC", full: "Infrastructure as Code", zh: "基礎設施即程式碼（如 Terraform）", ch: 10 },
  { abbr: "ICS / SCADA", full: "Industrial Control System / Supervisory Control & Data Acquisition", zh: "工業控制系統／監控與資料採集", ch: 11 },
  { abbr: "IDS / IPS", full: "Intrusion Detection / Prevention System", zh: "入侵偵測（旁路告警）／入侵防禦（串接阻斷）", ch: 12 },
  { abbr: "IoC", full: "Indicator of Compromise", zh: "入侵指標", ch: 3 },
  { abbr: "ISA", full: "Interconnection Security Agreement", zh: "跨組織系統互連安全協議", ch: 16 },
  { abbr: "JIT / PAM", full: "Just-in-Time / Privileged Access Management", zh: "即時限時提權／特權存取管理", ch: 8 },
  { abbr: "MDM / UEM", full: "Mobile Device / Unified Endpoint Management", zh: "行動裝置／統一端點管理平台", ch: 13 },
  { abbr: "MTBF / MTTR", full: "Mean Time Between Failures / Mean Time To Repair", zh: "平均無故障時間／平均修復時間", ch: 17 },
  { abbr: "NAC", full: "Network Access Control", zh: "網路存取控制（合規檢查＋隔離不合規裝置）", ch: 12 },
  { abbr: "OIDC", full: "OpenID Connect", zh: "建立於 OAuth 2.0 之上的現代身分驗證協定", ch: 8 },
  { abbr: "PFS", full: "Perfect Forward Secrecy", zh: "完美前向保密（保護過去流量不被解密）", ch: 7 },
  { abbr: "PQC", full: "Post-Quantum Cryptography", zh: "後量子密碼學", ch: 7 },
  { abbr: "RBAC", full: "Role-Based Access Control", zh: "角色導向存取控制", ch: 8 },
  { abbr: "RTO / RPO", full: "Recovery Time Objective / Recovery Point Objective", zh: "復原時間目標／復原點目標（資料容忍遺失量）", ch: 17 },
  { abbr: "SAE", full: "Simultaneous Authentication of Equals", zh: "WPA3 取代 PSK 的防離線爆破驗證機制", ch: 13 },
  { abbr: "SASE", full: "Secure Access Service Edge", zh: "安全存取服務邊緣（整合 SD-WAN 與零信任）", ch: 10 },
  { abbr: "SAST / DAST", full: "Static / Dynamic Application Security Testing", zh: "靜態白箱源碼掃描／動態黑箱執行測試", ch: 6 },
  { abbr: "SIEM / SOAR", full: "Security Info & Event Mgmt / Security Orchestration, Automation & Response", zh: "日誌關聯監控平台／自動化協作應變", ch: 14 },
  { abbr: "SLE", full: "Single Loss Expectancy", zh: "單次預期損失（AV × EF）", ch: 17 },
  { abbr: "STIX / TAXII", full: "Structured Threat Info Expression / Trusted Automated Exchange", zh: "威脅情資標準格式與自動交換協定", ch: 2 },
  { abbr: "WAF", full: "Web Application Firewall", zh: "Layer 7 網頁應用程式防火牆", ch: 6 }
];
