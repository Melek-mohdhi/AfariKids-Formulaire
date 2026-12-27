import React, { useState, useEffect, useRef, useMemo } from 'react';
import { PRODUCTS, PRODUCTS_BY_CATEGORY } from '../data/products';
import astralColorsJson from '../data/astral-colors.json';
import type { CartItem } from '../types';

export interface AstralColor {
  code: string;
  rgb: string;
  hex: string;
  class?: string;
}

const ASTRAL_COLORS: AstralColor[] = astralColorsJson;

function isLightColor(hex: string): boolean {
  const c = hex.replace('#', '').trim();
  if (c.length === 6) {
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 160;
  }
  return false;
}
export interface ColorFamily {
  id: string;
  name: string;
  dot: string;
  startIndex: number;
}

export const COLOR_FAMILIES: ColorFamily[] = [
  { id: 'rouge', name: 'Rouge', dot: '#853643', startIndex: 0 },
  { id: 'orange', name: 'Orange', dot: '#AE5138', startIndex: 48 },
  { id: 'jaune', name: 'Jaune', dot: '#DD9C2C', startIndex: 96 },
  { id: 'or-moutarde', name: 'Or moutarde antique', dot: '#B0993F', startIndex: 144 },
  { id: 'vert-olive', name: 'Vert olive', dot: '#527143', startIndex: 192 },
  { id: 'vert-canard', name: 'Vert canard profond', dot: '#1C4741', startIndex: 240 },
  { id: 'bleu-ocean', name: 'Bleu océan profond', dot: '#136777', startIndex: 288 },
  { id: 'bleu-marine', name: 'Bleu marine sobre', dot: '#333D6B', startIndex: 336 },
];

interface OrderSectionProps {
  panier: CartItem[];
  onChangePanier: (panier: CartItem[]) => void;
  errors: Record<string, string>;
  onPendingProductChange?: (hasPending: boolean) => void;
  fraisLivraison?: number;
}

export const OrderSection: React.FC<OrderSectionProps> = ({
  panier,
  onChangePanier,
  errors,
  onPendingProductChange,
  fraisLivraison = 0,
}) => {
  // Local state for the item being added
  const [designationCmd, setDesignationCmd] = useState('');
  const [prixProduit, setPrixProduit] = useState(0);
  const [typeDimension, setTypeDimension] = useState<'Standard' | 'Personnalisée'>('Standard');
  const [dimensionsCustom, setDimensionsCustom] = useState('');
  const [finitionSelect, setFinitionSelect] = useState<'Standard' | 'Personnalisée'>('Standard');
  const [finitionCustom, setFinitionCustom] = useState('');
  const [selectedAstralColors, setSelectedAstralColors] = useState<AstralColor[]>([]);
  const [modalColor, setModalColor] = useState<AstralColor | null>(null);
  const [showAddAnotherColorPrompt, setShowAddAnotherColorPrompt] = useState(false);
  const [selectedFamilyIndex, setSelectedFamilyIndex] = useState(0);
  const [colorSearchQuery, setColorSearchQuery] = useState('');
  const [quantite, setQuantite] = useState(1);
  const [notesComplementaires, setNotesComplementaires] = useState('');
  console.log(colorSearchQuery)

  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});
  const [shakeButton, setShakeButton] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ url: string; label: string } | null>(null);
  const [isColorModalOpen, setIsColorModalOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<{ url: string; label: string; value?: string } | null>(null);
  const [showAddAnotherPrompt, setShowAddAnotherPrompt] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const familyScrollRef = useRef<HTMLDivElement>(null);

  const scrollFamilies = (direction: 'left' | 'right') => {
    if (familyScrollRef.current) {
      const scrollAmount = direction === 'left' ? -180 : 180;
      familyScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Don't close dropdown if preview popup, lightbox or color modal is open
      if (previewImage || lightboxImage || isColorModalOpen) return;
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [previewImage, lightboxImage, isColorModalOpen]);

  // Sync whether a product is chosen but unadded with parent
  useEffect(() => {
    onPendingProductChange?.(Boolean(designationCmd));
  }, [designationCmd, onPendingProductChange]);

  // Shake button when parent reports error while a product is selected
  useEffect(() => {
    if (errors.panier && designationCmd) {
      setShakeButton(true);
      const timer = setTimeout(() => setShakeButton(false), 800);
      return () => clearTimeout(timer);
    }
  }, [errors.panier, designationCmd]);

  const selectedProduct = PRODUCTS.find((p) => p.value === designationCmd);
  const isNoDimColorCategory = Boolean(
    selectedProduct?.category &&
    (selectedProduct.category.toLowerCase().trim() === 'matelas' ||
      selectedProduct.category.toLowerCase().trim() === 'accessoires de lit')
  );

  const handleProductChange = (productValue: string) => {
    const product = PRODUCTS.find((p) => p.value === productValue);
    setDesignationCmd(productValue);
    setPrixProduit(product?.price ?? 0);
    const isExcluded = Boolean(
      product?.category &&
      (product.category.toLowerCase().trim() === 'matelas' ||
        product.category.toLowerCase().trim() === 'accessoires de lit')
    );
    if (isExcluded) {
      setTypeDimension('Standard');
      setDimensionsCustom('');
      setFinitionSelect('Standard');
      setFinitionCustom('');
      setSelectedAstralColors([]);
    }
    setLocalErrors((prev) => {
      const next = { ...prev };
      delete next.designation_cmd;
      delete next.dimensions;
      return next;
    });
  };

  const handleDimensionTypeChange = (type: 'Standard' | 'Personnalisée') => {
    setTypeDimension(type);
    setLocalErrors((prev) => {
      const next = { ...prev };
      delete next.dimensions;
      return next;
    });
  };

  const handleCancelSelection = () => {
    setDesignationCmd('');
    setPrixProduit(0);
    setTypeDimension('Standard');
    setDimensionsCustom('');
    setFinitionSelect('Standard');
    setFinitionCustom('');
    setSelectedAstralColors([]);
    setModalColor(null);
    setShowAddAnotherColorPrompt(false);
    setColorSearchQuery('');
    setQuantite(1);
    setNotesComplementaires('');
    setLocalErrors({});
  };

  const handleAddToCart = () => {
    // Validate local form
    const newErrors: Record<string, string> = {};
    if (!designationCmd) newErrors.designation_cmd = 'Veuillez sélectionner un produit.';

    if (!isNoDimColorCategory && typeDimension === 'Personnalisée' && !dimensionsCustom.trim()) {
      newErrors.dimensions = 'Veuillez préciser vos dimensions personnalisées.';
    }

    if (!isNoDimColorCategory && finitionSelect === 'Personnalisée' && selectedAstralColors.length === 0) {
      newErrors.finition = 'Veuillez choisir au moins une couleur dans la palette.';
    }

    if (Object.keys(newErrors).length > 0) {
      setLocalErrors(newErrors);
      setShakeButton(true);
      setTimeout(() => setShakeButton(false), 800);
      // Scroll to first local error
      setTimeout(() => {
        const firstKey = Object.keys(newErrors)[0];
        const el = document.querySelector(`[data-field="${firstKey}"]`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => {
            const focusable = el.querySelector<HTMLElement>('input, select, textarea');
            focusable?.focus();
          }, 400);
        }
      }, 50);
      return;
    }

    const currentDim = isNoDimColorCategory
      ? ''
      : typeDimension === 'Standard'
        ? 'Standard'
        : dimensionsCustom.trim();

    let finalFinition = '';
    let customRgbColor: string | undefined = undefined;
    let standardColor: string | undefined = undefined;
    let astralCodes: string | undefined = undefined;

    if (!isNoDimColorCategory) {
      if (finitionSelect === 'Personnalisée') {
        if (selectedAstralColors.length > 0) {
          const colorsDescriptions = selectedAstralColors
            .map(c => `Astral ${c.code} (${c.rgb})`)
            .join(' + ');
          finalFinition = finitionCustom.trim()
            ? `${finitionCustom.trim()} (${colorsDescriptions})`
            : colorsDescriptions;
          customRgbColor = selectedAstralColors.map(c => c.rgb).join(', ');
          astralCodes = selectedAstralColors.map(c => `Astral ${c.code}`).join(' + ');
        } else {
          finalFinition = finitionCustom.trim() || 'Personnalisée';
        }
      } else {
        standardColor = 'Standard';
        finalFinition = 'Standard';
      }
    }

    const matchedProduct = PRODUCTS.find((p) => p.value === designationCmd);

    const newItem: CartItem = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      designation_cmd: designationCmd,
      prix_produit: prixProduit,
      type_dimension: typeDimension,
      dimensions: currentDim,
      finition: finalFinition,
      couleur_standard: standardColor,
      custom_color: customRgbColor,
      custom_colors: selectedAstralColors.map(c => c.hex),
      code_astral: astralCodes,
      quantite,
      notes_complementaires: notesComplementaires,
      image_url: matchedProduct?.image_url || '',
    };

    onChangePanier([...panier, newItem]);
    setShowAddAnotherPrompt(true);

    // Reset local form
    handleCancelSelection();
  };

  const handleRemove = (id: string) => {
    const updated = panier.filter(item => item.id !== id);
    onChangePanier(updated);
    if (updated.length === 0) {
      setShowAddAnotherPrompt(false);
    }
  };

  const totalProduits = panier.reduce((sum, item) => sum + (item.prix_produit * item.quantite), 0);
  const totalPanier = panier.length > 0 ? totalProduits + fraisLivraison : 0;
  const totalEstimationLocal = (prixProduit || 0) * (quantite || 1);

  const currentFamilyColors = useMemo(() => {
    const start = selectedFamilyIndex * 48;
    return ASTRAL_COLORS.slice(start, start + 48);
  }, [selectedFamilyIndex]);


  return (
    <section className="space-y-6 pt-8 border-t border-slate-100">
      <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 font-bold text-sm">
          2
        </span>
        <h2 className="text-xl font-bold text-slate-800">
          🛒 Votre commande & Panier
        </h2>
      </div>

      {/* Add Product Form */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#FCE3B6] via-amber-300 to-indigo-500"></div>
        <h3 className="font-semibold text-slate-800 mb-5 text-lg">Ajouter un produit</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {/* Produit */}
          <div className="sm:col-span-2" data-field="designation_cmd">
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Produit / Désignation <span className="text-rose-500">*</span>
            </label>
            <div ref={dropdownRef} className="relative">
              {/* Selected value display / trigger */}
              <div
                onClick={() => {
                  setIsDropdownOpen(!isDropdownOpen);
                  if (!isDropdownOpen) {
                    setTimeout(() => searchInputRef.current?.focus(), 50);
                  }
                }}
                className={`w-full rounded-xl border px-3.5 py-3 text-sm bg-white cursor-pointer flex items-center justify-between transition-all ${isDropdownOpen ? 'border-indigo-500 ring-4 ring-indigo-500/10' :
                  localErrors.designation_cmd ? 'border-rose-400 ring-2 ring-rose-100' : 'border-slate-200 hover:border-slate-300'
                  }`}
              >
                <span className={designationCmd ? 'text-slate-900' : 'text-slate-400'}>
                  {designationCmd
                    ? (() => {
                      const p = PRODUCTS.find(pr => pr.value === designationCmd);
                      return p ? `${p.label}${p.price > 0 ? ` — ${p.price} DT` : ''}` : designationCmd;
                    })()
                    : 'Sélectionner un produit'}
                </span>
                <svg className={`w-4 h-4 text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              {/* Dropdown panel */}
              {isDropdownOpen && (
                <div className="absolute z-50 mt-1.5 w-full bg-white border border-slate-200 rounded-xl shadow-xl max-h-72 overflow-hidden flex flex-col animate-fade-in">
                  {/* Search input */}
                  <div className="p-2.5 border-b border-slate-100 sticky top-0 bg-white">
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input
                        ref={searchInputRef}
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Rechercher un produit..."
                        className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/10 placeholder:text-slate-400"
                      />
                      {searchQuery && (
                        <button
                          onClick={(e) => { e.stopPropagation(); setSearchQuery(''); searchInputRef.current?.focus(); }}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Options list */}
                  <div className="overflow-y-auto flex-1">
                    {(() => {
                      const query = searchQuery.toLowerCase().trim();
                      const filteredCategories = Object.entries(PRODUCTS_BY_CATEGORY)
                        .map(([category, prods]) => ({
                          category,
                          prods: prods.filter(p =>
                            !query ||
                            p.label.toLowerCase().includes(query) ||
                            category.toLowerCase().includes(query)
                          )
                        }))
                        .filter(g => g.prods.length > 0);

                      if (filteredCategories.length === 0) {
                        return (
                          <div className="px-4 py-6 text-center text-sm text-slate-400">
                            <svg className="w-8 h-8 mx-auto mb-2 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Aucun produit trouvé
                          </div>
                        );
                      }

                      return filteredCategories.map(({ category, prods }) => (
                        <div key={category}>
                          <div className="px-3.5 py-1.5 text-xs font-bold text-indigo-600 bg-indigo-50/60 uppercase tracking-wider sticky top-0 z-10">
                            {category}
                          </div>
                          {prods.map((prod) => (
                            <div
                              key={prod.id}
                              className={`px-3 py-2 text-sm transition-colors flex items-center gap-3 rounded-lg mx-1 ${designationCmd === prod.value
                                ? 'bg-indigo-50 text-indigo-700 font-medium'
                                : 'text-slate-700 hover:bg-slate-50'
                                }`}
                            >
                              {/* Image Thumbnail - Click to preview only */}
                              {prod.image_url ? (
                                <button
                                  type="button"
                                  title="Cliquer pour afficher la photo"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    e.preventDefault();
                                    setPreviewImage({ url: prod.image_url!, label: prod.label, value: prod.value });
                                  }}
                                  className="relative shrink-0 rounded-xl overflow-hidden group cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
                                >
                                  <img
                                    src={prod.image_url}
                                    alt={prod.label}
                                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-slate-200 bg-slate-50 group-hover:scale-105 group-hover:ring-2 group-hover:ring-indigo-400 group-hover:shadow-md transition-all"
                                    loading="lazy"
                                    draggable={false}
                                  />
                                  <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-xl">
                                    <svg className="w-5 h-5 text-white drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                    </svg>
                                  </div>
                                </button>
                              ) : (
                                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-br from-slate-100 to-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                                  <svg className="w-7 h-7 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                  </svg>
                                </div>
                              )}
                              {/* Clickable text area to select product */}
                              <div
                                className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2 cursor-pointer py-2"
                                onClick={() => {
                                  handleProductChange(prod.value);
                                  setIsDropdownOpen(false);
                                  setSearchQuery('');
                                }}
                              >
                                <span className="sm:truncate sm:text-sm text-[11px] leading-tight">{prod.label}</span>
                                {prod.price > 0 && (
                                  <span className="text-[10px] sm:text-xs font-semibold text-slate-400 sm:ml-auto sm:pl-2 whitespace-nowrap shrink-0">
                                    {prod.price} DT
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              )}
            </div>
            {localErrors.designation_cmd && (
              <p className="mt-1 text-xs text-rose-500 font-medium">{localErrors.designation_cmd}</p>
            )}

            {/* Prix Badge Display for Current Item */}
            {selectedProduct && (
              <div className="mt-3 p-4 rounded-xl bg-gradient-to-r from-indigo-50 via-blue-50 to-indigo-50/50 border border-indigo-100/80 flex flex-wrap items-center justify-between gap-3 animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                    DT
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      Prix Unitaire
                    </div>
                    <div className="text-xl font-extrabold text-slate-900">
                      {prixProduit > 0 ? `${prixProduit.toFixed(2)} DT` : 'Sur devis / Inclus'}
                    </div>
                  </div>

                  {/* Product image and delete button to the right of Prix Unitaire */}
                  <div className="ml-2 sm:ml-4 pl-3 sm:pl-4 border-l border-indigo-200/80 flex items-center gap-2">
                    {selectedProduct.image_url ? (
                      <div className="relative group">
                        <img
                          src={selectedProduct.image_url}
                          alt={selectedProduct.label}
                          className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border-2 border-white shadow-md cursor-zoom-in group-hover:scale-105 group-hover:ring-2 group-hover:ring-indigo-400 transition-all bg-white"
                          onClick={() => setLightboxImage({ url: selectedProduct.image_url!, label: selectedProduct.label })}
                          title="Cliquer pour agrandir la photo"
                        />
                        <div
                          className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-xl cursor-zoom-in pointer-events-none"
                        >
                          <svg className="w-4 h-4 text-white drop-shadow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                          </svg>
                        </div>
                        {/* Delete / Deselect Product Button (X) */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCancelSelection();
                          }}
                          className="absolute -top-1.5 -right-1.5 z-10 w-6 h-6 rounded-full bg-rose-500 hover:bg-rose-600 active:scale-95 text-white flex items-center justify-center shadow-md hover:scale-110 transition-all cursor-pointer ring-2 ring-white"
                          title="Supprimer la sélection"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={handleCancelSelection}
                        className="w-8 h-8 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-600 flex items-center justify-center transition-all cursor-pointer shadow-sm hover:scale-105"
                        title="Supprimer la sélection"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>

                {prixProduit > 0 && quantite > 1 && (
                  <div className="text-right">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Sous-total ({quantite} articles)
                    </div>
                    <div className="text-2xl font-black text-indigo-700">
                      {totalEstimationLocal.toFixed(2)} DT
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Choix des dimensions */}
          {!isNoDimColorCategory && (
            <div className="sm:col-span-2" data-field="dimensions">
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Dimensions du produit <span className="text-rose-500">*</span>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleDimensionTypeChange('Standard')}
                  className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-semibold transition-all ${typeDimension === 'Standard'
                    ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 ring-2 ring-indigo-500/20 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                >
                  <input
                    type="radio"
                    checked={typeDimension === 'Standard'}
                    onChange={() => handleDimensionTypeChange('Standard')}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Standard</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDimensionTypeChange('Personnalisée')}
                  className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-semibold transition-all ${typeDimension === 'Personnalisée'
                    ? 'border-indigo-600 bg-indigo-50/70 text-indigo-700 ring-2 ring-indigo-500/20 shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                >
                  <input
                    type="radio"
                    checked={typeDimension === 'Personnalisée'}
                    onChange={() => handleDimensionTypeChange('Personnalisée')}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Personnalisée</span>
                </button>
              </div>


              {/* Dimension personnalisée input */}
              {typeDimension === 'Personnalisée' && (
                <div className="mt-3 animate-fade-in">
                  <input
                    type="text"
                    name="dimensions_personnalisees_local"
                    value={dimensionsCustom}
                    onChange={(e) => {
                      setDimensionsCustom(e.target.value);
                      setLocalErrors(prev => ({ ...prev, dimensions: '' }));
                    }}
                    placeholder="Ex. 190 × 120 cm, sur mesure..."
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-white placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 ${localErrors.dimensions ? 'border-rose-400 ring-2 ring-rose-100' : 'border-slate-200'
                      }`}
                  />
                </div>
              )}

              {localErrors.dimensions && (
                <p className="mt-1 text-xs text-rose-500 font-medium">{localErrors.dimensions}</p>
              )}
            </div>
          )}
          {/* Quantité */}
          <div className={isNoDimColorCategory ? "sm:col-span-2" : ""}>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Quantité <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantite(Math.max(1, quantite - 1))}
                className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold flex items-center justify-center transition-colors shadow-sm"
              >
                -
              </button>
              <input
                type="number"
                name="quantite_local"
                min={1}
                value={quantite}
                onChange={(e) => setQuantite(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-20 text-center rounded-xl border border-slate-200 py-2 text-sm font-bold text-slate-800 bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
              />
              <button
                type="button"
                onClick={() => setQuantite(quantite + 1)}
                className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold flex items-center justify-center transition-colors shadow-sm"
              >
                +
              </button>
            </div>

          </div>

          {/* Notes / Demandes particulières */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Notes / Demandes particulières <span className="text-lg text-slate-400 font-normal">Indiquez vos demandes spécifiques تنجم تفسرلي بالتونسي وبالتفصيل (اللون، القياس، التفاصيل)</span>
            </label>
            <textarea
              name="notes_complementaires_local"
              value={notesComplementaires}
              onChange={(e) => setNotesComplementaires(e.target.value)}
              rows={5}
              placeholder="Écrivez ici toute information spécifique concernant ce produit..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            />
            <br />
          </div>

          {/* Finition / Couleur */}
          {!isNoDimColorCategory && (
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Couleur / Finition <span className="text-xs text-slate-400 font-normal">(Facultatif)</span>
              </label>
              <select
                name="finition_select_local"
                value={finitionSelect}
                onChange={(e) => {
                  const val = e.target.value as 'Standard' | 'Personnalisée';
                  setFinitionSelect(val);
                  if (val !== 'Personnalisée') {
                    setFinitionCustom('');
                    setColorSearchQuery('');
                  }
                }}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
              >
                <option value="Standard">Standard</option>
                <option value="Personnalisée">Personnalisée</option>
              </select>
            </div>
          )}



          {/* Palette Couleur personnalisée — pleine largeur sous la ligne Finition + Quantité */}
          {!isNoDimColorCategory && finitionSelect === 'Personnalisée' && (
            <div className="sm:col-span-2 p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-sm animate-fade-in space-y-3" data-field="finition">
              {/* En-tête avec titre et badge du nombre de couleurs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 text-base shadow-2xs shrink-0">
                    🎨
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm sm:text-base font-bold text-slate-800">
                        Couleur(s) personnalisée(s)
                      </h4>
                      {selectedAstralColors.length > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700">
                          {selectedAstralColors.length} sélectionnée{selectedAstralColors.length > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400">
                      Cliquez sur une pastille pour l'agrandir et la choisir
                    </p>
                  </div>
                </div>

                {localErrors.finition && (
                  <p className="text-xs text-rose-500 font-semibold">{localErrors.finition}</p>
                )}
              </div>

              {/* Affichage des couleurs sélectionnées */}
              {selectedAstralColors.length > 0 ? (
                <div className="space-y-1.5 pb-1">
                  <span className="text-xs font-semibold text-slate-600 block">
                    Couleur{selectedAstralColors.length > 1 ? 's' : ''} choisie{selectedAstralColors.length > 1 ? 's' : ''} ({selectedAstralColors.length}) :
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedAstralColors.map((col) => (
                      <div
                        key={col.code}
                        className="group flex items-center gap-2 p-1.5 pr-2 rounded-xl bg-gradient-to-r from-slate-50 to-white border border-slate-200 shadow-2xs hover:border-indigo-300 transition-all"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setModalColor(col);
                            setShowAddAnotherColorPrompt(false);
                            setIsColorModalOpen(true);
                          }}
                          className="w-10 h-7 sm:w-12 sm:h-8 rounded-lg border border-black/15 shadow-2xs shrink-0 cursor-zoom-in hover:scale-105 transition-transform"
                          style={{ backgroundColor: col.hex }}
                          title="Cliquer pour afficher en grand"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setModalColor(col);
                            setShowAddAnotherColorPrompt(false);
                            setIsColorModalOpen(true);
                          }}
                          className="flex flex-col text-left cursor-pointer"
                        >
                          <span className="text-xs font-bold font-mono text-slate-900 leading-tight">
                            {col.code}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium">
                            {col.hex.toUpperCase()}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedAstralColors(prev => prev.filter(c => c.code !== col.code))}
                          className="w-6 h-6 rounded-full hover:bg-rose-100 text-slate-400 hover:text-rose-600 flex items-center justify-center transition-colors cursor-pointer ml-1"
                          title="Supprimer cette couleur"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-slate-50/80 border border-dashed border-slate-200 text-xs text-slate-500 flex items-center gap-2">
                  <span className="text-base">👆</span>
                  <span>Cliquez sur une pastille ci-dessous pour voir la couleur en grand et l'ajouter à votre sélection.</span>
                </div>
              )}

              {/* 8 Familles de couleur — disposition horizontale avec flèches de défilement */}
              <div className="relative flex items-center gap-1.5">
                {/* Flèche gauche */}
                <button
                  type="button"
                  onClick={() => scrollFamilies('left')}
                  className="w-7 h-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 active:scale-95 text-slate-600 flex items-center justify-center shrink-0 shadow-2xs hover:text-indigo-600 hover:border-indigo-300 transition-all cursor-pointer"
                  title="Défiler vers la gauche"
                  aria-label="Défiler vers la gauche"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {/* Conteneur défilable des 8 familles */}
                <div
                  ref={familyScrollRef}
                  className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs flex-1 scroll-smooth"
                >
                  {COLOR_FAMILIES.map((fam, idx) => {
                    const isSelected = selectedFamilyIndex === idx;
                    return (
                      <button
                        key={fam.id}
                        type="button"
                        onClick={() => setSelectedFamilyIndex(idx)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold text-xs whitespace-nowrap transition-all shrink-0 cursor-pointer ${isSelected
                          ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-500/20'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 border border-slate-200/60'
                          }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: fam.dot }}
                        />
                        <span>{fam.name}</span>
                        <span className={`text-[10px] ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                          (48)
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Flèche droite */}
                <button
                  type="button"
                  onClick={() => scrollFamilies('right')}
                  className="w-7 h-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 active:scale-95 text-slate-600 flex items-center justify-center shrink-0 shadow-2xs hover:text-indigo-600 hover:border-indigo-300 transition-all cursor-pointer"
                  title="Défiler vers la droite"
                  aria-label="Défiler vers la droite"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              {/* Grille de pastilles de couleur (48 couleurs par famille) */}
              <div className="rounded-xl border border-slate-200/80 p-2 bg-slate-50/50">
                <div className="max-h-48 sm:max-h-52 overflow-y-auto pr-1 scrollbar-thin">
                  <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-2">
                    {currentFamilyColors.map((color) => {
                      const isSelected = selectedAstralColors.some(c => c.code === color.code);
                      const isLight = isLightColor(color.hex);
                      return (
                        <button
                          key={color.code}
                          type="button"
                          onClick={() => {
                            setModalColor(color);
                            setShowAddAnotherColorPrompt(false);
                            setIsColorModalOpen(true);
                          }}
                          title={`Astral ${color.code} — ${color.rgb} — ${color.hex}`}
                          aria-label={`Astral ${color.code}`}
                          className={`group relative aspect-square w-full rounded-xl transition-all cursor-pointer flex items-center justify-center border shadow-2xs ${isSelected
                            ? 'ring-3 ring-indigo-600 ring-offset-2 scale-110 z-10 border-indigo-600 shadow-md'
                            : 'border-black/10 hover:scale-110 hover:shadow-md hover:z-10'
                            }`}
                          style={{ backgroundColor: color.hex }}
                        >
                          {/* Reflet lumineux subtil */}
                          <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/10 via-transparent to-white/15 pointer-events-none" />

                          {/* Coche de sélection contrastée si sélectionné */}
                          {isSelected && (
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center shadow-xs ${isLight ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
                                }`}
                            >
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}



          <div className="sm:col-span-2 pt-2" data-error={Boolean(errors.panier) ? 'true' : undefined}>
            {/* Friendly banner when a product is selected but not added yet */}
            {designationCmd && (
              <div className="mb-3 p-3.5 rounded-xl bg-indigo-50 border border-indigo-200/90 text-indigo-900 flex items-center justify-between gap-3 shadow-sm animate-fade-in">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-3 w-3 relative shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-600"></span>
                  </span>
                  <div className="text-xs sm:text-sm font-semibold">
                    <span className="font-bold text-indigo-700">Produit sélectionné :</span> N'oubliez pas de cliquer ci-dessous pour l'enregistrer dans votre panier !
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCancelSelection}
                  className="text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 px-2 py-1 rounded-lg transition-colors shrink-0 cursor-pointer"
                  title="Annuler la sélection de ce produit"
                >
                  Annuler
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={handleAddToCart}
              className={`w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-bold transition-all duration-200 cursor-pointer ${designationCmd
                ? `bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-600 text-white shadow-lg shadow-indigo-600/30 active:scale-[0.98] ${shakeButton
                  ? 'animate-shake-alert ring-4 ring-rose-500 ring-offset-2'
                  : 'animate-pulse-cta ring-2 ring-indigo-400 ring-offset-2'
                }`
                : 'bg-slate-800 text-white hover:bg-slate-700 active:scale-[0.98] shadow-md shadow-slate-800/20'
                }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-5 w-5 ${designationCmd ? 'animate-bounce-subtle' : ''}`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
              </svg>
              <span>{designationCmd ? '👉 Ajouter au panier' : 'Ajouter au panier'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cart Display — shown after adding products */}
      {panier.length > 0 && (
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 mt-6 shadow-sm">
          <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
            Votre Panier ({panier.length} article{panier.length > 1 ? 's' : ''})
          </h3>
          <ul className="space-y-3">
            {panier.map((item) => {
              const product = PRODUCTS.find(p => p.value === item.designation_cmd);
              return (
                <li key={item.id} className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-white p-4 rounded-xl shadow-sm border border-slate-100 gap-3">
                  <div className="flex items-start gap-3">
                    {product?.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.label}
                        className="w-20 h-20 rounded-xl object-cover shrink-0 border border-slate-200 bg-slate-50 shadow-sm cursor-zoom-in hover:ring-2 hover:ring-indigo-400 hover:shadow-lg transition-all"
                        loading="lazy"
                        onClick={() => setLightboxImage({ url: product.image_url!, label: product.label })}
                      />
                    ) : (
                      <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-slate-100 to-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                        <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="font-bold text-slate-800 text-base">{product?.label || item.designation_cmd}</div>
                      <div className="text-sm text-slate-500 mt-1 flex flex-wrap gap-2">
                        {item.dimensions && (
                          <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">Dim: {item.dimensions}</span>
                        )}
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs">Qté: {item.quantite}</span>
                        {item.finition && (
                          <span
                            className="px-2 py-0.5 rounded text-xs font-semibold text-amber-950 border border-amber-300/80 inline-flex items-center gap-1.5"
                            style={{ backgroundColor: '#FCE3B6' }}
                          >
                            {item.custom_colors && item.custom_colors.length > 0 ? (
                              <span className="inline-flex items-center -space-x-1 shrink-0">
                                {item.custom_colors.map((hex, idx) => (
                                  <span
                                    key={idx}
                                    className="w-3 h-3 rounded-full border border-white shadow-xs inline-block shrink-0"
                                    style={{ backgroundColor: hex }}
                                    title={hex}
                                  />
                                ))}
                              </span>
                            ) : item.custom_color ? (
                              <span
                                className="w-2.5 h-2.5 rounded-full border border-black/20 shadow-xs inline-block shrink-0"
                                style={{ backgroundColor: item.custom_color }}
                                title={item.custom_color}
                              />
                            ) : null}
                            {item.custom_color || (item.custom_colors && item.custom_colors.length > 0) ? 'Couleur: ' : 'Finition: '}{item.finition}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-5 border-t sm:border-0 border-slate-100 pt-3 sm:pt-0">
                    <div className="font-black text-indigo-600 whitespace-nowrap">
                      {(item.prix_produit * item.quantite).toFixed(2)} DT
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      className="text-rose-500 hover:text-rose-700 hover:bg-rose-50 p-2 rounded-lg transition-colors flex items-center justify-center cursor-pointer"
                      title="Retirer du panier"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Alert prompt asking if user wants to add another product */}
          {showAddAnotherPrompt && (
            <div className="mt-4 p-4 rounded-xl border-2 border-amber-300 text-amber-950 shadow-sm animate-fade-in" style={{ backgroundColor: 'rgba(252, 227, 182, 0.45)' }}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">🛍️</span>
                  <div>
                    <div className="font-bold text-sm sm:text-base text-amber-950">
                      Voulez-vous ajouter un autre produit ?
                    </div>
                    <div className="text-xs text-amber-800">
                      Voulez-vous choisir un autre article avant d'envoyer la commande ?
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddAnotherPrompt(false);
                      dropdownRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      setIsDropdownOpen(true);
                      setTimeout(() => searchInputRef.current?.focus(), 200);
                    }}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-lg shadow-sm transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
                  >
                    <span>✓</span> Oui
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddAnotherPrompt(false);
                      const nextSection = document.querySelector('form section:nth-of-type(3)') || document.querySelector('form button[type="submit"]');
                      nextSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-sm rounded-lg shadow-sm transition-all active:scale-95 cursor-pointer"
                  >
                    Non
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-amber-200/60 flex justify-between items-center -mx-5 -mb-5 p-5 rounded-b-2xl" style={{ background: 'linear-gradient(to right, rgba(252, 227, 182, 0.35), rgba(238, 242, 255, 0.55))' }}>
            <div>
              <span className="font-bold text-slate-800 uppercase tracking-wide text-sm block">Total du panier</span>
              {panier.length > 0 && fraisLivraison > 0 && (
                <span className="text-xs text-indigo-700 font-semibold block mt-0.5">
                  (Produits : {totalProduits.toFixed(2)} DT + Livraison : {fraisLivraison} DT)
                </span>
              )}
            </div>
            <span className="text-2xl font-black text-indigo-700">{totalPanier.toFixed(2)} DT</span>
          </div>
        </div>
      )}

      {errors.panier && (
        <div
          data-error="true"
          className="mt-4 p-4 bg-rose-50 border-2 border-rose-300 rounded-xl flex items-start gap-3 text-rose-800 text-sm font-semibold animate-fade-in shadow-sm"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <div>
            <p>{errors.panier}</p>
            {designationCmd && (
              <p className="mt-1 text-xs text-rose-700 font-normal">
                Cliquez sur le bouton animé <strong>« Ajouter au panier »</strong> ci-dessus pour enregistrer votre sélection dans la commande.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Mini Preview Popup (for dropdown images) */}
      {previewImage && (
        <div
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/40 backdrop-blur-[2px] animate-fade-in"
          onClick={(e) => {
            e.stopPropagation();
            setPreviewImage(null);
          }}
        >
          <div
            className="relative bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in"
            style={{ width: 'min(320px, 85vw)' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setPreviewImage(null);
              }}
              className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-colors cursor-pointer shadow-md"
              title="Fermer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            {/* Preview Image */}
            <img
              src={previewImage.url}
              alt={previewImage.label}
              className="w-full aspect-square object-cover"
            />
            {/* Label & Actions */}
            <div className="px-4 py-3 bg-gradient-to-r from-slate-50 to-white border-t border-slate-100">
              <p className="text-sm font-semibold text-slate-700 truncate mb-2">{previewImage.label}</p>
              <div className="flex items-center gap-2">
                {previewImage.value && (
                  <button
                    type="button"
                    onClick={() => {
                      handleProductChange(previewImage.value!);
                      setIsDropdownOpen(false);
                      setSearchQuery('');
                      setPreviewImage(null);
                    }}
                    className="flex-1 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white py-1.5 px-2 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                  >
                    Choisir ce produit
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setLightboxImage({ url: previewImage.url, label: previewImage.label });
                    setPreviewImage(null);
                  }}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 py-1.5 px-2.5 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1 border border-indigo-200"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                  Plein écran
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Image Lightbox Popup */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-[90vw] max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors cursor-pointer shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            {/* Image */}
            <img
              src={lightboxImage.url}
              alt={lightboxImage.label}
              className="max-w-[85vw] max-h-[80vh] object-contain"
            />
            {/* Label */}
            <div className="px-5 py-3 bg-gradient-to-r from-slate-50 to-white border-t border-slate-100">
              <p className="text-sm font-semibold text-slate-700 text-center truncate">{lightboxImage.label}</p>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'affichage grand format de la couleur sélectionnée */}
      {isColorModalOpen && modalColor && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => {
            setIsColorModalOpen(false);
            setShowAddAnotherColorPrompt(false);
          }}
        >
          <div
            className="relative w-full max-w-md sm:max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Bouton de fermeture (X) */}
            <button
              type="button"
              onClick={() => {
                setIsColorModalOpen(false);
                setShowAddAnotherColorPrompt(false);
              }}
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors cursor-pointer shadow-lg backdrop-blur-xs"
              aria-label="Fermer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Grand échantillon de la couleur */}
            <div
              className="w-full h-56 sm:h-72 md:h-80 transition-all relative flex items-end justify-between p-4 sm:p-6"
              style={{ backgroundColor: modalColor.hex }}
            >
              <span
                className={`text-xs sm:text-sm font-bold px-3 py-1.5 rounded-xl shadow-xs backdrop-blur-md ${isLightColor(modalColor.hex)
                  ? 'bg-black/20 text-slate-900 border border-black/10'
                  : 'bg-white/30 text-white border border-white/20'
                  }`}
              >
                Aperçu grand format
              </span>
              {selectedAstralColors.some(c => c.code === modalColor.code) && (
                <span className="text-xs sm:text-sm font-bold px-3 py-1.5 rounded-xl shadow-xs bg-emerald-600 text-white border border-emerald-400/30 flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Couleur choisie
                </span>
              )}
            </div>

            {/* Informations détaillées */}
            <div className="p-5 sm:p-6 bg-white space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 font-mono tracking-tight">
                    {modalColor.code}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium">Nuancier Astral Peintures</p>
                </div>
                <div className="text-right">
                  <span className="inline-block px-3 py-1 rounded-lg bg-slate-100 text-slate-800 font-mono font-bold text-xs sm:text-sm border border-slate-200/80">
                    {modalColor.hex.toUpperCase()}
                  </span>
                  {modalColor.rgb && (
                    <p className="text-[11px] text-slate-400 font-mono mt-1">
                      {modalColor.rgb}
                    </p>
                  )}
                </div>
              </div>

              {!showAddAnotherColorPrompt ? (
                /* Boutons "Choisir" et "Fermer" */
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (!selectedAstralColors.some(c => c.code === modalColor.code)) {
                        setSelectedAstralColors(prev => [...prev, modalColor]);
                      }
                      setLocalErrors(prev => {
                        const next = { ...prev };
                        delete next.finition;
                        return next;
                      });
                      setShowAddAnotherColorPrompt(true);
                    }}
                    className="py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm cursor-pointer flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Choisir
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsColorModalOpen(false);
                      setShowAddAnotherColorPrompt(false);
                    }}
                    className="py-3 px-4 bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-700 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer text-center"
                  >
                    Fermer
                  </button>
                </div>
              ) : (
                /* Question après avoir cliqué sur Choisir */
                <div className="space-y-3 pt-2 border-t border-slate-100 animate-fade-in">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-xs">✓</span>
                    <span>Couleur enregistrée !</span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-900">
                    Est-ce que tu veux ajouter un autre couleur ?
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsColorModalOpen(false);
                        setShowAddAnotherColorPrompt(false);
                      }}
                      className="py-3 px-4 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm cursor-pointer text-center"
                    >
                      Oui
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsColorModalOpen(false);
                        setShowAddAnotherColorPrompt(false);
                      }}
                      className="py-3 px-4 bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm cursor-pointer text-center"
                    >
                      Non
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

