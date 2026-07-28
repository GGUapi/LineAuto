import { Router } from 'express';
import crypto from 'node:crypto';
import { env } from '../config/env.js';
import { reply } from '../services/line.js';
import { bindContact } from '../services/contacts.js';
import { faq, welcome } from '../services/templates.js';

export const lineRouter = Router();

lineRouter.post('/', async (req, res) => {
  const raw = req.body as Buffer;
  const signature = String(req.header('x-line-signature') || '');
  const expected = crypto
    .createHmac('sha256', env.LINE_CHANNEL_SECRET)
    .update(raw)
    .digest('base64');

  if (
    !signature ||
    signature.length !== expected.length ||
    !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  ) {
    return res.status(401).send('invalid signature');
  }

  res.sendStatus(200);
  const body = JSON.parse(raw.toString());

  try {
    for (const event of body.events || []) {
      if (event.type === 'follow' && event.replyToken) {
        await reply(event.replyToken, welcome());
      }

      if (
        event.type === 'message' &&
        event.message?.type === 'text' &&
        event.replyToken
      ) {
        const text = String(event.message.text).trim();
        const match = text.match(/^綁定\s+(.+)$/);

        if (match) {
          const kind = await bindContact(event.source.userId, match[1]);
          await reply(
            event.replyToken,
            `${kind}綁定成功。之後使用相同聯絡資料下單或預約時，系統即可自動傳送通知。`,
          );
          continue;
        }

        const key = Object.keys(faq).find((candidate) =>
          text.toLowerCase().includes(candidate.toLowerCase()),
        );

        await reply(
          event.replyToken,
          key
            ? faq[key]
            : '您好，我們已收到您的訊息。\n\n可輸入：租借、預約、訂製、尺寸、押金、延期、清洗、宅配、地址、AI試穿、客服。',
        );
      }
    }
  } catch (error) {
    console.error(error);
  }
});
