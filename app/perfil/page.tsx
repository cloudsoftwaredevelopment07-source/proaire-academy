'use client'

import { useEffect, useState, Suspense } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter, useSearchParams } from 'next/navigation'

function PerfilContent() {
  const [user, setUser] = useState<any>(null)
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const router = useRouter()
  const searchParams = useSearchParams()
  const isSetup = searchParams.get('setup') === 'true'

  useEffect(() => {
    const load = async () => {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      setUser(user)
      setName(user.user_metadata?.full_name || '')
      setLoading(false)
    }
    load()
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setMessage('El nombre es obligatorio')
      return
    }
    setSaving(true)
    setMessage('')

    const supabase = createClient()
    const { error } = await supabase.auth.updateUser({
      data: { full_name: name.trim() }
    })

    setSaving(false)
    if (error) {
      setMessage('Error al guardar')
    } else {
      setMessage('Nombre guardado correctamente')
      if (isSetup) {
        setTimeout(() => router.push('/dashboard'), 1000)
      }
    }
  }

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p>Cargando...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-zinc-800 px-4 md:px-8 py-4 flex items-center justify-between">
        {!isSetup && (
          <a href="/dashboard" className="text-sm text-zinc-400 hover:text-white">← Volver al curso</a>
        )}
        {isSetup && <span className="text-sm text-zinc-400">Configuración inicial</span>}
        <button onClick={handleLogout} className="text-sm text-zinc-400 hover:text-white">
          Cerrar sesión
        </button>
      </header>

      <div className="max-w-md mx-auto p-4 md:p-8">
        <h1 className="text-2xl font-semibold">
          {isSetup ? 'Completa tu perfil' : 'Mi perfil'}
        </h1>
        <p className="text-zinc-400 mt-2 text-sm">
          {isSetup 
            ? 'Ingresa tu nombre completo para continuar. Este nombre aparecerá en tu certificado.'
            : 'Actualiza tu información personal.'}
        </p>

        <form onSubmit={handleSave} className="mt-8 space-y-6">
          <div>
            <label className="text-sm text-zinc-400">Nombre completo *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre completo"
              className="w-full mt-1 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg focus:outline-none focus:border-emerald-500"
              required
            />
            <p className="text-xs text-zinc-600 mt-2">Este nombre aparecerá en tu certificado.</p>
          </div>

          <div>
            <label className="text-sm text-zinc-400">Correo electrónico</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full mt-1 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-500"
            />
          </div>

          {message && (
            <p className={`text-sm ${message.includes('Error') || message.includes('obligatorio') ? 'text-red-500' : 'text-emerald-500'}`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={saving || !name.trim()}
            className="w-full py-3 bg-emerald-500 text-black font-medium rounded-lg hover:bg-emerald-400 disabled:opacity-50"
          >
            {saving ? 'Guardando...' : isSetup ? 'Continuar al curso' : 'Guardar cambios'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default function Perfil() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Cargando...</div>}>
      <PerfilContent />
    </Suspense>
  )
}
