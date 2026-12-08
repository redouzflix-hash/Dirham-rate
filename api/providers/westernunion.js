/**
 * Western Union France -> Maroc
 * Taux relevé par l'utilisateur sur l'estimateur officiel le 8 décembre 2026.
 * Il s'agit d'un instantané, pas d'une récupération automatique.
 */
const WESTERN_UNION_QUOTE_URL =
  'https://www.westernunion.com/fr/fr/web/send-money/start?ReceiveCountry=MA';

export async function getQuote() {
  return {
    status: 'snapshot',
    exchangeRate: 11.2809,
    updatedAt: '2026-12-08T14:00:00+01:00',
    source: 'Capture fournie par l’utilisateur depuis westernunion.com',
    quoteUrl: WESTERN_UNION_QUOTE_URL,
  };
}
