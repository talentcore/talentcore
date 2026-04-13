import { FadeUp } from './animations'

const columns = [
  {
    title: 'Plataforma',
    links: ['HRIS', 'IA Agéntica', 'Automatización', 'Compensación', 'Onboarding', 'Análisis'],
  },
  {
    title: 'Recursos',
    links: ['Blog', 'Guías', 'Webinars', 'Estado del sistema', 'Changelog', 'Comunidad'],
  },
  {
    title: 'Empresa',
    links: ['Sobre nosotros', 'Clientes', 'Socios', 'Prensa', 'Empleo', 'Contacto'],
  },
  {
    title: 'Legal',
    links: ['Privacidad', 'Términos de uso', 'Cookies', 'GDPR', 'Seguridad'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* CTA Banner */}
        <FadeUp>
          <div className="bg-white/5 border border-white/10 rounded-3xl px-8 py-12 mb-16 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Empieza hoy</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 text-balance">
              ¿Listo para reinventar tus Recursos Humanos?
            </h2>
            <p className="text-gray-400 mb-8 text-base max-w-md mx-auto">
              Demo personalizada · Sin tarjeta de crédito · Onboarding en 24h
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-white text-gray-900 font-semibold text-sm px-7 py-3.5 rounded-xl hover:bg-gray-100 transition-colors"
            >
              Solicitar una demo →
            </a>
          </div>
        </FadeUp>

        {/* Nav columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white text-xs font-semibold uppercase tracking-widest mb-5">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-gray-200 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
              <span className="text-gray-900 text-[10px] font-black">TC</span>
            </div>
            <span className="text-white font-bold text-sm tracking-tight">TalentCore</span>
          </div>
          <p className="text-xs text-gray-600">© 2025 TalentCore, Inc. Todos los derechos reservados.</p>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
            Todos los sistemas operativos
          </div>
        </div>
      </div>
    </footer>
  )
}
