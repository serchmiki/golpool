'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    + '-' + Math.random().toString(36).slice(2, 6)
}

export default function CrearQuiniela() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (!name.trim()) {
      setError('Ponle un nombre a tu quiniela')
      return
    }
    setLoading(true)

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setError('Inicia sesión primero')
      setLoading(false)
      return
    }

    const slug = slugify(name)
    const { error: insertError } = await supabase.from('pools').insert({
      name,
      slug,
      owner_id: user.id,
      plan: 'free',
      max_players: 10,
    })

    if (insertError) {
      setError('No se pudo crear la quiniela. Intenta de nuevo.')
      setLoading(false)
      return
    }

    router.push(`/${slug}`)
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <p className="scoreboard-number text-scoreboard text-sm mb-2 tracking-widest">NUEVA QUINIELA</p>
        <h1 className="font-display text-5xl mb-8">DALE UN NOMBRE</h1>

        <label className="block text-chalk/60 text-sm mb-2">Nombre de la quiniela</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej. Mundial con la oficina"
          className="w-full bg-transparent border border-chalk/30 px-4 py-3 mb-2 focus:border-scoreboard outline-none transition-colors"
        />

        {error && <p className="text-redcard text-sm mb-4">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-scoreboard text-ink font-semibold px-6 py-3 mt-4 hover:bg-scoreboard/90 transition-colors disabled:opacity-50"
        >
          {loading ? 'Creando...' : 'Crear quiniela'}
        </button>

        <p className="text-chalk/40 text-xs mt-4 text-center">
          Plan gratis: hasta 10 jugadores. Puedes subir de plan después.
        </p>
      </form>
    </main>
  )
}
