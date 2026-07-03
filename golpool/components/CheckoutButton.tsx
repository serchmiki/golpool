'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    Culqi: any
  }
}

type Plan = {
  key: 'grupo' | 'empresa'
  label: string
  amountInCents: number // Culqi usa céntimos: S/15.00 = 1500
}

export default function CheckoutButton({ plan, poolId }: { plan: Plan; poolId: string }) {
  useEffect(() => {
    if (document.getElementById('culqi-checkout-script')) return
    const script = document.createElement('script')
    script.id = 'culqi-checkout-script'
    script.src = 'https://js.culqi.com/checkout-js'
    document.body.appendChild(script)
  }, [])

  function openCheckout() {
    window.Culqi.publicKey = process.env.NEXT_PUBLIC_CULQI_PUBLIC_KEY

    window.Culqi.settings({
      title: 'GolPool',
      currency: 'PEN',
      amount: plan.amountInCents,
    })

    window.Culqi.options({
      lang: 'es',
      paymentMethods: { tarjeta: true, yape: true, billetera: false, cuotealo: false, pagoefectivo: false },
    })

    window.Culqi.culqi = async () => {
      if (window.Culqi.token) {
        const tokenId = window.Culqi.token.id
        window.Culqi.close()

        const res = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ tokenId, planKey: plan.key, poolId, amount: plan.amountInCents }),
        })

        if (res.ok) {
          alert('¡Listo! Tu plan se actualizó.')
          window.location.reload()
        } else {
          alert('No se pudo procesar el pago. Intenta de nuevo.')
        }
      } else if (window.Culqi.error) {
        alert(window.Culqi.error.user_message ?? 'Error al procesar el pago')
      }
    }

    window.Culqi.open()
  }

  return (
    <button
      onClick={openCheckout}
      className="w-full bg-scoreboard text-ink font-semibold px-4 py-2 hover:bg-scoreboard/90 transition-colors"
    >
      Elegir {plan.label}
    </button>
  )
}
