import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Supabase Hackathon Kit",
  description: "Scaffold del Supabase Builder Day Rosario",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR">
      <body>
        <main>
          <p className="evento">Supabase Builder Day Rosario</p>
          {children}
        </main>
      </body>
    </html>
  );
}
