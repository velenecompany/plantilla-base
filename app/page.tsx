import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>

        {/* HERO */}
        <section className="relative min-h-screen flex items-end bg-gray-900">
          {/* Cambia esta imagen por la del cliente */}
          <img src="/hero.jpg" alt="Hero" className="absolute inset-0 w-full h-full object-cover opacity-60" />
          <div className="relative max-w-screen-xl mx-auto px-6 py-24 w-full">
            <p className="text-xs tracking-widest uppercase text-white/60 mb-4">Tagline de la marca</p>
            <h1 className="text-6xl md:text-8xl font-light text-white leading-none mb-8">
              Título<br />Principal
            </h1>
            <div className="flex gap-4">
              <Link href="/contact" className="px-8 py-4 bg-white text-black text-xs tracking-widest uppercase hover:bg-gray-200 transition-colors">
                Contactar
              </Link>
              <Link href="/about" className="px-8 py-4 border border-white text-white text-xs tracking-widest uppercase hover:bg-white/10 transition-colors">
                Conocer más
              </Link>
            </div>
          </div>
        </section>

        {/* ABOUT BREVE */}
        <section className="max-w-screen-xl mx-auto px-6 py-28">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <p className="text-xs tracking-widest uppercase text-gray-400 mb-6">Nosotros</p>
              <h2 className="text-5xl font-light leading-tight mb-8">Subtítulo sobre la marca o negocio.</h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                Descripción breve del negocio. Qué hacen, para quién y por qué son diferentes.
              </p>
              <Link href="/about" className="text-xs tracking-widest uppercase border-b border-gray-900 pb-px">
                Conocer más →
              </Link>
            </div>
            <div className="aspect-square bg-gray-100 overflow-hidden">
              {/* Cambia por foto del cliente */}
              <img src="/about.jpg" alt="About" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        {/* SERVICIOS / PRODUCTOS */}
        <section className="bg-gray-50 py-24">
          <div className="max-w-screen-xl mx-auto px-6">
            <p className="text-xs tracking-widest uppercase text-gray-400 mb-4">Qué ofrecemos</p>
            <h2 className="text-4xl font-light mb-16">Servicios</h2>
            <div className="grid md:grid-cols-3 gap-px bg-gray-200">
              {[
                { title: 'Servicio 1', desc: 'Descripción breve del primer servicio o producto.' },
                { title: 'Servicio 2', desc: 'Descripción breve del segundo servicio o producto.' },
                { title: 'Servicio 3', desc: 'Descripción breve del tercer servicio o producto.' },
              ].map((s) => (
                <div key={s.title} className="bg-gray-50 p-10">
                  <h3 className="text-xl font-light mb-4">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="bg-gray-900 text-white py-24">
          <div className="max-w-screen-xl mx-auto px-6 text-center">
            <p className="text-xs tracking-widest uppercase text-white/40 mb-6">Empieza hoy</p>
            <h2 className="text-5xl md:text-7xl font-light mb-8">Frase de cierre poderosa.</h2>
            <Link href="/contact" className="inline-block px-10 py-4 border border-white text-xs tracking-widest uppercase hover:bg-white hover:text-black transition-colors">
              Contactar
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
