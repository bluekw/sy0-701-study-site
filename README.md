# CompTIA Security+ (SY0-701) 全書互動教學網站

依 *CompTIA Security+ Study Guide with over 500 Practice Test Questions: Exam SY0-701*（9th Edition, Mike Chapple & David Seidl）17 章結構與 CompTIA 官方 5 大領域（28 條考綱 `1.1–5.6`）打造之**純靜態繁體中文互動教學網站**，免任何建置編譯，可直接部署於 GitHub Pages（`*.github.io`）。

## 功能特色

- **📊 總覽儀表板**：SY0-701 考試規格、5 大 Domain 權重與完成度視覺化、全書 17 章頁數比重圖、官方 28 條考綱 ↔ 章節雙向跳轉矩陣。
- **📘 17 章節完整架構講義**：完整對應書本 17 章（p.48–p.807），每章含原創繁中重點解析、必考比較表、可勾選的 Exam Essentials 檢核清單、關鍵術語卡與實務 IT/OT 提醒。
- **🎯 原創模擬測驗與 PBQ**：
  - 51 題原創情境選擇題（涵蓋全書 17 章，支援依 Domain / 章節 / 隨機模擬考與倒數計時）。
  - 4 大互動式 PBQ（防火牆 ACL 判讀、安全 Log IoC 分析、數位鑑識 Order of Volatility 排序、企業與 OT/ICS 網路分段）。
  - 自動記錄錯題本（`localStorage`）與 JSON 進度匯出／匯入。
- **🛠️ 實務攻防 Lab 與速查表**：6 大實作 Lab（Wireshark、Windows/Linux Log 排查、OpenSSL/PKI、服務盤點與 CVSS、ICS/SCADA/HMI 工控安全、數位鑑識指令）、24 個常考 Port 速查表與 48 個高頻縮寫表。
- **🔍 全站即時搜尋（`Ctrl + K`）與深淺主題切換**。

## 版權說明

- 本專案所有文字講義、模擬題目與實作範例均為原創整理，不包含原書版權內文與 Sybex 線上題庫原文。
- `_local_sources/` 與 `*.pdf` 已列於 `.gitignore`，請勿將任何版權電子書上傳至公開 GitHub 倉庫。

## 部署至 GitHub Pages

1. 將此資料夾初始化為 Git 倉庫並推送至 GitHub Repository（例如 `sy0-701-study-site`）。
2. 前往 GitHub Repository 的 **Settings → Pages**。
3. **Source** 選擇 `Deploy from a branch`，Branch 選擇 `main` / `/ (root)`，點擊 **Save**。
4. 等待 1～2 分鐘即可透過 `https://<你的GitHub帳號>.github.io/<Repository名稱>/` 瀏覽。
