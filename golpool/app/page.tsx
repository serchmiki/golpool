import StandingsTable from '@/components/StandingsTable'

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16">
        <p className="scoreboard-number text-scoreboard text-sm mb-4 tracking-widest">
          QUINIELAS DEPORTIVAS · PERÚ
        </p>
        <h1 className="font-display text-6xl md:text-7xl leading-[0.95] mb-6">
          ARMA TU QUINIELA.<br />OLVÍDATE DEL EXCEL.
        </h1>
        <p className="text-chalk/70 text-lg max-w-xl mb-8">
          Crea un pool con tus amigos o tu oficina en menos de 2 minutos.
          Cada quien pronostica, la tabla se actualiza sola.
        </p>
        <div className="flex gap-4 mb-16">
          <button className="bg-scoreboard text-ink font-semibold px-6 py-3 hover:bg-scoreboard/90 transition-colors">
            Crear mi quiniela gratis
          </button>
          <button className="border border-chalk/30 px-6 py-3 hover:border-chalk/60 transition-colors">
            Ver cómo funciona
          </button>
        </div>

        <StandingsTable />

        <div className="grid md:grid-cols-3 gap-6 mt-20">
          <Plan name="Gratis" price="S/0" detail="1 quiniela · hasta 10 jugadores" />
          <Plan name="Grupo" price="S/15/mes" detail="Ilimitadas · hasta 50 jugadores" highlight />
          <Plan name="Empresa" price="S/40/mes" detail="Multi-quiniela · marca propia" />
        </div>
      </section>
    </main>
  )
}

function Plan({ name, price, detail, highlight }: { name: string; price: string; detail: string; highlight?: boolean }) {
  return (
    <div className={`p-6 border ${highlight ? 'border-scoreboard bg-turf/30' : 'border-chalk/10'}`}>
      <p className="font-display text-2xl mb-1">{name}</p>
      <p className="scoreboard-number text-2xl text-scoreboard mb-2">{price}</p>
      <p className="text-chalk/60 text-sm">{detail}</p>
    </div>
  )
}
