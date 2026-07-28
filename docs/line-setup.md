# LINE 設定
1. 在 LINE Developers 建立 Messaging API channel，並連結 LINE 官方帳號。
2. 將 Webhook URL 設成 `https://YOUR_DOMAIN/webhooks/line`。
3. 開啟 Use webhook，關閉 LINE 後台內建的重複自動回覆，避免同一句收到兩次。
4. 將 Channel secret 與 Channel access token 填入環境變數。
5. 客人加入官方帳號後輸入 `綁定 0912345678` 或 `綁定 customer@example.com`。

這不是網站會員帳號；它只把客人的 LINE userId 與下單時使用的電話或 Email 建立通知配對。
