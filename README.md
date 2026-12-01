# 公會聖誕交換禮物 Party

一個可直接部署到 GitHub Pages 的公會交換禮物遊戲。

## 功能

- 玩家登錄名字、好禮物、壞禮物
- 主持人建立隨機出場順序
- 顯示本輪抽獎人員與開始抽獎按鈕
- 點開始後顯示不能選自己的禮物箱
- 開箱顯示禮物、提供者與好／壞禮物
- 自動換下一位、保留抽獎紀錄
- 支援匯出／匯入玩家名單 JSON
- 支援 Google Sheet + Apps Script 後端

## Google Sheet 後端設定

1. 建立 Google Sheet
2. 在 Google Sheet 開啟「擴充功能 → Apps Script」
3. 把 `apps-script/Code.gs` 的程式碼貼到 Code.gs
4. 部署為「網頁應用程式」，存取權選「任何人」
5. 把部署後的 `/exec` 網址貼到網頁的「Apps Script 網址」欄位
6. 設定一組活動代碼，例如 `GUILD2026`
7. 按「儲存並啟用」，再按「同步 Google Sheet 名單」
8. 如果要給公會朋友直接用，按「複製邀請連結」

## 玩法（Google Sheet 線上版）

1. 主持人先完成「Google Sheet 後端設定」。
2. 按「複製邀請連結」，把連結傳給公會朋友。
3. 公會朋友各自開啟連結，填寫名字、好禮物、壞禮物。
4. 主持人按「同步 Google Sheet 名單」取得所有玩家。
5. 主持人按「建立隨機順序」。
6. 輪到的玩家按「開始抽獎」。
7. 從畫面上的箱子挑一個，系統保證不會出現自己的禮物。
8. 開箱後自動換下一位。

## 本機測試

直接用瀏覽器開啟 `index.html`，或：

```bash
python -m http.server 8000
```

再訪問 `http://localhost:8000`。

資料保存在瀏覽器的 `localStorage`。換電腦時請使用頁面內的匯出／匯入功能。
