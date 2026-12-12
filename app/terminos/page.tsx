'use client'

export default function Terminos() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800 px-4 md:px-8 py-4">
        <a href="/" className="text-sm text-zinc-400 hover:text-white">← Volver</a>
      </header>
      
      <div className="max-w-3xl mx-auto p-4 md:p-8">
        <h1 className="text-2xl md:text-3xl font-semibold">Términos de Uso</h1>
        <p className="text-zinc-500 text-sm mt-2">Última actualización: Diciembre 2024</p>

        <div className="mt-8 space-y-6 text-zinc-300 text-sm leading-relaxed">
          <section>
            <h2 className="text-lg font-medium text-white mb-2">1. Aceptación de términos</h2>
            <p>Al acceder y utilizar ProAire Academy, aceptas estos términos de uso. Si no estás de acuerdo, no utilices la plataforma.</p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">2. Descripción del servicio</h2>
            <p>ProAire Academy ofrece:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Curso de formación profesional en aire acondicionado y refrigeración</li>
              <li>16 módulos de contenido educativo</li>
              <li>Materiales de estudio en formato PDF</li>
              <li>Evaluación final y certificado de finalización</li>
              <li>Acceso de por vida al contenido adquirido</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">3. Registro y cuenta</h2>
            <p>Para acceder al curso debes:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Proporcionar información veraz y actualizada</li>
              <li>Mantener la confidencialidad de tus credenciales</li>
              <li>Notificar cualquier uso no autorizado de tu cuenta</li>
              <li>Ser mayor de 18 años o contar con autorización de un tutor</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">4. Propiedad intelectual</h2>
            <p>Todo el contenido de ProAire Academy está protegido por derechos de autor:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Los materiales son para uso personal y no comercial</li>
              <li>Está prohibida la reproducción, distribución o venta del contenido</li>
              <li>Está prohibido compartir credenciales de acceso</li>
              <li>Los certificados emitidos son intransferibles</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">5. Pagos y reembolsos</h2>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Los pagos se procesan a través de Gumroad</li>
              <li>El acceso se activa automáticamente después del pago</li>
              <li>No se ofrecen reembolsos una vez activado el acceso</li>
              <li>Los precios pueden cambiar sin previo aviso</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">6. Certificados</h2>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>El certificado se emite al aprobar el examen con 85% o más</li>
              <li>El certificado incluye un código de verificación único</li>
              <li>ProAire Academy se reserva el derecho de revocar certificados obtenidos fraudulentamente</li>
              <li>El certificado no constituye una licencia profesional oficial</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">7. Limitación de responsabilidad</h2>
            <p>ProAire Academy no se hace responsable de:</p>
            <ul className="list-disc list-inside mt-2 space-y-1 text-zinc-400">
              <li>Resultados específicos en el campo laboral</li>
              <li>Daños derivados del uso incorrecto de la información</li>
              <li>Interrupciones temporales del servicio</li>
              <li>Decisiones tomadas basadas en el contenido del curso</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">8. Modificaciones</h2>
            <p>Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios serán notificados a través de la plataforma.</p>
          </section>

          <section>
            <h2 className="text-lg font-medium text-white mb-2">9. Contacto</h2>
            <p>Para consultas sobre estos términos:</p>
            <p className="text-emerald-500 mt-2">proaireacademy@gmail.com</p>
          </section>
        </div>
      </div>
    </div>
  )
}
