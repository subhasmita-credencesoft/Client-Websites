export interface HotelAddress {
  readonly line1: string;
  readonly line2: string;
  readonly area: string;
  readonly city: string;
  readonly state: string;
  readonly pin: string;
}

export interface GeoCoordinates {
  readonly lat: number;
  readonly lng: number;
}

export interface HotelProfile {
  readonly name: string;
  readonly shortName: string;
  readonly tagline: string;
  readonly description: string;
  readonly url: string;
  readonly logoUrl: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly whatsappNumber: string;
  readonly email?: string;
  readonly bookingEngineUrl: string;
  readonly address: HotelAddress;
  readonly plusCode: string;
  readonly geo: GeoCoordinates;
  readonly mapsUrl: string;
}

export interface NavLink {
  readonly href: string;
  readonly label: string;
}

export interface PageLink extends NavLink {
  readonly blurb: string;
}
