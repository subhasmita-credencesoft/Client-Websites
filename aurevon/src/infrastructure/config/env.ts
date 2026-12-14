export const ENV = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aurevongrandhotel.in').replace(/\/+$/, ''),
  useLocalAssets: process.env.NEXT_PUBLIC_LOCAL_ASSETS === '1',
  pmsApiBaseUrl: process.env.NEXT_PUBLIC_PMS_API_URL ?? 'https://api.thehotelmate.co/api/thm',
  pmsPropertyId: Number(process.env.NEXT_PUBLIC_PMS_PROPERTY_ID ?? '3665'),
} as const;
