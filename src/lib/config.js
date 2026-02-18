export const SITE_CONFIG = {
  name: 'Cinthya López Suazo · Fonoaudióloga Valparaíso',
  shortName: 'Cinthya López',
  description: 'Fonoaudióloga en Valparaíso y Viña del Mar. Especialista en lenguaje infantil, terapia del habla, estimulación temprana, adultos mayores y limpieza de oído. Atención presencial y online en todo Chile. Agenda por WhatsApp.',
  url: 'https://cinthyalopez.cl',
  phone: '+56932376474',
  whatsappUrl: 'https://wa.me/56932376474',
  email: 'cinthyaa.lopeeez@gmail.com',
  location: 'Valparaíso, Chile',
  region: 'Región de Valparaíso',
  university: 'Universidad de Playa Ancha',
  keywords: [
    'fonoaudióloga Valparaíso',
    'fonoaudiología Valparaíso',
    'fonoaudióloga Viña del Mar',
    'fonoaudiología Viña del Mar',
    'fonoaudióloga región de Valparaíso',
    'terapia del habla Valparaíso',
    'terapia del lenguaje Valparaíso',
    'lenguaje infantil Valparaíso',
    'lenguaje infantil Viña del Mar',
    'estimulación temprana Valparaíso',
    'estimulación temprana Viña del Mar',
    'limpieza de oído Valparaíso',
    'limpieza de oído profesional Valparaíso',
    'tapón de cera Valparaíso',
    'fonoaudióloga online Chile',
    'fonoaudiología online Chile',
    'trastornos del lenguaje niños Valparaíso',
    'retraso del lenguaje infantil',
    'dislalia Valparaíso',
    'tartamudez Valparaíso',
    'fonoaudiología adultos mayores Valparaíso',
    'disfagia Valparaíso',
    'rehabilitación ACV fonoaudiología',
    'Cinthya López Suazo fonoaudióloga',
    'fonoaudióloga Universidad de Playa Ancha',
    'fonoaudióloga cerca de mi',
  ],
};

export const WHATSAPP_MESSAGES = {
  general: 'Hola Cinthya, me gustaría obtener información sobre tus servicios de fonoaudiología.',
  appointment: 'Hola Cinthya, quisiera agendar una consulta fonoaudiológica.',
  pricing: 'Hola Cinthya, ¿podrías informarme sobre los precios de tus servicios?',
  online: 'Hola Cinthya, me interesa la atención online. ¿Cómo funciona?',
  childLanguage: 'Hola Cinthya, necesito consulta sobre lenguaje infantil para mi hijo/a.',
  earCleaning: 'Hola Cinthya, quisiera consultar sobre el servicio de limpieza de oído.',
};

export function getWhatsAppUrl(message = WHATSAPP_MESSAGES.general) {
  return `https://wa.me/56932376474?text=${encodeURIComponent(message)}`;
}
