# Atelier LINE Automation

可部署到 Google Cloud Run 的 LINE 官方帳號自動客服與 Shopify／BookThatApp 訂單通知專案。

## 重要限制
Shopify 或 BTA 的訂單只有姓名、Email、電話等資料，**不會自動帶有 LINE userId**。因此要讓系統在賣家收到訂單後主動推播給正確客人，客人必須先加入官方帳號並輸入一次：

```text
綁定 0912345678
```
或
```text
綁定 customer@example.com
```

不需註冊網站會員，也不需從感謝頁傳送訂單碼。之後只要下單時使用相同電話或 Email，收到 Shopify／BTA webhook 後就會自動通知。

## 功能
- LINE Webhook 簽章驗證
- Shopify Webhook HMAC 驗證與重複事件去除
- BTA Webhook 接收器
- LINE 聯絡資料配對（電話或 Email）
- 租借、試穿、諮詢的自動確認通知
- FAQ 關鍵字自動回覆
- 隔日預約／取件提醒
- 訊息紀錄、失敗紀錄、管理員手動推播
- Firestore、Docker、Cloud Run、Cloud Build、GitHub Actions

## 本機啟動
```bash
cp server/.env.example server/.env
# 填寫 server/.env
npm install
npm run dev
```

## 部署 Cloud Run
```bash
gcloud builds submit --config cloudbuild.yaml
```
部署後，把 Cloud Run 環境變數填妥，至少需要 LINE、Shopify、Firestore 與 ADMIN_API_TOKEN。

## Webhook URL
- LINE：`/webhooks/line`
- Shopify：`/webhooks/shopify`
- BTA：`/webhooks/bta`
- 排程：`POST /jobs/reminders`

## Cloud Scheduler
每天 21:00 呼叫：
```bash
curl -X POST https://YOUR_DOMAIN/jobs/reminders \
  -H "Authorization: Bearer YOUR_ADMIN_API_TOKEN"
```
正式環境建議改用 Cloud Scheduler 的 OIDC 驗證；目前 Bearer Token 是容易部署的版本。

## 修改訊息
- FAQ：`server/src/services/templates.ts` 的 `faq`
- 訂單確認：`orderReceived()`
- 更新／取消：`bookingUpdated()`、`bookingCancelled()`

## BTA 注意事項
不同 BTA 帳號／版本的 webhook 欄位可能不同。`normalizeBtaBooking()` 已支援常見欄位，但上線前應先保存一筆實際 payload，再依其欄位名稱調整。
