import { createClient } from '@supabase/supabase-js'

// Solo usar en el servidor (API routes). Nunca exponer SERVICE_ROLE_KEY al cliente.
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)
