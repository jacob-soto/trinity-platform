import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Trinity Owner Portal",
    template: "%s | Trinity Owner Portal",
  },
  description:
    "Unified Trinity orchestration plane — tenants, cryptographic boundaries, AI_RECON, and live telemetry.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#owner-main" data-testid="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
