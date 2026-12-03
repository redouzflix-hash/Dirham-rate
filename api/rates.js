export default async function handler(req, res) {
  // Désactiver complètement le cache (force le temps réel à chaque appel)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  let officialRate = null;

  // Source 1 : API Open Exchange Rates (Fawaz Ahmed / CDN rapide & gratuit)
  try {
    const r1 = await fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json');
    if (r1.ok) {
      const data1 = await r1.json();
      if (data1?.eur?.mad) {
        officialRate = parseFloat(data1.eur.mad);
      }
    }
  } catch (e) {
    console.error('Erreur Source 1:', e);
  }

  // Source 2 : Frankfurter API (Si la source 1 a échoué)
  if (!officialRate) {
    try {
      const r2 = await fetch('https://api.frankfurter.app/latest?from=EUR&to=MAD');
      if (r2.ok) {
        const data2 = await r2.json();
        if (data2?.rates?.MAD) {
          officialRate = parseFloat(data2.rates.MAD);
        }
      }
    } catch (e) {
      console.error('Erreur Source 2:', e);
    }
  }

  // Source 3 : Taux moyen de référence en dernier secours
  if (!officialRate) {
    officialRate = 10.9500;
  }

  // Source Wise réelle (si disponible)
  let wiseRate = officialRate;
  try {
    const wiseRes = await fetch('https://api.wise.com/v1/rates?source=EUR&target=MAD');
    if (wiseRes.ok) {
      const wiseData = await wiseRes.json();
      if (wiseData && wiseData[0] && wiseData[0].rate) {
        wiseRate = parseFloat(wiseData[0].rate);
      }
    }
  } catch (e) {
    console.error('Erreur Wise API:', e);
  }

  // Construction des taux basés sur le taux marché réel récupéré
  const providers = [
    {
      id: 'remitly',
      name: 'Remitly',
      logoBg: 'bg-blue-600',
      logoText: 'R',
      baseRate: Number((officialRate * 1.004).toFixed(4)),
      promoRate: Number((officialRate * 1.012).toFixed(4)),
      fee: 0,
      minFeeAmount: 0,
      standardFee: 1.99,
      speedDetail: 'Reçu en minutes',
      deliveryMethods: ['BANK', 'CASH', 'WALLET'],
      badge: 'Meilleur Taux Global',
      badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      affiliateUrl: 'https://www.remitly.com',
      trustScore: 'Élevé',
    },
    {
      id: 'taptapsend',
      name: 'TapTap Send',
      logoBg: 'bg-emerald-600',
      logoText: 'TT',
      baseRate: Number((officialRate * 1.002).toFixed(4)),
      promoRate: Number((officialRate * 1.008).toFixed(4)),
      fee: 0,
      minFeeAmount: 0,
      standardFee: 0,
      speedDetail: 'Quelques minutes',
      deliveryMethods: ['CASH', 'WALLET', 'BANK'],
      badge: 'Rapide & Gratuit',
      badgeColor: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
      affiliateUrl: 'https://www.taptapsend.com',
      trustScore: 'Très Élevé',
    },
    {
      id: 'sendwave',
      name: 'Sendwave',
      logoBg: 'bg-yellow-500',
      logoText: 'SW',
      baseRate: Number((officialRate * 1.001).toFixed(4)),
      promoRate: Number((officialRate * 1.006).toFixed(4)),
      fee: 0,
      minFeeAmount: 0,
      standardFee: 0,
      speedDetail: 'Moins de 5 min',
      deliveryMethods: ['CASH', 'WALLET'],
      badge: 'Zéro Frais Toujours',
      badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      affiliateUrl: 'https://www.sendwave.com',
      trustScore: 'Très Élevé',
    },
    {
      id: 'wise',
      name: 'Wise',
      logoBg: 'bg-lime-500',
      logoText: 'W',
      baseRate: Number(wiseRate.toFixed(4)),
      promoRate: Number(wiseRate.toFixed(4)),
      fee: 4.25,
      minFeeAmount: 0,
      standardFee: 4.25,
      speedDetail: 'Arrivée demain',
      deliveryMethods: ['BANK'],
      badge: 'Taux Réel Interbancaire',
      badgeColor: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
      affiliateUrl: 'https://wise.com',
      trustScore: 'Excellente',
    },
    {
      id: 'westernunion',
      name: 'Western Union',
      logoBg: 'bg-black border border-yellow-400',
      logoText: 'WU',
      baseRate: Number((officialRate * 0.994).toFixed(4)),
      promoRate: Number((officialRate * 1.002).toFixed(4)),
      fee: 2.90,
      minFeeAmount: 500,
      standardFee: 3.90,
      speedDetail: 'Immédiat ou 1-2j',
      deliveryMethods: ['BANK', 'CASH'],
      badge: 'Réseau Agences',
      badgeColor: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      affiliateUrl: 'https://www.westernunion.com',
      trustScore: 'Maximale',
    },
    {
      id: 'moneygram',
      name: 'MoneyGram',
      logoBg: 'bg-red-600',
      logoText: 'MG',
      baseRate: Number((officialRate * 0.992).toFixed(4)),
      promoRate: Number((officialRate * 0.998).toFixed(4)),
      fee: 1.99,
      minFeeAmount: 0,
      standardFee: 2.99,
      speedDetail: 'En quelques minutes',
      deliveryMethods: ['CASH', 'BANK'],
      badge: 'Retrait Espèces',
      badgeColor: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
      affiliateUrl: 'https://www.moneygram.com',
      trustScore: 'Élevé',
    }
  ];

  return res.status(200).json({
    success: true,
    updatedAt: new Date().toISOString(),
    marketRate: Number(officialRate.toFixed(4)),
    providers
  });
}
