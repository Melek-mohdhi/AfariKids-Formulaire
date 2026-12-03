import React from 'react';

interface SuccessScreenProps {
  onReset: () => void;
}

export const SuccessScreen: React.FC<SuccessScreenProps> = ({ onReset }) => {
  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 py-10">
      {/* Page Background Image */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('/backgroundafari1.png')" }}
      />
      {/* Subtle overlay for clean contrast */}
      <div className="fixed inset-0 z-0 bg-slate-900/10 backdrop-blur-[1px] pointer-events-none" />

      <div className="bg-white rounded-3xl shadow-2xl shadow-slate-900/20 border border-white/60 p-10 max-w-lg w-full text-center animate-fade-in relative z-10">
        {/* Animated checkmark */}
        <div className="relative mx-auto mb-8 w-24 h-24">
          <div className="absolute inset-0 rounded-full bg-emerald-100 animate-ping opacity-30"></div>
          <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 shadow-lg shadow-emerald-500/30">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-12 h-12 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
          Commande envoyée !
        </h2>

        <p className="text-slate-500 text-base leading-relaxed mb-4">
          Votre commande a bien été reçue. Notre équipe vous contactera dans les
          plus brefs délais pour confirmer les détails et planifier la livraison.
        </p>

        <div className="border border-amber-300/80 rounded-xl px-4 py-3.5 mb-8 text-sm text-amber-950 font-medium text-left flex items-start gap-3 shadow-sm" style={{ backgroundColor: 'rgba(252, 227, 182, 0.4)' }}>
          <span className="text-xl shrink-0">📞</span>
          <div className="flex-1">
            <p className="leading-snug">
              Si vous n'êtes pas contacté(e) dans les <strong>24h</strong>, n'hésitez pas à nous appeler directement au :
            </p>
            <a
              href="tel:26935604"
              className="inline-flex items-center gap-1.5 mt-2 font-bold text-base text-amber-950 px-3 py-1 rounded-lg transition-colors border border-amber-300 shadow-xs"
              style={{ backgroundColor: '#FCE3B6' }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-amber-800"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              26 935 604
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-semibold text-sm shadow-md shadow-indigo-500/25 transition-all"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Passer une nouvelle commande
        </button>
      </div>
    </div>
  );
};
