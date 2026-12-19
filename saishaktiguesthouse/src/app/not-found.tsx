import Link from "next/link";
import { Icon } from "@iconify/react";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "82vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "9rem 1.25rem 5rem",
        background:
          "linear-gradient(160deg, #241b1f 0%, #1d1a1c 55%, #2a2024 100%)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "2.5rem 2rem",
          borderRadius: "20px",
          background: "rgba(255, 255, 255, 0.05)",
          border: "1px solid rgba(247, 217, 198, 0.24)",
          maxWidth: "34rem",
          backdropFilter: "blur(14px)",
        }}
      >
        <span className="eyebrowLight" style={{ justifyContent: "center" }}>
          404 · Page Not Found
        </span>
        <h1
          style={{
            fontSize: "clamp(2rem, 4vw, 2.75rem)",
            color: "#fff",
            marginBottom: "1rem",
          }}
        >
          This Page Could Not Be Found
        </h1>
        <p
          style={{
            color: "rgba(253, 240, 231, 0.82)",
            marginBottom: "2rem",
            lineHeight: 1.75,
          }}
        >
          The page you are looking for may have been moved or does not exist.
          Explore our AC rooms or return to the home page.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            justifyContent: "center",
          }}
        >
          <Link href="/" className="btn-gold">
            <Icon icon="lucide:home" width={16} />
            Back to Home
          </Link>
          <Link href="/contact" className="btn-glass">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
