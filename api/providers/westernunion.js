/**
 * Western Union France -> Maroc
 * Paiement par carte bancaire, réception sur compte bancaire.
 *
 * Le parcours public permet de consulter un devis dans le navigateur.
 * L'extraction automatisée n'est pas activée : elle nécessite de vérifier
 * les conditions applicables et d'obtenir l'autorisation de Western Union.
 * Ne jamais simuler un taux ou des frais.
 */
export async function getQuote() {
  return {
    status: 'manual_quote_required',
    reason: 'Le devis public doit être consulté sur Western Union. La collecte automatisée nécessite une autorisation préalable.',
    quoteUrl: 'https://www.westernunion.com/fr/fr/home.html',
  };
}
