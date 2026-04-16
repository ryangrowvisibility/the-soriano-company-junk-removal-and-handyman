"use client";
import { useState } from "react";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      style={{
        background: "oklch(0.97 0.010 75)",
        borderBottom: "1px solid oklch(0.86 0.012 75)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="/"
          style={{
            fontFamily: "var(--font-display, 'Geologica', sans-serif)",
            fontWeight: 700,
            fontSize: "18px",
            color: "oklch(0.18 0.025 237)",
            textDecoration: "none",
            letterSpacing: "-0.01em",
          }}
        >
          The Soriano Company
        </a>

        {/* Desktop nav */}
        <nav
          style={{
            display: "flex",
            gap: "32px",
            alignItems: "center",
          }}
          className="hidden-mobile"
        >
          {["Services", "Reviews", "About", "Photos", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{
                color: "oklch(0.40 0.018 237)",
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: 600,
                transition: "color 150ms ease",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(0.72 0.14 72)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(0.40 0.018 237)")
              }
            >
              {item}
            </a>
          ))}
          <a
            href="tel:+12094554500"
            style={{
              background: "oklch(0.72 0.14 72)",
              color: "oklch(0.97 0.010 75)",
              padding: "10px 20px",
              borderRadius: "8px",
              fontWeight: 700,
              fontSize: "15px",
              textDecoration: "none",
              transition: "background 150ms ease, transform 160ms ease",
              display: "inline-block",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "oklch(0.60 0.16 70)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "oklch(0.72 0.14 72)";
            }}
            onMouseDown={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "scale(0.97)";
            }}
            onMouseUp={(e) => {
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
          >
            (209) 455-4500
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
          }}
          className="mobile-menu-btn"
        >
          <svg width="24" height="24" fill="none" stroke="oklch(0.22 0.020 237)" strokeWidth="2" viewBox="0 0 24 24">
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          style={{
            background: "oklch(0.97 0.010 75)",
            borderTop: "1px solid oklch(0.86 0.012 75)",
            padding: "16px 24px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          {["Services", "Reviews", "About", "Photos", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              style={{
                color: "oklch(0.22 0.020 237)",
                textDecoration: "none",
                fontSize: "16px",
                fontWeight: 600,
              }}
            >
              {item}
            </a>
          ))}
          <a
            href="tel:+12094554500"
            style={{
              background: "oklch(0.72 0.14 72)",
              color: "oklch(0.97 0.010 75)",
              padding: "14px 20px",
              borderRadius: "8px",
              fontWeight: 700,
              fontSize: "16px",
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Call (209) 455-4500
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
