import SEOHead from '../../components/SEOHead';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import WhatsAppFloat from '../../components/WhatsAppFloat';
import Link from 'next/link';
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '../../lib/config';

const posts = {
  'senales-retraso-lenguaje-infantil': {
    title: '5 señales de alerta de retraso en el lenguaje infantil',
    description: 'Conoce las 5 señales más importantes que indican un posible retraso en el desarrollo del lenguaje de tu hijo o hija. La intervención fonoaudiológica temprana hace la diferencia.',
    category: 'Lenguaje Infantil',
    date: 'Diciembre 2024',
    readTime: '4 min',
    emoji: '🧒',
    content: `
      <h2>¿Qué se considera retraso del lenguaje?</h2>
      <p>El desarrollo del lenguaje sigue etapas predecibles. Cuando un niño no alcanza los hitos esperados para su edad, podemos hablar de un posible retraso que merece evaluación profesional.</p>
      
      <h2>Las 5 señales más importantes</h2>
      
      <h3>1. No dice sus primeras palabras antes de los 12-15 meses</h3>
      <p>Hacia los 12 meses, la mayoría de los niños ya dicen "mamá" o "papá" con intención comunicativa. Si tu hijo llega a los 15 meses sin ninguna palabra, es momento de consultar.</p>
      
      <h3>2. Vocabulario muy limitado a los 2 años</h3>
      <p>A los 24 meses, un niño debería tener al menos 50 palabras y comenzar a unir dos palabras ("agua más", "papá ven"). Si no llega a ese nivel, puede ser señal de alerta.</p>
      
      <h3>3. No sigue instrucciones simples</h3>
      <p>Si a los 18 meses tu hijo no entiende "dame la pelota" o "ven acá", puede haber dificultades en la comprensión del lenguaje, no solo en la expresión.</p>
      
      <h3>4. Retroceso en el habla</h3>
      <p>Si un niño que ya hablaba deja de hacerlo, debe evaluarse de inmediato. Este signo puede indicar condiciones que requieren atención prioritaria.</p>
      
      <h3>5. Muy difícil de entender a los 3 años</h3>
      <p>A los 3 años, personas fuera del núcleo familiar deberían entender al menos el 75% de lo que el niño dice. Si prácticamente solo los papás lo entienden, es señal de trabajar la articulación.</p>
      
      <h2>¿Qué hace la fonoaudióloga?</h2>
      <p>La evaluación fonoaudiológica incluye pruebas estandarizadas y observación directa para determinar si hay un retraso real y cuál es su naturaleza. Con base en eso, se diseña un plan terapéutico personalizado.</p>
      
      <h2>La importancia de la intervención temprana</h2>
      <p>El cerebro de un niño pequeño tiene una plasticidad extraordinaria. Intervenir en los primeros años multiplica significativamente los resultados. No hay que "esperar a ver si mejora solo".</p>
    `,
  },
  'tartamudez-mitos-realidades': {
    title: 'Tartamudez: mitos, realidades y cómo puede ayudar la fonoaudiología',
    description: 'Desmentimos los principales mitos sobre la tartamudez y explicamos el tratamiento moderno basado en evidencia. La tartamudez tiene solución con la ayuda adecuada.',
    category: 'Terapia del Habla',
    date: 'Noviembre 2024',
    readTime: '5 min',
    emoji: '🗣️',
    content: `
      <h2>¿Qué es la tartamudez realmente?</h2>
      <p>La tartamudez o disfluencia es un trastorno de la fluidez del habla que se caracteriza por repeticiones, prolongaciones o bloqueos involuntarios al hablar. Afecta alrededor del 1% de la población adulta.</p>
      
      <h2>Los mitos más comunes</h2>
      
      <h3>Mito 1: "La tartamudez es causada por nerviosismo o ansiedad"</h3>
      <p>Realidad: La tartamudez tiene una base neurológica. La ansiedad puede agravarla, pero no la causa. Muchas personas que tartamudean no tienen ansiedad especial.</p>
      
      <h3>Mito 2: "Los niños la superan solos"</h3>
      <p>Realidad: Aproximadamente el 75-80% de los niños que comienzan a tartamudear la superan de forma espontánea, especialmente antes de los 7 años. Sin embargo, cuando persiste, requiere intervención profesional.</p>
      
      <h3>Mito 3: "No hay tratamiento efectivo"</h3>
      <p>Realidad: Existen técnicas con alta evidencia científica que mejoran significativamente la fluidez y la calidad de vida de quien tartamudea.</p>
      
      <h2>Técnicas utilizadas en fonoaudiología</h2>
      <p>El tratamiento moderno incluye técnicas de control del habla (habla prolongada, contacto suave), manejo de la evitación, trabajo con actitudes hacia el habla y, en algunos casos, terapia cognitivo-conductual complementaria.</p>
      
      <h2>¿Cuándo consultar?</h2>
      <p>Si la tartamudez persiste por más de 6 meses, si hay signos de tensión muscular facial, si el niño o adulto comienza a evitar situaciones comunicativas o muestra angustia al hablar, es el momento de buscar evaluación fonoaudiológica.</p>
    `,
  },
  'limpieza-oido-profesional-valparaiso': {
    title: '¿Cuándo hacerse una limpieza de oído profesional?',
    description: 'Aprende cuándo es necesaria una limpieza de oído profesional, cómo se realiza el procedimiento y por qué no debes usar hisopos. Atención en Valparaíso.',
    category: 'Audiología',
    date: 'Octubre 2024',
    readTime: '3 min',
    emoji: '🦻',
    content: `
      <h2>El cerumen: ¿malo o necesario?</h2>
      <p>El cerumen (cera del oído) es una sustancia producida naturalmente por el cuerpo para proteger el canal auditivo. Actúa como antibacteriano y atrapa partículas extrañas. El problema surge cuando se acumula en exceso.</p>
      
      <h2>Señales de que necesitas una limpieza profesional</h2>
      <ul>
        <li>Sensación de oído tapado o sordera parcial</li>
        <li>Pitidos en el oído (acúfenos)</li>
        <li>Dolor o picazón en el canal auditivo</li>
        <li>Audífonos que chirrían con frecuencia</li>
        <li>Sensación de que tu propia voz "resuena"</li>
      </ul>
      
      <h2>¿Por qué NO usar hisopos?</h2>
      <p>Los hisopos suelen empujar el cerumen hacia adentro en lugar de extraerlo, compactándolo aún más cerca del tímpano. Esto puede causar daño, infección y agravar el problema.</p>
      
      <h2>El procedimiento profesional</h2>
      <p>La limpieza de oído profesional incluye visualización directa del canal, uso de instrumentos especializados y técnicas seguras (irrigación o extracción directa). Es indolora y dura pocos minutos.</p>
      
      <h2>¿Con qué frecuencia hacerlo?</h2>
      <p>No existe una frecuencia universal. Algunas personas producen más cerumen naturalmente o sus conductos tienen formas que facilitan la acumulación. En general, cuando aparecen síntomas es el momento de consultar.</p>
    `,
  },
  'fonoaudiologia-online-como-funciona': {
    title: 'Cómo funciona la fonoaudiología online: guía completa',
    description: 'Todo lo que necesitas saber sobre la atención fonoaudiológica online. Efectividad, plataformas, qué se puede tratar y cómo agendar tu sesión virtual con Cinthya López.',
    category: 'Atención Online',
    date: 'Septiembre 2024',
    readTime: '4 min',
    emoji: '💻',
    content: `
      <h2>¿La fonoaudiología online funciona igual que presencial?</h2>
      <p>Para muchas condiciones, sí. La evidencia científica respalda la telefonoaudiología como una modalidad efectiva, especialmente para terapia del habla, lenguaje y seguimiento de tratamientos.</p>
      
      <h2>¿Qué se puede tratar online?</h2>
      <ul>
        <li>Terapia del lenguaje infantil (comprensión y expresión)</li>
        <li>Tartamudez y disfluencias</li>
        <li>Dislalias (pronunciación)</li>
        <li>Seguimiento de terapias en curso</li>
        <li>Asesoría a padres sobre estimulación del lenguaje</li>
        <li>Orientación para adultos con dificultades del habla</li>
      </ul>
      
      <h2>¿Qué necesitas para una sesión online?</h2>
      <p>Solo necesitas un dispositivo con cámara (celular, tablet o computador), conexión a internet estable y un lugar tranquilo. Las sesiones se realizan por videollamada en plataformas seguras.</p>
      
      <h2>Ventajas de la atención online</h2>
      <ul>
        <li>Sin traslados ni tiempo de espera</li>
        <li>Disponible desde cualquier ciudad de Chile</li>
        <li>Mayor flexibilidad de horarios</li>
        <li>El niño o paciente está en su ambiente familiar</li>
      </ul>
      
      <h2>¿Cómo agendar?</h2>
      <p>Simplemente escríbeme por WhatsApp indicando que te interesa la modalidad online, cuéntame brevemente la situación y coordinamos horario. ¡Así de simple!</p>
    `,
  },
  'estimulacion-temprana-lenguaje-0-3-anos': {
    title: 'Estimulación del lenguaje de 0 a 3 años: guía para padres',
    description: 'Guía práctica para padres sobre cómo estimular el desarrollo del lenguaje en bebés y niños de 0 a 3 años. Actividades simples con gran impacto.',
    category: 'Estimulación Temprana',
    date: 'Agosto 2024',
    readTime: '6 min',
    emoji: '👶',
    content: `
      <h2>Por qué los primeros 3 años son cruciales</h2>
      <p>El cerebro de un bebé está en su período de mayor plasticidad. En estos primeros años se sientan las bases del lenguaje, el pensamiento y la comunicación. Lo que hacemos (y dejamos de hacer) en esta etapa tiene efectos duraderos.</p>
      
      <h2>De 0 a 6 meses: el lenguaje de los bebés</h2>
      <p>Los bebés se comunican desde el primer día. Reaccionan a los sonidos, hacen contacto visual, lloran con diferentes tonos. Hablarles directamente, en tono cálido y mirándolos, es la primera estimulación del lenguaje.</p>
      
      <h3>Actividades:</h3>
      <ul>
        <li>Hablarle durante las actividades cotidianas: "Te voy a cambiar el pañal..."</li>
        <li>Responder a sus vocalizaciones con entusiasmo</li>
        <li>Cantar canciones simples</li>
        <li>Hacer contacto visual al hablarle</li>
      </ul>
      
      <h2>De 6 a 12 meses: los balbuceos</h2>
      <p>Empieza el balbuceo ("ba ba ba", "ma ma ma"). Es el inicio de la articulación. Responder a cada vocalización como si fuera un mensaje real crea una conversación que enseña el ritmo del diálogo.</p>
      
      <h2>De 12 a 24 meses: las primeras palabras</h2>
      <p>Las primeras palabras aparecen con significado. "Agua" cuando tiene sed, "papá" para llamar al padre. Expandir lo que dice el niño ("Sí, agua. Quieres agua fría") enriquece su vocabulario.</p>
      
      <h2>De 2 a 3 años: las frases</h2>
      <p>Comienza a combinar palabras. Leer cuentos, hacer preguntas abiertas y evitar el exceso de pantallas son fundamentales en esta etapa.</p>
      
      <h2>¿Cuándo consultar a una fonoaudióloga?</h2>
      <p>Si en algún momento sientes que tu hijo no está alcanzando los hitos esperados, no esperes. Una evaluación temprana descarta o confirma preocupaciones y te da herramientas concretas.</p>
    `,
  },
  'fonoaudiologia-adultos-mayores-acv': {
    title: 'Rehabilitación fonoaudiológica tras un ACV',
    description: 'Qué esperar de la rehabilitación fonoaudiológica después de un accidente cerebrovascular. Afasia, disfagia y recuperación del habla: una guía para pacientes y familias.',
    category: 'Adultos Mayores',
    date: 'Julio 2024',
    readTime: '5 min',
    emoji: '🧓',
    content: `
      <h2>El ACV y sus efectos en la comunicación</h2>
      <p>Un accidente cerebrovascular puede afectar el habla, el lenguaje y la deglución, dependiendo del área del cerebro comprometida. Estos efectos son comunes y tienen tratamiento.</p>
      
      <h2>Afasia: cuando las palabras no salen</h2>
      <p>La afasia es la pérdida o dificultad para hablar, entender, leer o escribir, causada por daño cerebral. Puede ser leve o severa. La fonoaudiología trabaja directamente con la recuperación del lenguaje.</p>
      
      <h2>Disartria: dificultad para articular</h2>
      <p>La disartria es la dificultad para mover los músculos del habla con precisión. El habla puede sonar arrastrada, lenta o difícil de entender. Con terapia, se puede mejorar significativamente.</p>
      
      <h2>Disfagia: cuando tragar se vuelve difícil</h2>
      <p>La disfagia (dificultad para tragar) es uno de los efectos más riesgosos del ACV, ya que puede provocar aspiración de alimentos hacia los pulmones. La fonoaudióloga evalúa y trata esta condición, adaptando texturas y enseñando técnicas seguras de deglución.</p>
      
      <h2>¿Cuándo comenzar la rehabilitación?</h2>
      <p>Cuanto antes, mejor. La neuroplasticidad es mayor en las primeras semanas y meses post-ACV. Sin embargo, la recuperación es posible incluso años después del evento.</p>
      
      <h2>El rol de la familia</h2>
      <p>La familia es parte fundamental del proceso de rehabilitación. La fonoaudióloga entrega pautas concretas para que el entorno del paciente apoye activamente la recuperación en el hogar.</p>
    `,
  },
};

export async function getStaticPaths() {
  return {
    paths: Object.keys(posts).map(slug => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = posts[params.slug];
  if (!post) return { notFound: true };
  return { props: { post, slug: params.slug } };
}

export default function BlogPost({ post, slug }) {
  return (
    <>
      <SEOHead
        title={post.title}
        description={post.description}
        url={`/blog/${slug}`}
        type="article"
      />
      <Header />
      <main className="pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm font-body text-gray-500 mb-8">
            <Link href="/" className="hover:text-teal-600 transition-colors">Inicio</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-teal-600 transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-gray-800 truncate max-w-xs">{post.category}</span>
          </nav>

          {/* Article header */}
          <header className="mb-10">
            <div className="text-6xl mb-6 text-center">{post.emoji}</div>
            <span className="text-sm font-medium bg-teal-50 text-teal-700 px-3 py-1 rounded-full font-body">{post.category}</span>
            <h1 className="text-3xl md:text-4xl font-display font-semibold text-gray-800 mt-4 mb-4 leading-tight">{post.title}</h1>
            <div className="flex items-center gap-4 text-sm text-gray-500 font-body">
              <span>Por Cinthya López Suazo · Fonoaudióloga</span>
              <span>·</span>
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readTime} de lectura</span>
            </div>
          </header>

          {/* Content */}
          <article
            className="blog-content max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* CTA */}
          <div className="mt-12 p-8 bg-gradient-to-br from-teal-50 to-primary-50 rounded-3xl border border-teal-100 text-center">
            <h3 className="font-display font-semibold text-gray-800 text-2xl mb-3">¿Tienes dudas o quieres agendar?</h3>
            <p className="text-gray-600 font-body mb-6">Cinthya López Suazo está disponible para orientarte. Escríbele directamente por WhatsApp.</p>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12.004 2.003C6.476 2.003 2 6.48 2 12.008c0 1.77.461 3.491 1.337 5.006L2.046 22l5.128-1.345a10.006 10.006 0 004.83 1.236h.004c5.526 0 10.002-4.476 10.002-10.004C22.01 6.48 17.53 2.003 12.004 2.003z"/>
              </svg>
              Consultar por WhatsApp
            </a>
          </div>

          <div className="mt-8 text-center">
            <Link href="/blog" className="text-teal-600 hover:underline font-body text-sm">← Ver todos los artículos</Link>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
