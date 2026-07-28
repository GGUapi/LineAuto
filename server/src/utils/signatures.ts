import crypto from 'node:crypto';
export function verifyHmacBase64(raw:Buffer,secret:string,provided?:string){if(!provided)return false;const expected=crypto.createHmac('sha256',secret).update(raw).digest('base64');const a=Buffer.from(expected);const b=Buffer.from(provided);return a.length===b.length&&crypto.timingSafeEqual(a,b)}
export function verifyHmacHex(raw:Buffer,secret:string,provided?:string){if(!provided)return false;const expected=crypto.createHmac('sha256',secret).update(raw).digest('hex');const a=Buffer.from(expected);const b=Buffer.from(provided);return a.length===b.length&&crypto.timingSafeEqual(a,b)}
export function normalizePhone(s:string){return s.replace(/[^0-9+]/g,'').replace(/^886/,'0').replace(/^\+886/,'0')}
export function normalizeEmail(s:string){return s.trim().toLowerCase()}
