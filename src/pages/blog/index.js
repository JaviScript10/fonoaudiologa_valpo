import SEOHead from '../../components/SEOHead';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppFloat from '../../components/WhatsAppFloat';
import Link from 'next/link';

const allPosts = [
  {
    slug: 'senales-retraso-lenguaje-infantil',
    category: 'Lenguaje Infantil',
    categoryColor: 'bg-blue-100 text-blue-700',
    title: '5 señales de alerta de retraso en el lenguaje infantil',
    excerpt: 'Conoce los indicadores más importantes para identificar si tu hijo o hija necesita evaluación fonoaudiológica. La intervención temprana hace toda la diferencia.',
    readTime: '4 min',
    date: 'Diciembre 2024',
    emoji: '🧒',
  },
  {
    slug: 'tartamudez-mitos-realidades',
    category: 'Terapia del Habla',
    categoryColor: 'bg-teal-100 text-teal-700',
    title: 'Tartamudez: mitos, realidades y cómo puede ayudar la fonoaudiología',
    excerpt: 'Desmentimos los principales mitos sobre la tartamudez y explicamos en qué consiste el tratamiento moderno basado en evidencia científica.',
    readTime: '5 min',
    date: 'Noviembre 2024',
    emoji: '🗣️',
  },
  {
    slug: 'limpieza-oido-profesional-valparaiso',
    category: 'Audiología',
    categoryColor: 'bg-amber-100 text-amber-700',
    title: '¿Cuándo hacerse una limpieza de oído profesional?',
    excerpt: 'El tapón de cera afecta más de lo que crees. Aprende cuándo es momento de buscar ayuda profesional y qué esperar del procedimiento.',
    readTime: '3 min',
    date: 'Octubre 2024',
    emoji: '🦻',
  },
  {
    slug: 'fonoaudiologia-online-como-funciona',
    category: 'Atención Online',
    categoryColor: 'bg-purple-100 text-purple-700',
    title: 'Cómo funciona la fonoaudiología online: guía completa',
    excerpt: 'La atención fonoaudiológica a distancia es efectiva, cómoda y flexible. Descubre cómo funciona y si es adecuada para tu caso.',
    readTime: '4 min',
    date: 'Septiembre 2024',
    emoji: '💻',
  },
  {
    slug: 'estimulacion-temprana-lenguaje-0-3-anos',
    category: 'Estimulación Temprana',
    categoryColor: 'bg-pink-100 text-pink-700',
    title: 'Estimulación del lenguaje de 0 a 3 años: guía para padres',
    excerpt: 'Los primeros tres años son los más importantes para el desarrollo del lenguaje. Te damos actividades concretas para potenciar las habilidades comunicativas de tu bebé.',
    readTime: '6 min',
    date: 'Agosto 2024',
    emoji: '👶',
  },
  {
    slug: 'fonoaudiologia-adultos-mayores-acv',
    category: 'Adultos Mayores',
    categoryColor: 'bg-indigo-100 text-indigo-700',
    title: 'Rehabilitación fonoaudiológica tras un ACV',
    excerpt: 'Después de un accidente cerebrovascular, la fonoaudiología es clave para recuperar el habla y la capacidad de tragar. Qué esperar del proceso.',
    readTime: '5 min',
    date: 'Julio 2024',
    emoji: '🧓',
  },
];

export default function BlogIndex() {
  return (
    <>
      <SEOHead
        title="Blog de Fonoaudiología · Consejos, Guías y Recursos"
        description="Artículos escritos por Cinthya López, fonoaudióloga en Valparaíso. Información sobre lenguaje infantil, tartamudez, estimulación temprana, adultos mayores y más."
        url="/blog"
      />
      <Header />
      <main className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <Link href="/" className="text-teal-600 hover:underline text-sm font-body mb-4 block">← Volver al inicio</Link>
            <span className="text-teal-600 font-body font-semibold text-sm uppercase tracking-widest mb-3 block">Blog</span>
            <h1 className="text-4xl md:text-5xl font-display font-semibold text-gray-800 mb-4">Recursos de Fonoaudiología</h1>
            <p className="text-lg text-gray-600 font-body">Información útil para familias, pacientes y cuidadores. Escrito por Cinthya López Suazo, fonoaudióloga en Valparaíso.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPosts.map((post, i) => (
              <article key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100 group">
                <div className="h-40 bg-gradient-to-br from-teal-50 to-primary-50 flex items-center justify-center">
                  <span className="text-6xl">{post.emoji}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full font-body ${post.categoryColor}`}>{post.category}</span>
                    <span className="text-xs text-gray-400 font-body">{post.readTime} · {post.date}</span>
                  </div>
                  <h2 className="font-display font-semibold text-gray-800 text-lg mb-3 leading-tight group-hover:text-teal-700 transition-colors">{post.title}</h2>
                  <p className="text-sm text-gray-500 font-body leading-relaxed mb-5">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-teal-600 hover:text-teal-700 font-body group/link">
                    Leer artículo
                    <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
