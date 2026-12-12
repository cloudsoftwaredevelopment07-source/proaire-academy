'use client'

import { useSearchParams } from 'next/navigation'
import { useEffect, useState, Suspense } from 'react'
import { createClient } from '@/lib/supabase'

function CertificadoContent() {
  const searchParams = useSearchParams()
  const score = searchParams.get('score') || '0'
  const [code, setCode] = useState('')
  const [userName, setUserName] = useState('')

  useEffect(() => {
    const generateAndSave = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      const name = user?.user_metadata?.full_name || 'Estudiante'
      setUserName(name)

      const newCode = `PROAIRE-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
      setCode(newCode)

      await supabase.from('certificates').insert({
        code: newCode,
        user_name: name,
        score: parseInt(score),
        status: 'ACTIVE'
      })
    }
    generateAndSave()
  }, [score])

  const handleDownload = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-4 md:p-8">
      <div className="mb-6 flex gap-4 print:hidden">
        <button onClick={handleDownload} className="px-6 py-2.5 bg-emerald-500 text-black font-medium rounded-lg">
          Descargar certificado
        </button>
        <a href="/dashboard" className="px-6 py-2.5 border border-zinc-700 rounded-lg">
          Volver al curso
        </a>
      </div>

      <div className="w-full max-w-4xl bg-white text-black p-8 md:p-16 relative print:p-12" style={{ aspectRatio: '1.414/1' }}>
        <div className="absolute inset-4 border-2 border-emerald-600 pointer-events-none" />
        <div className="absolute inset-6 border border-emerald-600/30 pointer-events-none" />

        <div className="relative h-full flex flex-col items-center justify-between text-center">
          <div>
            <div className="text-emerald-600 text-sm tracking-[0.3em] font-medium">PROAIRE ACADEMY</div>
            <h1 className="text-3xl md:text-4xl font-serif mt-4">Certificado de Finalización</h1>
            <div className="w-24 h-px bg-emerald-600 mx-auto mt-4" />
          </div>

          <div className="py-6 md:py-8">
            <p className="text-zinc-500 text-sm">Se otorga el presente certificado a</p>
            <p className="text-2xl md:text-3xl font-serif mt-3">{userName || '...'}</p>
            <p className="mt-4 md:mt-6 text-zinc-700 max-w-lg mx-auto leading-relaxed text-sm md:text-base">
              Por haber completado satisfactoriamente el programa de formación profesional en 
              <span className="font-medium"> Aire Acondicionado y Refrigeración</span>.
            </p>
          </div>

          <div className="w-full flex justify-between items-end px-4 md:px-8">
            <div className="text-left">
              <div className="w-24 md:w-32 h-px bg-zinc-300 mb-2" />
              <div className="text-xs text-zinc-500">Director Académico</div>
              <div className="text-xs text-zinc-400">ProAire Academy</div>
            </div>
            <div className="text-center">
              <div className="text-xl md:text-2xl font-medium">{score}%</div>
              <div className="text-xs text-zinc-500">Calificación</div>
            </div>
            <div className="text-right">
              <div className="text-sm font-mono">{code || '...'}</div>
              <div className="text-xs text-zinc-500">Código de verificación</div>
            </div>
          </div>

          <div className="text-xs text-zinc-400 mt-4">
            Verificar en plataforma ProAire Academy
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Certificado() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Cargando...</div>}>
      <CertificadoContent />
    </Suspense>
  )
}
