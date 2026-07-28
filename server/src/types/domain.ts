export type ServiceType='rental'|'try_on'|'consultation'|'purchase'|'unknown';
export interface NormalizedOrder{id:string;name:string;serviceType:ServiceType;customerName:string;email?:string;phone?:string;items:string[];startAt?:string;endAt?:string;bookingTime?:string;financialStatus?:string;fulfillmentStatus?:string;raw?:unknown}
