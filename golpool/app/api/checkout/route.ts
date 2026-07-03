import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'

const PLAN_LIMITS: Record<string, number> = {
  grupo: 50,
  empresa: 500,
}

export async function POST(req: NextRequest) {
  const { tokenId, planKey, poolId, amount } = await req.json()

  if (!tokenId || !planKey || !poolId || !amount) {
    return NextResponse.json({ error: 'Datos incompletos' }, { status: 400 })
  }

  // 1. Crear el cargo en Culqi (server-to-server, con llave secreta)
  const culqiRes = await fetch('https://api.culqi.com/v2/charges', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.CULQI_SECRET_KEY}`,
    },
    body: JSON.stringify({
      amount,
      currency_code: 'PEN',
      email: 'cliente@golpool.pe', // idealmente el email real del usuario logueado
      source_id: tokenId,
      description: `GolPool - Plan ${planKey}`,
    }),
  })

  const charge = await culqiRes.json()

  if (!culqiRes.ok || charge.outcome?.type !== 'venta_exitosa') {
    return NextResponse.json({ error: 'Pago rechazado', detail: charge }, { status: 402 })
  }

  // 2. Actualizar el plan de la quiniela en Supabase
  const { error } = await supabaseAdmin
    .from('pools')
    .update({ plan: planKey, max_players: PLAN_LIMITS[planKey] ?? 10 })
    .eq('id', poolId)

  if (error) {
    return NextResponse.json({ error: 'Pago aprobado pero no se pudo actualizar el plan' }, { status: 500 })
  }

  return NextResponse.json({ success: true, chargeId: charge.id })
}
