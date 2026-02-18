import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '../lib/config';

const services = [
  {
    icon: '🧒',
    title: 'Lenguaje Infantil',
    desc: 'Evaluación y terapia para niños con dificultades en comprensión y expresión del lenguaje oral y escrito. El diagnóstico temprano es clave.',
    tags: ['3–12 años', 'Evaluación', 'Terapia'],
    msg: WHATSAPP_MESSAGES.childLanguage,
    accent: 'from-blue-500 to-blue-600',
    tagColor: 'bg-blue-50 text-blue-700 border-blue-100',
    linkColor: 'text-blue-600 hover:text-blue-700',
  },
  {
    icon: '🗣️',
    title: 'Terapia del Habla',
    desc: 'Tratamiento de dislalias, disartria, tartamudez y otros trastornos de la producción del habla. Técnicas actualizadas y resultados reales.',
    tags: ['Todas las edades', 'Articulación', 'Fluidez'],
    msg: WHATSAPP_MESSAGES.general,
    accent: 'from-teal-500 to-teal-600',
    tagColor: 'bg-teal-50 text-teal-700 border-teal-100',
    linkColor: 'text-teal-600 hover:text-teal-700',
  },
  {
    icon: '👶',
    title: 'Estimulación Temprana',
    desc: 'Programas para bebés y niños pequeños en las etapas más críticas del desarrollo del lenguaje y la comunicación.',
    tags: ['0–3 años', 'Prevención', 'Desarrollo'],
    msg: WHATSAPP_MESSAGES.childLanguage,
    accent: 'from-pink-500 to-rose-500',
    tagColor: 'bg-pink-50 text-pink-700 border-pink-100',
    linkColor: 'text-pink-600 hover:text-pink-700',
  },
  {
    icon: '🧓',
    title: 'Adultos Mayores',
    desc: 'Intervención especializada en disfagia, disartria post-ACV, deterioro cognitivo y comunicación. Mejora directa en calidad de vida.',
    tags: ['60+ años', 'Deglución', 'Post-ACV'],
    msg: WHATSAPP_MESSAGES.general,
    accent: 'from-purple-500 to-indigo-500',
    tagColor: 'bg-purple-50 text-purple-700 border-purple-100',
    linkColor: 'text-purple-600 hover:text-purple-700',
  },
  {
    icon: '🦻',
    title: 'Limpieza de Oído',
    desc: 'Extracción profesional de tapón de cera de forma segura e indolora. Mejora la audición y previene infecciones. Para todas las edades.',
    tags: ['Todas las edades', 'Cerumen', 'Audición'],
    msg: WHATSAPP_MESSAGES.earCleaning,
    accent: 'from-amber-500 to-orange-500',
    tagColor: 'bg-amber-50 text-amber-700 border-amber-100',
    linkColor: 'text-amber-600 hover:text-amber-700',
  },
  {
    icon: '💻',
    title: 'Atención Online',
    desc: 'Sesiones por videollamada con la misma calidad profesional. Sin desplazamiento. Ideal para seguimiento y pacientes de todo Chile.',
    tags: ['Online', 'Todo Chile', 'Flexible'],
    msg: WHATSAPP_MESSAGES.online,
    accent: 'from-cyan-500 to-sky-500',
    tagColor: 'bg-cyan-50 text-cyan-700 border-cyan-100',
    linkColor: 'text-cyan-600 hover:text-cyan-700',
  },
];

export default function Services() {
  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-teal-600 font-body font-semibold text-sm uppercase tracking-widest mb-3 block">Nuestros Servicios</span>
          <h2 className="section-title mb-4">Servicios fonoaudiológicos integrales</h2>
          <p className="section-subtitle">
            Evaluación, diagnóstico y terapia personalizada para cada etapa de la vida, con un enfoque humano y basado en evidencia científica.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <article
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-900/10 hover:border-gray-900/20 hover:-translate-y-1 group flex flex-col"
            >
              {/* Top accent bar */}
              <div className={`h-1.5 bg-gradient-to-r ${service.accent}`} />

              <div className="p-7 flex flex-col flex-1">
                <span className="text-4xl block mb-4">{service.icon}</span>
                <h3 className="font-display font-semibold text-gray-800 text-xl mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm font-body leading-relaxed mb-4 flex-1">{service.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.tags.map((tag, j) => (
                    <span key={j} className={`text-xs font-medium px-2.5 py-1 rounded-full border font-body ${service.tagColor}`}>
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={getWhatsAppUrl(service.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 font-semibold text-sm ${service.linkColor} transition-colors font-body group/link`}
                >
                  Consultar por WhatsApp
                  <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
