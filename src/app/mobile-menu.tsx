"use client";

import { useState } from "react";
import Link from "next/link";

const LINKS = [
  { href: "/#inicio", label: "Início" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#sobre", label: "Sobre nós" },
  { href: "/#contato", label: "Contato" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden relative">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 border border-[#243B33]/20 rounded-sm text-[#243B33] hover:border-[#9C6A36] hover:text-[#9C6A36] transition-colors"
      >
        <span className={`w-5 h-0.5 bg-current transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`}></span>
        <span className={`w-5 h-0.5 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`}></span>
        <span className={`w-5 h-0.5 bg-current transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`}></span>
      </button>

      {open && (
        <nav className="absolute top-full right-0 mt-2 w-48 bg-[#F5F1E8]/95 backdrop-blur-sm border border-[#243B33]/15 rounded-sm shadow-lg overflow-hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-3.5 text-sm uppercase tracking-widest font-semibold border-b border-[#243B33]/10 last:border-0 hover:text-[#9C6A36] hover:bg-white/60 transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
