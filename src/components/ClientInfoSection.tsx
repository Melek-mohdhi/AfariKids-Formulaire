import React from 'react';
import { CITIES, ETAGES, ACCES_OPTIONS } from '../data/formOptions';
import { formatTitleCase } from '../data/delegations';

interface ClientInfoSectionProps {
  nomPrenom: string;
  telephone: string;
  ville: string;
  delegation: string;
  delegationsList: string[];
  adresse: string;
  lienLocalisation?: string;
  etage: string;
  acces: string;
  ascenseurAccessible: string;
  onChange: (field: string, value: string) => void;
  errors: Record<string, string>;
}

export const ClientInfoSection: React.FC<ClientInfoSectionProps> = ({
  nomPrenom,
  telephone,
  ville,
  delegation,
  delegationsList,
  adresse,
  lienLocalisation = '',
  etage,
  acces,
  ascenseurAccessible,
  onChange,
  errors,
}) => {
  return (
    <section className="space-y-6 pt-6">
      <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-blue-600 font-bold text-sm">
          1
        </span>
        <h2 className="text-xl font-bold text-slate-800">
          👤 Vos informations personnelles
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {/* Nom et prénom */}
        <div data-error={Boolean(errors.nom_prenom) ? 'true' : undefined}>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Nom et prénom <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="nom_prenom"
            value={nomPrenom}
            onChange={(e) => onChange('nom_prenom', e.target.value)}
            placeholder="Ex. Mohamed Ali"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 ${errors.nom_prenom ? 'border-rose-400 ring-2 ring-rose-100' : 'border-slate-200'
              }`}
          />
          {errors.nom_prenom && (
            <p className="mt-1 text-xs text-rose-500 font-medium">{errors.nom_prenom}</p>
          )}
        </div>

        {/* Téléphone */}
        <div data-error={Boolean(errors.telephone) ? 'true' : undefined}>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Téléphone <span className="text-rose-500">*</span>
          </label>
          <input
            type="tel"
            name="telephone"
            value={telephone}
            onChange={(e) => onChange('telephone', e.target.value)}
            placeholder="Ex. 50 123 456"
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white placeholder-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 ${errors.telephone ? 'border-rose-400 ring-2 ring-rose-100' : 'border-slate-200'
              }`}
          />
          {errors.telephone ? (
            <p className="mt-1 text-xs text-rose-500 font-medium">{errors.telephone}</p>
          ) : (
            <p className="mt-1 text-xs text-slate-400">8 chiffres (ex. 98 123 456)</p>
          )}
        </div>

        {/* Ville (Gouvernorat) */}
        <div data-error={Boolean(errors.ville) ? 'true' : undefined}>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Ville / Gouvernorat <span className="text-rose-500">*</span>
          </label>
          <select
            name="ville"
            value={ville}
            onChange={(e) => onChange('ville', e.target.value)}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 ${errors.ville ? 'border-rose-400 ring-2 ring-rose-100' : 'border-slate-200'
              }`}
          >
            <option value="" disabled hidden>Sélectionner votre ville</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.ville && (
            <p className="mt-1 text-xs text-rose-500 font-medium">{errors.ville}</p>
          )}
        </div>

        {/* Délégation */}
        <div data-error={Boolean(errors.delegation) ? 'true' : undefined}>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Délégation <span className="text-rose-500">*</span>
          </label>
          <select
            name="delegation"
            value={delegation}
            onChange={(e) => onChange('delegation', e.target.value)}
            disabled={!ville || delegationsList.length === 0}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 ${errors.delegation ? 'border-rose-400 ring-2 ring-rose-100' : 'border-slate-200'
              }`}
          >
            <option value="" disabled hidden>
              {!ville
                ? "Sélectionner d'abord une ville"
                : delegationsList.length === 0
                  ? 'Aucune délégation disponible'
                  : 'Sélectionner votre délégation'}
            </option>
            {delegationsList.map((del) => (
              <option key={del} value={del}>
                {formatTitleCase(del)}
              </option>
            ))}
          </select>
          {errors.delegation && (
            <p className="mt-1 text-xs text-rose-500 font-medium">{errors.delegation}</p>
          )}
        </div>

        {/* Adresse complète — directly after Délégation */}
        <div className="sm:col-span-2" data-error={Boolean(errors.adresse) ? 'true' : undefined}>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Adresse complète de livraison <span className="text-rose-500">*</span>
          </label>
          <textarea
            name="adresse"
            value={adresse}
            onChange={(e) => onChange('adresse', e.target.value)}
            rows={2}
            placeholder="Numéro, rue, résidence, immeuble, appartement..."
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 ${errors.adresse ? 'border-rose-400 ring-2 ring-rose-100' : 'border-slate-200'
              }`}
          />
          {errors.adresse && (
            <p className="mt-1 text-xs text-rose-500 font-medium">{errors.adresse}</p>
          )}
        </div>

        {/* Lien de localisation — directly after Adresse complète */}
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Lien de localisation <span className="text-xs text-slate-400 font-normal">(Facultatif)</span>
          </label>
          <input
            type="url"
            name="lien_localisation"
            value={lienLocalisation}
            onChange={(e) => onChange('lien_localisation', e.target.value)}
            placeholder="Ex. Lien Google Maps, Waze ou coordonnées GPS..."
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          />
        </div>

        {/* Étage */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Étage <span className="text-xs text-slate-400 font-normal">(Facultatif)</span>
          </label>
          <select
            name="etage"
            value={etage}
            onChange={(e) => onChange('etage', e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          >
            <option value="" disabled hidden>Sélectionner</option>
            {ETAGES.map((et) => (
              <option key={et} value={et}>
                {et}
              </option>
            ))}
          </select>
        </div>

        {/* Accès */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Accès bâtiment <span className="text-xs text-slate-400 font-normal">(Facultatif)</span>
          </label>
          <select
            name="acces"
            value={acces}
            onChange={(e) => {
              onChange('acces', e.target.value);
              // Reset ascenseur_accessible if not relevant
              if (!['Ascenseur', 'Les deux'].includes(e.target.value)) {
                onChange('ascenseur_accessible', '');
              }
            }}
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          >
            <option value="" disabled hidden>Sélectionner</option>
            {ACCES_OPTIONS.map((acc) => (
              <option key={acc} value={acc}>
                {acc}
              </option>
            ))}
          </select>
        </div>

        {/* Ascenseur accessible — shown when Ascenseur, Escalier or Les deux is selected */}
        {['Ascenseur', 'Les deux'].includes(acces) && (
          <div className="sm:col-span-2 animate-fade-in">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Ascenseur accessible ou non ?
            </label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onChange('ascenseur_accessible', 'Oui')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-medium transition-all ${ascenseurAccessible === 'Oui'
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700 ring-2 ring-emerald-500/20 shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
              >
                <input
                  type="radio"
                  name="ascenseur_accessible"
                  checked={ascenseurAccessible === 'Oui'}
                  onChange={() => onChange('ascenseur_accessible', 'Oui')}
                  className="w-4 h-4 text-emerald-600 focus:ring-emerald-500 shrink-0"
                  readOnly
                />
                Oui
              </button>
              <button
                type="button"
                onClick={() => onChange('ascenseur_accessible', 'Non')}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-medium transition-all ${ascenseurAccessible === 'Non'
                  ? 'border-rose-500 bg-rose-50 text-rose-700 ring-2 ring-rose-500/20 shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
              >
                <input
                  type="radio"
                  name="ascenseur_accessible"
                  checked={ascenseurAccessible === 'Non'}
                  onChange={() => onChange('ascenseur_accessible', 'Non')}
                  className="w-4 h-4 text-rose-600 focus:ring-rose-500 shrink-0"
                  readOnly
                />
                Non
              </button>
            </div>
            {ascenseurAccessible === 'Non' && (
              <p className="mt-2.5 text-xs text-amber-800 bg-amber-50/80 border border-amber-200 rounded-lg px-3 py-2 flex items-center gap-1.5 animate-fade-in">
                <span>⚠️</span>
                <span>En l'absence d'ascenseur accessible, une surcharge (+20 DT par étage à partir du 1er étage) est appliquée aux frais de livraison.</span>
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
