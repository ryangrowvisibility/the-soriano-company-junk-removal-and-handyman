import Image from "next/image";
import NavBar from "./components/NavBar";
import ServiceCard from "./components/ServiceCard";

const photoUrls = [
  "https://s3-media0.fl.yelpcdn.com/bphoto/rsOwXoJHeGL9N1IEzkY_6g/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/s9Z_HkJCHVEIWX9TLKv88w/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/UIl_h22_nzFWo5SMjJbsJA/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/TkVSuWydY1KkuCQ5wTaXaQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/FfkIgVlRrZ7i5cl57I1npQ/l.jpg",
];

const reviews = [
  {
    name: "Jennifer M.",
    badge: "Local Guide",
    text: "We hired The Soriano Company for multiple projects on our mobile home totaling $15,000–$20,000. Integrity, clear communication, and real professionalism every step of the way.",
    service: "Multiple Home Projects",
  },
  {
    name: "Vanessa F.",
    badge: "Verified Customer",
    text: "Absolutely amazing service! Super professional, friendly, and efficient. They drove all the way out to Livingston — and everything was perfect.",
    service: "TV Mounting & Handyman",
  },
  {
    name: "Danielle A.",
    badge: "Verified Customer",
    text: "Great job on our shower door. They kept up with communication throughout, and the gentleman was extremely friendly. 10/10 recommend!",
    service: "Shower Door Repair",
  },
  {
    name: "Atwater Customer",
    badge: "Verified Customer",
    text: "Really good people with the best prices, and fast, reliable services. They fixed our garage door problem quickly — couldn't be happier.",
    service: "Garage Door Repair",
  },
];

const services = [
  {
    title: "Junk Removal & Hauling",
    description: "Full-service residential and commercial junk removal. Furniture hauling, debris, and full property cleanouts — fast and competitive.",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    ),
  },
  {
    title: "Handyman Services",
    description: "TV mounting, cabinet repair, caulking, childproofing, and general home fixes. No job too small — Saul takes them all.",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
  },
  {
    title: "Interior & Exterior Painting",
    description: "Professional painting services inside and out. Clean lines, quality prep work, and lasting results.",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    title: "HVAC Repair",
    description: "HVAC installation, maintenance, and repair. Keep your home comfortable year-round with reliable service.",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
  {
    title: "Drywall & Water Heater",
    description: "Professional drywall patching, texture matching, and water heater troubleshooting and repair.",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    title: "Security Cameras & Appliances",
    description: "Ring camera and home security installation. Plus dishwashers, refrigerators, washers, dryers, ranges, and more.",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <main style={{ background: "oklch(0.97 0.010 75)", minHeight: "100dvh" }}>
      <NavBar />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section
        style={{
          background: "oklch(0.18 0.025 237)",
          minHeight: "min(calc(100dvh - 64px), 720px)",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          padding: "80px 24px",
        }}
      >
        {/* Decorative "56" */}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "-40px",
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: "var(--font-display, 'Geologica', sans-serif)",
            fontWeight: 900,
            fontSize: "clamp(200px, 30vw, 380px)",
            color: "oklch(0.26 0.025 237)",
            lineHeight: 1,
            userSelect: "none",
            pointerEvents: "none",
            letterSpacing: "-0.04em",
          }}
        >
          56
        </span>

        <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1, width: "100%" }}>
          {/* 24/7 badge */}
          <div
            className="animate-fade-in"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "oklch(0.72 0.14 72)",
              color: "white",
              padding: "6px 14px",
              borderRadius: "999px",
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              marginBottom: "24px",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                background: "white",
                borderRadius: "50%",
                display: "inline-block",
              }}
            />
            Open 24 / 7 — No Extra Charge
          </div>

          {/* Headline */}
          <h1
            className="animate-fade-up delay-100"
            style={{
              fontFamily: "var(--font-display, 'Geologica', sans-serif)",
              fontWeight: 800,
              fontSize: "clamp(36px, 6vw, 72px)",
              color: "oklch(0.97 0.010 75)",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              margin: "0 0 16px 0",
              maxWidth: "700px",
            }}
          >
            Merced&apos;s Most Trusted Handyman
          </h1>

          {/* Sub */}
          <p
            className="animate-fade-up delay-200"
            style={{
              fontSize: "clamp(16px, 2vw, 20px)",
              color: "oklch(0.72 0.015 237)",
              margin: "0 0 28px 0",
              maxWidth: "520px",
              lineHeight: 1.55,
            }}
          >
            Junk removal, handyman repairs, painting, HVAC, and more.
            Fair pricing, honest work, every time.
          </p>

          {/* Stars row */}
          <div
            className="animate-fade-up delay-300"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              marginBottom: "36px",
            }}
          >
            <div style={{ display: "flex", gap: "3px" }}>
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="oklch(0.72 0.14 72)">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span style={{ color: "oklch(0.72 0.015 237)", fontSize: "16px" }}>
              <strong style={{ color: "white", fontWeight: 700 }}>56 five-star reviews</strong> on Google
            </span>
          </div>

          {/* CTAs */}
          <div
            className="animate-fade-up delay-400"
            style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
          >
            <a
              href="tel:+12094554500"
              style={{
                background: "oklch(0.72 0.14 72)",
                color: "white",
                padding: "16px 32px",
                borderRadius: "10px",
                fontWeight: 700,
                fontSize: "17px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call (209) 455-4500
            </a>
            <a
              href="#services"
              style={{
                background: "oklch(0.28 0.025 237)",
                color: "oklch(0.78 0.010 237)",
                padding: "16px 28px",
                borderRadius: "10px",
                fontWeight: 600,
                fontSize: "17px",
                textDecoration: "none",
              }}
            >
              See Services
            </a>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ──────────────────────────────────────── */}
      <section
        style={{
          background: "oklch(0.93 0.014 75)",
          borderBottom: "1px solid oklch(0.86 0.012 75)",
          padding: "20px 24px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            justifyContent: "center",
          }}
        >
          {[
            { label: "Google Reviews", value: "56 × 5-Star" },
            { label: "Availability", value: "Open 24 / 7" },
            { label: "Top Keyword", value: "Fair Pricing" },
            { label: "Service Area", value: "Merced County" },
            { label: "Every Review Answered", value: "Saul Responds" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px",
                color: "oklch(0.40 0.018 237)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 20 20" fill="oklch(0.72 0.14 72)">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span style={{ fontWeight: 700, color: "oklch(0.22 0.020 237)" }}>{stat.value}</span>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ───────────────────────────────────────── */}
      <section id="services" style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "56px", maxWidth: "520px" }}>
            <p style={{ color: "oklch(0.72 0.14 72)", fontWeight: 700, fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 10px 0" }}>
              What We Do
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display, 'Geologica', sans-serif)",
                fontWeight: 800,
                fontSize: "clamp(28px, 4vw, 44px)",
                color: "oklch(0.18 0.025 237)",
                letterSpacing: "-0.03em",
                margin: "0 0 14px 0",
                lineHeight: 1.1,
              }}
            >
              One Call Handles It All
            </h2>
            <p style={{ color: "oklch(0.45 0.015 237)", fontSize: "17px", lineHeight: 1.6, margin: 0 }}>
              From hauling out junk to fixing what&apos;s broken — The Soriano Company handles the
              work most people put off. Fast, reliable, and priced fairly.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {services.map((svc) => (
              <ServiceCard key={svc.title} icon={svc.icon} title={svc.title} description={svc.description} />
            ))}
          </div>

          {/* Additional services strip */}
          <div
            style={{
              marginTop: "32px",
              padding: "20px 24px",
              background: "oklch(0.93 0.014 75)",
              borderRadius: "10px",
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: "14px", fontWeight: 700, color: "oklch(0.40 0.018 237)" }}>Also:</span>
            {["Garage Door Repair", "Flooring", "Cabinet Repair", "Gutter Services"].map((item) => (
              <span
                key={item}
                style={{
                  background: "white",
                  border: "1px solid oklch(0.86 0.012 75)",
                  borderRadius: "6px",
                  padding: "5px 12px",
                  fontSize: "14px",
                  color: "oklch(0.30 0.025 237)",
                  fontWeight: 600,
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTOS ─────────────────────────────────────────── */}
      <section id="photos" style={{ background: "oklch(0.18 0.025 237)", padding: "96px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p style={{ color: "oklch(0.72 0.14 72)", fontWeight: 700, fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 10px 0" }}>
            Our Work
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display, 'Geologica', sans-serif)",
              fontWeight: 800,
              fontSize: "clamp(26px, 4vw, 40px)",
              color: "oklch(0.95 0.008 75)",
              letterSpacing: "-0.03em",
              margin: "0 0 40px 0",
              lineHeight: 1.1,
            }}
          >
            See the Results
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            {photoUrls.map((url, i) => (
              <div
                key={i}
                style={{
                  position: "relative",
                  aspectRatio: "4/3",
                  borderRadius: "10px",
                  overflow: "hidden",
                  background: "oklch(0.25 0.025 237)",
                }}
              >
                <Image
                  src={url}
                  alt={`The Soriano Company work photo ${i + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 20vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ────────────────────────────────────────── */}
      <section id="reviews" style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p style={{ color: "oklch(0.72 0.14 72)", fontWeight: 700, fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 10px 0" }}>
            What Customers Say
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display, 'Geologica', sans-serif)",
              fontWeight: 800,
              fontSize: "clamp(28px, 4vw, 44px)",
              color: "oklch(0.18 0.025 237)",
              letterSpacing: "-0.03em",
              margin: "0 0 8px 0",
              lineHeight: 1.1,
            }}
          >
            56 Five-Star Reviews
          </h2>
          <p style={{ color: "oklch(0.45 0.015 237)", fontSize: "17px", margin: "0 0 48px 0" }}>
            Real customers across Merced County, consistently impressed.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
            {reviews.map((r) => (
              <div
                key={r.name}
                style={{
                  background: "white",
                  border: "1px solid oklch(0.86 0.012 75)",
                  borderRadius: "12px",
                  padding: "28px 24px",
                }}
              >
                <div style={{ display: "flex", gap: "3px", marginBottom: "14px" }}>
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="oklch(0.72 0.14 72)">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p style={{ fontSize: "15px", color: "oklch(0.30 0.025 237)", lineHeight: 1.6, margin: "0 0 18px 0", fontStyle: "italic" }}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: "14px", color: "oklch(0.22 0.020 237)", margin: 0 }}>{r.name}</p>
                    <p style={{ fontSize: "12px", color: "oklch(0.55 0.012 237)", margin: "2px 0 0 0" }}>{r.badge}</p>
                  </div>
                  <span style={{ background: "oklch(0.93 0.014 75)", color: "oklch(0.40 0.018 237)", fontSize: "11px", fontWeight: 600, padding: "4px 10px", borderRadius: "6px" }}>
                    {r.service}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <a
              href="https://www.yelp.com/biz/the-soriano-company-merced"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "oklch(0.60 0.16 70)", fontWeight: 700, fontSize: "15px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}
            >
              Read all reviews on Yelp
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ──────────────────────────────────────────── */}
      <section id="about" style={{ padding: "96px 24px", background: "oklch(0.93 0.014 75)" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "64px",
            alignItems: "center",
          }}
        >
          <div>
            <p style={{ color: "oklch(0.72 0.14 72)", fontWeight: 700, fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 10px 0" }}>
              About Saul
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display, 'Geologica', sans-serif)",
                fontWeight: 800,
                fontSize: "clamp(28px, 4vw, 44px)",
                color: "oklch(0.18 0.025 237)",
                letterSpacing: "-0.03em",
                margin: "0 0 20px 0",
                lineHeight: 1.1,
              }}
            >
              Fair Prices. Honest Work. Saul Shows Up.
            </h2>
            <p style={{ fontSize: "17px", color: "oklch(0.35 0.020 237)", lineHeight: 1.65, margin: "0 0 20px 0" }}>
              Saul Soriano founded The Soriano Company to give Merced homeowners a reliable, honest option
              for all the work that piles up. From a quick TV mount to a full property cleanout — he
              handles it personally, or sends a crew he trusts.
            </p>
            <p style={{ fontSize: "17px", color: "oklch(0.35 0.020 237)", lineHeight: 1.65, margin: "0 0 32px 0" }}>
              &ldquo;Fair pricing&rdquo; comes up 11 times in customer reviews. Saul personally responds to
              every review, every time. He drives out to Livingston and Atwater because serving the whole
              county is the job.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                "56 five-star Google reviews",
                "Open 24 hours, 7 days a week",
                "Serves Merced, Atwater & Livingston",
                "Transparent pricing — posted on Yelp",
                "Saul personally responds to every review",
              ].map((point) => (
                <div key={point} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="oklch(0.72 0.14 72)" style={{ flexShrink: 0, marginTop: "1px" }}>
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span style={{ fontSize: "16px", color: "oklch(0.30 0.025 237)", fontWeight: 600 }}>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stat card */}
          <div style={{ background: "oklch(0.18 0.025 237)", borderRadius: "16px", padding: "48px 40px", textAlign: "center" }}>
            <div
              style={{
                fontFamily: "var(--font-display, 'Geologica', sans-serif)",
                fontWeight: 900,
                fontSize: "96px",
                color: "oklch(0.72 0.14 72)",
                lineHeight: 1,
                letterSpacing: "-0.04em",
                marginBottom: "8px",
              }}
            >
              56
            </div>
            <div style={{ color: "oklch(0.72 0.015 237)", fontSize: "18px", fontWeight: 600, marginBottom: "32px" }}>
              Five-Star Google Reviews
            </div>
            {[
              { label: "Availability", value: "24 / 7" },
              { label: "Top Keyword", value: "Fair Pricing" },
              { label: "Owner", value: "Saul Soriano" },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 0",
                  borderTop: "1px solid oklch(0.28 0.025 237)",
                }}
              >
                <span style={{ color: "oklch(0.55 0.012 237)", fontSize: "14px" }}>{stat.label}</span>
                <span style={{ color: "oklch(0.97 0.010 75)", fontWeight: 700, fontSize: "16px" }}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ────────────────────────────────────────── */}
      <section id="contact" style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "64px", alignItems: "start" }}>
            <div>
              <p style={{ color: "oklch(0.72 0.14 72)", fontWeight: 700, fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 10px 0" }}>
                Get in Touch
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-display, 'Geologica', sans-serif)",
                  fontWeight: 800,
                  fontSize: "clamp(28px, 4vw, 44px)",
                  color: "oklch(0.18 0.025 237)",
                  letterSpacing: "-0.03em",
                  margin: "0 0 12px 0",
                  lineHeight: 1.1,
                }}
              >
                Ready When You Are
              </h2>
              <p style={{ color: "oklch(0.45 0.015 237)", fontSize: "17px", margin: "0 0 36px 0", lineHeight: 1.6 }}>
                Call or text any time — Saul answers 24 hours a day, 7 days a week.
                No extra charge for evenings or weekends.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {[
                  {
                    icon: <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>,
                    label: "Phone",
                    value: "(209) 455-4500",
                    href: "tel:+12094554500",
                  },
                  {
                    icon: <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
                    label: "Address",
                    value: "2391 E Childs Ave, Merced, CA 95341",
                    href: "https://maps.google.com/?q=2391+E+Childs+Ave+Merced+CA+95341",
                  },
                  {
                    icon: <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
                    label: "Hours",
                    value: "Open 24 hours, 7 days a week",
                    href: null,
                  },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                    <div
                      style={{
                        width: "44px",
                        height: "44px",
                        background: "oklch(0.93 0.014 75)",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        color: "oklch(0.60 0.16 70)",
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p style={{ fontWeight: 700, fontSize: "13px", color: "oklch(0.55 0.012 237)", margin: "0 0 2px 0", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          style={{ fontSize: "16px", color: "oklch(0.22 0.020 237)", fontWeight: 600, textDecoration: "none" }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p style={{ fontSize: "16px", color: "oklch(0.22 0.020 237)", fontWeight: 600, margin: 0 }}>
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map embed */}
            <div
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid oklch(0.86 0.012 75)",
                aspectRatio: "4/3",
                background: "oklch(0.90 0.012 75)",
              }}
            >
              <iframe
                title="The Soriano Company location map"
                src="https://maps.google.com/maps?q=2391+E+Childs+Ave+Merced+CA+95341&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ─────────────────────────────────────── */}
      <section style={{ background: "oklch(0.72 0.14 72)", padding: "64px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <h2
            style={{
              fontFamily: "var(--font-display, 'Geologica', sans-serif)",
              fontWeight: 800,
              fontSize: "clamp(26px, 4vw, 40px)",
              color: "white",
              letterSpacing: "-0.02em",
              margin: "0 0 12px 0",
            }}
          >
            Need Something Done Today?
          </h2>
          <p style={{ color: "oklch(0.92 0.008 72)", fontSize: "18px", margin: "0 0 32px 0" }}>
            Saul answers 24 / 7. No voicemail maze, no runaround.
          </p>
          <a
            href="tel:+12094554500"
            style={{
              background: "oklch(0.18 0.025 237)",
              color: "white",
              padding: "18px 40px",
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "18px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call (209) 455-4500
          </a>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <footer style={{ background: "oklch(0.18 0.025 237)", padding: "32px 24px", textAlign: "center" }}>
        <p style={{ color: "oklch(0.50 0.012 237)", fontSize: "14px", margin: "0 0 8px 0" }}>
          The Soriano Company — Junk Removal &amp; Handyman · Merced, CA
        </p>
        <p style={{ color: "oklch(0.40 0.012 237)", fontSize: "13px", margin: 0 }}>
          Serving Merced · Atwater · Livingston &amp; surrounding Merced County
        </p>
      </footer>
    </main>
  );
}
