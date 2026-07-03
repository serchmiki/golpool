'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import StandingsTable, { type Player } from '@/components/StandingsTable'
import CheckoutButton from '@/components/CheckoutButton'

type Match = {
  id: string
  home_team: string
  away_team: string
  match_date: string
  locked: boolean
}

export default function PoolPage({ params }: { params: { slug: string } }) {
  const [poolId, setPoolId] = useState<string | null>(null)
  const [poolName, setPoolName] = useState('')
  const [poolPlan, setPoolPlan] = useState('free')
  const [matches, setMatches] = useState<Match[]>([])
  const [standings, setStandings] = useState<Player[]>([])
  const [predictions, setPredictions] = useState<Record<string, { home: string; away: string }>>({})
  const [saving, setSaving] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      const { data: pool } = await supabase
        .from('pools')
        .select('id, name, plan')
        .eq('slug', params.slug)
        .single()

      if (!pool) return
      setPoolId(pool.id)
      setPoolName(pool.name)
      setPoolPlan(pool.plan)

      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: existing } = await supabase
          .from('players')
          .select('id')
          .eq('pool_id', pool.id)
          .eq('user_id', user.id)
          .maybeSingle()

        if (!existing) {
          await supabase.from('players').insert({
            pool_id: pool.id,
            user_id: user.id,
            display_name: user.email?.split('@')[0] ?? 'Jugador',
          })
        }
      }

      const { data: matchList } = await supabase
        .from('matches')
        .select('id, home_team, away_team, match_date, locked')
        .eq('pool_id', pool.id)
        .order('match_date', { ascending: true })

      setMatches(matchList ?? [])

      const { data: standingsData } = await supabase
        .from('standings')
        .select('position, display_name, total_points, exact_hits')
        .eq('pool_id', pool.id)
        .order('position', { ascending: true })

      setStandings(
        (standingsData ?? []).map((s) => ({
          position: s.position,
          name: s.display_name,
          points: s.total_points,
          exactHits: s.exact_hits,
          movement: 'same' as const,
        }))
      )
    }
    load()
  }, [params.slug])

  async function savePrediction(matchId: string) {
    const pred = predictions[matchId]
    if (!pred || pred.home === '' || pred.away === '') return

    setSaving(matchId)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setSaving(null)
      return
    }

    const { data: player } = await supabase
      .from('players')
      .select('id')
      .eq('pool_id', poolId)
      .eq('user_id', user.id)
      .single()

    if (player) {
      await supabase.from('predictions').upsert({
        match_id: matchId,
        player_id: player.id,
        home_score_pred: parseInt(pred.home),
        away_score_pred: parseInt(pred.away),
      })
    }
    setSaving(null)
  }

  return (
    <main className="min-h-screen px-6 py-16 max-w-3xl mx-auto">
      <p className="scoreboard-number text-scoreboard text-sm mb-2 tracking-widest">QUINIELA</p>
      <h1 className="font-display text-5xl mb-10">{poolName || '...'}</h1>

      <div className="mb-12">
        <h2 className="font-display text-2xl mb-4 text-chalk/80">TUS PRONÓSTICOS</h2>
        {matches.length === 0 && (
          <p className="text-chalk/40 text-sm">Aún no hay partidos cargados en esta quiniela.</p>
        )}
        <div className="space-y-3">
          {matches.map((m) => (
            <div key={m.id} className="flex items-center justify-between border border-chalk/10 px-4 py-3">
              <span className="font-medium">{m.home_team} vs {m.away_team}</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  disabled={m.locked}
                  className="w-14 bg-transparent border border-chalk/30 text-center py-1 scoreboard-number focus:border-scoreboard outline-none disabled:opacity-30"
                  value={predictions[m.id]?.home ?? ''}
                  onChange={(e) =>
                    setPredictions((p) => ({ ...p, [m.id]: { ...p[m.id], home: e.target.value, away: p[m.id]?.away ?? '' } }))
                  }
                />
                <span className="text-chalk/40">-</span>
                <input
                  type="number"
                  min={0}
                  disabled={m.locked}
                  className="w-14 bg-transparent border border-chalk/30 text-center py-1 scoreboard-number focus:border-scoreboard outline-none disabled:opacity-30"
                  value={predictions[m.id]?.away ?? ''}
                  onChange={(e) =>
                    setPredictions((p) => ({ ...p, [m.id]: { ...p[m.id], away: e.target.value, home: p[m.id]?.home ?? '' } }))
                  }
                />
                <button
                  onClick={() => savePrediction(m.id)}
                  disabled={m.locked || saving === m.id}
                  className="ml-2 text-scoreboard text-sm font-semibold disabled:opacity-30"
                >
                  {saving === m.id ? '...' : 'Guardar'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {standings.length > 0 && <StandingsTable data={standings} />}

      {poolPlan === 'free' && poolId && (
        <div className="mt-12 border border-scoreboard/40 p-6">
          <p className="font-display text-2xl mb-1">¿MÁS DE 10 JUGADORES?</p>
          <p className="text-chalk/60 text-sm mb-4">Sube de plan para desbloquear más cupos.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <CheckoutButton plan={{ key: 'grupo', label: 'Grupo — S/15/mes', amountInCents: 1500 }} poolId={poolId} />
            <CheckoutButton plan={{ key: 'empresa', label: 'Empresa — S/40/mes', amountInCents: 4000 }} poolId={poolId} />
          </div>
        </div>
      )}
    </main>
  )
}
