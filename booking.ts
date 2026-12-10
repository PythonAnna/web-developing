export interface ServiceItem {
    readonly id: string;
    title: string;
    description: string;
    price: number;
    durationMin: number;
    imageUrl: string;
}

export type BookingStatus = 'active' | 'cancelled';

export interface BookingRecord {
    readonly id: string;
    serviceId: string;
    serviceTitle: string;
    price: number;
    date: string;
    timeSlot: string;
    clientName: string;
    clientPhone: string;
    status: BookingStatus;
    createdAt: string;
}