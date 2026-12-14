import type { NextApiRequest, NextApiResponse } from 'next'
import { supabaseAdmin } from '../../lib/supabase'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Real write, so Supabase sees genuine database activity
  const { error: writeError } = await supabaseAdmin
    .from('keepalive')
    .upsert({ id: 1, pinged_at: new Date().toISOString() })

  // Real read of your main table
  const { error: readError } = await supabaseAdmin
    .from('warranty_jobs')
    .select('id')
    .limit(1)

  if (writeError || readError) {
    return res.status(500).json({ ok: false, error: (writeError || readError)?.message })
  }
  return res.json({ ok: true, time: new Date().toISOString() })
}
