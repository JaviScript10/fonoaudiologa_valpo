import { useState, useEffect, useRef } from 'react';

const testimonials = [
  {
    name: 'María José Fuentes',
    relation: 'Mamá de Tomás, 5 años',
    stars: 5,
    text: 'Cinthya transformó la vida de mi hijo. Llegamos cuando Tomás casi no hablaba y hoy conversa con todos. Su paciencia y dedicación son increíbles. La recomiendo con los ojos cerrados.',
    avatar: 'MJ',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    name: 'Roberto Salgado',
    relation: 'Paciente, 67 años',
    stars: 5,
    text: 'Después de mi ACV pensé que no volvería a hablar con claridad. Gracias a la terapia con Cinthya recuperé el habla y la confianza. Profesional y muy humana.',
    avatar: 'RS',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    name: 'Valentina Castro',
    relation: 'Paciente online desde Temuco',
    stars: 5,
    text: 'Inicié las sesiones online con muchas dudas, pero el resultado fue igual de bueno que presencial. Excelente manejo de la teleconsulta. Mi tartamudez mejoró muchísimo.',
    avatar: 'VC',
    color: 'bg-teal-100 text-teal-600',
  },
  {
    name: 'Carmen López',
    relation: 'Mamá de Sofía, 3 años',
    stars: 5,
    text: 'La estimulación temprana con Cinthya fue fundamental para el desarrollo de mi hija. Muy profesional, cercana y con un enfoque muy actualizado. 100% recomendada.',
    avatar: 'CL',
    color: 'bg-pink-100 text-pink-600',
  },
  {
    name: 'Jorge Muñoz',
    relation: 'Paciente, limpieza de oído',
    stars: 5,
    text: 'Llevaba meses con el oído tapado y no me había dado cuenta del cerumen acumulado. El procedimiento fue rápido, sin dolor y me devolvió la audición completamente.',
    avatar: 'JM',
    color: 'bg-amber-100 text-amber-600',
  },
  {
    name: 'Alejandra Riquelme',
    relation: 'Mamá de Matías, 7 años',
    stars: 5,
    text: 'Matías tenía serias dificultades para pronunciar y lo pasaba muy mal en el colegio. En seis meses de terapia el cambio fue radical. Gracias Cinthya por tu entrega.',
    avatar: 'AR',
    color: 'bg-green-100 text-green-600',
  },
];

const StarIcon = () => (
  <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
  </svg>
);

export default function Testimonials() {
  const [open, setOpen] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.bottom < -200) setOpen(false);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [open]);

  return (
    <section id="testimonios" ref={sectionRef} className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header — siempre visible */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-teal-600 font-body font-semibold text-sm uppercase tracking-widest mb-3 block">Testimonios</span>
          <h2 className="section-title mb-4">Lo que dicen mis pacientes</h2>
          <p className="section-subtitle mb-4">
            Cada historia es única. Estos testimonios reflejan el compromiso real con los resultados y el bienestar de cada paciente.
          </p>
          {/* Stars summary */}
          <div className="flex items-center justify-center gap-1 mb-8">
            {[1,2,3,4,5].map(s => <StarIcon key={s} />)}
            <span className="ml-2 text-sm text-gray-600 font-body font-medium">5.0 · Google Reviews</span>
          </div>

          {/* Toggle button — mismo estilo que Blog */}
          <button
            onClick={() => setOpen(prev => !prev)}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 font-body text-base group"
            aria-expanded={open}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            {open ? 'Ocultar testimonios' : 'Ver opiniones de pacientes'}
            <svg
              className={`w-5 h-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Collapsible testimonials */}
        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            open ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {testimonials.map((t, i) => (
              <blockquote
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-teal-200 hover:shadow-md transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <StarIcon key={s} />)}
                </div>
                <p className="text-gray-700 font-body text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${t.color}`}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm font-body">{t.name}</p>
                    <p className="text-xs text-gray-500 font-body">{t.relation}</p>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>

          {/* Google CTA */}
          <div className="text-center mt-10">
            <p className="text-gray-600 font-body mb-4 text-sm">¿Fuiste paciente? Tu reseña ayuda a más familias a encontrar ayuda.</p>
            <a
              href="https://g.page/r/cinthya-lopez-fonoaudiologa/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-teal-500 text-teal-600 hover:bg-teal-50 font-semibold px-6 py-3 rounded-full transition-all duration-300 font-body text-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Dejar reseña en Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
