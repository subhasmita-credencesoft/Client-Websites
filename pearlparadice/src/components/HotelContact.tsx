import React, { createContext, useContext, useEffect, useState } from 'react';
import { CONTACT_INFO } from '@/utils/constants';
import { checkStay, hotelToday, nextDay } from '@/utils/hotelmate';

type Details = Awaited<ReturnType<typeof checkStay>>['contact'];
function merge(details: Details) {
  return {...CONTACT_INFO,
    whatsApp: CONTACT_INFO.phone,
    email: details.email || CONTACT_INFO.email};
}
const Context = createContext({contact: merge({email: undefined}),
  update: (_details: Details) => {}});
export const useHotelContact = () => useContext(Context);

export function HotelContact({children}: React.PropsWithChildren) {
  const [contact, setContact] = useState(() => merge({email: undefined}));
  const update = React.useCallback((details: Details) => setContact(merge(details)), []);
  useEffect(() => {
    const controller = new AbortController();
    const checkIn = hotelToday();
    const timer = setTimeout(() => controller.abort(), 12000);
    checkStay({checkIn, checkOut: nextDay(checkIn), rooms: 1, guests: 1}, controller.signal)
      .then(data => update(data.contact)).catch(() => {}).finally(() => clearTimeout(timer));
    return () => { controller.abort(); clearTimeout(timer); };
  }, [update]);
  return <Context.Provider value={{contact, update}}>{children}</Context.Provider>;
}
