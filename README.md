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

只要把 **玩家頁網址** 直接分享給公會朋友就好。  
不需要傳 Apps Script 網址或其他設定。

## 主持人頁

另開 `host.html` 使用：

- 同步玩家名單
- 建立隨機出場順序
- 開始本輪抽獎
- 抽獎箱
- 抽獎紀錄

主持人的 Google Sheet 後端設定**不會顯示在畫面上**，而是寫在 `config.js`。

## config.js

後端設定放在 `config.js`，只有你自己需要知道，包含：

- Apps Script 網址
- 活動代碼

如果你要換後端或改活動代碼，只要改這個檔案。

## 玩法

1. 主持人開 `host.html`
2. 按「同步玩家名單」
3. 按「建立隨機順序」
4. 按「開始本輪抽獎」
5. 玩家從畫面上的箱子挑一個，系統保證不會出現自己的禮物
6. 開箱後顯示禮物、提供者與好／壞禮物，並自動換下一位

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
- 設定檔統一放在 `config.js`

