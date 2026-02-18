import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '../lib/config';

const heroCards = [
  {
    icon: '🧒',
    title: 'Mi hijo no habla como sus compañeros',
    desc: 'Detectar retrasos a tiempo es fundamental. La intervención temprana multiplica los resultados.',
  },
  {
    icon: '🗣️',
    title: 'Tartamudez o pronunciación difícil',
    desc: 'Con técnicas actualizadas, la fluidez y claridad del habla mejoran significativamente.',
  },
  {
    icon: '🧓',
    title: 'Dificultades tras un ACV o envejecimiento',
    desc: 'La fonoaudiología recupera y mantiene la comunicación y la deglución en adultos mayores.',
  },
  {
    icon: '🦻',
    title: 'Sensación de oído tapado',
    desc: 'El cerumen acumulado puede afectar la audición. La limpieza profesional es segura y eficaz.',
  },
];

const trustItems = [
  { num: '5+', label: 'Años de experiencia' },
  { num: '100%', label: 'Compromiso con el paciente' },
  { num: '🎓', label: 'Univ. de Playa Ancha' },
  { num: '📱', label: 'Atención Online disponible' },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="hero-mesh min-h-screen pt-28 pb-16 flex flex-col justify-center relative overflow-hidden"
      aria-label="Sección principal"
    >
      {/* Decorative blobs */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-teal-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        {/* ── HEADING BLOCK ── */}
        <div className="max-w-3xl mx-auto mb-14">
          <div className="bg-white/70 backdrop-blur-md rounded-3xl border border-teal-200 shadow-xl shadow-teal-100/40 px-8 py-10 text-center">
            <h1 className="section-title mb-3">
              <span className="text-gray-800">¿Por qué consultar a un</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-primary-500">
                fonoaudiólogo?
              </span>
            </h1>
            <p className="text-2xl md:text-3xl font-accent italic text-teal-700 mb-4">
              Comunicar es mucho más que hablar
            </p>
            <p className="text-gray-600 font-body leading-relaxed text-base md:text-lg max-w-2xl mx-auto">
              El lenguaje es la base del pensamiento, el aprendizaje y los vínculos. Un diagnóstico oportuno cambia trayectorias de vida enteras. Estas son las situaciones más frecuentes en las que puedo ayudarte:
            </p>
          </div>
        </div>

        {/* ── 4 CARDS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {heroCards.map((card, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-teal-300 hover:-translate-y-1 group flex flex-col"
            >
              <span className="text-4xl block mb-4">{card.icon}</span>
              <h3 className="font-display font-semibold text-gray-800 text-base mb-3 group-hover:text-teal-700 transition-colors leading-snug flex-1">
                {card.title}
              </h3>
              <p className="text-sm text-gray-500 font-body leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* ── TRUST INDICATORS — dentro de recuadro con contraste ── */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl border border-teal-500/30 shadow-xl px-6 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {trustItems.map((item, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl md:text-3xl font-display font-bold text-teal-400 mb-1">{item.num}</div>
                  <div className="text-xs md:text-sm text-gray-300 font-body leading-tight">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
