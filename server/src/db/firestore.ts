import { Firestore, Timestamp } from '@google-cloud/firestore';
import { env } from '../config/env.js';
export const db=new Firestore({projectId:env.GOOGLE_CLOUD_PROJECT,databaseId:env.FIRESTORE_DATABASE_ID});
export {Timestamp};
export const col={contacts:db.collection('line_contacts'),orders:db.collection('orders'),bookings:db.collection('bookings'),deliveries:db.collection('webhook_deliveries'),logs:db.collection('message_logs')};
