import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant-google",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Alma Sagrada - Transforma tu energía desde casa | Kit & Productos Espirituales",
  description: "Descubre el poder de los rituales espirituales y crea un espacio de paz en tu hogar con nuestros productos seleccionados. Velas aromáticas, piedras energéticas y aceites para sahumerios.",
  keywords: "espiritualidad, rituales, velas de soya, cristales energeticos, aceites esenciales, sahumerio, bienestar, meditacion, paz mental, Alma Sagrada",
  openGraph: {
    title: "Alma Sagrada - Transforma tu energía desde casa",
    description: "Crea tu templo de paz en casa con nuestro Kit Espiritual Completo y productos seleccionados a mano por expertos.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="antialiased min-h-screen bg-brand-bg-deep text-brand-cream selection:bg-brand-accent-gold selection:text-brand-bg-deep">
        {children}
      </body>
    </html>
  );
}

