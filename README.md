# SAI2 DrawCompanion 🎨

**PaintTool SAI Ver.2 的擴充工具**：液化筆刷、圖層效果、調整圖層、逐格動畫、CMYK 軟打樣等 SAI2 缺的功能，直接加進 SAI2 的選單和面板裡用；縮時錄影、筆刷匯入和整套畫圖小幫手免費。

**介紹網頁：<https://straydog3301.github.io/SAI2_DrawCompanion/>**　·　**下載：[最新版](https://github.com/straydog3301/SAI2_DrawCompanion/releases/latest)**　·　**更新紀錄：[近期更新](https://straydog3301.github.io/SAI2_DrawCompanion/#updates)**　·　**回饋：[填寫表單](https://docs.google.com/forms/d/e/1FAIpQLSdmVgbIjduOo64vnu7S4OUdu1t54_-3mCNL4WLYcpwTzY8taw/viewform)**

介面支援繁體中文、简体中文、English、日本語（[简体中文介绍](https://straydog3301.github.io/SAI2_DrawCompanion/zh-cn/) · [English](https://straydog3301.github.io/SAI2_DrawCompanion/en/) · [日本語](https://straydog3301.github.io/SAI2_DrawCompanion/ja/)）。

---

## 開始使用

1. 下載 [`DrawCompanion2.zip`](https://github.com/straydog3301/SAI2_DrawCompanion/releases/latest/download/DrawCompanion2.zip)（約 40 MB），解壓縮到任何資料夾（`DrawCompanion2.exe` 與 `_internal` 資料夾要放在一起）
2. 雙擊 `DrawCompanion2.exe`：桌面出現寵物「墨墨」就完成了
3. 打開 SAI2 開始畫；其他設定都有預設值，用到時才會提醒你

- 需要 Windows 10／11（64 位元）；免安裝，不需要 Python
- 第一次執行時 Windows 可能顯示「Windows 已保護您的電腦」：按「其他資訊 → 仍要執行」。這是因為程式沒有購買數位簽章，不是偵測到病毒（[說明](https://straydog3301.github.io/SAI2_DrawCompanion/#smartscreen)）
- 之後的新版在程式裡「設定 › 一般 › 更新」一鍵更新，紀錄與設定都會保留
- 紀錄、設定、縮圖與影片都存在程式所在的資料夾，不會上傳

---

## 進階模組（可免費試用 14 天）

需要正版 PaintTool SAI Ver.2（2026 版）。到 [Gumroad 免費領試用碼](https://drawmate.gumroad.com/l/drawcompanion-14day)（不用綁卡），貼到 App 的「模組」頁就能試用全部功能；喜歡再[購買永久授權](https://straydog3301.github.io/SAI2_DrawCompanion/buy.html)（一次購買，不是訂閱）。

- **濾鏡**：色彩曲線、色階、色彩平衡、漸層對應、動態／放射狀模糊、色相差、雜訊、暈影、光暈、線稿抽出等
- **圖層**：圖層效果（投影、外光暈、內光暈、筆畫、浮雕）、調整圖層、圖層構圖、圖層對齊、儲存／載入選取範圍
- **筆刷與上色**：液化筆刷、不累加／水彩邊界等筆刷參數、每支筆刷的筆壓曲線、色環面板（Gamut Lock、三角、配色和諧）
- **像素工具**：色收斂、像素筆刷、智慧縮小、像素外框、像素漸層、無縫預覽與瓦片工具
- **動畫與流程**：逐格動畫與時間軸、匯出 MP4／GIF／APNG／序列圖、步驟紀錄、自動動作與批次處理
- **檢查與輸出**：CMYK 軟打樣與 CMYK PSD／TIFF 匯出、灰階與色盲模擬、參考圖板
- **面板**：模組面板可以停靠進 SAI2 視窗、收合、存成多組配置；每個功能都能單獨開關、設快捷鍵
- **Android**：「模組」頁可以匯出 Android 模組包，給 SAI Pen 或 Winlator 裡的 SAI2 使用

---

## 免費功能

### 縮時錄影
- 只在動筆時擷取，**只錄畫紙**（去掉 SAI2 的外框、捲軸與工作區），畫哪個作品就錄哪個，每個作品各自一部
- 可以合併多段，或匯出成指定長度發社群；合成影片需要 [ffmpeg](https://ffmpeg.org/)（加入 PATH）

### 筆刷匯入
- CLIP STUDIO PAINT（.sut／.sutg）、Photoshop（.abr）、Procreate 筆刷轉成 SAI2 筆刷，預覽後勾選匯入

### 畫圖小幫手
- **桌面寵物 × 快捷面板**：依 SAI2 的狀態切換動作，點一下打開今日進度、每日任務、最近作品縮圖
- **自動記錄動筆時間**：只計算真正下筆的時間；也支援 Photoshop 與 Clip Studio Paint（設定 › 一般 › 繪圖軟體）
- **每日任務與課程**：依練習時間排出速寫、臨摹、反覆練習；7 條學習路徑，可選擇用你自己的 AI 金鑰評分（可關閉）
- **參考小窗**：速寫自動換圖、下筆才倒數；臨摹研究有灰階、明度分階、構圖線，按住快捷鍵把畫布疊上參考圖比對
- **成長與作品**：練習月曆、動筆統計、技能卡，作品清單附自動擷取的縮圖
- **客製化**：自訂角色、對話泡泡、主題色、「如果…就…」規則與全域快捷鍵

### 預設快捷鍵

| 快捷鍵 | 功能 |
|---|---|
| `Ctrl + Alt + D` | 打開／關閉快捷面板 |
| `Ctrl + Alt + H` | 顯示／隱藏寵物 |
| `Ctrl + Alt + R` | 顯示／隱藏參考小窗 |
| `Ctrl + Alt + X` | 參考小窗穿透模式 |
| `Ctrl + Alt + C`（按住） | 把我的畫布疊上參考圖比對 |
| `Ctrl + Alt + N` | 速寫：下一張 |
| `Ctrl + Alt + P` | 速寫：暫停／繼續 |

都可以在「設定 › 快捷鍵」修改或清除。

---

## 回報問題
- 填寫 [回饋表單](https://docs.google.com/forms/d/e/1FAIpQLSdmVgbIjduOo64vnu7S4OUdu1t54_-3mCNL4WLYcpwTzY8taw/viewform)，或開 [GitHub Issue](https://github.com/straydog3301/SAI2_DrawCompanion/issues/new)
- 需要時可以在「設定 › 一般 › 關於與問題回報」匯出診斷資訊（不含 API 金鑰、本機路徑與作品檔名）

---

## 授權條款
DrawCompanion 是免費下載使用的個人開發軟體，著作權由作者保留，原始碼不公開。這個儲存庫只放介紹網頁與下載檔（Releases）。

- 可以免費下載、在自己的電腦上使用
- 請勿修改、反組譯、再發布或販售本程式與其中的檔案；分享時請直接分享[介紹網頁](https://straydog3301.github.io/SAI2_DrawCompanion/)的連結
- 進階模組需要另外取得授權，並且需要正版 PaintTool SAI Ver.2；購買與退款規定見[服務條款](https://straydog3301.github.io/SAI2_DrawCompanion/legal.html)
- 本程式依現狀提供，作者不對使用造成的任何損失負責

PaintTool SAI 是 SYSTEMAX Software Development 的產品；本工具為個人開發的非官方輔助程式，與 SYSTEMAX 沒有合作關係。
