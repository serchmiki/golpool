export type Player = {
  position: number
  name: string
  points: number
  exactHits: number
  movement: 'up' | 'down' | 'same'
}

const demoData: Player[] = [
  { position: 1, name: 'Sergio A.', points: 27, exactHits: 6, movement: 'up' },
  { position: 2, name: 'Rocío M.', points: 24, exactHits: 5, movement: 'same' },
  { position: 3, name: 'Diego P.', points: 22, exactHits: 4, movement: 'down' },
  { position: 4, name: 'Camila R.', points: 19, exactHits: 3, movement: 'up' },
]

function Arrow({ movement }: { movement: Player['movement'] }) {
  if (movement === 'up') return <span className="text-scoreboard">▲</span>
  if (movement === 'down') return <span className="text-redcard">▼</span>
  return <span className="text-chalk/40">—</span>
}

export default function StandingsTable({ data = demoData }: { data?: Player[] }) {
  return (
    <div className="relative bg-turf/40 border border-chalk/10 rounded-none overflow-hidden">
      <div className="absolute inset-0 bg-turf-lines pointer-events-none" />
      <div className="relative flex items-center justify-between px-5 py-3 border-b border-chalk/10">
        <span className="font-display text-2xl tracking-wide text-scoreboard">TABLA DE POSICIONES</span>
        <span className="scoreboard-number text-xs text-chalk/60">EN VIVO</span>
      </div>
      <table className="relative w-full text-left">
        <thead>
          <tr className="text-chalk/50 text-xs uppercase tracking-wider">
            <th className="px-5 py-2 font-body font-normal">#</th>
            <th className="px-2 py-2 font-body font-normal">Jugador</th>
            <th className="px-2 py-2 font-body font-normal text-center">Aciertos</th>
            <th className="px-5 py-2 font-body font-normal text-right">Pts</th>
          </tr>
        </thead>
        <tbody>
          {data.map((p) => (
            <tr key={p.position} className="border-t border-chalk/10 hover:bg-chalk/5 transition-colors">
              <td className="px-5 py-3 scoreboard-number text-lg text-scoreboard">
                {String(p.position).padStart(2, '0')}
              </td>
              <td className="px-2 py-3 font-medium">{p.name}</td>
              <td className="px-2 py-3 text-center scoreboard-number text-chalk/70">{p.exactHits}</td>
              <td className="px-5 py-3 text-right scoreboard-number text-xl font-semibold flex items-center justify-end gap-2">
                <Arrow movement={p.movement} />
                {p.points}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
