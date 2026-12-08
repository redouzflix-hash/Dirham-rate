/** Connecteur Wise : le taux Forex seul ne constitue pas un devis de transfert. */
export async function getQuote() {
  return { status: 'unavailable', reason: 'Devis Wise EUR -> MAD avec carte et réception bancaire à intégrer.' };
}
