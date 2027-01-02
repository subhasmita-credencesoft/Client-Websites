import type { Metadata } from "next";
import NotFoundShowcase from "@/components/sections/NotFoundShowcase";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The page you are looking for could not be found at Krushnakunj Resort.",
};

export default function NotFoundPage() {
  return <NotFoundShowcase />;
}
