'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useParams } from 'next/navigation'

export default function Validar() {
  const params = useParams()
  const code = params.codigo as string
  const [certificate, setCertificate] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCertificate = async () => {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('certificates')
        .select('*')
        .eq('code', code)
        .single()

      if (error || !data) {
        setError('Certificado no encontrado o inválido')
      } else {
        setCertificate(data)
      }
      setLoading(false)
    }
    if (code) fetchCertificate()
  }, [code])

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p>Verificando certificado...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl">Certificado no válido</div>
          <p className="text-zinc-400 mt-2">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-8">
      <div className="max-w-md w-full border border-zinc-800 rounded-2xl p-8 text-center">
        <div className="w-16 h-16 mx-auto bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
          <div className="text-emerald-500 text-2xl">✓</div>
        </div>
        <h1 className="text-xl font-medium">Certificado verificado</h1>
        <div className="mt-6 space-y-4 text-left">
          <div className="flex justify-between border-b border-zinc-800 pb-3">
            <span className="text-zinc-500">Nombre</span>
            <span>{certificate.user_name}</span>
          </div>
          <div className="flex justify-between border-b border-zinc-800 pb-3">
            <span className="text-zinc-500">Calificación</span>
            <span>{certificate.score}%</span>
          </div>
          <div className="flex justify-between border-b border-zinc-800 pb-3">
            <span className="text-zinc-500">Código</span>
            <span className="font-mono text-sm">{certificate.code}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Estado</span>
            <span className="text-emerald-500">{certificate.status}</span>
          </div>
        </div>
        <p className="text-xs text-zinc-600 mt-8">
          Emitido por ProAire Academy
        </p>
      </div>
    </div>
  )
}
