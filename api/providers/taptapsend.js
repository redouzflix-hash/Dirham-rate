/** Connecteur TapTap Send : aucun devis réel n'est encore intégré. */
export async function getQuote() {
  return { status: 'unavailable', reason: 'Connecteur TapTap Send à intégrer à partir d'une source autorisée.' };
}
