import { SERVICES } from "./data/services";
import type { BookingRecord } from "./types/booking";

const booking = document.querySelector<HTMLElement>('#booking');

const TIME_SLOTS = ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00'];

export function isSlotBusy(
  bookings: BookingRecord[],
  serviceId: string,
  date: string,
  timeSlot: string
): boolean{
  return bookings.some(
    (b) =>
      b.status === 'active' &&
      b.serviceId === serviceId &&
      b.date === date &&
      b.timeSlot === timeSlot
  );
}

const servicesList = SERVICES;
servicesList.forEach((service) => {
  const card = document.createElement('div');
  card.innerHTML =` 
  <div id="card">
    <img src="${service.imageUrl}">
    <h2 id="title">${service.title}</h2>
    <p id="desc">${service.description}</p>
    <div id="info">
      <p id="price">${service.price}</p>
      <p id="minutes">${service.durationMin}</p>
    </div>
    <button>Забронировать</button>
  </div>
  `
  booking?.appendChild(card);
});