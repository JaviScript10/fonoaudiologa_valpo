import { useState } from 'react';
import { getWhatsAppUrl, WHATSAPP_MESSAGES, SITE_CONFIG } from '../lib/config';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Build WhatsApp message from form
    const msg = `Hola Cinthya! Me llamo ${formData.name}. 
Teléfono: ${formData.phone}
Correo: ${formData.email}
Servicio de interés: ${formData.service || 'General'}
Mensaje: ${formData.message}`;
    
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open(`https://wa.me/56932376474?text=${encodeURIComponent(msg)}`, '_blank');
    }, 600);
  };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-teal-600 font-body font-semibold text-sm uppercase tracking-widest mb-3 block">Contacto</span>
          <h2 className="section-title mb-4">¿Listo para dar el primer paso?</h2>
          <p className="section-subtitle">
            Escríbeme directamente por WhatsApp o completa el formulario. Te respondo a la brevedad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact info */}
          <div className="space-y-6">
            {/* WhatsApp main CTA */}
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.appointment)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-green-50 hover:bg-green-100 border border-green-200 rounded-2xl p-6 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12.004 2.003C6.476 2.003 2 6.48 2 12.008c0 1.77.461 3.491 1.337 5.006L2.046 22l5.128-1.345a10.006 10.006 0 004.83 1.236h.004c5.526 0 10.002-4.476 10.002-10.004C22.01 6.48 17.53 2.003 12.004 2.003z"/>
                </svg>
              </div>
              <div>
                <p className="font-semibold text-green-800 font-body text-lg">WhatsApp directo</p>
                <p className="text-green-600 font-body text-sm">+56 9 3237 6474 · Respuesta rápida</p>
              </div>
              <svg className="w-5 h-5 text-green-500 ml-auto group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>

            {/* Quick actions */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Agendar cita', msg: WHATSAPP_MESSAGES.appointment, icon: '📅' },
                { label: 'Consultar precios', msg: WHATSAPP_MESSAGES.pricing, icon: '💰' },
                { label: 'Atención online', msg: WHATSAPP_MESSAGES.online, icon: '💻' },
                { label: 'Info general', msg: WHATSAPP_MESSAGES.general, icon: 'ℹ️' },
              ].map((item, i) => (
                <a
                  key={i}
                  href={getWhatsAppUrl(item.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-teal-200 rounded-xl px-4 py-3 transition-all duration-200 group"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-teal-700 font-body">{item.label}</span>
                </a>
              ))}
            </div>

            {/* Contact details */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              {[
                { icon: '📧', label: 'Email', value: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
                { icon: '📍', label: 'Ubicación', value: 'Valparaíso, Región de Valparaíso, Chile', href: null },
                { icon: '🕐', label: 'Horario', value: 'Lunes a Viernes · 9:00 - 18:00 hrs', href: null },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-xs text-gray-400 font-body font-medium uppercase tracking-wide">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-teal-600 hover:text-teal-700 font-body">{item.value}</a>
                    ) : (
                      <p className="text-sm text-gray-700 font-body">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden border border-gray-200 h-48 bg-gray-100 flex items-center justify-center">
              <div className="text-center">
                <p className="text-4xl mb-2">🗺️</p>
                <p className="text-sm text-gray-500 font-body">Valparaíso, Chile</p>
                <a
                  href="https://maps.google.com/?q=Valparaíso,Chile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-teal-600 hover:underline font-body mt-1 block"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
            <h3 className="font-display font-semibold text-gray-800 text-2xl mb-6">Envíame un mensaje</h3>
            
            {submitted ? (
              <div className="text-center py-10">
                <div className="text-5xl mb-4">✅</div>
                <h4 className="font-display font-semibold text-gray-800 text-xl mb-2">¡Mensaje enviado!</h4>
                <p className="text-gray-600 font-body text-sm">Se abrió WhatsApp con tu mensaje. ¡Te responderé pronto!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 font-body mb-1.5" htmlFor="name">
                      Nombre *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all font-body text-sm bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 font-body mb-1.5" htmlFor="phone">
                      Teléfono
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+56 9 XXXX XXXX"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all font-body text-sm bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-body mb-1.5" htmlFor="email">
                    Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tu@correo.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all font-body text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-body mb-1.5" htmlFor="service">
                    Servicio de interés
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all font-body text-sm bg-white"
                  >
                    <option value="">Selecciona un servicio</option>
                    <option value="Lenguaje Infantil">Lenguaje Infantil</option>
                    <option value="Terapia del Habla">Terapia del Habla</option>
                    <option value="Estimulación Temprana">Estimulación Temprana</option>
                    <option value="Adultos Mayores">Adultos Mayores</option>
                    <option value="Limpieza de Oído">Limpieza de Oído</option>
                    <option value="Atención Online">Atención Online</option>
                    <option value="General">Consulta general</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-body mb-1.5" htmlFor="message">
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Cuéntame brevemente tu situación o consulta..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none transition-all font-body text-sm bg-white resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-whatsapp w-full justify-center py-4 text-base disabled:opacity-70"
                >
                  {loading ? (
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12.004 2.003C6.476 2.003 2 6.48 2 12.008c0 1.77.461 3.491 1.337 5.006L2.046 22l5.128-1.345a10.006 10.006 0 004.83 1.236h.004c5.526 0 10.002-4.476 10.002-10.004C22.01 6.48 17.53 2.003 12.004 2.003z"/>
                    </svg>
                  )}
                  {loading ? 'Enviando...' : 'Enviar por WhatsApp'}
                </button>
                <p className="text-xs text-gray-400 font-body text-center">Al enviar, se abrirá WhatsApp con tu mensaje pre-cargado.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
