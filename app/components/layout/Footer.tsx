import Link from 'next/link';

const BRAND_NAME = 'MI MARCA';
const INSTAGRAM = 'https://instagram.com/tu_cuenta';
const TIKTOK = 'https://tiktok.com/@tu_cuenta';
const EMAIL = 'contacto@tumarca.com';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white mt-24">
      <div className="max-w-screen-xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <p className="text-xl font-semibold tracking-wider uppercase mb-4">{BRAND_NAME}</p>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">Descripción corta de la marca o negocio.</p>
            <div className="flex gap-5 mt-6">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                </svg>
              </a>
              <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.16 8.16 0 0 0 4.77 1.52V6.75a4.85 4.85 0 0 1-1-.06z"/>
                </svg>
              </a>
            </div>
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase text-gray-600 mb-4">Navegación</p>
            {['/', '/about', '/services', '/contact'].map((href, i) => (
              <Link key={href} href={href} className="block text-sm text-gray-400 hover:text-white transition-colors py-1">
                {['Inicio', 'Nosotros', 'Servicios', 'Contacto'][i]}
              </Link>
            ))}
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase text-gray-600 mb-4">Contacto</p>
            <a href={`mailto:${EMAIL}`} className="block text-sm text-gray-400 hover:text-white transition-colors py-1">{EMAIL}</a>
            <p className="text-sm text-gray-400 py-1">Guadalajara, México</p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600 tracking-wider">© 2026 {BRAND_NAME}. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
