import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <section className="min-h-[50vh] bg-gray-900 flex items-end">
          <div className="max-w-screen-xl mx-auto px-6 py-20">
            <p className="text-xs tracking-widest uppercase text-white/40 mb-6">Nuestra historia</p>
            <h1 className="text-6xl md:text-8xl font-light text-white leading-none">Nosotros.</h1>
          </div>
        </section>
        <section className="max-w-screen-xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <p className="text-xs tracking-widest uppercase text-gray-400 mb-6">Quiénes somos</p>
              <p className="text-4xl font-light leading-snug mb-10">Historia y misión de la marca.</p>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">Párrafo 1 sobre la historia del negocio.</p>
              <p className="text-sm text-gray-500 leading-relaxed">Párrafo 2 sobre los valores y visión.</p>
            </div>
            <div className="space-y-8 pt-2">
              {[
                { label: 'Fundación', value: '2024' },
                { label: 'Ciudad', value: 'Guadalajara' },
                { label: 'Misión', value: 'Frase corta de misión.' },
              ].map((item) => (
                <div key={item.label} className="border-t border-gray-200 pt-6">
                  <p className="text-xs tracking-widest uppercase text-gray-400 mb-2">{item.label}</p>
                  <p className="text-2xl font-light">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
