# Shopify Webhook 設定
將下列事件指向 `https://YOUR_DOMAIN/webhooks/shopify`：
- orders/create
- orders/updated
- orders/paid
- orders/cancelled
- orders/fulfilled

程式會用 `X-Shopify-Hmac-SHA256` 驗證原始 request body，並使用 webhook ID 去重。

## 商品分類
程式會從商品名稱、variant 與 line item properties 判斷：
- 包含 `Rental`、`租借`、`租賃` → 禮服租借
- 包含 `Try On`、`試穿` → 試穿預約
- 包含 `Consultation`、`諮詢` → 諮詢預約

建議在商品標題或 variant 中保留上述關鍵字，或在 `server/src/services/orders.ts` 客製判斷規則。
