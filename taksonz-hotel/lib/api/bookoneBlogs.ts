import type { BlogPost } from "@/data/blogs";

export const BOOKONE_BLOG_PROPERTY_ID = 2354;
export const BOOKONE_BLOG_ORG_ID = 1;
export const BOOKONE_BLOGS_API_URL = `https://api.bookone.io/api-lms/api/v1/marketing/admin/properties/${BOOKONE_BLOG_PROPERTY_ID}/blogs?organisationId=${BOOKONE_BLOG_ORG_ID}&page=0&size=50`;

export interface BookOneBlogCoverImage {
  id?: number;
  url?: string;
  imageUrl?: string;
  cdnUrl?: string;
  altText?: string;
}

export interface BookOneBlogItem {
  id: number;
  organisationId: number;
  propertyId: number;
  slug: string;
  title: string;
  excerpt?: string | null;
  content?: string | null;
  status?: string;
  visibility?: string;
  isFeatured?: boolean;
  publishedAt?: string | null;
  readTime?: number | null;
  author?: { name?: string | null } | null;
  categories?: { name?: string | null }[];
  tags?: (string | { name?: string | null })[];
  coverImage?: BookOneBlogCoverImage | null;
  seo?: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    canonicalUrl?: string | null;
    ogTitle?: string | null;
    ogDescription?: string | null;
    ogImage?: string | null;
    twitterTitle?: string | null;
    twitterDescription?: string | null;
    twitterImage?: string | null;
    focusKeywords?: string | null;
    metaKeywords?: string | null;
  } | null;
}

function stripHtml(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&rsquo;|&#8217;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function extractImageUrl(item: BookOneBlogItem): string {
  const cover = item.coverImage as unknown;
  if (typeof cover === "string" && cover.trim()) return cover.trim();
  return (
    item.coverImage?.url ||
    item.coverImage?.imageUrl ||
    item.coverImage?.cdnUrl ||
    item.seo?.ogImage ||
    item.seo?.twitterImage ||
    "/taksonzhome.avif"
  );
}

function stripHashtagParagraphs(html: string): string {
  return html
    .replace(/<p[^>]*>\s*(?:#[A-Za-z0-9_]+\s*)+<\/p>/gi, "")
    .trim();
}

function extractTags(item: BookOneBlogItem): string[] {
  if (Array.isArray(item.tags) && item.tags.length > 0) {
    return item.tags
      .map((t) => (typeof t === "string" ? t : t?.name || ""))
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

function mapCategory(raw?: string | null): BlogPost["category"] {
  const value = (raw || "").toLowerCase();
  if (value.includes("business") || value.includes("mice") || value.includes("trade")) {
    return "Business Travel";
  }
  if (value.includes("banquet") || value.includes("event") || value.includes("wedding")) {
    return "Banquets & Events";
  }
  if (value.includes("food") || value.includes("dining")) return "Food & Dining";
  if (value.includes("shop")) return "Shopping";
  if (value.includes("city")) return "City Guide";
  return "Travel & Transit";
}

/** Convert a raw BookOne LMS API blog item into the site's typed BlogPost model. */
export function transformBookOneBlog(item: BookOneBlogItem): BlogPost {
  const html = stripHashtagParagraphs(item.content || "");
  const plain = stripHtml(html);
  const metaDesc =
    item.seo?.metaDescription?.trim() ||
    item.excerpt?.trim() ||
    (plain.length > 180 ? `${plain.slice(0, 177).trim()}...` : plain);

  const excerpt =
    item.excerpt?.trim() ||
    metaDesc ||
    (plain.length > 160 ? `${plain.slice(0, 157).trim()}...` : plain);

  const publishedAt = item.publishedAt
    ? item.publishedAt
    : new Date().toISOString();

  const mins = Math.max(1, Number(item.readTime) || 1);
  const catName = item.categories?.[0]?.name || "Business Travel";

  return {
    slug: item.slug.trim(),
    title: item.title.trim(),
    metaTitle: item.seo?.metaTitle?.trim() || item.title.trim(),
    metaDescription: metaDesc,
    excerpt,
    publishedAt,
    readingTime: `${mins} min read`,
    category: mapCategory(catName),
    tags: extractTags(item),
    image: extractImageUrl(item),
    primaryKeyword: item.seo?.focusKeywords?.trim() || item.title.trim(),
    secondaryKeywords: [],
    searchIntent: "Informational",
    author: {
      name: item.author?.name?.trim() || "Hotel The Taksonz",
      role: "Hotel The Taksonz, Ludhiana",
    },
    tableOfContents: [],
    sections: [],
    htmlContent: html,
    faqs: [],
    relatedSlugs: [
      "business-travel-ludhiana-corporate-stays-guide",
      "banquet-halls-in-ludhiana-event-planning-guide",
      "hotels-near-ludhiana-railway-station",
    ],
    source: "bookone",
  };
}

/**
 * Seeded snapshot of the live BookOne LMS API (propertyId 2354, organisationId 1)
 * so static export (`output: "export"`) and offline builds always include the post.
 */
export const seededBookOneItems: BookOneBlogItem[] = [
  {
    id: 75,
    organisationId: 1,
    propertyId: 2354,
    slug: "were-heading-to-satte-expo-2027",
    title: "We’re heading to SATTE Expo 2027!",
    excerpt: "",
    status: "PUBLISHED",
    visibility: "PUBLIC",
    isFeatured: false,
    publishedAt: "2027-01-02T12:10:27.000+00:00",
    readTime: 1,
    author: { name: "Admin" },
    categories: [],
    tags: [],
    content:
      "<p>Hotel The Taksonz, Ludhiana has been selected to represent Punjab’s warm, solar-powered hospitality at South Asia’s leading travel trade show — SATTE Expo, happening Jan 19–21, 2027 at Yashobhoomi, New Delhi.</p><p>75 Rooms &amp; Suites | Ideal for FITs, Group Series &amp; Medical Stays (near CMC &amp; DMC)</p><p>30–200 Pax Conference &amp; Banquet Halls | Ready for Corporate MICE &amp; Events</p><p>Opposite Ludhiana Railway Station | Unbeatable Central Location</p><p>MakeMyTrip One Circle Founding Member | Solar-Powered Eco Comfort</p><p>Travel partners, tour operators &amp; corporate planners — let’s connect at SATTE Expo 2027 for exclusive 2027–28 B2B Net Tariffs!</p><p>DM us or reach out directly:<br>+91 90411 33384 | taksonzgm@gmail.com<br>+91 98726 00607 | hptakkar@gmail.com<br>thetaksonz.com</p><p>#SATTEExpo #SATTEExpo2027 #SATTE2027 #HotelTheTaksonz #TaksonzGroup #Ludhiana #HospitalityIndia #TravelTrade #MICE #NewDelhi #Yashobhoomi</p>",
    seo: {
      metaTitle: "SATTE Expo 2027: Hotel The Taksonz, Ludhiana",
      metaDescription:
        "Hotel The Taksonz, Ludhiana is selected for SATTE Expo 2027 (Jan 19–21, Yashobhoomi, New Delhi). Connect for 2027–28 B2B Net Tariffs & MICE partnerships.",
      canonicalUrl: "https://thetaksonz.com/",
      ogTitle: "SATTE Expo 2027: Hotel The Taksonz, Ludhiana",
      ogImage:
        "https://cdn.bookone.io/marketing/blogs/business/1/property/2354/2027/01/1798891826507_Gemini_Generated_Image_ef5ea853f66eb65f.png",
      twitterTitle: "Hotel The Taksonz, Ludhiana is selected for SATTE Expo 2027 ",
      twitterImage:
        "https://cdn.bookone.io/marketing/blogs/business/1/property/2354/2027/01/1798891826507_Gemini_Generated_Image_ef5ea853f66eb65f.png",
    },
  },
];

export const seededBookOneBlogs: BlogPost[] = seededBookOneItems.map(transformBookOneBlog);

/**
 * Fetches live published blogs directly from the BookOne LMS API.
 * Endpoint: https://api.bookone.io/api-lms/api/v1/marketing/admin/properties/2354/blogs?organisationId=1&page=0&size=50
 */
export async function fetchBookOneBlogs(): Promise<BlogPost[]> {
  const res = await fetch(BOOKONE_BLOGS_API_URL, {
    method: "GET",
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`BookOne Blogs API returned HTTP ${res.status}`);
  }

  const json = (await res.json()) as {
    success?: boolean;
    data?: { items?: BookOneBlogItem[] };
  };

  const items = Array.isArray(json?.data?.items) ? json.data.items : [];
  return items
    .filter((item) => {
      const status = (item.status || "PUBLISHED").toUpperCase();
      const visibility = (item.visibility || "PUBLIC").toUpperCase();
      return status === "PUBLISHED" && visibility !== "PRIVATE" && Boolean(item.slug);
    })
    .map(transformBookOneBlog);
}
