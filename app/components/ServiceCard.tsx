"use client";
import { useState } from "react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export default function ServiceCard({ icon, title, description, delay = 0 }: ServiceCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "oklch(0.97 0.010 75)" : "white",
        border: "1px solid oklch(0.86 0.012 75)",
        borderRadius: "12px",
        padding: "28px 24px",
        transition: "background 200ms ease, box-shadow 200ms ease, transform 200ms ease",
        boxShadow: hovered
          ? "0 8px 24px oklch(0.18 0.025 237 / 0.10)"
          : "0 1px 4px oklch(0.18 0.025 237 / 0.06)",
        transform: hovered ? "translateY(-2px)" : "translateY(0)",
        cursor: "default",
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          background: hovered ? "oklch(0.72 0.14 72)" : "oklch(0.93 0.014 75)",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "16px",
          transition: "background 200ms ease",
          color: hovered ? "white" : "oklch(0.60 0.16 70)",
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          fontFamily: "var(--font-display, 'Geologica', sans-serif)",
          fontWeight: 700,
          fontSize: "17px",
          color: "oklch(0.22 0.020 237)",
          margin: "0 0 8px 0",
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "15px",
          color: "oklch(0.45 0.015 237)",
          margin: 0,
          lineHeight: 1.55,
        }}
      >
        {description}
      </p>
    </div>
  );
}
