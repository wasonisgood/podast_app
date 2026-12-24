# 聲學日常

Podcast 收聽、學習時數紀錄和 AI 節目草稿。前端 React，後端 Express，資料存在 SQLite。

## 啟動

需要 Node.js 22 以上。

```sh
npm install
npm run build
npm run seed          # 選用：匯入 12 個公開節目的 RSS
cp .env.example .env   # 要用 AI 才需要填
npm start
```

開啟 http://127.0.0.1:4105 。第一次啟動時，終端機會印出設定碼，到 `/setup` 用它建立管理員。網站沒有預設帳號或密碼。

開發時分別執行 `npm start` 和 `npm run dev`。測試：`npm test`。

## 功能

| 角色 | 可以做的事 |
|---|---|
| 訪客 | 逛節目、搜尋、播放 |
| 聽眾 | 用 RSS 網址加入節目、訂閱、收藏、接續播放、速度與睡眠計時、學習計畫、時數統計、AI 節目草稿與試聽 |
| 管理員 | 移除節目、管理使用者、查看操作紀錄與 AI 用量 |

- 音檔直接從各節目的主機播放，網站不複製音檔。每個節目保留最新 400 集。
- 抓取 RSS 時只連公開網路位址，並限制大小、時間和轉址次數。
- 收聽時數由伺服器依實際經過時間計算。

## AI

使用 Claude API。設定 `ANTHROPIC_API_KEY`，或用 `ant auth login` 登入後設定 `AI_USE_ANT_PROFILE=1`（ant CLI：https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart）。

- 節目草稿：先擬大綱，再寫成男女兩人的對話。送出的是使用者填的主題、設定和參考資料。
- 試聽使用瀏覽器內建語音，不能匯出成音檔。Claude API 沒有語音合成。
- `AI_MONTHLY_BUDGET_USD` 是每月費用上限，超過就停止呼叫。
- 沒有設定時，AI 功能會直接說明無法使用，不會顯示假內容。

## 部署到 Netlify

正式網址：https://shengxue-podcast.netlify.app

```sh
node server/deploy-netlify.mjs <網站 ID> --prod
```

- 資料庫和上傳檔案存在 Netlify Blobs 的 `site`。`server/netlify.js` 會在每次寫入後存檔，並比對版本，避免同時寫入時互相覆蓋。適合小流量；常態有多人同時寫入時，請改用一般資料庫。
- 必要的環境變數是 `SETUP_CODE`（建立第一位管理員用，至少 16 個字）。要用 AI 再加 `ANTHROPIC_API_KEY` 和 `AI_MONTHLY_BUDGET_USD`。單次 AI 呼叫超過 50 秒會失敗。
- 每個上傳檔案最多 4 MB。
- 每天台灣時間 3:40 備份資料庫，保留 14 份。上傳的檔案不在備份裡。
- 還原：`netlify blobs:get site backups/日期 --output old.txt`，再執行 `netlify blobs:set site app.db --input old.txt --force`。

## 上線前要做的事

- 放在 HTTPS 反向代理後面，設定 `NODE_ENV=production`、`HOST` 和 `TRUST_PROXY=1`。
- 備份：執行 `npm run backup`，網站開著也可以。會把資料庫和上傳檔案複製到 `backups/`，並檢查資料庫是否完整。用 `BACKUP_DIR` 可以改放到其他磁碟。
- 還原：停止網站，把 `data/` 改名留存，再把備份資料夾的內容複製成新的 `data/`。
- 隱私權頁列出程式實際保存的資料。公開前請補上負責單位和保存期限。
- 使用者可以在帳號設定下載自己的資料或刪除帳號。
- 補上隱私權政策。
- 目前沒有寄信功能。忘記密碼時，由管理員在「使用者」產生一次性密碼連結。
- 每 10 小時一棵的樹是個人紀錄，不會實際種樹。舊原型的捐款與合作單位功能沒有搬過來，因為沒有真實的合作對象。
- 舊原型的等化器也沒有搬：多數節目主機不允許網頁處理音訊。

`legacy-expo/` 是舊的原型，只供對照。
