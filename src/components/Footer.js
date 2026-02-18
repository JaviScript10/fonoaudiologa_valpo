import { useState } from 'react';
import Link from 'next/link';
import { SITE_CONFIG, getWhatsAppUrl, WHATSAPP_MESSAGES } from '../lib/config';

function ContactDropdown() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    const msg = `Hola Cinthya, me contacto desde tu sitio web.\n\nNombre: ${form.name}\nCorreo: ${form.email}\nTeléfono: ${form.phone}\nMensaje: ${form.message}`;
    setTimeout(() => {
      setSending(false);
      setSent(true);
      window.open(`https://wa.me/56932376474?text=${encodeURIComponent(msg)}`, '_blank');
    }, 600);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 bg-white text-teal-700 hover:bg-teal-50 font-semibold px-7 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg whitespace-nowrap font-body"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Enviar un mensaje
        <svg className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute bottom-full right-0 mb-3 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50">
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 px-5 py-4 flex items-center justify-between">
            <p className="text-white font-semibold font-body">Escríbenos directamente</p>
            <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {sent ? (
            <div className="p-6 text-center">
              <div className="text-4xl mb-3">✅</div>
              <p className="font-display font-semibold text-gray-800 text-lg">¡Mensaje enviado!</p>
              <p className="text-sm text-gray-500 font-body mt-1">Se abrió WhatsApp con tu consulta.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 font-body mb-1" htmlFor="footer-name">Nombre *</label>
                <input
                  id="footer-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Tu nombre completo"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm font-body bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 font-body mb-1" htmlFor="footer-email">Correo electrónico *</label>
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="tu@correo.com"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm font-body bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 font-body mb-1" htmlFor="footer-phone">Teléfono</label>
                <input
                  id="footer-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+56 9 XXXX XXXX"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm font-body bg-gray-50"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 font-body mb-1" htmlFor="footer-message">Mensaje *</label>
                <textarea
                  id="footer-message"
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Cuéntame en qué puedo ayudarte..."
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm font-body bg-gray-50 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition-all font-body text-sm disabled:opacity-70"
              >
                {sending ? (
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                    <path d="M12.004 2.003C6.476 2.003 2 6.48 2 12.008c0 1.77.461 3.491 1.337 5.006L2.046 22l5.128-1.345a10.006 10.006 0 004.83 1.236h.004c5.526 0 10.002-4.476 10.002-10.004C22.01 6.48 17.53 2.003 12.004 2.003z" />
                  </svg>
                )}
                {sending ? 'Enviando...' : 'Enviar por WhatsApp'}
              </button>
              <p className="text-[10px] text-gray-400 font-body text-center">Se abrirá WhatsApp con tu mensaje listo para enviar</p>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400">
      {/* CTA Bar */}
      <div className="bg-gradient-to-r from-teal-600 to-teal-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-white text-2xl font-semibold mb-1">¿Tienes dudas? Escríbeme ahora</h3>
            <p className="text-teal-100 font-body text-sm">Atención personalizada · Respuesta rápida · Valparaíso y todo Chile</p>
          </div>
          <ContactDropdown />
        </div>
      </div>

      {/* Main footer — más compacto verticalmente */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13" />
                  <circle cx="6" cy="19" r="3" strokeLinecap="round" />
                  <circle cx="18" cy="16" r="3" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="font-display font-semibold text-white text-base leading-tight">Cinthya López Suazo</p>
                <p className="text-xs text-teal-400 font-body">Fonoaudióloga · Valparaíso</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed font-body mb-4 max-w-xs text-gray-400">
              Fonoaudióloga titulada de la Universidad de Playa Ancha. Especialista en lenguaje infantil, terapia del habla, estimulación temprana, adultos mayores y limpieza de oído. Atención en Valparaíso, Viña del Mar y online en todo Chile.
            </p>
            <div className="space-y-1.5 text-sm font-body">
              <p>📍 Valparaíso, Región de Valparaíso, Chile</p>
              <p>📞 <a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-teal-400 transition-colors">{SITE_CONFIG.phone}</a></p>
              <p>📧 <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-teal-400 transition-colors">{SITE_CONFIG.email}</a></p>
              <p>🕐 Lunes a Viernes · 9:00 – 18:00 hrs</p>
            </div>
          </div>

          {/* Services links */}
          <div>
            <h4 className="font-body font-semibold text-white mb-3 text-sm">Servicios</h4>
            <ul className="space-y-1.5 text-sm font-body">
              {['Lenguaje Infantil', 'Terapia del Habla', 'Estimulación Temprana', 'Adultos Mayores', 'Limpieza de Oído', 'Atención Online'].map(s => (
                <li key={s}>
                  <a href="#servicios" className="hover:text-teal-400 transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-body font-semibold text-white mb-3 text-sm">Navegación</h4>
            <ul className="space-y-1.5 text-sm font-body">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Servicios', href: '#servicios' },
                { label: 'Blog', href: '#blog' },
                { label: 'Testimonios', href: '#testimonios' },
                { label: 'Sobre Mí', href: '#sobre-mi' },
                { label: 'Contacto', href: '#contacto' },
              ].map(l => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-teal-400 transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>

            <h4 className="font-body font-semibold text-white mb-2 mt-5 text-sm">Artículos destacados</h4>
            <ul className="space-y-1.5 text-sm font-body">
              <li><Link href="/blog/senales-retraso-lenguaje-infantil" className="hover:text-teal-400 transition-colors">Retraso del lenguaje infantil</Link></li>
              <li><Link href="/blog/tartamudez-mitos-realidades" className="hover:text-teal-400 transition-colors">Tartamudez: mitos y realidades</Link></li>
              <li><Link href="/blog/limpieza-oido-profesional-valparaiso" className="hover:text-teal-400 transition-colors">Limpieza de oído en Valparaíso</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-7 mt-7 border-t border-gray-800 text-xs font-body">
          <p className="text-white">© {year} Cinthya López Suazo · Fonoaudióloga · Valparaíso, Chile. Todos los derechos reservados.</p>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <p className="text-white">Tu voz importa. Tu comunicación, también. ❤️</p>
            <p className="text-white">Desarrollado por <a href="https://ciberbyte.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-green-400 hover:text-gray-300 transition-colors ">CiberByte</a></p>
          </div>
        </div>
      </div>
    </footer>
  );
}
