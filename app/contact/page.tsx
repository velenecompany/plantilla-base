'use client';
import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function ContactPage() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnviado(true);
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        <div className="max-w-screen-lg mx-auto px-6 py-24">
          <p className="text-xs tracking-widest uppercase text-gray-400 mb-6">Hablemos</p>
          <h1 className="text-6xl font-light mb-16">Contacto</h1>
          {enviado ? (
            <p className="text-xl font-light text-gray-600">Gracias, te contactaremos pronto.</p>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-xl space-y-6">
              <div>
                <label className="block text-xs tracking-widest uppercase text-gray-500 mb-2">Nombre</label>
                <input value={nombre} onChange={e => setNombre(e.target.value)} required
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gray-500" />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase text-gray-500 mb-2">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gray-500" />
              </div>
              <div>
                <label className="block text-xs tracking-widest uppercase text-gray-500 mb-2">Mensaje</label>
                <textarea rows={5} value={mensaje} onChange={e => setMensaje(e.target.value)} required
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gray-500 resize-none" />
              </div>
              <button type="submit" className="w-full py-4 bg-black text-white text-xs tracking-widest uppercase hover:bg-gray-800 transition-colors">
                Enviar mensaje
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
