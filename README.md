# BUSAN COAST 2026｜釜山・冬日海岸誌

2026.12.28 – 12.31 歲末跨年釜山四日三夜互動式旅遊手冊網頁與手機友善離線 PDF。

- **線上互動手冊**：https://hungys.com/2026-busan/
- **手機離線版 PDF**：https://hungys.com/2026-busan/busan-2026-winter-mobile.pdf

## 行程概覽

- **Day 01（12/28）海雲台**：星宇航空 `JX900` → 水邊最高豬肉湯飯 → 海雲台三麗鷗粉絲俱樂部 → 海雲台海水浴場 → 釜山 X the SKY → 海雲台傳統市場（名品糖餅）→ 海雲台燈光節 → 60鷄炸雞
- **Day 02（12/29）田浦・廣安里**：EGG DROP → 田浦咖啡街（Object 西面店、AVIVERE Company）→ Your Type Jeonpo → Cosy Mosy → 廣安里海水浴場 → Nasari 食堂
- **Day 03（12/30）甘川・松島・影島・南浦**：EGG DROP → 甘川洞文化村 → 松島海上纜車 → Burger Yo → 白淺灘文化村 → Cafe Age → 南浦雪濃湯 → 樂天超市光復店
- **Day 04（12/31）青沙浦・海理團街・賦歸**：天空膠囊列車（青沙浦 → 尾浦）→ 自然島鹽麵包 → LUFT MANSION → BUSAN BADA SAND → 舒暢鱈魚湯 → 星宇航空 `JX903`

## 功能特色

- **韓系海玻璃旅誌介面**：支援日間清透海玻璃與「廣安大橋夜色」深色模式切換，搭配底部懸浮導覽列。
- **隨捲動行駛的天空膠囊列車進度軸**：頁面捲動時頂部膠囊列車同步沿海岸軌道前進，點擊可切換四色車廂塗裝。
- **釜山「人生四格（인생네컷）」收集冊**：8 個代表景點水彩插畫打卡顯影，支援 4 款拍貼相框底色切換（儲存於瀏覽器 `localStorage`）。
- **韓元即時匯率與韓國退稅試算**：自動同步 `KRW ⇄ TWD` 匯率與韓國 `₩15,000` 階梯退稅試算。
- **翻牌式韓文溝通手牌**：收錄 10 張高對比計程車司機目的地大字卡（支援一鍵複製韓文地址與開啟 Naver Map）及餐廳、退稅實用韓文。

## 本機預覽與更新 PDF

本專案為純靜態網頁（Vanilla HTML / CSS / JS），無須安裝第三方套件即可直接啟動預覽：

```bash
python3 -m http.server 8788
```

若修改了 `assets/data.js` 行程資料，可透過本機 Google Chrome 無頭模式重新產出手機直式 PDF：

```bash
node scripts/build-mobile-pdf.mjs
```
