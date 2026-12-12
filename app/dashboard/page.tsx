'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const modules = [
  { id: 1, title: "Termodinámica", notebook: "https://notebook.google.com/notebook/c33043e7-c89c-4239-a03b-f038d2e3abb1" },
  { id: 2, title: "Presión y variables", notebook: "https://notebook.google.com/notebook/cf734eaf-55fd-4449-b7b4-c0cbdfaeda4d" },
  { id: 3, title: "Ciclo frigorífico", notebook: "https://notebook.google.com/notebook/7b3997a0-5883-4a13-8196-2831e2d0e247" },
  { id: 4, title: "Refrigerantes", notebook: "https://notebook.google.com/notebook/57e32110-97aa-4a79-aaa8-aacabbd4c41f" },
  { id: 5, title: "Variables eléctricas", notebook: "https://notebook.google.com/notebook/ec1f1fc6-42eb-4140-8cd1-4adf28d42abd" },
  { id: 6, title: "Pestañas y soldadura", notebook: "https://notebook.google.com/notebook/02f52182-8c96-4ffb-ab95-b01438010273" },
  { id: 7, title: "Instalación de aire acondicionado", notebook: "https://notebook.google.com/notebook/a15e4a4d-afa9-4065-9a4d-c63d1b6b2031" },
  { id: 8, title: "Desinstalación y recuperación", notebook: "https://notebook.google.com/notebook/cf98398f-55c9-4bc6-ad94-d7fe603bac41" },
  { id: 9, title: "Cambio de motocompresor", notebook: "https://notebook.google.com/notebook/a789b50b-912a-42a8-9791-02c1ab8e0123" },
  { id: 10, title: "Control y diagnóstico", notebook: "https://notebook.google.com/notebook/464251ee-ba90-486b-b3b3-b83a2f9cc80f" },
  { id: 11, title: "Fallas evaporador y condensador", notebook: "https://notebook.google.com/notebook/5628568b-240e-4bae-a8cf-eaa514e37fac" },
  { id: 12, title: "Electrónica y placas", notebook: "https://notebook.google.com/notebook/65daedb6-ae4c-4c5f-8998-c85862a3e677" },
  { id: 13, title: "Conexionado eléctrico", notebook: "https://notebook.google.com/notebook/1474ae90-bc3d-4dca-9efd-5ea57e70ad45" },
  { id: 14, title: "Plaquetas universales", notebook: "https://notebook.google.com/notebook/0ef666f7-424d-42ee-a0a4-2de8c9b57a82" },
  { id: 15, title: "Sistemas avanzados", notebook: "https://notebook.google.com/notebook/6976cb2e-66be-4166-82af-caf7b8e58b93" },
  { id: 16, title: "Habilidades comerciales", notebook: "https://notebook.google.com/notebook/b251c326-ea1e-44e5-b37d-a9f6acea8c8e" },
]

export default function Dashboard() {
  const supabase = createClient()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [completed, setCompleted] = useState<number[]>([])
  const [selected, setSelected] = useState(modules[0])
  const [userId, setUserId] = useState<string | null>(null)
  const [pdfUrl, setPdfUrl] = useState<string | null>(null)
  const [loadingPdf, setLoadingPdf] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }
      
      const fullName = user.user_metadata?.full_name
      if (!fullName || fullName.trim() === '' || fullName === 'Estudiante') {
        router.push('/perfil?setup=true')
        return
      }
      
      setUserId(user.id)

      const { data } = await supabase
        .from('user_progress')
        .select('module_id')
        .eq('user_id', user.id)

      if (data && Array.isArray(data)) {
        setCompleted(data.map((r: any) => Number(r.module_id)))
      }
      setLoading(false)
    }
    load()
  }, [])

  const toggleModule = async (moduleId: number) => {
    if (!userId) return
    
    const isCompleted = completed.includes(moduleId)

    if (isCompleted) {
      const { error } = await supabase
        .from('user_progress')
        .delete()
        .eq('user_id', userId)
        .eq('module_id', moduleId)
      
      if (!error) {
        setCompleted(prev => prev.filter(x => x !== moduleId))
      } else {
        console.error('Delete error:', error)
        alert('Error al desmarcar: ' + error.message)
      }
    } else {
      const { error } = await supabase
        .from('user_progress')
        .insert({ user_id: userId, module_id: moduleId })
      
      if (!error) {
        setCompleted(prev => [...prev, moduleId])
      } else {
        console.error('Insert error:', error)
        alert('Error al marcar: ' + error.message)
      }
    }
  }

  const openPdf = async () => {
    setLoadingPdf(true)
    setPdfUrl(null)
    try {
      const fileName = `modules/modulo-${selected.id}.pdf`
      const { data, error } = await supabase.storage
        .from('course-materials')
        .createSignedUrl(fileName, 3600)
      if (error) throw error
      setPdfUrl(data.signedUrl)
    } catch (err) {
      alert('No se pudo cargar el PDF.')
    } finally {
      setLoadingPdf(false)
    }
  }

  const progress = Math.round((completed.length / modules.length) * 100)

  if (loading) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center"><p>Cargando...</p></div>
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
      <aside className={`${sidebarOpen ? 'w-full md:w-72' : 'w-full md:w-16'} border-b md:border-b-0 md:border-r border-zinc-800 bg-zinc-950 flex flex-col`}>
        <div className="p-4 flex items-center justify-between border-b border-zinc-800">
          <span className={`${sidebarOpen ? 'block' : 'hidden'} font-semibold`}>ProAire Academy</span>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 hover:bg-zinc-800 rounded text-sm">{sidebarOpen ? '←' : '→'}</button>
        </div>
        <nav className="flex-1 overflow-y-auto p-2 max-h-48 md:max-h-none">
          {modules.map((mod) => (
            <button key={mod.id} onClick={() => { setSelected(mod); setPdfUrl(null) }} className={`w-full flex items-center gap-3 px-3 py-2.5 text-left text-sm rounded-lg mb-1 ${selected.id === mod.id ? 'bg-zinc-900' : 'hover:bg-zinc-900'}`}>
              <div className={`w-4 h-4 rounded border flex items-center justify-center text-xs shrink-0 ${completed.includes(mod.id) ? 'bg-emerald-500 border-emerald-500' : 'border-zinc-700'}`}>
                {completed.includes(mod.id) && '✓'}
              </div>
              {sidebarOpen && <span className="truncate">{mod.id}. {mod.title}</span>}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="border-b border-zinc-800 px-4 md:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-medium">{selected.title}</h1>
            <p className="text-sm text-zinc-500">Módulo {selected.id} de 16</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/perfil" className="text-sm text-zinc-400 hover:text-white">Mi perfil</Link>
            <div className="text-sm text-zinc-400">{progress}%</div>
            <button onClick={() => toggleModule(selected.id)} className={`px-4 py-2 text-sm rounded-lg ${completed.includes(selected.id) ? 'bg-zinc-800' : 'bg-emerald-500 text-black'}`}>
              {completed.includes(selected.id) ? 'Completado' : 'Marcar completado'}
            </button>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-auto">
          <div className="max-w-4xl space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={selected.notebook} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-emerald-500 text-black text-sm font-medium rounded-lg hover:bg-emerald-400 text-center">Abrir recurso interactivo</a>
              <button onClick={openPdf} disabled={loadingPdf} className="px-5 py-2.5 border border-zinc-800 text-sm rounded-lg hover:bg-zinc-900 disabled:opacity-50">{loadingPdf ? 'Cargando...' : 'Ver material PDF'}</button>
            </div>

            {pdfUrl && (
              <div className="mt-6 relative border border-zinc-800 rounded-xl overflow-hidden bg-zinc-950">
                <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
                  <div className="text-white/10 text-3xl md:text-5xl font-bold rotate-[-30deg] select-none">ProAire Academy</div>
                </div>
                <iframe src={pdfUrl} className="w-full h-[50vh] md:h-[70vh]" title="Material PDF" />
              </div>
            )}

            {completed.length === 16 && (
              <div className="mt-8 p-6 border border-emerald-500/30 bg-emerald-500/5 rounded-xl">
                <h3 className="font-medium">Examen final desbloqueado</h3>
                <p className="text-sm text-zinc-400 mt-1">Completa el examen para obtener tu certificado.</p>
                <Link href="/examen" className="inline-block mt-4 px-5 py-2 bg-emerald-500 text-black text-sm font-medium rounded-lg">Ir al examen</Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
