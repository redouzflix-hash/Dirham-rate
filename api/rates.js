import { normalizeQuote } from './utils/normalizeQuote.js';

const PROVIDERS = [
  { id: 'westernunion', logoText: 'WU', name: 'Western Union', source: 'westernunion.com', quoteUrl: 'https://www.westernunion.com/fr/fr/web/send-money/start?ReceiveCountry=MA', requiredPaymentMethod: 'BANK', paymentMethods: ['BANK'], deliveryMethods: ['BANK'] },
  { id: 'remitly', logoText: 'R', name: 'Remitly', source: 'remitly.com', quoteUrl: 'https://www.remitly.com', paymentMethods: ['CARD', 'BANK'], deliveryMethods: ['BANK', 'CASH', 'WALLET'] },
  { id: 'taptapsend', logoText: 'TT', name: 'TapTap Send', source: 'taptapsend.com', quoteUrl: 'https://www.taptapsend.com', paymentMethods: ['CARD'], deliveryMethods: ['BANK', 'CASH', 'WALLET'] },
  { id: 'sendwave', logoText: 'SW', name: 'Sendwave', source: 'sendwave.com', quoteUrl: 'https://www.sendwave.com', paymentMethods: ['CARD'], deliveryMethods: ['BANK', 'CASH', 'WALLET'] },
  { id: 'wise', logoText: 'W', name: 'Wise', source: 'wise.com', quoteUrl: 'https://wise.com', paymentMethods: ['CARD', 'BANK'], deliveryMethods: ['BANK'] },
  { id: 'moneygram', logoText: 'MG', name: 'MoneyGram', source: 'moneygram.com', quoteUrl: 'https://www.moneygram.com', paymentMethods: ['CARD', 'BANK'], deliveryMethods: ['BANK', 'CASH'] },
];

async function getMarketRate() {
  const sources = [
    async () => {
      const response = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json');
      if (!response.ok) throw new Error('Source de change indisponible');
      const data = await response.json();
      return Number(data?.eur?.mad);
    },
    async () => {
      const response = await fetch('https://api.frankfurter.app/latest?from=EUR&to=MAD');
      if (!response.ok) throw new Error('Frankfurter indisponible');
      const data = await response.json();
      return Number(data?.rates?.MAD);
    },
  ];

  for (const load of sources) {
    try {
      const rate = await load();
      if (Number.isFinite(rate) && rate > 0) return rate;
    } catch (error) {
      console.warn('Taux de référence indisponible :', error.message);
    }
  }
  return null;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.setHeader('Pragma', 'no-cache');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const parsedAmount = Number(req.query?.amount ?? 500);
  if (!Number.isFinite(parsedAmount) || parsedAmount <= 0 || parsedAmount > 100000) {
    return res.status(400).json({ success: false, error: 'Montant invalide.' });
  }

  const [marketRate, ...providerResults] = await Promise.all([
    getMarketRate(),
    ...PROVIDERS.map(async (provider) => {
      try {
        const connector = await import(`./providers/${provider.id}.js`);
        const quote = await connector.getQuote({
          amount: parsedAmount,
          sendCountry: 'FR',
          receiveCountry: 'MA',
          sendCurrency: 'EUR',
          receiveCurrency: 'MAD',
          paymentMethod: provider.requiredPaymentMethod || 'CARD',
          deliveryMethod: 'BANK',
        });
        return normalizeQuote(provider, quote, parsedAmount);
      } catch (error) {
        console.error(`Erreur connecteur ${provider.id}:`, error);
        return {
          id: provider.id,
          name: provider.name,
          status: 'error',
          reason: 'Impossible de récupérer le devis actuellement.',
          quoteUrl: provider.quoteUrl,
          affiliateUrl: provider.quoteUrl,
          deliveryMethods: provider.deliveryMethods,
          paymentMethods: provider.paymentMethods,
        };
      }
    }),
  ]);

  const providers = providerResults;
  const liveQuotes = providers.filter((provider) => provider.status === 'live');

  return res.status(200).json({
    success: true,
    updatedAt: new Date().toISOString(),
    marketRate,
    marketRateStatus: marketRate ? 'available' : 'unavailable',
    quoteParameters: {
      sendCountry: 'FR',
      receiveCountry: 'MA',
      sendCurrency: 'EUR',
      receiveCurrency: 'MAD',
      paymentMethod: 'CARD',
      deliveryMethod: 'BANK',
      amount: parsedAmount,
    },
    providers,
    liveQuoteCount: liveQuotes.length,
  });
}
