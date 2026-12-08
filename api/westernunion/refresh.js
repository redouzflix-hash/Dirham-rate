/**
 * Western Union quote refresh endpoint.
 *
 * The UI can call this endpoint without opening the provider website.
 * Automatic quote retrieval is intentionally not implemented until
 * Western Union provides an authorized API or written permission.
 * Do not replace this guard with browser scraping or anti-bot bypasses.
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('Pragma', 'no-cache');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      success: false,
      code: 'METHOD_NOT_ALLOWED',
      message: 'Méthode non autorisée.',
    });
  }

  const amount = Number(req.query?.amount ?? 500);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 14000) {
    return res.status(400).json({
      success: false,
      code: 'INVALID_AMOUNT',
      message: 'Le montant doit être compris entre 0 et 14 000 €.',
    });
  }

  return res.status(503).json({
    success: false,
    code: 'WESTERN_UNION_AUTHORIZATION_REQUIRED',
    message: "La récupération automatique n'est pas encore activée : Western Union doit fournir un accès API autorisé ou une autorisation écrite. Le dernier taux connu est conservé.",
    quoteParameters: {
      sendCountry: 'FR',
      receiveCountry: 'MA',
      sendCurrency: 'EUR',
      receiveCurrency: 'MAD',
      amount,
      paymentMethod: 'BANK',
      deliveryMethod: 'BANK',
    },
  });
}
