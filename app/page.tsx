export default function Home() {
  const modules = [
    "Termodinámica",
    "Presión y variables",
    "Ciclo frigorífico",
    "Refrigerantes",
    "Variables eléctricas",
    "Pestañas y soldadura",
    "Instalación de aire acondicionado",
    "Desinstalación y recuperación",
    "Cambio de motocompresor",
    "Control y diagnóstico",
    "Fallas evaporador y condensador",
    "Electrónica y placas",
    "Conexionado eléctrico",
    "Plaquetas universales",
    "Sistemas avanzados",
    "Habilidades comerciales"
  ]

  // Reemplaza esta URL con la URL pública de tu video en Supabase
  const videoUrl = "https://itifvamyogcsfitukpzt.supabase.co/storage/v1/object/public/videos/VideoProAireAcademy.mp4"

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero with Video */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
        >
          <source src={videoUrl} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm mb-6">
            Formación profesional • 16 módulos
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Conviértete en Técnico HVAC Profesional
          </h1>
          <p className="mt-6 text-xl text-zinc-300 max-w-2xl mx-auto">
            Desde cero absoluto hasta nivel pro. Diagnóstico, instalación, electrónica, soldadura y atención al cliente.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://antoniolopex.gumroad.com/l/qrhpz"
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-xl transition"
            >
              Comprar por $99.99 USD
            </a>
            <a
              href="/login"
              className="px-8 py-4 border border-white/20 hover:bg-white/10 rounded-xl transition"
            >
              Iniciar sesión
            </a>
            <a
              href="/verificar"
              className="px-8 py-4 border border-white/20 hover:bg-white/10 rounded-xl transition"
            >
              Verificar certificado
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold">Acerca del curso</h2>
        <div className="mt-6 space-y-4 text-zinc-300 leading-relaxed">
          <p>
            Si buscas un curso completo de aire acondicionado y refrigeración que te lleve desde cero absoluto hasta un nivel profesional, este es el indicado.
          </p>
          <p>
            Aprenderás a diagnosticar, instalar y reparar sistemas HVAC con un enfoque práctico. El curso cubre termodinámica, ciclo de refrigeración, refrigerantes, electricidad, electrónica, soldadura, vacío, carga y atención al cliente.
          </p>
          <p>
            Al finalizar los 16 módulos y aprobar el examen, obtendrás un certificado profesional con código de verificación.
          </p>
        </div>
      </section>

      {/* What you'll learn */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold">Lo que aprenderás</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          {[
            "Comprender los principios de la refrigeración",
            "Diagnosticar fallas paso a paso",
            "Instalar unidades interiores y exteriores",
            "Trabajar con refrigerantes de forma segura",
            "Leer e interpretar diagramas eléctricos",
            "Soldar tuberías de cobre profesionalmente",
            "Realizar vacío y carga de sistemas",
            "Atender y comunicar con clientes"
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <div className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="text-zinc-300">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-semibold">Contenido del curso</h2>
        <p className="mt-2 text-zinc-400">16 módulos progresivos</p>
        <div className="mt-8 grid md:grid-cols-2 gap-3">
          {modules.map((mod, i) => (
            <div key={mod} className="flex items-center gap-4 px-4 py-3 border border-zinc-800 rounded-xl bg-zinc-950">
              <span className="text-sm text-zinc-500 w-8">{i + 1}</span>
              <span>{mod}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold">Empieza hoy</h2>
        <p className="mt-3 text-zinc-400">Acceso inmediato después de la compra.</p>
        <a
          href="https://antoniolopex.gumroad.com/l/qrhpz"
          className="inline-block mt-8 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-xl transition"
        >
          Comprar por $99.99 USD
        </a>
      </section>
      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-zinc-500">
            © 2026 ProAire Academy. Todos los derechos reservados.
          </div>
          <div className="flex gap-6 text-sm">
            <a href="/privacidad" className="text-zinc-400 hover:text-white transition">
              Política de privacidad
            </a>
            <a href="/terminos" className="text-zinc-400 hover:text-white transition">
              Términos de uso
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
