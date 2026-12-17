import type { CountryId, PurposeId } from '@/data/visas'

export const PREFILL_EVENT = 'tan-a:prefill'

export type Prefill = { country?: CountryId; visaType?: string; purpose?: PurposeId }

export function sendPrefill(detail: Prefill) {
  window.dispatchEvent(new CustomEvent<Prefill>(PREFILL_EVENT, { detail }))
}
