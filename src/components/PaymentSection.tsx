import React from 'react';
import { PAYMENT_MODALITIES, PAYMENT_MODALITIES_RESTE } from '../data/formOptions';

interface PaymentSectionProps {
  modalitePaiement: string;
  modalitePaiementReste: string;
  typePaiement?: string;
  forfaitPaiement?: string;
  totalPanier?: number;
  totalCommande?: number;
  nomPersonneVirement: string;
  matriculeFiscal: string;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}

export const PaymentSection: React.FC<PaymentSectionProps> = ({
  modalitePaiement,
  modalitePaiementReste,
  typePaiement = 'Comptant',
  forfaitPaiement,
  totalPanier = 0,
  totalCommande = 0,
  nomPersonneVirement,
  matriculeFiscal,
  onChange,
  errors,
}) => {
  // Calculs pour les facilités de paiement (Au détail)
  const baseTotal = totalCommande > 0 ? totalCommande : totalPanier;
  const montantAvance = parseFloat((baseTotal * 0.4).toFixed(2));
  const montantReste = parseFloat((baseTotal * 0.6).toFixed(2));

  // Règle 1: Commande entre 1000 dt et 3000 dt -> Paiement sur 3 fois (Avance 40% + reste sur 2 fois)
  // Règle 2: Commande plus de 3000 dt -> Choix du forfait : Paiement sur 3 fois ou Paiement sur 4 fois
  const isEligibleDetail = totalPanier >= 1000;
  const isPlusDe3000 = totalPanier > 3000;

  const effectiveForfait: '3_fois' | '4_fois' = isPlusDe3000
    ? (forfaitPaiement === '3_fois' ? '3_fois' : '4_fois')
    : '3_fois';

  const nbTranchesReste = effectiveForfait === '3_fois' ? 2 : 3;
  const montantParTrancheReste = parseFloat((montantReste / nbTranchesReste).toFixed(2));

  const [ribCopied, setRibCopied] = React.useState(false);

  const handleCopyRib = () => {
    const rib = '0460 5033 0081 7442 4512';
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(rib).then(() => {
        setRibCopied(true);
        setTimeout(() => setRibCopied(false), 2000);
      }).catch(() => {
        setRibCopied(true);
        setTimeout(() => setRibCopied(false), 2000);
      });
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = rib;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setRibCopied(true);
        setTimeout(() => setRibCopied(false), 2000);
      } catch (e) {
        console.error(e);
      }
      document.body.removeChild(textArea);
    }
  };

  // Si le total du panier est < 1000 DT, Au détail est désactivé -> forcer Au comptant
  React.useEffect(() => {
    if (totalPanier < 1000 && typePaiement !== 'Comptant') {
      onChange('type_paiement', 'Comptant');
    }
  }, [totalPanier, typePaiement, onChange]);

  // Gestion automatique du mode de paiement de reste selon le montant et le type de paiement (Comptant vs Détail)
  React.useEffect(() => {
    if (totalPanier < 1000) {
      if (modalitePaiementReste !== 'Espèce') {
        onChange('modalite_paiement_reste', 'Espèce');
      }
    } else if (typePaiement === 'Détail') {
      // Au détail (Facilité) : Espèce ne doit pas apparaître -> Bascule sur Chèque ou Traite
      if (modalitePaiementReste === 'Espèce') {
        onChange('modalite_paiement_reste', 'Chèque');
      }
    } else if (typePaiement === 'Comptant') {
      // Au comptant : Traite ne doit pas apparaître -> Bascule sur Espèce
      if (modalitePaiementReste === 'Traite') {
        onChange('modalite_paiement_reste', 'Espèce');
      }
    }
  }, [totalPanier, typePaiement, modalitePaiementReste, onChange]);

  const availableModalitiesReste = React.useMemo(() => {
    if (totalPanier < 1000) {
      return PAYMENT_MODALITIES_RESTE.filter((opt) => opt.value === 'Espèce');
    }
    if (typePaiement === 'Détail') {
      // Au détail (Facilité) : Espèce ne doit pas apparaître (uniquement Chèque et Traite)
      return PAYMENT_MODALITIES_RESTE.filter((opt) => opt.value !== 'Espèce');
    }
    // Au comptant : Traite ne doit pas apparaître (uniquement Espèce et Chèque)
    return PAYMENT_MODALITIES_RESTE.filter((opt) => opt.value !== 'Traite');
  }, [totalPanier, typePaiement]);

  return (
    <section className="space-y-6 pt-8 border-t border-slate-100">
      <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg font-bold text-sm text-amber-900 border border-amber-200/80" style={{ backgroundColor: '#FCE3B6' }}>
          4
        </span>
        <h2 className="text-xl font-bold text-slate-800">
          💳 Paiement & Facturation
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {/* Modalité de paiement d'avance (dans un conteneur avec padding dédié) */}
        <div className="sm:col-span-2 p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200/90 space-y-4 shadow-2xs">
          {/* En-tête du bloc de paiement d'avance */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2.5 border-b border-slate-200">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="text-lg">💰</span> Modalité de paiement d'avance
            </h3>
            <span className="text-xs sm:text-sm font-semibold text-indigo-900/80 font-arabic" dir="rtl">
              (تسبقة لتأكيد الطلب 40%)
            </span>
          </div>

          {/* Mode de paiement d'avance */}
          <div data-error={Boolean(errors.modalite_paiement) ? 'true' : undefined} className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">
              Mode de paiement d'avance <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PAYMENT_MODALITIES.map((opt) => (
                <button
                  key={`avance-${opt.value}`}
                  type="button"
                  onClick={() => {
                    onChange('modalite_paiement', opt.value);
                    if (opt.value !== 'Virement') {
                      onChange('nom_personne_virement', '');
                    }
                  }}
                  className={`flex items-center gap-2.5 p-3 sm:p-3.5 rounded-xl border text-sm font-medium text-left transition-all ${modalitePaiement === opt.value
                    ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 ring-2 ring-indigo-500/20 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                >
                  <input
                    type="radio"
                    name="modalite_paiement_avance"
                    checked={modalitePaiement === opt.value}
                    onChange={() => onChange('modalite_paiement', opt.value)}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 shrink-0"
                    readOnly
                  />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>

            {modalitePaiement === 'Virement' && (
              <div className="mt-3 p-3.5 sm:p-4 rounded-xl border border-indigo-200 bg-gradient-to-r from-indigo-50/90 to-blue-50/60 text-slate-800 text-xs sm:text-sm shadow-xs animate-fade-in flex items-start gap-3">
                <span className="text-xl shrink-0 mt-0.5">🏦</span>
                <div className="space-y-1.5 flex-1">
                  <div className="font-bold text-indigo-950 text-sm">
                    Coordonnées pour le virement bancaire :
                  </div>
                  <div className="flex flex-wrap items-baseline gap-x-2 text-slate-700">
                    <span className="font-semibold text-slate-800">Banque :</span>
                    <span className="font-bold text-slate-900">Attijari</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <span className="font-semibold text-slate-800">RIB :</span>
                    <span className="font-mono font-bold tracking-wider text-indigo-900 bg-white px-2.5 py-1 rounded-lg border border-indigo-200/80 shadow-2xs select-all text-xs sm:text-sm">
                      0460 5033 0081 7442 4512
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyRib}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white shadow-2xs transition-all cursor-pointer"
                      title="Copier le RIB"
                    >
                      {ribCopied ? (
                        <>
                          <span>✓</span> Copié !
                        </>
                      ) : (
                        <>
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Copier
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {errors.modalite_paiement && (
              <p className="mt-1.5 text-xs text-rose-500 font-medium">
                {errors.modalite_paiement}
              </p>
            )}
          </div>

          {/* Nom pour le virement (affiché uniquement si virement sélectionné) */}
          {modalitePaiement === 'Virement' && (
            <div data-error={Boolean(errors.nom_personne_virement) ? 'true' : undefined} className="space-y-1.5 pt-1 animate-fade-in">
              <label className="block text-sm font-semibold text-slate-700">
                Nom de la personne effectuant le virement <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="nom_personne_virement"
                value={nomPersonneVirement}
                onChange={(e) => onChange('nom_personne_virement', e.target.value)}
                placeholder="Prénom et nom tels qu'ils apparaissent sur le reçu"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 ${errors.nom_personne_virement
                  ? 'border-rose-400 ring-2 ring-rose-100'
                  : 'border-slate-200'
                  }`}
              />
              {errors.nom_personne_virement && (
                <p className="mt-1 text-xs text-rose-500 font-medium">
                  {errors.nom_personne_virement}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Modalité de paiement de reste (dans un conteneur avec padding dédié) */}
        <div className="sm:col-span-2 p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200/90 space-y-4 shadow-2xs">
          {/* En-tête du bloc de paiement de reste */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2.5 border-b border-slate-200">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="text-lg">🧾</span> Modalité de paiement de reste
            </h3>
            <span className="text-xs sm:text-sm font-semibold text-indigo-900/80 font-arabic" dir="rtl">
              (يمكنك الدفع نقدًا أو بالتقسيط.)
            </span>
          </div>

          {/* Au comptant ou au détail ? (toujours affiché, désactivé selon les règles si < 1000 DT) */}
          <div className="space-y-2.5">
            <label className="block text-sm font-semibold text-slate-700">
              Au comptant ou au détail ? <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Option Au comptant */}
              <button
                type="button"
                onClick={() => onChange('type_paiement', 'Comptant')}
                className={`flex items-center gap-3 p-3.5 rounded-xl border text-sm font-medium text-left transition-all cursor-pointer ${typePaiement === 'Comptant'
                  ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 ring-2 ring-indigo-500/20 shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
              >
                <input
                  type="radio"
                  name="type_paiement_choice"
                  checked={typePaiement === 'Comptant'}
                  onChange={() => onChange('type_paiement', 'Comptant')}
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 shrink-0"
                  readOnly
                />
                <div>
                  <div className="font-semibold text-slate-800">Au comptant</div>
                  <div className="text-xs text-slate-500">Paiement standard (avance + reste à la livraison)</div>
                </div>
              </button>

              {/* Option Au détail (Facilité) — toujours visible mais désactivée si totalPanier < 1000 DT */}
              <button
                type="button"
                disabled={!isEligibleDetail}
                onClick={() => {
                  if (isEligibleDetail) {
                    onChange('type_paiement', 'Détail');
                  }
                }}
                className={`flex items-center gap-3 p-3.5 rounded-xl border text-sm font-medium text-left transition-all ${!isEligibleDetail
                    ? 'border-slate-200 bg-slate-100/80 text-slate-400 opacity-60 cursor-not-allowed'
                    : typePaiement === 'Détail'
                      ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 ring-2 ring-indigo-500/20 shadow-sm cursor-pointer'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer'
                  }`}
                title={!isEligibleDetail ? 'Paiement au détail disponible à partir de 1 000 DT de commande' : undefined}
              >
                <input
                  type="radio"
                  name="type_paiement_choice"
                  checked={typePaiement === 'Détail'}
                  disabled={!isEligibleDetail}
                  onChange={() => {
                    if (isEligibleDetail) {
                      onChange('type_paiement', 'Détail');
                    }
                  }}
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 shrink-0 disabled:opacity-50"
                  readOnly
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className={`font-semibold ${!isEligibleDetail ? 'text-slate-500' : 'text-slate-800'}`}>
                      Au détail (Facilité)
                    </span>
                    {!isEligibleDetail && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 shrink-0">
                        Dès 1 000 DT
                      </span>
                    )}
                  </div>
                  <div className={`text-xs ${!isEligibleDetail ? 'text-slate-400' : 'text-indigo-600 font-medium'}`}>
                    {!isEligibleDetail
                      ? 'Réservé aux commandes de 1 000 DT et plus'
                      : isPlusDe3000
                        ? 'Paiement sur 3 ou 4 fois'
                        : 'Paiement sur 3 fois'}
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Règles affichées lorsque l'utilisateur choisit Détail */}
          {typePaiement === 'Détail' && isEligibleDetail && (
            <div className="p-4 rounded-xl border border-indigo-200/90 bg-gradient-to-br from-indigo-50/80 via-blue-50/40 to-white text-slate-800 shadow-xs animate-fade-in space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-100/80 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-600 text-white text-xs font-bold shadow-xs">
                    {effectiveForfait === '3_fois' ? '3x' : '4x'}
                  </span>
                  <span className="font-bold text-sm text-indigo-950">
                    {isPlusDe3000
                      ? 'Commande de plus de 3 000 DT — Choisissez votre forfait :'
                      : 'Commande entre 1 000 DT et 3 000 DT : Paiement sur 3 fois'}
                  </span>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                  Facilité de paiement
                </span>
              </div>

              {/* Choix du forfait : Paiement 3 fois ou Paiement 4 fois */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Forfait de paiement :
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* Forfait 3 fois */}
                  <button
                    type="button"
                    onClick={() => onChange('forfait_paiement', '3_fois')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${effectiveForfait === '3_fois'
                      ? 'border-indigo-600 bg-white ring-2 ring-indigo-500/20 shadow-sm text-indigo-950'
                      : 'border-slate-200 bg-white/70 hover:bg-white text-slate-600'
                      }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="forfait_paiement_choice"
                        checked={effectiveForfait === '3_fois'}
                        onChange={() => onChange('forfait_paiement', '3_fois')}
                        className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 shrink-0"
                        readOnly
                      />
                      <div className="font-bold text-sm">Paiement sur 3 fois</div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 pl-6">
                      Avance 40 % à la confirmation et le reste sur deux fois
                    </p>
                  </button>

                  {/* Forfait 4 fois */}
                  {isPlusDe3000 ? (
                    <button
                      type="button"
                      onClick={() => onChange('forfait_paiement', '4_fois')}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${effectiveForfait === '4_fois'
                        ? 'border-indigo-600 bg-white ring-2 ring-indigo-500/20 shadow-sm text-indigo-950'
                        : 'border-slate-200 bg-white/70 hover:bg-white text-slate-600'
                        }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="forfait_paiement_choice"
                          checked={effectiveForfait === '4_fois'}
                          onChange={() => onChange('forfait_paiement', '4_fois')}
                          className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 shrink-0"
                          readOnly
                        />
                        <div className="font-bold text-sm">Paiement sur 4 fois</div>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 pl-6">
                        Avance 40 % à la confirmation et le reste sur trois fois
                      </p>
                    </button>
                  ) : (
                    <div
                      className="p-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 opacity-60 text-left cursor-not-allowed"
                      title="Paiement sur 4 fois réservé aux commandes de plus de 3 000 DT"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-semibold text-sm text-slate-500">Paiement sur 4 fois</span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-600">
                          Dès 3 000 DT
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        Réservé aux commandes de plus de 3 000 DT
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-xs text-slate-600 pt-1">
                {effectiveForfait === '3_fois'
                  ? 'Échéancier : Avance de 40 % à la confirmation et le reste sur deux fois :'
                  : 'Échéancier : Avance de 40 % à la confirmation et le reste sur trois fois :'}
              </p>

              {/* Échéancier clair des tranches */}
              <div className={`grid grid-cols-1 ${effectiveForfait === '3_fois' ? 'sm:grid-cols-3' : 'sm:grid-cols-4'} gap-2.5`}>
                {/* Tranche 1 : Avance */}
                <div className="p-3 rounded-xl bg-white border border-indigo-100/90 shadow-2xs">
                  <div className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
                    1ère tranche (Avance 40%)
                  </div>
                  <div className="text-base font-extrabold text-slate-900 mt-0.5">
                    {montantAvance.toFixed(2)} DT
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    À la confirmation
                  </div>
                </div>

                {/* Tranches restantes sur 2 fois */}
                {effectiveForfait === '3_fois' ? (
                  <>
                    <div className="p-3 rounded-xl bg-white border border-indigo-100/90 shadow-2xs">
                      <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                        2ème tranche
                      </div>
                      <div className="text-base font-extrabold text-slate-900 mt-0.5">
                        {montantParTrancheReste.toFixed(2)} DT
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        1ère échéance du reste
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-indigo-100/90 shadow-2xs">
                      <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                        3ème tranche
                      </div>
                      <div className="text-base font-extrabold text-slate-900 mt-0.5">
                        {montantParTrancheReste.toFixed(2)} DT
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        2ème échéance du reste
                      </div>
                    </div>
                  </>
                ) : (
                  /* Tranches restantes sur 3 fois */
                  <>
                    <div className="p-3 rounded-xl bg-white border border-indigo-100/90 shadow-2xs">
                      <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                        2ème tranche
                      </div>
                      <div className="text-base font-extrabold text-slate-900 mt-0.5">
                        {montantParTrancheReste.toFixed(2)} DT
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        1ère échéance du reste
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-indigo-100/90 shadow-2xs">
                      <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                        3ème tranche
                      </div>
                      <div className="text-base font-extrabold text-slate-900 mt-0.5">
                        {montantParTrancheReste.toFixed(2)} DT
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        2ème échéance du reste
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-indigo-100/90 shadow-2xs">
                      <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                        4ème tranche
                      </div>
                      <div className="text-base font-extrabold text-slate-900 mt-0.5">
                        {montantParTrancheReste.toFixed(2)} DT
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        3ème échéance du reste
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Mode de paiement de reste */}
          <div className="space-y-2 pt-1" data-error={Boolean(errors.modalite_paiement_reste) ? 'true' : undefined}>
            <label className="block text-sm font-semibold text-slate-700">
              Mode de paiement de reste{' '}
              {typePaiement === 'Détail' && (
                <span className="text-xs font-normal text-indigo-600">
                  ({effectiveForfait === '3_fois' ? 'sur 2 fois' : 'sur 3 fois'})
                </span>
              )}{' '}
              <span className="text-rose-500">*</span>
              {totalPanier < 1000 && (
                <span className="ml-1 text-xs font-normal text-slate-500">
                  (Uniquement en espèces pour commande &lt; 1 000 DT)
                </span>
              )}
            </label>
            <div className={`grid ${availableModalitiesReste.length === 1 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2'} gap-2.5 sm:gap-3`}>
              {availableModalitiesReste.map((opt) => (
                <button
                  key={`reste-${opt.value}`}
                  type="button"
                  onClick={() => onChange('modalite_paiement_reste', opt.value)}
                  className={`flex items-center gap-2.5 p-3 sm:p-3.5 rounded-xl border text-sm font-medium text-left transition-all ${modalitePaiementReste === opt.value
                    ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 ring-2 ring-indigo-500/20 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                >
                  <input
                    type="radio"
                    name="modalite_paiement_reste"
                    checked={modalitePaiementReste === opt.value}
                    onChange={() => onChange('modalite_paiement_reste', opt.value)}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 shrink-0"
                    readOnly
                  />
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>

            {modalitePaiementReste === 'Traite' && (
              <div
                className="mt-3 p-3.5 rounded-xl border border-amber-300 text-amber-950 text-xs sm:text-sm font-medium shadow-sm animate-fade-in flex items-start gap-2.5"
                style={{ backgroundColor: 'rgba(252, 227, 182, 0.45)' }}
              >
                <span className="text-base shrink-0">⚠️</span>
                <p className="leading-relaxed">
                  يرجى العلم أن الكمبيالة يجب أن تكون بنكية ومُعرّفًا بالإمضاء عليها لدى البلدية، كما يُرجى تعميرها قبل يوم التوصيل لتسهيل عملية التسليم.
                </p>
              </div>
            )}

            {errors.modalite_paiement_reste && (
              <p className="mt-1.5 text-xs text-rose-500 font-medium">
                {errors.modalite_paiement_reste}
              </p>
            )}
          </div>
        </div>

        {/* Matricule fiscal */}
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Matricule fiscal{' '}
            <span className="text-xs text-slate-400 font-normal">(Pour la facture — Facultatif)</span>
          </label>
          <input
            type="text"
            name="matricule_fiscal"
            value={matriculeFiscal}
            onChange={(e) => onChange('matricule_fiscal', e.target.value)}
            placeholder="Ex. 1234567/A/M/000"
            className="w-full sm:w-2/3 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          />
          <p className="mt-1 text-xs text-slate-400">
            Remplir uniquement si vous avez besoin d'une facture d'entreprise
          </p>
        </div>
      </div>
    </section>
  );
};
