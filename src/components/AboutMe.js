import Image from 'next/image';

export default function AboutMe() {
  return (
    <section id="sobre-mi" className="py-20 bg-gradient-to-br from-teal-50 via-white to-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* ── TEXTO A LA IZQUIERDA ── */}
          <div>
            <span className="text-teal-600 font-body font-semibold text-sm uppercase tracking-widest mb-3 block">Sobre Mí</span>
            <h2 className="section-title mb-6">
              Hola, soy{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-primary-500">
                Cinthya López Suazo
              </span>
            </h2>

            <div className="space-y-4 text-gray-600 font-body leading-relaxed">
              <p>
                Soy fonoaudióloga titulada de la <strong className="text-gray-800">Universidad de Playa Ancha</strong>, con años de experiencia acompañando a niños, adultos y adultos mayores en sus procesos de comunicación, habla y deglución.
              </p>
              <p>
                Mi enfoque combina la <strong className="text-gray-800">evidencia científica actualizada</strong> con una mirada profundamente humana. Creo que cada persona tiene una historia única y merece una terapia diseñada específicamente para ella.
              </p>
              <p>
                Me especializo en el trabajo con niños con retraso del lenguaje y estimulación temprana, y también atiendo adultos con dislalia, tartamudez y a personas mayores que han atravesado un ACV o que presentan dificultades en la deglución.
              </p>
              <p>
                Además, ofrezco el servicio de <strong className="text-gray-800">limpieza de oído profesional</strong>, un procedimiento seguro e indoloro que mejora significativamente la calidad auditiva.
              </p>
            </div>

            {/* Philosophy quote — borde animado neón verde + texto más oscuro */}
            <div className="quote-neon-border rounded-2xl p-5 shadow-sm mt-6 mb-6">
              <p className="font-display italic text-gray-800 text-base leading-relaxed font-semibold">
                "Comunicar es un derecho. Mi trabajo es ayudarte a ejercerlo plenamente, en cada etapa de tu vida."
              </p>
              <p className="text-sm text-gray-700 font-body mt-2">— Cinthya López Suazo</p>
            </div>

            {/* Credentials */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '🎓', label: 'Formación', value: 'Universidad de Playa Ancha' },
                { icon: '📍', label: 'Ubicación', value: 'Valparaíso, Chile' },
                { icon: '💼', label: 'Especialidades', value: 'Lenguaje, Habla, Audición' },
                { icon: '📱', label: 'Modalidades', value: 'Presencial y Online' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="text-xs text-gray-400 font-body font-medium uppercase tracking-wide">{item.label}</p>
                    <p className="text-sm text-gray-700 font-body font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── IMAGEN A LA DERECHA — items-start para alinear arriba ── */}
          <div className="flex justify-center lg:justify-end lg:pt-2">
            <div className="relative" style={{ maxWidth: '290px', width: '100%' }}>
              {/* Background decorations */}
              <div className="absolute -top-3 -left-3 w-full h-full rounded-3xl bg-teal-100/60 transform -rotate-3" />
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-3xl bg-primary-100/40 transform rotate-2" />

              {/* Photo */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/cinthya-lopez.jpg"
                  alt="Cinthya López Suazo, Fonoaudióloga titulada Universidad de Playa Ancha, atención en Valparaíso y Viña del Mar"
                  width={290}
                  height={376}
                  className="object-cover w-full"
                  priority
                />
              </div>

              {/* Credential badge */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl shadow-xl px-5 py-2.5 text-center border border-teal-100 whitespace-nowrap">
                <p className="text-xs text-gray-500 font-body">Fonoaudióloga titulada</p>
                <p className="font-display font-semibold text-teal-700 text-sm">Univ. de Playa Ancha</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
