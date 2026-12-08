/** Connecteur MoneyGram : aucun devis réel n'est encore intégré. */
export async function getQuote() {
  return { status: 'unavailable', reason: 'Connecteur MoneyGram à intégrer à partir d'une source autorisée.' };
}
