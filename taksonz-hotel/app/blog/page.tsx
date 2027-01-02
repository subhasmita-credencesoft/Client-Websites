import type { Metadata } from "next";
import { HeroFor } from "@/components/ui/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DynamicBlogList } from "@/components/blog/DynamicBlogList";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ButtonLink } from "@/components/ui/Button";
import { blogs } from "@/data/blogs";
import { pages } from "@/data/pages";
import { site } from "@/data/site";
import { metaFor } from "@/lib/seo/metadata";

const page = pages.blog;
export const metadata: Metadata = metaFor(page);

export default function BlogIndexPage() {
  return (
    <>
      <HeroFor page={page} />

      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: page.title }]} />
          <div style={{ height: "2.5rem" }} />
          <DynamicBlogList initialBlogs={blogs} />
        </div>
      </section>

      <CtaBanner
        title="Planning a Visit to Ludhiana?"
        text="Enjoy luxury comfort, delicious dining, and direct walking-distance convenience to Ludhiana Railway Station on Grand Trunk Road."
        image="/taksonzhome.avif"
      >
        <ButtonLink
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="light"
          size="lg"
          arrow
        >
          Book Your Stay Online
        </ButtonLink>
      </CtaBanner>
    </>
  );
}
