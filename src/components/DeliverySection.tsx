import React from 'react';
import { MONTAGE_OPTIONS } from '../data/formOptions';

interface DeliverySectionProps {
  montage: string;
  instructionsLivraison: string;
  onChange: (field: string, value: string) => void;
}

export const DeliverySection: React.FC<DeliverySectionProps> = ({
  montage,
  instructionsLivraison,
  onChange,
}) => {
  return (
    <section className="space-y-6 pt-8 border-t border-slate-100">
      <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg font-bold text-sm text-amber-900 border border-amber-200" style={{ backgroundColor: '#FCE3B6' }}>
          3
        </span>
        <h2 className="text-xl font-bold text-slate-800">
          🚚 Livraison & Montage
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {/* Montage */}
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Avez-vous besoin d'un service de montage ? <span className="text-xs text-slate-400 font-normal">(Facultatif)</span>
          </label>
          <select
            name="montage"
            value={montage}
            onChange={(e) => onChange('montage', e.target.value)}
            className="w-full sm:w-1/2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          >
            <option value="" disabled hidden>Sélectionner une option</option>
            {MONTAGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Instructions */}
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Instructions pour le livreur <span className="text-xs text-slate-400 font-normal">(Facultatif)</span>
          </label>
          <textarea
            name="instructions_livraison"
            value={instructionsLivraison}
            onChange={(e) => onChange('instructions_livraison', e.target.value)}
            rows={2}
            placeholder=" تنجم تفسرلي بالتونسي الوقت إلي يساعدك وتبدى موجود"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
          />
        </div>
      </div>
    </section>
  );
};
