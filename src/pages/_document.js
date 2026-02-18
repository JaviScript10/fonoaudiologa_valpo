import { Html, Head, Main, NextScript } from 'next/document';

const schemaMarkup = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['MedicalBusiness', 'LocalBusiness'],
      '@id': 'https://cinthyalopez.cl/#business',
      name: 'Cinthya López Suazo - Fonoaudióloga Valparaíso',
      description: 'Fonoaudióloga en Valparaíso y Viña del Mar. Especialista en lenguaje infantil, terapia del habla, estimulación temprana, adultos mayores y limpieza de oído. Atención presencial y online.',
      url: 'https://cinthyalopez.cl',
      telephone: '+56932376474',
      email: 'cinthyaa.lopeeez@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Valparaíso',
        addressLocality: 'Valparaíso',
        addressRegion: 'Región de Valparaíso',
        postalCode: '2340000',
        addressCountry: 'CL',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -33.0472,
        longitude: -71.6127,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '18:00',
        },
      ],
      priceRange: '$$',
      currenciesAccepted: 'CLP',
      paymentAccepted: 'Cash, Transferencia bancaria',
      image: 'https://cinthyalopez.cl/cinthya-lopez.jpg',
      areaServed: [
        { '@type': 'City', name: 'Valparaíso' },
        { '@type': 'City', name: 'Viña del Mar' },
        { '@type': 'State', name: 'Región de Valparaíso' },
        { '@type': 'Country', name: 'Chile' },
      ],
      medicalSpecialty: ['Speech-Language Pathology', 'Audiology'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Servicios Fonoaudiológicos',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'MedicalTherapy', name: 'Evaluación y Terapia de Lenguaje Infantil en Valparaíso' } },
          { '@type': 'Offer', itemOffered: { '@type': 'MedicalTherapy', name: 'Terapia del Habla Valparaíso' } },
          { '@type': 'Offer', itemOffered: { '@type': 'MedicalTherapy', name: 'Estimulación Temprana Valparaíso' } },
          { '@type': 'Offer', itemOffered: { '@type': 'MedicalTherapy', name: 'Fonoaudiología para Adultos Mayores Valparaíso' } },
          { '@type': 'Offer', itemOffered: { '@type': 'MedicalTherapy', name: 'Limpieza de Oído Profesional Valparaíso' } },
          { '@type': 'Offer', itemOffered: { '@type': 'MedicalTherapy', name: 'Fonoaudiología Online Chile' } },
        ],
      },
    },
    {
      '@type': 'Person',
      '@id': 'https://cinthyalopez.cl/#person',
      name: 'Cinthya López Suazo',
      jobTitle: 'Fonoaudióloga',
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Universidad de Playa Ancha',
        address: { '@type': 'PostalAddress', addressLocality: 'Valparaíso', addressCountry: 'CL' },
      },
      worksFor: { '@id': 'https://cinthyalopez.cl/#business' },
      url: 'https://cinthyalopez.cl',
      telephone: '+56932376474',
      email: 'cinthyaa.lopeeez@gmail.com',
      knowsAbout: [
        'Fonoaudiología', 'Lenguaje Infantil', 'Terapia del Habla', 'Estimulación Temprana',
        'Disfagia', 'Tartamudez', 'Dislalia', 'Limpieza de Oído', 'Rehabilitación post-ACV',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://cinthyalopez.cl/#website',
      url: 'https://cinthyalopez.cl',
      name: 'Cinthya López · Fonoaudióloga Valparaíso',
      description: 'Sitio web profesional de Cinthya López Suazo, fonoaudióloga en Valparaíso',
      inLanguage: 'es-CL',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://cinthyalopez.cl/blog?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export default function Document() {
  return (
    <Html lang="es-CL">
      <Head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <meta name="theme-color" content="#0d9488" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
