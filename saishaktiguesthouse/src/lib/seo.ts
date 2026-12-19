import { createElement } from "react";
import type { Metadata } from "next";
import {
  AMENITIES,
  GALLERY_IMAGES,
  NEARBY_PLACES,
  FAQS,
  IMAGES,
  ROOMS,
  SITE_CONFIG,
  SITE_URL,
} from "@/config/site";

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  label: string;
  keywords: string[];
  image?: string;
  imageAlt?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = IMAGES.heroBg,
  label,
  keywords,
  imageAlt = SITE_CONFIG.name + " | " + label,
}: PageSeoInput): Metadata {
  const normalizedPath = path === "/" ? "" : path;
  const fullUrl = `${SITE_URL}${normalizedPath}`;

  return {
    title,
    description,
    keywords: [SITE_CONFIG.name + " Bhubaneswar", "guest house in Saheed Nagar", ...keywords],
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: SITE_CONFIG.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: image,
          type: "image/jpeg",
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image, alt: imageAlt }],
    },
  };
}

export function buildHotelSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Hotel", "LodgingBusiness"],
    "@id": `${SITE_URL}/#hotel`,
    name: SITE_CONFIG.name,
    alternateName: "Sai Shakti Guest House Bhubaneswar",
    description:
      "Comfortable, convenient and affordable guest house in Saheed Nagar, Bhubaneswar offering AC rooms, free Wi-Fi, parking and room service.",
    image: [
      `${SITE_URL}${IMAGES.heroBg}`,
      `${SITE_URL}${IMAGES.exterior}`,
      `${SITE_URL}${IMAGES.doubleRoom}`,
      `${SITE_URL}${IMAGES.tripleRoom}`,
    ],
    logo: `${SITE_URL}${IMAGES.logo}`,
    url: `${SITE_URL}/`,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE_CONFIG.address.line1}, ${SITE_CONFIG.address.line2}`,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.pin,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 20.292575,
      longitude: 85.843774,
    },
    areaServed: [
      { "@type": "City", name: "Bhubaneswar" },
      { "@type": "Place", name: "Saheed Nagar, Bhubaneswar" },
      { "@type": "State", name: "Odisha" },
    ],
    hasMap: SITE_CONFIG.googleMapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    amenityFeature: AMENITIES.map((a) => ({
      "@type": "LocationFeatureSpecification",
      name: a.title,
      value: true,
    })),
    containsPlace: ROOMS.map((room) => ({
      "@type": "HotelRoom",
      "@id": SITE_URL + "/rooms#" + room.id,
      name: room.title,
      bed: room.beds,
      description: room.description,
      image: SITE_URL + room.image,
    })),
    checkinTime: "12:00",
    checkoutTime: "11:00",
    numberOfRooms: {
      "@type": "QuantitativeValue",
      value: SITE_CONFIG.totalRooms,
    },

  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_CONFIG.name,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#hotel`,
    },
  };
}

function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function PageSchema({ path, label, title, description, image }: PageSeoInput) {
  const url = SITE_URL + path;
  const types: Record<string, string> = {
    "/about": "AboutPage",
    "/contact": "ContactPage",
    "/gallery": "ImageGallery",
    "/nearby": "CollectionPage",
    "/rooms": "CollectionPage",
  };
  const breadcrumb = {
    ...buildBreadcrumbSchema([{ name: "Home", path: "/" }, { name: label, path }]),
    "@id": url + "#breadcrumb",
  };
  const page = {
    "@context": "https://schema.org",
    "@type": types[path] || "WebPage",
    "@id": url + "#page",
    url,
    name: title,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": SITE_URL + "/#website" },
    about: { "@id": SITE_URL + "/#hotel" },
    breadcrumb,
    image: path === "/gallery"
      ? GALLERY_IMAGES.map(item => ({
          "@type": "ImageObject",
          contentUrl: SITE_URL + item.src,
          caption: item.alt,
        }))
      : image && SITE_URL + image,
    ...(path === "/faq" && buildFaqSchema()),
    ...(path === "/nearby" && {
      mainEntity: {
        "@type": "ItemList",
        itemListElement: NEARBY_PLACES.map((place, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@type": "Place", name: place.name, description: place.description },
        })),
      },
    }),
    ...(path === "/rooms" && {
      mainEntity: buildHotelSchema().containsPlace,
    }),
  };
  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: {
      __html: JSON.stringify([page, buildHotelSchema(), buildWebSiteSchema()]).replace(/</g, "\\u003c"),
    },
  });
}
