function publicUrl(name: string, value: string | undefined) {
  const url = value?.trim();
  if (!url || !/^https?:\/\//i.test(url)) {
    throw new Error(`${name} must be an absolute HTTP or HTTPS URL`);
  }
  return new URL(url).href;
}

// Next.js replaces these direct references when building the static site.
export const siteUrl = publicUrl('NEXT_PUBLIC_SITE_URL', process.env.NEXT_PUBLIC_SITE_URL).replace(/\/+$/, '');
export const bookingEngineUrl = publicUrl('NEXT_PUBLIC_BOOKING_ENGINE_URL', process.env.NEXT_PUBLIC_BOOKING_ENGINE_URL);
export const availabilityApiUrl = publicUrl('NEXT_PUBLIC_AVAILABILITY_API_URL', process.env.NEXT_PUBLIC_AVAILABILITY_API_URL);
export const hotelId = Number(process.env.NEXT_PUBLIC_HOTEL_ID);

if (!Number.isSafeInteger(hotelId) || hotelId <= 0) {
  throw new Error('NEXT_PUBLIC_HOTEL_ID must be a positive integer');
}
