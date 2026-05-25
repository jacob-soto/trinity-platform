import type { ReactNode } from "react";

export const metadata = {
  title: "Trinity Platform",
  description:
    "Headless commerce orchestration with MedusaJS + global manufacturing APIs.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
