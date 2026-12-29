import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Empreendimentos | Gran Vitta",
  description:
    "Todos os empreendimentos da Gran Vitta Incorporadora — casas entregues e novas obras em São José - SC.",
};

const WHATSAPP_III =
  "https://wa.me/5548988279811?text=Ol%C3%A1%21%20Tenho%20interesse%20no%20Gran%20Vitta%20III%2C%20poderiam%20me%20enviar%20mais%20informa%C3%A7%C3%B5es%3F";

export default function Projetos() {
  return (
    <main className="flex flex-col w-full min-h-screen">

      {/* CABEÇALHO DA PÁGINA */}
      <section className="w-full bg-[#243B33] py-16 px-6 border-b border-[#B07D45]/20">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#F5F1E8] mb-4">
            Todos os Empreendimentos
          </h1>
          <div className="w-20 h-1 bg-[#B07D45] mx-auto mb-6"></div>
          <p className="text-stone-300 text-sm uppercase tracking-widest">
            A história da Gran Vitta — obra por obra
          </p>
        </div>
      </section>

      {/* GRADE DE EMPREENDIMENTOS */}
      <section className="w-full bg-[#F5F1E8] py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full">

          {/* CARD — GRAN VITTA G */}
          <div className="bg-white border border-stone-200 rounded-sm overflow-hidden group cursor-pointer hover:border-[#B07D45]/60 transition-all duration-300 hover:shadow-xl">
            <div className="h-72 overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('/granvitta-1.jpeg')] bg-cover bg-center group-hover:scale-110 group-hover:grayscale-0 transition-all duration-700 grayscale"></div>
              <div className="absolute top-4 right-4 bg-white/90 text-stone-900 text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-sm">
                Entregue
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif text-[#243B33] mb-2 group-hover:text-[#9C6A36] transition-colors">Gran Vitta G</h3>
              <p className="text-stone-500 text-sm mb-6">Forquilhas, São José - SC</p>
              <div className="flex justify-between text-sm text-stone-600 border-t border-stone-200 pt-5">
                <span className="flex items-center gap-2">📐 78m²</span>
                <span className="flex items-center gap-2">🛏️ 3 Quartos</span>
              </div>
            </div>
          </div>

          {/* CARD — GRAN VITTA II */}
          <div className="bg-white border border-stone-200 rounded-sm overflow-hidden group cursor-pointer hover:border-[#B07D45]/60 transition-all duration-300 hover:shadow-xl">
            <div className="h-72 overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('/granvittaII-1.jpeg')] bg-cover bg-center group-hover:scale-110 group-hover:grayscale-0 transition-all duration-700 grayscale"></div>
              <div className="absolute top-4 right-4 bg-white/90 text-stone-900 text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-sm">
                Entregue
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-serif text-[#243B33] mb-2 group-hover:text-[#9C6A36] transition-colors">Gran Vitta II</h3>
              <p className="text-stone-500 text-sm mb-6">Forquilhas, São José - SC</p>
              <div className="flex justify-between text-sm text-stone-600 border-t border-stone-200 pt-5">
                <span className="flex items-center gap-2">📐 58m²</span>
                <span className="flex items-center gap-2">🛏️ 2 Quartos</span>
              </div>
            </div>
          </div>

          {/* CARD — GRAN VITTA III (EM BREVE) */}
          <div className="bg-[#243B33] border border-[#B07D45]/40 rounded-sm overflow-hidden group transition-all duration-300 hover:border-[#B07D45] hover:shadow-xl flex flex-col">
            <div className="h-72 relative flex items-center justify-center bg-[#1B2B24] overflow-hidden">
              <p className="font-serif font-bold text-[#E0B477] text-9xl leading-none group-hover:scale-110 transition-transform duration-700">III</p>
              <div className="absolute top-4 right-4 bg-[#B07D45] text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-sm">
                Em breve · mar/2027
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <h3 className="text-2xl font-serif text-[#F5F1E8] mb-2">Gran Vitta III</h3>
              <p className="text-stone-300 text-sm mb-6">São José - SC · 2 unidades</p>
              <div className="flex justify-between text-sm text-stone-300 border-t border-white/10 pt-5 mb-8">
                <span className="flex items-center gap-2">📐 50,48m² por unidade</span>
                <span className="flex items-center gap-2">🛏️ 2 Quartos</span>
              </div>
              <a
                href={WHATSAPP_III}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto block text-center px-8 py-3 bg-[#B07D45] text-white font-bold uppercase tracking-widest text-sm rounded-sm hover:bg-[#9C6A36] transition-colors"
              >
                Quero saber mais
              </a>
            </div>
          </div>

        </div>

        <div className="flex justify-center mt-14">
          <Link
            href="/"
            className="text-[#9C6A36] uppercase tracking-widest text-sm font-bold hover:text-[#7A5229] border-b border-[#B07D45] hover:border-[#7A5229] transition-colors pb-1"
          >
            ← Voltar ao início
          </Link>
        </div>
      </section>

    </main>
  );
}
