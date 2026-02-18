import { useState } from 'react';
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from '../lib/config';

const quickOptions = [
  { label: '📅 Agendar una cita', msg: WHATSAPP_MESSAGES.appointment },
  { label: '💰 Consultar precios', msg: WHATSAPP_MESSAGES.pricing },
  { label: '🧒 Lenguaje infantil', msg: WHATSAPP_MESSAGES.childLanguage },
  { label: '🦻 Limpieza de oído', msg: WHATSAPP_MESSAGES.earCleaning },
  { label: '💻 Atención online', msg: WHATSAPP_MESSAGES.online },
  { label: '💬 Consulta general', msg: WHATSAPP_MESSAGES.general },
];

// Official WhatsApp logo SVG
function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 175.216 175.552" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wa-grad-float" x1="85.915%" x2="14.325%" y1="14.153%" y2="85.846%">
          <stop offset="0" stopColor="#57d163"/>
          <stop offset="1" stopColor="#23b33a"/>
        </linearGradient>
      </defs>
      <path d="M87.184 25.227c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 8.as063 30.808l.414.663-7.488 27.36 28.09-7.361.642.38a60.986 60.986 0 0 0 31.172 8.541h.026c33.707 0 61.14-27.426 61.15-61.135a60.75 60.75 0 0 0-17.895-43.251 60.83 60.83 0 0 0-42.996-17.135z" fill="url(#wa-grad-float)"/>
      <path d="M87.184 25.227c-33.733 0-61.166 27.423-61.178 61.13a60.98 60.98 0 0 0 8.063 30.808l.414.663-7.488 27.36 28.09-7.361.642.38a60.986 60.986 0 0 0 31.172 8.541h.026c33.707 0 61.14-27.426 61.15-61.135a60.75 60.75 0 0 0-17.895-43.251 60.83 60.83 0 0 0-42.996-17.135z" fill="url(#wa-grad-float)"/>
      <path d="M68.772 55.603c-1.378-3.061-2.828-3.123-4.137-3.176l-3.524-.043c-1.226 0-3.218.46-4.902 2.3s-6.435 6.287-6.435 15.332 6.588 17.785 7.506 19.013 12.718 20.381 31.405 27.75c15.529 6.124 18.689 4.906 22.061 4.6s10.877-4.447 12.408-8.74 1.532-7.971 1.073-8.74-1.685-1.226-3.525-2.146-10.877-5.367-12.562-5.98-2.91-.919-4.137.921-4.746 5.979-5.819 7.206-2.144 1.381-3.984.462-7.76-2.861-14.784-9.124c-5.465-4.873-9.154-10.891-10.228-12.73s-.114-2.835.808-3.751c.825-.824 1.838-2.147 2.759-3.22s1.224-1.84 1.836-3.065.307-2.301-.153-3.22-4.032-10.011-5.666-13.647z" fill="#fff" fillRule="evenodd"/>
    </svg>
  );
}

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Chat popup */}
      {open && (
        <div className="fixed bottom-24 right-4 md:right-6 z-50 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-up">
          {/* Header */}
          <div className="bg-[#075E54] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold font-body text-sm">Cinthya López · Fonoaudióloga</p>
              <p className="text-green-300 text-xs font-body flex items-center gap-1">
                <span className="w-2 h-2 bg-green-400 rounded-full inline-block" />
                Disponible · Responde rápido
              </p>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Chat bubble */}
          <div className="p-4 bg-[#ece5dd]">
            <div className="bg-white rounded-2xl rounded-tl-sm p-3 shadow-sm max-w-[85%]">
              <p className="text-sm text-gray-700 font-body leading-relaxed">
                👋 ¡Hola! Soy Cinthya, fonoaudióloga en Valparaíso.
              </p>
              <p className="text-sm text-gray-700 font-body leading-relaxed mt-1">
                ¿En qué puedo ayudarte hoy?
              </p>
              <p className="text-[10px] text-gray-400 font-body text-right mt-1">✓✓</p>
            </div>
          </div>

          {/* Options */}
          <div className="px-4 pb-4 bg-[#ece5dd] space-y-2">
            {quickOptions.map((opt, i) => (
              <a
                key={i}
                href={getWhatsAppUrl(opt.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-left text-sm font-body px-4 py-2.5 bg-white hover:bg-[#dcf8c6] border border-gray-200 hover:border-green-300 rounded-xl text-gray-700 transition-all duration-200 shadow-sm"
              >
                {opt.label}
              </a>
            ))}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 bg-[#ece5dd] border-t border-gray-200">
            <p className="text-[10px] text-center text-gray-500 font-body">Powered by WhatsApp Business</p>
          </div>
        </div>
      )}

      {/* Main floating button — official WhatsApp green */}
      <button
        onClick={() => setOpen(!open)}
        className={`whatsapp-float w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${
          open
            ? 'bg-gray-700 scale-95'
            : 'bg-[#25D366] hover:bg-[#20ba5a] hover:scale-110'
        }`}
        style={{
          boxShadow: open ? undefined : '0 4px 20px rgba(37,211,102,0.45)',
        }}
        aria-label="Abrir chat de WhatsApp"
      >
        {open ? (
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          /* Official WhatsApp logo path */
          <svg className="w-9 h-9" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M29 0C13.01 0 0 13.01 0 29c0 5.13 1.41 9.94 3.86 14.06L0 58l15.37-3.79A28.87 28.87 0 0029 58c15.99 0 29-13.01 29-29S44.99 0 29 0z" fill="#25D366"/>
            <path d="M29 4c13.79 0 25 11.21 25 25S42.79 54 29 54c-4.66 0-9.01-1.28-12.73-3.51l-.91-.54-9.13 2.25 2.31-8.84-.58-.94A24.89 24.89 0 014 29C4 15.21 15.21 4 29 4z" fill="#FEFEFE"/>
            <path fillRule="evenodd" clipRule="evenodd" d="M21.43 16.5c-.55-1.22-1.13-1.24-1.65-1.27-.43-.02-.92-.02-1.41-.02-.49 0-1.28.18-1.96.91-.67.73-2.57 2.51-2.57 6.12 0 3.61 2.63 7.1 3 7.6.37.5 5.08 8.14 12.54 11.09 6.21 2.45 7.47 1.96 8.82 1.84 1.35-.12 4.35-1.78 4.96-3.5.61-1.72.61-3.18.43-3.49-.18-.31-.67-.49-1.41-.86-.73-.37-4.35-2.14-5.02-2.39-.67-.25-1.16-.37-1.65.37-.49.73-1.9 2.39-2.33 2.88-.43.49-.86.55-1.59.18-.73-.37-3.1-1.14-5.91-3.65-2.18-1.95-3.66-4.35-4.09-5.08-.43-.73-.05-1.13.32-1.5.33-.33.73-.86 1.1-1.29.37-.43.49-.73.73-1.22.25-.49.12-.92-.06-1.29-.18-.37-1.57-3.97-2.21-5.46z" fill="#25D366"/>
          </svg>
        )}
      </button>


    </>
  );
}
