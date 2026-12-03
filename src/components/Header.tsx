import React from 'react';

export const Header: React.FC = () => {
  return (
    <div className="text-center pb-8 border-b border-slate-100">
      <div className="flex items-center justify-center mb-3">
        <img
          src="https://assets.youcan.shop/stores/0b2f7c52dce6446a4e80e2566f5f167238c89605/afari-kids-1-removebg-preview-F3uRNBPirIDKK9IZTerJOYDbHYd.png"
          alt="Afari Kids"
          className="h-20 sm:h-24 w-auto object-contain max-w-[240px]"
        />
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
        Passer une commande
      </h1>

      <p className="mt-3 text-slate-500 text-base max-w-lg mx-auto leading-relaxed">
        Merci de remplir les informations ci-dessous afin de préparer et expédier votre commande dans les meilleurs délais.
      </p>

      <div className="mt-4 flex items-center justify-center gap-4 text-xs font-medium text-slate-500">
        <span className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          Formulaire sécurisé
        </span>
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-200" style={{ backgroundColor: '#FCE3B6' }}>
          <span className="text-amber-800">🚚</span>
          <span className="text-amber-900">Livraison toute la Tunisie</span>
        </span>
      </div>
    </div>
  );
};
