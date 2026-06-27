import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "!! Pon el tema !! - Diálogo interactivo por voz",
  description: "Una plataforma de diálogo interactivo con un agente de IA por voz, optimizado para el aprendizaje y práctica de idiomas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable}`}>
      <body className="antialiased min-h-screen bg-[#0f0f15] text-gray-100 flex flex-col transition-colors duration-500">
        <main className="flex-1 flex flex-col justify-center items-center w-full max-w-xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
