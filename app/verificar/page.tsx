'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Verificar() {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<any>(null)

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!code.trim()) return

    setLoading(true)
    setError('')
    setResult(null)

    const supabase = createClient()
    const { data, error: dbError } = await supabase
      .from('certificates')
      .select('*')
      .eq('code', code.trim().toUpperCase())
      .single()

    setLoading(false)

    if (dbError || !data) {
      setError('Certificado no encontrado. Verifica el código e intenta de nuevo.')
      return
    }

    setResult(data)
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-md">
        <a href="/" className="text-sm text-zinc-500 hover:text-white mb-8 inline-block">
          ← Volver
        </a>
        
        <h1 className="text-2xl font-semibold">Verificar certificado</h1>
        <p className="text-zinc-400 mt-2 text-sm">
          Ingresa el código de verificación que aparece en el certificado.
        </p>

        <form onSubmit={handleVerify} className="mt-8 space-y-4">
          <div>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="PROAIRE-XXXXXX"
              className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg focus:outline-none focus:border-emerald-500 font-mono tracking-wider text-center"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="w-full py-3 bg-emerald-500 text-black font-medium rounded-lg hover:bg-emerald-400 disabled:opacity-50"
          >
            {loading ? 'Verificando...' : 'Verificar'}
          </button>
        </form>

        {result && (
          <div className="mt-8 border border-zinc-800 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-full flex items-center justify-center">
                <span className="text-emerald-500">✓</span>
              </div>
              <div>
                <div className="font-medium">Certificado válido</div>
                <div className="text-sm text-zinc-500">Emitido por ProAire Academy</div>
              </div>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-500">Nombre</span>
                <span>{result.user_name}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-500">Calificación</span>
                <span>{result.score}%</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-2">
                <span className="text-zinc-500">Código</span>
                <span className="font-mono">{result.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Estado</span>
                <span className="text-emerald-500">{result.status}</span>
              </div>
            </div>
          </div>
        )}

        <p className="text-xs text-zinc-600 mt-8 text-center">
          El código se encuentra en la parte inferior del certificado.
        </p>
      </div>
    </div>
  )
}
