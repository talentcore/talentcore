import { motion } from 'framer-motion'
import { FloatingCard } from './animations'

// ── Hero UI Mockup ──────────────────────────────────────────────
function VacationCard() {
  return (
    <FloatingCard
      delay={0.5}
      className="absolute -top-6 -right-4 md:-right-10 bg-white rounded-2xl shadow-float p-4 w-56 border border-gray-100 z-20"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
          A
        </div>
        <div>
          <p className="text-xs font-semibold text-gray-900">Ana García</p>
          <p className="text-[10px] text-gray-400">Marketing</p>
        </div>
      </div>
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mb-3">
        <p className="text-[10px] text-amber-700 font-semibold uppercase tracking-wide">Vacaciones • 5 días</p>
        <p className="text-[10px] text-amber-600 mt-0.5">Jun 10 – Jun 14, 2025</p>
      </div>
      <div className="flex gap-2">
        <button className="flex-1 bg-black text-white text-[10px] font-semibold py-1.5 rounded-lg">Aprobar</button>
        <button className="flex-1 bg-gray-100 text-gray-600 text-[10px] font-semibold py-1.5 rounded-lg">Rechazar</button>
      </div>
      <div className="flex items-center gap-1.5 mt-2 px-1">
        <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
        <p className="text-[9px] text-gray-400">Aprobación pendiente del manager</p>
      </div>
    </FloatingCard>
  )
}

function EmployeeTableCard() {
  const employees = [
    { name: 'Carlos Ruiz', role: 'Eng', dept: 'Tecnología', color: 'from-blue-400 to-cyan-500', status: 'Activo' },
    { name: 'Mia Chen', role: 'De', dept: 'Diseño', color: 'from-pink-400 to-rose-500', status: 'Activo' },
    { name: 'Luis Mora', role: 'PM', dept: 'Producto', color: 'from-green-400 to-emerald-500', status: 'Vacaciones' },
    { name: 'Sofia Wang', role: 'HR', dept: 'RRHH', color: 'from-orange-400 to-amber-500', status: 'Activo' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-2xl shadow-float border border-gray-100 overflow-hidden w-full max-w-md"
    >
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-900">Directorio de Empleados</h3>
          <p className="text-xs text-gray-400 mt-0.5">42 personas · 6 departamentos</p>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
      </div>
      <div className="divide-y divide-gray-50">
        {employees.map((emp) => (
          <div key={emp.name} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${emp.color} flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>
              {emp.role}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{emp.name}</p>
              <p className="text-xs text-gray-400">{emp.dept}</p>
            </div>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
              emp.status === 'Activo' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
            }`}>
              {emp.status}
            </span>
          </div>
        ))}
      </div>
      <div className="px-5 py-3 bg-gray-50 flex items-center justify-between">
        <span className="text-xs text-gray-400">Mostrando 4 de 42</span>
        <button className="text-xs font-semibold text-gray-700 hover:text-black transition-colors">Ver todos →</button>
      </div>
    </motion.div>
  )
}

// ── Hero Section ────────────────────────────────────────────────
const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (d) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] } }),
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen pt-28 pb-20 overflow-hidden bg-white flex flex-col items-center justify-center">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 pointer-events-none" />
      {/* Radial fade from center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(255,255,255,0)_0%,#ffffff_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        {/* Badge */}
        <motion.div
          className="flex justify-center mb-8"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-4 py-1.5 text-xs font-semibold text-gray-700 border border-gray-200">
            <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse" />
            Nuevo: IA Agéntica para automatización de RRHH
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-center text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-[1.05] max-w-4xl mx-auto text-balance"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.1}
        >
          El fin de los Recursos Humanos <span className="relative inline-block">
            <span className="relative z-10">tal como los conoces.</span>
            <span className="absolute bottom-1 left-0 right-0 h-3 bg-yellow-200 opacity-60 rounded z-0" />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-6 text-center text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-normal"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.2}
        >
          Un HRIS de primera clase combinado con una{' '}
          <span className="text-gray-800 font-medium">Fuerza Laboral de IA Agéntica</span>{' '}
          que automatiza el trabajo administrativo de principio a fin.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.3}
        >
          <a
            href="#"
            className="group inline-flex items-center gap-2 bg-black text-white font-semibold text-sm px-7 py-3.5 rounded-xl hover:bg-gray-800 transition-all duration-200 shadow-lg shadow-black/10"
          >
            Solicitar una demo
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">→</span>
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors underline-offset-4 hover:underline"
          >
            Ver cómo funciona
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </a>
        </motion.div>

        {/* UI Mockup */}
        <motion.div
          className="relative mt-20 flex justify-center"
          variants={fadeUpVariants}
          initial="hidden"
          animate="visible"
          custom={0.4}
        >
          <div className="relative flex justify-center items-start">
            <EmployeeTableCard />
            <VacationCard />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
