import { messagingApi } from '@line/bot-sdk';
import { env } from '../config/env.js';
import { col,Timestamp } from '../db/firestore.js';
const client=new messagingApi.MessagingApiClient({channelAccessToken:env.LINE_CHANNEL_ACCESS_TOKEN});
export async function reply(replyToken:string,text:string){await client.replyMessage({replyToken,messages:[{type:'text',text}]});}
export async function push(userId:string,text:string,metadata:Record<string,unknown>={}){await client.pushMessage({to:userId,messages:[{type:'text',text}]});await col.logs.add({userId,text,metadata,status:'sent',createdAt:Timestamp.now()});}
export async function pushSafe(userId:string,text:string,metadata:Record<string,unknown>={}){try{await push(userId,text,metadata);return true}catch(error){await col.logs.add({userId,text,metadata,status:'failed',error:String(error),createdAt:Timestamp.now()});return false}}
