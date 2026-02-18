import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

const blogPosts = [
  {
    slug: 'senales-retraso-lenguaje-infantil',
    category: 'Lenguaje Infantil',
    categoryColor: 'bg-blue-100 text-blue-700',
    accentBar: 'from-blue-500 to-blue-600',
    title: '5 señales de alerta de retraso en el lenguaje infantil',
    excerpt: 'Conoce los indicadores más importantes para identificar si tu hijo o hija necesita evaluación fonoaudiológica. La intervención temprana hace toda la diferencia.',
    readTime: '4 min',
    date: 'Dic 2024',
    emoji: '🧒',
  },
  {
    slug: 'tartamudez-mitos-realidades',
    category: 'Terapia del Habla',
    categoryColor: 'bg-teal-100 text-teal-700',
    accentBar: 'from-teal-500 to-teal-600',
    title: 'Tartamudez: mitos, realidades y cómo puede ayudar la fonoaudiología',
    excerpt: 'Desmentimos los principales mitos sobre la tartamudez y explicamos en qué consiste el tratamiento moderno basado en evidencia científica.',
    readTime: '5 min',
    date: 'Nov 2024',
    emoji: '🗣️',
  },
  {
    slug: 'limpieza-oido-profesional-valparaiso',
    category: 'Audiología',
    categoryColor: 'bg-amber-100 text-amber-700',
    accentBar: 'from-amber-500 to-orange-500',
    title: '¿Cuándo hacerse una limpieza de oído profesional?',
    excerpt: 'El tapón de cera afecta más de lo que crees. Aprende cuándo es el momento de buscar ayuda profesional y qué esperar del procedimiento.',
    readTime: '3 min',
    date: 'Oct 2024',
    emoji: '🦻',
  },
  {
    slug: 'fonoaudiologia-online-como-funciona',
    category: 'Atención Online',
    categoryColor: 'bg-purple-100 text-purple-700',
    accentBar: 'from-purple-500 to-indigo-500',
    title: 'Cómo funciona la fonoaudiología online: guía completa',
    excerpt: 'La atención fonoaudiológica a distancia es efectiva, cómoda y flexible. Descubre cómo funciona y si es adecuada para tu caso.',
    readTime: '4 min',
    date: 'Sep 2024',
    emoji: '💻',
  },
  {
    slug: 'estimulacion-temprana-lenguaje-0-3-anos',
    category: 'Estimulación Temprana',
    categoryColor: 'bg-pink-100 text-pink-700',
    accentBar: 'from-pink-500 to-rose-500',
    title: 'Estimulación del lenguaje de 0 a 3 años: guía para padres',
    excerpt: 'Los primeros tres años son los más importantes para el desarrollo del lenguaje. Actividades concretas para potenciar las habilidades comunicativas de tu bebé.',
    readTime: '6 min',
    date: 'Ago 2024',
    emoji: '👶',
  },
  {
    slug: 'fonoaudiologia-adultos-mayores-acv',
    category: 'Adultos Mayores',
    categoryColor: 'bg-indigo-100 text-indigo-700',
    accentBar: 'from-indigo-500 to-violet-500',
    title: 'Rehabilitación fonoaudiológica tras un ACV',
    excerpt: 'Después de un accidente cerebrovascular, la fonoaudiología es clave para recuperar el habla y la capacidad de tragar. Conoce qué esperar del proceso.',
    readTime: '5 min',
    date: 'Jul 2024',
    emoji: '🧓',
  },
];

export default function Blog() {
  const [open, setOpen] = useState(false);
  const sectionRef = useRef(null);

  // Auto-close when user scrolls well past the section
  useEffect(() => {
    if (!open) return;
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      // If bottom of section is more than 200px above viewport top, close it
      if (rect.bottom < -200) {
        setOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [open]);

  return (
    <section id="blog" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header — siempre visible */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-teal-600 font-body font-semibold text-sm uppercase tracking-widest mb-3 block">Blog y Recursos</span>
          <h2 className="section-title mb-4">Información que transforma</h2>
          <p className="section-subtitle mb-8">
            Artículos escritos por Cinthya López para orientar a familias, pacientes y cuidadores sobre la fonoaudiología y el bienestar comunicacional.
          </p>

          {/* Toggle button */}
          <button
            onClick={() => setOpen(prev => !prev)}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 font-body text-base group"
            aria-expanded={open}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            {open ? 'Ocultar artículos' : 'Ver todos los artículos'}
            <svg
              className={`w-5 h-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Collapsible grid */}
        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            open ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
            {blogPosts.map((post, i) => (
              <article
                key={i}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-900/10 hover:border-gray-900/20 hover:-translate-y-1 group flex flex-col"
              >
                <div className={`h-1.5 bg-gradient-to-r ${post.accentBar}`} />
                <div className="h-36 bg-gray-50 flex items-center justify-center border-b border-gray-100">
                  <span className="text-5xl filter drop-shadow-sm">{post.emoji}</span>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full font-body ${post.categoryColor}`}>
                      {post.category}
                    </span>
                    <span className="text-xs text-gray-400 font-body">{post.readTime} · {post.date}</span>
                  </div>
                  <h3 className="font-display font-semibold text-gray-800 text-lg mb-3 leading-tight group-hover:text-teal-700 transition-colors flex-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 font-body leading-relaxed mb-5">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700 font-body group/link mt-auto"
                  >
                    Leer artículo completo
                    <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
