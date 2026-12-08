/**
 * Western Union France -> Maroc
 * Paiement par carte bancaire, réception sur compte bancaire.
 *
 * Le formulaire officiel permet d'obtenir gratuitement une estimation
 * sans obligation de transfert. L'import automatique reste désactivé :
 * il nécessite un accès partenaire ou une autorisation explicite.
 * Ne jamais simuler un taux ou des frais.
 */
const WESTERN_UNION_QUOTE_URL =
  'https://www.westernunion.com/fr/fr/web/send-money/start?ReceiveCountry=MA';

export async function getQuote({ amount = 500 } = {}) {
  return {
    status: 'manual_quote_required',
    reason: `Devis public à consulter : saisissez ${amount} € pour le Maroc, puis sélectionnez le paiement par carte et la réception sur compte bancaire. Relevez le taux, les frais et le montant reçu affichés par Western Union. L'import automatique nécessite un accès partenaire ou une autorisation explicite.`,
    quoteUrl: WESTERN_UNION_QUOTE_URL,
  };
}
