# 公會聖誕交換禮物 Party

分成兩個畫面：

- **玩家頁**：`index.html`
- **主持人頁**：`host.html`

## 玩家頁

只給公會朋友填寫：
- 玩家名字
- 好禮物
- 壞禮物
- 遊戲規則

玩家頁不會出現抽獎控制或主持人功能。

## 主持人頁

另開 `host.html` 使用：
- 設定 Google Sheet 後端
- 同步玩家名單
- 建立隨機出場順序
- 開始本輪抽獎
- 顯示抽獎箱與紀錄

## Google Sheet 後端設定

1. 建立 Google Sheet
2. 開啟「擴充功能 → Apps Script」
3. 貼上 `apps-script/Code.gs`
4. 部署為「網頁應用程式」，權限選「任何人」
5. 在 `host.html` 填入 `/exec` 網址與活動代碼
6. 按「儲存並啟用」
7. 按「複製玩家頁邀請連結」，把連結傳給公會朋友

## 玩法

1. 公會朋友各自開啟玩家頁邀請連結
2. 填寫名字、好禮物、壞禮物
3. 主持人在 `host.html` 按「同步玩家名單」
4. 按「建立隨機順序」
5. 按「開始本輪抽獎」
6. 玩家從畫面上的箱子挑一個，系統保證不會出現自己的禮物
7. 開箱後顯示禮物、提供者與好／壞禮物，並自動換下一位

## 本機測試

```bash
python -m http.server 8000
```

玩家頁：`http://localhost:8000/`
主持人頁：`http://localhost:8000/host.html`

## 技術

- 純前端 HTML / CSS / JavaScript
- Google Sheets 作為資料庫
- GitHub Pages 部署
- 無需架設額外伺服器

