import { useCallback, useEffect, useState } from 'react';
import { fetchHotelMateAvailability, type HotelMateAvailability } from '@/lib/hotelmate';

interface UseAvailabilityParams {
  fromDate: string;
  toDate: string;
  roomCount: number;
  guests: number;
  propertyId: number;
}

/** Fetches live HotelMate room inventory, rates, services, and images with abort & retry support. */
export function useHotelMateAvailability({ fromDate, toDate, roomCount, guests, propertyId }: UseAvailabilityParams) {
  const [data, setData] = useState<HotelMateAvailability | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!fromDate || !toDate) return;
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    setData(null);

    fetchHotelMateAvailability(
      { fromDate, toDate, noOfRooms: roomCount, noOfPersons: guests },
      controller.signal,
      propertyId,
    )
      .then((availability) => {
        if (!controller.signal.aborted) setData(availability);
      })
      .catch((reason: unknown) => {
        if (controller.signal.aborted) return;
        if (reason instanceof DOMException && reason.name === 'AbortError') return;
        setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [fromDate, toDate, roomCount, guests, propertyId, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  return { data, loading, error, retry };
}
