export function hotelToday() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date());
}

export function nextDay(day: string) {
  return new Date(Date.parse(day) + 86400000).toISOString().slice(0, 10);
}

type Night = {
  date: string;
  noOfAvailable: number;
  status: string;
  stopSellOBE?: boolean;
  restriction: string;
  price: number;
};
type Room = {
  id: number;
  name: string;
  maximumOccupancy: number;
  ratesAndAvailabilityDtos: Night[] | null;
};
export type Stay = { checkIn: string; checkOut: string; rooms: number; guests: number };

export async function checkStay(stay: Stay, signal: AbortSignal) {
  const {checkIn, checkOut, guests, rooms} = stay;
  const query = new URLSearchParams({
    fromDate: checkIn, toDate: checkOut, noOfRooms: String(rooms), noOfPersons: String(guests),
  });
  const response = await fetch('https://api.thehotelmate.co/api/thm/checkAvailability/3628?' + query,
    {signal, cache: 'no-store'});
  if (!response.ok) throw new Error('Availability unavailable');
  const data = await response.json();
  if (data?.id !== 3628) throw new Error('Unexpected property');
  const contact = {
    email: typeof data.email === 'string' && /^[\w.+-]+@[\w.-]+\.\w+$/.test(data.email) ? data.email as string : undefined,
  };
  if (!Array.isArray(data.roomList)) return {contact, results: null};
  const results = (data.roomList as Room[]).flatMap(room => {
    if (!room.name || !(room.maximumOccupancy * rooms >= guests)) return [];
    const nights = new Map(room.ratesAndAvailabilityDtos?.map(n => [n.date, n]));
    let total = 0;
    for (let day = checkIn; day < checkOut; day = nextDay(day)) {
      const night = nights.get(day);
      if (!night || night.status !== 'Open' || night.stopSellOBE ||
          (night.restriction && night.restriction !== 'None') || !(night.noOfAvailable >= rooms)) return [];
      total += night.price > 0 ? Number(night.price) * rooms : NaN;
    }
    return [{id: room.id, name: room.name, total}];
  });
  return {contact, results};
}
