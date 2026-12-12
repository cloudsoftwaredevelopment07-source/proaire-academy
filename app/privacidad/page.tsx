'use client'

export default function Privacidad() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800 px-4 md:px-8 py-4">
        <a href="/" className="text-sm text-zinc-400 hover:text-white">← Volver</a>
      </header>
      
      <div className="max-w-3xl mx-auto p-4 md:p-8">
        <h1 className="text-2xl md:text-3xl font-semibold">Política de Privacidad</h1>
        <p className="text-zinc-500 text-sm mt-2">Última actualización: Diciembre 2024</p>

        <div className="mt-8 space-y-6 text-zinc-300 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-medium text-white mb-2">1. Información que recopilamos</h2>
            <p>ProAire Academy recopila la siguiente información:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Nombre completo</li>
              <li>Correo electrónico</li>
              <li>Progreso en los módulos del curso</li>
              <li>Resultados de evaluaciones</li>
              <li>Certificados emitidos</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">2. Uso de la información</h2>
            <p>Utilizamos tu información para:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Proporcionar acceso a la plataforma</li>
              <li>Registrar tu progreso en el curso</li>
              <li>Emitir certificados de finalización</li>
              <li>Enviar comunicaciones relacionadas con tu cuenta</li>
              <li>Mejorar nuestros servicios</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">3. Protección de datos</h2>
            <p>Implementamos medidas de seguridad para proteger tu información:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Cifrado de datos en tránsito (HTTPS)</li>
              <li>Almacenamiento seguro en servidores protegidos</li>
              <li>Acceso restringido a información personal</li>
              <li>Autenticación segura de usuarios</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">4. Compartir información</h2>
            <p>No vendemos ni compartimos tu información personal con terceros, excepto:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Cuando sea requerido por ley</li>
              <li>Para procesar pagos (a través de Gumroad)</li>
              <li>Para verificación de certificados (información pública limitada)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">5. Tus derechos</h2>
            <p>Tienes derecho a:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Acceder a tu información personal</li>
              <li>Corregir datos inexactos</li>
              <li>Solicitar la eliminación de tu cuenta</li>
              <li>Exportar tus datos</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">6. Contacto</h2>
            <p>Para consultas sobre privacidad, contáctanos en:</p>
            <p className="text-emerald-500 mt-2">proaireacademy@gmail.com</p>
          </section>
        </div>
      </div>
    </div>
  )
}
