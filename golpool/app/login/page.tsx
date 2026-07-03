'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Login() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/crear` },
    })

    setLoading(false)
    if (error) {
      setError('No se pudo enviar el link. Verifica tu correo.')
      return
    }
    setSent(true)
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <p className="scoreboard-number text-scoreboard text-sm mb-2 tracking-widest">ACCESO</p>
        <h1 className="font-display text-5xl mb-8">ENTRA A GOLPOOL</h1>

        {sent ? (
          <p className="text-chalk/70">
            Te enviamos un link a <span className="text-scoreboard">{email}</span>. Ábrelo desde tu correo para entrar.
          </p>
        ) : (
          <form onSubmit={handleLogin}>
            <label className="block text-chalk/60 text-sm mb-2">Correo electrónico</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tucorreo@ejemplo.com"
              className="w-full bg-transparent border border-chalk/30 px-4 py-3 mb-2 focus:border-scoreboard outline-none transition-colors"
            />
            {error && <p className="text-redcard text-sm mb-2">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-scoreboard text-ink font-semibold px-6 py-3 mt-4 hover:bg-scoreboard/90 transition-colors disabled:opacity-50"
            >
              {loading ? 'Enviando...' : 'Enviar link de acceso'}
            </button>
            <p className="text-chalk/40 text-xs mt-4 text-center">
              Sin contraseña. Te llega un link a tu correo, haces clic y entras.
            </p>
          </form>
        )}
      </div>
    </main>
  )
}
