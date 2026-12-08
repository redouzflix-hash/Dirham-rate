import React, { useState, useMemo, useEffect } from 'react';

const Icons = {
  TrendingUp: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  TrendingDown: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6" />
    </svg>
  ),
  RefreshCw: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
  Bell: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  ),
  Filter: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
  ),
  Building2: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h4m-4 0V11m0 10V11m0 0h4M7 7h.01M7 11h.01M7 15h.01M17 7h.01M17 11h.01M17 15h.01" />
    </svg>
  ),
  Banknote: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  Smartphone: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  ),
  Sparkles: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  Award: () => (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  ExternalLink: () => (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  ),
  ChevronRight: () => (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  ),
  Clock: () => (
    <svg className="h-3.5 w-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  ShieldCheck: () => (
    <svg className="h-3.5 w-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  CheckCircle2: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  X: () => (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
};

// Map des styles visuels par identifiant de prestataire
const PROVIDER_STYLES = {
  remitly: {
    bg: 'bg-blue-600',
    badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
  },
  taptapsend: {
    bg: 'bg-emerald-600',
    badge: 'bg-teal-500/20 text-teal-400 border-teal-500/30'
  },
  sendwave: {
    bg: 'bg-amber-500',
    badge: 'bg-amber-500/20 text-amber-400 border-amber-500/30'
  },
  wise: {
    bg: 'bg-lime-500',
    badge: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
  },
  westernunion: {
    bg: 'bg-black border border-amber-400',
    badge: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
  },
  moneygram: {
    bg: 'bg-red-600',
    badge: 'bg-rose-500/20 text-rose-400 border-rose-500/30'
  }
};

export default function App() {
  const [amount, setAmount] = useState(500);
  const [receiveMethod, setReceiveMethod] = useState('BANK');
    const [timeframe, setTimeframe] = useState('1M');
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [alertTarget, setAlertTarget] = useState(10.95);
  const [alertSuccess, setAlertSuccess] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('Chargement...');

  const [marketRate, setMarketRate] = useState(null);
  const [providersData, setProvidersData] = useState([]);
  const [manualQuote, setManualQuote] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('dirham-rate-westernunion-quote') || 'null');
    } catch {
      return null;
    }
  });
  const [manualRate, setManualRate] = useState('');
  const [manualFee, setManualFee] = useState('');
  const [manualReceived, setManualReceived] = useState('');
  const [manualQuoteError, setManualQuoteError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (manualQuote) {
      localStorage.setItem('dirham-rate-westernunion-quote', JSON.stringify(manualQuote));
    } else {
      localStorage.removeItem('dirham-rate-westernunion-quote');
    }
  }, [manualQuote]);

  const saveManualQuote = (event) => {
    event.preventDefault();
    const rate = Number(manualRate);
    const fee = Number(manualFee);
    const received = Number(manualReceived);
    if (!Number.isFinite(rate) || rate <= 0 || !Number.isFinite(fee) || fee < 0 ||
        !Number.isFinite(received) || received <= 0 || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      setManualQuoteError('Vérifie le taux, les frais et le montant reçu.');
      return;
    }
    setManualQuote({
      quotedAmount: Number(amount),
      exchangeRate: rate,
      transferFee: fee,
      receiveAmount: received,
      totalCost: Number(amount) + fee,
      capturedAt: new Date().toISOString(),
      paymentMethod: 'BANK',
      deliveryMethod: 'BANK',
    });
    setManualQuoteError('');
  };

  const fetchLiveRates = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch('/api/rates?amount=' + encodeURIComponent(amount));
      const data = await res.json();
      if (data.success) {
        setMarketRate(data.marketRate ?? null);
        setProvidersData(data.providers);
        setLastUpdated('Actualisé à ' + new Date(data.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      }
    } catch (err) {
      console.error("Erreur de chargement API:", err);
      setLastUpdated("Mode indicatif");
    } finally {
      setIsRefreshing(false);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchLiveRates(), 450);
    return () => clearTimeout(timer);
  }, [amount]);


  const calculatedProviders = useMemo(() => {
    return providersData
      .map(provider => {
        const style = PROVIDER_STYLES[provider.id] || {
          bg: 'bg-emerald-600',
          badge: 'bg-gray-500/20 text-gray-300 border-gray-500/30'
        };
        if (provider.id === 'westernunion' && manualQuote) {
          if (Number(manualQuote.quotedAmount) === Number(amount)) {
            return {
              ...provider,
              ...{
                status: 'manual_quote',
                exchangeRate: manualQuote.exchangeRate,
                transferFee: manualQuote.transferFee,
                receiveAmount: manualQuote.receiveAmount,
                totalCost: manualQuote.totalCost,
                quoteCapturedAt: manualQuote.capturedAt,
                quoteOrigin: 'manual_public_estimator'
              },
              logoBg: style.bg,
              badgeColor: style.badge,
              activeRate: manualQuote.exchangeRate,
              actualFee: manualQuote.transferFee,
              totalReceived: manualQuote.receiveAmount,
              totalCost: manualQuote.totalCost
            };
          }
          return {
            ...provider,
            logoBg: style.bg,
            badgeColor: style.badge,
            unavailable: true,
            staleManualQuote: manualQuote
          };
        }
        if (provider.status !== 'live') {
          return { ...provider, logoBg: style.bg, badgeColor: style.badge, unavailable: true };
        }
        return {
          ...provider,
          logoBg: style.bg,
          badgeColor: style.badge,
          activeRate: provider.exchangeRate,
          actualFee: provider.transferFee,
          totalReceived: provider.receiveAmount,
          totalCost: provider.totalCost
        };
      })
      .filter(provider => receiveMethod === 'ALL' || provider.deliveryMethods?.includes(receiveMethod))
      .sort((a, b) => {
        const aAvailable = a.status === 'live' || a.status === 'manual_quote';
        const bAvailable = b.status === 'live' || b.status === 'manual_quote';
        if (!aAvailable && bAvailable) return 1;
        if (aAvailable && !bAvailable) return -1;
        return (b.totalReceived || 0) - (a.totalReceived || 0);
      });
  }, [receiveMethod, providersData, manualQuote, amount]);

  const bestOffer = calculatedProviders.find(provider => provider.status === 'live' || provider.status === 'manual_quote');

  const handleSaveAlert = (e) => {
    e.preventDefault();
    setAlertSuccess(true);
    setTimeout(() => {
      setAlertSuccess(false);
      setShowAlertModal(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-gray-100 font-sans pb-12">
      <header className="sticky top-0 z-40 bg-[#0B0F17]/90 backdrop-blur-md border-b border-gray-800/80 px-4 py-3.5">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-gray-950 font-bold shadow-lg shadow-emerald-500/20">
              <Icons.TrendingUp />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-none">DirhamRate</h1>
              <p className="text-[10px] text-gray-400 font-medium tracking-wide uppercase mt-0.5">EUR ➔ MAD Comparator</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowAlertModal(true)}
              className="relative p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white"
            >
              <Icons.Bell />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </button>
            <button 
              onClick={fetchLiveRates}
              className={`p-2 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`}
            >
              <Icons.RefreshCw />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 pt-4 space-y-4">
        {/* Ticker Taux Officiel */}
        <section className="bg-gradient-to-br from-gray-900 via-gray-900/90 to-slate-900 rounded-2xl p-4 border border-gray-800 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
            <span className="flex items-center space-x-1.5 font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Taux de référence EUR/MAD</span>
            </span>
            <span className="text-[11px] text-gray-500">{lastUpdated}</span>
          </div>

          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-extrabold tracking-tight text-white">{marketRate ? `1 € = ${marketRate.toFixed(4)}` : "Cours indisponible"}</span>
              <span className="text-xs font-semibold text-gray-400">MAD</span>
            </div>

          </div>
        </section>

        {/* Simulateur */}
        <section className="bg-gray-900/90 rounded-2xl p-4 border border-gray-800 shadow-lg space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1.5">
              Montant à envoyer (€)
            </label>
            <div className="relative shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400 font-bold">
                €
              </div>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-9 pr-24 py-3 bg-gray-950 border border-gray-800 rounded-xl text-lg font-bold text-white focus:outline-none focus:border-emerald-500"
                placeholder="Montant"
                min="10"
              />
              <div className="absolute inset-y-0 right-1.5 flex items-center space-x-1">
                {[100, 500, 1000].map((quickAmt) => (
                  <button
                    key={quickAmt}
                    onClick={() => setAmount(quickAmt)}
                    className={`px-2 py-1 text-xs rounded-lg font-semibold ${
                      Number(amount) === quickAmt
                        ? 'bg-emerald-500 text-gray-950'
                        : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    {quickAmt}€
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <span className="block text-[11px] font-medium text-gray-400 mb-2">Mode de réception</span>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'ALL', label: 'Tous', icon: Icons.Filter },
                { id: 'BANK', label: 'Banque', icon: Icons.Building2 },
                { id: 'CASH', label: 'Cash', icon: Icons.Banknote },
                { id: 'WALLET', label: 'Wallet', icon: Icons.Smartphone }
              ].map((method) => {
                const IconComponent = method.icon;
                const isActive = receiveMethod === method.id;
                return (
                  <button
                    key={method.id}
                    onClick={() => setReceiveMethod(method.id)}
                    className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl border text-xs font-medium ${
                      isActive
                        ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400'
                        : 'bg-gray-950/40 border-gray-800/80 text-gray-400'
                    }`}
                  >
                    <IconComponent />
                    <span className="text-[11px] mt-1">{method.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Meilleure offre */}
        {bestOffer && (
          <div className="bg-gradient-to-r from-emerald-950/40 via-emerald-900/20 to-gray-900 rounded-2xl p-4 border border-emerald-500/30 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-emerald-400 uppercase">
                <Icons.Award />
                <span className="ml-1">N°1 Meilleur Choix</span>
              </span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${bestOffer.badgeColor}`}>
                {bestOffer.badge}
              </span>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center space-x-3">
                <div className={`h-11 w-11 rounded-xl ${bestOffer.logoBg} flex items-center justify-center text-white font-black text-lg shadow-md`}>
                  {bestOffer.logoText}
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">{bestOffer.name}</h3>
                  <p className="text-xs text-gray-400">1 € = <strong className="text-emerald-400">{bestOffer.activeRate.toFixed(4)} MAD</strong></p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-xs text-gray-400">Destinataire reçoit</p>
                <p className="text-xl font-black text-emerald-400">
                  {bestOffer.totalReceived.toLocaleString('fr-FR', { maximumFractionDigits: 2 })} <span className="text-xs">MAD</span>
                </p>
              </div>
            </div>

            <a
              href={bestOffer.affiliateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 w-full py-2.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-2"
            >
              <span>Voir le devis {bestOffer.name}</span>
              <Icons.ExternalLink />
            </a>
          </div>
        )}

        {/* Liste des prestataires */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-bold text-gray-200">
              Comparatif ({calculatedProviders.length})
            </h2>
            <span className="text-[11px] text-gray-400">Classé par MAD reçus</span>
          </div>

          {isLoading ? (
            <div className="p-8 text-center text-gray-400 text-xs font-semibold">
              <div className="animate-spin h-6 w-6 border-2 border-emerald-500 border-t-transparent rounded-full mx-auto mb-2"></div>
              Récupération des taux en direct...
            </div>
          ) : (
            calculatedProviders.map((provider, index) => (
              <div
                key={provider.id}
                className={`bg-gray-900/90 rounded-2xl p-4 border ${
                  index === 0 ? 'border-emerald-500/40' : 'border-gray-800/80'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`h-10 w-10 rounded-xl ${provider.logoBg} flex items-center justify-center text-white font-extrabold text-base shadow-sm`}>
                      {provider.logoText}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold text-white text-sm">{provider.name}</h3>
                        {provider.badge && (
                          <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold border ${provider.badgeColor}`}>
                            {provider.badge}
                          </span>
                        )}
                      </div>
                              {(provider.status === 'live' || provider.status === 'manual_quote') ? (
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          Taux: <span className="text-gray-200 font-semibold">{provider.activeRate.toFixed(4)}</span>
                          <span className="ml-2 text-gray-400">Frais: {provider.actualFee.toFixed(2)}€</span>
                        </p>
                      ) : (
                        <p className="text-[11px] text-amber-300 mt-0.5">{provider.reason || 'Devis réel indisponible'}</p>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 uppercase block">Net Reçu</span>
                    {(provider.status === 'live' || provider.status === 'manual_quote') ? (
                      <>
                        <span className="text-lg font-bold text-white">
                          {provider.totalReceived.toLocaleString('fr-FR', { maximumFractionDigits: 2 })}
                        </span>
                        <span className="text-xs text-gray-400 ml-1">MAD</span>
                      </>
                    ) : <span className="text-xs text-amber-300">Devis non disponible</span>}
                  </div>
                </div>

                {provider.id === 'westernunion' && (
                  <div className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/5 p-3 space-y-3">
                    <div>
                      <p className="text-xs font-bold text-white">Devis public Western Union</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-gray-400">
                        Ouvre l’estimateur, sélectionne Maroc, paiement par virement bancaire et réception sur compte bancaire.
                        Recopie ensuite le taux, les frais et le montant reçu.
                      </p>
                    </div>
                    <a
                      href={provider.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full rounded-lg bg-amber-400 px-3 py-2.5 text-center text-xs font-bold text-gray-950 flex items-center justify-center gap-2"
                    >
                      Ouvrir l’estimateur Western Union <Icons.ExternalLink />
                    </a>
                    {provider.staleManualQuote && (
                      <div className="text-[11px] text-amber-300">
                        <p>Un ancien devis existe pour {Number(provider.staleManualQuote.quotedAmount).toLocaleString('fr-FR')} €. Il n’est pas utilisé : le montant actuel est différent.</p>
                        <button type="button" onClick={() => setManualQuote(null)} className="mt-1 underline text-gray-200">Supprimer l’ancien devis</button>
                      </div>
                    )}
                    <form onSubmit={saveManualQuote} className="grid grid-cols-2 gap-2">
                      <label className="text-[10px] text-gray-400">
                        Taux (MAD pour 1 €)
                        <input type="number" inputMode="decimal" step="0.0001" min="0.0001" required value={manualRate} onChange={(e) => setManualRate(e.target.value)} placeholder="Ex. 10.9500" className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-950 px-2.5 py-2 text-sm text-white outline-none focus:border-amber-400" />
                      </label>
                      <label className="text-[10px] text-gray-400">
                        Frais (€)
                        <input type="number" inputMode="decimal" step="0.01" min="0" required value={manualFee} onChange={(e) => setManualFee(e.target.value)} placeholder="Ex. 1.99" className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-950 px-2.5 py-2 text-sm text-white outline-none focus:border-amber-400" />
                      </label>
                      <label className="col-span-2 text-[10px] text-gray-400">
                        Montant reçu (MAD)
                        <input type="number" inputMode="decimal" step="0.01" min="0.01" required value={manualReceived} onChange={(e) => setManualReceived(e.target.value)} placeholder="Montant affiché par Western Union" className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-950 px-2.5 py-2 text-sm text-white outline-none focus:border-amber-400" />
                      </label>
                      {manualQuoteError && <p className="col-span-2 text-[11px] text-rose-400">{manualQuoteError}</p>}
                      <button type="submit" className="col-span-2 rounded-lg bg-emerald-500 px-3 py-2.5 text-xs font-bold text-gray-950 hover:bg-emerald-400">
                        Enregistrer ce devis pour {Number(amount).toLocaleString('fr-FR')} €
                      </button>
                    </form>
                    {provider.status === 'manual_quote' && (
                      <div className="rounded-lg bg-emerald-500/10 p-2 text-[11px] text-emerald-300 space-y-1">
                        <p className="font-bold">Devis public saisi manuellement · {new Date(provider.quoteCapturedAt).toLocaleString('fr-FR')}</p>
                        <p>Total débité estimé : {(Number(amount) + provider.actualFee).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} € (envoi + frais).</p>
                        <p>Ce devis est utilisé dans le classement, mais n’a pas été vérifié automatiquement.</p>
                        <button type="button" onClick={() => setManualQuote(null)} className="pt-1 font-semibold underline text-gray-200">Supprimer ce devis</button>
                      </div>
                    )}
                    <p className="text-[10px] text-gray-500">Le devis est un instantané à l’heure de saisie. Vérifie toujours le total sur Western Union avant de confirmer le transfert.</p>
                  </div>
                )}
                <div className="mt-3.5 pt-3 border-t border-gray-800/60 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-3 text-gray-400 text-[11px]">
                    <span className="flex items-center space-x-1.5">
                      <Icons.Clock />
                      <span>{provider.status === "live" ? "Devis vérifié" : provider.status === "manual_quote" ? "Saisie manuelle" : provider.status === "manual_quote_required" ? "Devis à consulter" : "Source à intégrer"}</span>
                    </span>
                    <span className="flex items-center space-x-1.5">
                      <Icons.ShieldCheck />
                      <span>{provider.status === "live" ? "Source opérateur" : provider.status === "manual_quote" ? "Estimateur public" : "Non vérifié"}</span>
                    </span>
                  </div>

                  <a
                    href={provider.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
                  >
                    <span>Voir</span>
                    <Icons.ChevronRight />
                  </a>
                </div>
              </div>
            ))
          )}
        </section>

        {/* Graphique d'historique SVG */}
        <section className="bg-gray-900/90 rounded-2xl p-4 border border-gray-800 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-gray-200">Tendance EUR/MAD</h3>
              <p className="text-[10px] text-gray-400">30 derniers jours</p>
            </div>
            <div className="flex bg-gray-950 p-1 rounded-lg border border-gray-800">
              {['7D', '1M', '1Y'].map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                    timeframe === tf ? 'bg-emerald-500 text-gray-950' : 'text-gray-400'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <div className="h-24 w-full pt-2">
            <svg className="w-full h-full" viewBox="0 0 300 80">
              <path
                d="M 0 60 Q 50 40, 100 50 T 200 30 T 300 15 L 300 80 L 0 80 Z"
                fill="#10B981"
                fillOpacity="0.15"
              />
              <path
                d="M 0 60 Q 50 40, 100 50 T 200 30 T 300 15"
                fill="none"
                stroke="#10B981"
                strokeWidth="2.5"
              />
              <circle cx="300" cy="15" r="4" fill="#10B981" />
            </svg>
          </div>
        </section>
      </main>

      {/* Modal d'Alerte */}
      {showAlertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl max-w-xs w-full p-5 shadow-2xl relative">
            <button 
              onClick={() => setShowAlertModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <Icons.X />
            </button>

            <div className="flex items-center space-x-2 text-emerald-400 mb-3">
              <Icons.Bell />
              <h3 className="font-bold text-white text-base ml-2">Alerte Taux</h3>
            </div>

            <form onSubmit={handleSaveAlert} className="space-y-3">
              <div>
                <label className="block text-[11px] text-gray-400 mb-1">Me prévenir quand 1 € =</label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.01"
                    value={alertTarget}
                    onChange={(e) => setAlertTarget(e.target.value)}
                    className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-sm font-bold text-white focus:outline-none"
                  />
                  <span className="absolute right-3 top-2 text-xs text-gray-400 font-bold">MAD</span>
                </div>
              </div>

              {alertSuccess ? (
                <div className="p-2 bg-emerald-500/20 text-emerald-400 text-xs font-semibold rounded-xl text-center flex items-center justify-center">
                  <Icons.CheckCircle2 />
                  <span className="ml-1.5">Alerte enregistrée !</span>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold text-xs rounded-xl"
                >
                  Valider
                </button>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
