import React from 'react';

interface ConfirmationSectionProps {
  confirmationCoordonnees: boolean;
  confirmationCommande: boolean;
  onChange: (field: string, value: boolean) => void;
  errors: Record<string, string>;
}

export const ConfirmationSection: React.FC<ConfirmationSectionProps> = ({
  confirmationCoordonnees,
  confirmationCommande,
  onChange,
  errors,
}) => {
  return (
    <section className="space-y-4 pt-8 border-t border-slate-100">
      <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-green-50 text-green-600 font-bold text-sm">
          5
        </span>
        <h2 className="text-xl font-bold text-slate-800">
          ✅ Confirmation
        </h2>
      </div>

      <div className="space-y-3">
        {/* Confirmation coordonnées */}
        <label
          data-error={Boolean(errors.confirmation_coordonnees) ? 'true' : undefined}
          className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
            confirmationCoordonnees
              ? 'border-emerald-400 bg-emerald-50/60'
              : errors.confirmation_coordonnees
              ? 'border-rose-300 bg-rose-50/40'
              : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
        >
          <input
            type="checkbox"
            id="confirmation_coordonnees"
            checked={confirmationCoordonnees}
            onChange={(e) => onChange('confirmation_coordonnees', e.target.checked)}
            className="mt-0.5 w-5 h-5 rounded text-emerald-600 border-slate-300 focus:ring-emerald-500 shrink-0"
          />
          <span className="text-sm text-slate-700 leading-relaxed">
            <span className="font-semibold">Je confirme</span> que mes coordonnées de livraison (nom,
            téléphone, adresse) sont{' '}
            <span className="font-semibold text-slate-900">correctes et complètes</span>.
          </span>
        </label>
        {errors.confirmation_coordonnees && (
          <p className="text-xs text-rose-500 font-medium px-1">
            {errors.confirmation_coordonnees}
          </p>
        )}

        {/* Confirmation commande */}
        <label
          data-error={Boolean(errors.confirmation_commande) ? 'true' : undefined}
          className={`flex items-start gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
            confirmationCommande
              ? 'border-emerald-400 bg-emerald-50/60'
              : errors.confirmation_commande
              ? 'border-rose-300 bg-rose-50/40'
              : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
        >
          <input
            type="checkbox"
            id="confirmation_commande"
            checked={confirmationCommande}
            onChange={(e) => onChange('confirmation_commande', e.target.checked)}
            className="mt-0.5 w-5 h-5 rounded text-emerald-600 border-slate-300 focus:ring-emerald-500 shrink-0"
          />
          <span className="text-sm text-slate-700 leading-relaxed">
            <span className="font-semibold">Je confirme</span> ma commande et j'accepte d'être
            contacté(e) par notre équipe pour{' '}
            <span className="font-semibold text-slate-900">valider et planifier la livraison</span>.
          </span>
        </label>
        {errors.confirmation_commande && (
          <p className="text-xs text-rose-500 font-medium px-1">
            {errors.confirmation_commande}
          </p>
        )}
      </div>
    </section>
  );
};
