/**
 * Normalise un devis fournisseur.
 * Seules les données réellement retournées par le fournisseur sont acceptées.
 */
export function normalizeQuote(provider, quote, amount) {
  if (quote?.status === 'snapshot') {
    const exchangeRate = Number(quote.exchangeRate);
    if (!Number.isFinite(exchangeRate) || exchangeRate <= 0) {
      throw new Error(`Taux instantané invalide reçu de ${provider.id}`);
    }
    return {
      id: provider.id,
      name: provider.name,
      logoText: provider.logoText,
      affiliateUrl: quote.quoteUrl || provider.quoteUrl,
      status: 'snapshot',
      exchangeRate,
      transferFee: null,
      sendAmount: amount,
      receiveAmount: Number((amount * exchangeRate).toFixed(2)),
      updatedAt: quote.updatedAt || new Date().toISOString(),
      quoteUrl: quote.quoteUrl || provider.quoteUrl,
      source: quote.source || provider.source,
      deliveryMethods: provider.deliveryMethods,
      paymentMethods: provider.paymentMethods,
      badge: 'Taux relevé',
      reason: 'Taux observé sur une capture de l’estimateur public ; frais non communiqués.',
    };
  }

  if (!quote || quote.status !== 'live') {
    return {
      id: provider.id,
      name: provider.name,
      logoText: provider.logoText,
      affiliateUrl: quote?.quoteUrl || provider.quoteUrl,
      status: quote?.status || 'unavailable',
      reason: quote?.reason || 'Aucun devis vérifié disponible.',
      quoteUrl: quote?.quoteUrl || provider.quoteUrl,
      deliveryMethods: provider.deliveryMethods,
      paymentMethods: provider.paymentMethods,
    };
  }

  const expectedPaymentMethod = provider.requiredPaymentMethod || 'CARD';
  if (quote.paymentMethod !== expectedPaymentMethod || quote.deliveryMethod !== 'BANK') {
    throw new Error(`Le devis de ${provider.id} ne correspond pas au mode de paiement (${expectedPaymentMethod}) et au versement bancaire demandés.`);
  }

  const exchangeRate = Number(quote.exchangeRate);
  const transferFee = Number(quote.transferFee);
  const receiveAmount = Number(quote.receiveAmount);

  if (
    !Number.isFinite(exchangeRate) || exchangeRate <= 0 ||
    !Number.isFinite(transferFee) || transferFee < 0 ||
    !Number.isFinite(receiveAmount) || receiveAmount <= 0
  ) {
    throw new Error(`Devis invalide reçu de ${provider.id}`);
  }

  return {
    id: provider.id,
    name: provider.name,
    logoText: provider.logoText,
    affiliateUrl: quote.quoteUrl || provider.quoteUrl,
    status: 'live',
    exchangeRate,
    transferFee,
    sendAmount: amount,
    totalCost: amount + transferFee,
    receiveAmount,
    paymentMethod: quote.paymentMethod,
    deliveryMethod: quote.deliveryMethod,
    updatedAt: quote.updatedAt || new Date().toISOString(),
    quoteUrl: quote.quoteUrl || provider.quoteUrl,
    source: quote.source || provider.source,
    deliveryMethods: provider.deliveryMethods,
    paymentMethods: provider.paymentMethods,
  };
}
