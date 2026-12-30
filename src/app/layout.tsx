import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import SmoothScroll from "./smooth-scroll";
import MobileMenu from "./mobile-menu";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GranVitta Incorporadora | Casas em São José - SC",
  description:
    "GranVitta Incorporadora: obras entregues com qualidade e prazo cumprido em São José/SC. Conheça os empreendimentos entregues e a GranVitta III — março/2027.",
  openGraph: {
    title: "GranVitta Incorporadora",
    description:
      "Casas entregues com qualidade em São José/SC. Próximo empreendimento: GranVitta III — março/2027.",
    type: "website",
    locale: "pt_BR",
    siteName: "GranVitta Incorporadora",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F5F1E8] text-stone-700`}>

        <SmoothScroll />

        {/* BARRA DE NAVEGAÇÃO SUPERIOR */}
        <header className="sticky top-0 z-50 w-full border-b border-[#243B33]/15 bg-[#F5F1E8]/90 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

            {/* LOGO EM IMAGEM */}
            <div className="cursor-pointer shrink-0">
              <Image
                src="/logo-header-v2.png"
                alt="GranVitta Incorporadora"
                width={70}
                height={52}
                className="object-contain"
                priority
              />
            </div>

            {/* Links do Menu */}
            <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-semibold">
              <Link href="/#inicio" className="hover:text-[#9C6A36] transition-colors duration-300">Início</Link>
              <Link href="/#projetos" className="hover:text-[#9C6A36] transition-colors duration-300">Projetos</Link>
              <Link href="/#sobre" className="hover:text-[#9C6A36] transition-colors duration-300">Sobre nós</Link>
              <Link href="/#contato" className="hover:text-[#9C6A36] transition-colors duration-300">Contato</Link>
            </nav>

            <MobileMenu />

          </div>
        </header>

        {/* AQUI É ONDE ENTRA O CONTEÚDO DO PAGE.TSX */}
        {children}

      </body>
    </html>
  );
}
