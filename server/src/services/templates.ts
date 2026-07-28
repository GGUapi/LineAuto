import { env } from '../config/env.js';
import type {NormalizedOrder} from '../types/domain.js';
const d=(v?:string)=>v||'待店家確認';
export function orderReceived(o:NormalizedOrder){const items=o.items.map(x=>`・${x}`).join('\n');if(o.serviceType==='rental')return `您好 ${o.customerName}，我們已收到您的禮服租借訂單。\n\n訂單編號：${o.name}\n商品：\n${items}\n租借日期：${d(o.startAt)} ～ ${d(o.endAt)}\n\n店家確認庫存與檔期後會再通知您。若需協助，可直接回覆此聊天室。`;
if(o.serviceType==='try_on')return `您好 ${o.customerName}，我們已收到您的試穿預約。\n\n訂單編號：${o.name}\n日期／時間：${d(o.bookingTime||o.startAt)}\n服務：${items}\n\n店家確認後會再通知您。若需更改時間，請直接回覆此聊天室。`;
if(o.serviceType==='consultation')return `您好 ${o.customerName}，我們已收到您的諮詢預約。\n\n訂單編號：${o.name}\n日期／時間：${d(o.bookingTime||o.startAt)}\n\n店家確認後會安排專人與您聯繫。`;
return `您好 ${o.customerName}，我們已收到您的訂單 ${o.name}。店家確認後會再通知您。`;}
export function bookingUpdated(o:NormalizedOrder){return `您好 ${o.customerName}，您的預約資料已更新。\n\n訂單編號：${o.name}\n日期／時間：${d(o.bookingTime||o.startAt)}\n\n如有疑問請直接回覆此聊天室。`;}
export function bookingCancelled(o:NormalizedOrder){return `您好 ${o.customerName}，您的預約／訂單 ${o.name} 已取消。若仍需要服務，歡迎再次預約。`;}
export const faq={
'租借':`禮服租借流程：\n1. 選擇禮服與日期\n2. 完成付款\n3. 店家確認檔期\n4. 取件或宅配\n5. 如期歸還\n\n立即瀏覽：${env.RENTAL_COLLECTION_URL}`,
'預約':`目前採預約制。立即預約試穿：${env.BOOKING_URL}`,
'試穿':`目前採預約制。立即預約試穿：${env.BOOKING_URL}`,
'訂製':`我們提供婚紗、晚禮服與客製設計服務。詳細資訊：${env.COUTURE_URL}`,
'尺寸':'請提供身高、體重、胸圍、腰圍、臀圍與預計穿著日期，我們會協助建議尺寸。',
'押金':'商品完整、無損壞且如期歸還後，店家完成檢查即依流程退還押金。',
'延期':'如需延期或續租，請盡早提供訂單編號與希望延長日期；是否可延期需依後續檔期確認。',
'清洗':'租借禮服請勿自行清洗或送洗，歸還後由店家統一處理。',
'宅配':'提供宅配或門市取件，實際方式依商品與訂單內容為準。',
'地址':`門市地址：${env.STORE_ADDRESS}\n營業時間：${env.STORE_HOURS}\n地圖：${env.MAP_URL}`,
'AI試穿':`AI 試穿專區：${env.AI_TRY_ON_URL}`,
'客服':`已收到您的訊息。客服會於營業時間 ${env.STORE_HOURS} 依序回覆。請留下訂單編號、姓名及問題。`
} as Record<string,string>;
export function welcome(){return `您好，歡迎加入 ${env.STORE_NAME}。\n\n可輸入：租借、預約、訂製、尺寸、押金、延期、清洗、宅配、地址、AI試穿、客服。\n\n若希望接收訂單通知，請輸入：\n綁定 手機號碼\n或\n綁定 Email\n\n這不需要建立網站會員，只用來把您的 LINE 與訂單聯絡資料配對。`;}
