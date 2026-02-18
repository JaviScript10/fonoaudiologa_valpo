import Head from 'next/head';
import { SITE_CONFIG } from '../lib/config';

export default function SEOHead({
  title,
  description,
  url,
  image,
  type = 'website',
  noindex = false,
}) {
  const fullTitle = title
    ? `${title} | Cinthya López · Fonoaudióloga Valparaíso`
    : 'Cinthya López Suazo · Fonoaudióloga en Valparaíso y Viña del Mar';
  const fullDescription = description || SITE_CONFIG.description;
  const fullUrl = url ? `${SITE_CONFIG.url}${url}` : SITE_CONFIG.url;
  const fullImage = image || `${SITE_CONFIG.url}/og-image.jpg`;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={SITE_CONFIG.keywords.join(', ')} />
      <link rel="canonical" href={fullUrl} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {!noindex && <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="es_CL" />
      <meta property="og:site_name" content={SITE_CONFIG.name} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={fullImage} />

      {/* Geo tags — SEO local crítico */}
      <meta name="geo.region" content="CL-VS" />
      <meta name="geo.placename" content="Valparaíso, Región de Valparaíso, Chile" />
      <meta name="geo.position" content="-33.0472;-71.6127" />
      <meta name="ICBM" content="-33.0472, -71.6127" />

      {/* Language */}
      <meta httpEquiv="content-language" content="es-CL" />

      {/* Mobile */}
      <meta name="format-detection" content="telephone=yes" />

      {/* Rich snippets hints */}
      <meta name="author" content="Cinthya López Suazo" />
      <meta name="publisher" content="Cinthya López Suazo · Fonoaudióloga Valparaíso" />
    </Head>
  );
}
