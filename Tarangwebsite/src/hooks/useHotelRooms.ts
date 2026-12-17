'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Room } from '@/types';
import {
  fetchAvailableRooms,
  getTodayDateString,
  getTomorrowDateString,
} from '@/services/hotelApi';
import { AvailabilityQueryParams } from '@/types/hotelApi';

interface UseHotelRoomsOptions {
  initialRooms?: Room[];
  fromDate?: string;
  toDate?: string;
  noOfRooms?: number;
  noOfPersons?: number;
  autoFetch?: boolean;
}

export function useHotelRooms(options?: UseHotelRoomsOptions) {
  const safeInitial = Array.isArray(options?.initialRooms) ? options.initialRooms : [];
  const [rooms, setRooms] = useState<Room[]>(safeInitial);
  const [loading, setLoading] = useState<boolean>(safeInitial.length === 0);
  const [error, setError] = useState<string | null>(null);

  const [params, setParams] = useState<AvailabilityQueryParams>(() => ({
    fromDate: options?.fromDate || getTodayDateString(),
    toDate: options?.toDate || getTomorrowDateString(),
    noOfRooms: options?.noOfRooms || 1,
    noOfPersons: options?.noOfPersons || 1,
  }));

  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const refetch = useCallback(async (customParams?: AvailabilityQueryParams) => {
    const query = customParams || params;
    setLoading(true);
    setError(null);

    try {
      const fetchedRooms = await fetchAvailableRooms(query);
      if (!isMountedRef.current) return;
      if (Array.isArray(fetchedRooms) && fetchedRooms.length > 0) {
        setRooms(fetchedRooms);
      }
      // Preserve initialRooms / previous rooms if live fetch returns empty due to network/timeout
    } catch (err: unknown) {
      if (!isMountedRef.current) return;
      const msg = err instanceof Error ? err.message : 'Failed to fetch rooms';
      console.warn('Failed to fetch rooms from Hotel API:', err);
      setError(msg);
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, [params]);

  useEffect(() => {
    if (options?.autoFetch !== false) {
      refetch();
    }
  }, [params.fromDate, params.toDate, params.noOfRooms, params.noOfPersons, options?.autoFetch, refetch]);

  const updateDates = useCallback((fromDate: string, toDate: string) => {
    setParams((prev) => ({ ...prev, fromDate, toDate }));
  }, []);

  const updateGuests = useCallback((noOfPersons: number, noOfRooms: number = 1) => {
    setParams((prev) => ({ ...prev, noOfPersons, noOfRooms }));
  }, []);

  return {
    rooms,
    loading,
    error,
    params,
    setParams,
    updateDates,
    updateGuests,
    refetch,
  };
}
