import { useState, useCallback } from 'react';
import './index.css';

import { Header } from './components/Header';
import { ClientInfoSection } from './components/ClientInfoSection';
import { OrderSection } from './components/OrderSection';
import { DeliverySection } from './components/DeliverySection';
import { PaymentSection } from './components/PaymentSection';
import { ConfirmationSection } from './components/ConfirmationSection';
import { SuccessScreen } from './components/SuccessScreen';

import { getDelegationsForCity } from './data/delegations';
import { WEBHOOK_URL, calculateFraisLivraison } from './data/formOptions';
import { PRODUCTS } from './data/products';
import type { OrderFormData, CartItem } from './types';

// ---------- initial state ----------
const INITIAL_FORM: OrderFormData = {
  nom_prenom: '',
  telephone: '',
  telephone_secondaire: '',
  ville: '',
  delegation: '',
  adresse: '',
  lien_localisation: '',
  etage: '',
  acces: '',
  ascenseur_accessible: '',
  repere_adresse: '',
  panier: [],
  montage: '',
  instructions_livraison: '',
  nom_personne_virement: '',
  modalite_paiement: '',
  modalite_paiement_reste: '',
  Money_avance: '',
  type_paiement: 'Comptant',
  forfait_paiement: '3_fois',
  matricule_fiscal: '',
  confirmation_coordonnees: false,
  confirmation_commande: false,
};

// ---------- validation ----------
function validate(form: OrderFormData, hasPendingProduct: boolean = false): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!form.nom_prenom.trim()) errors.nom_prenom = 'Le nom et prénom sont obligatoires.';
  if (!form.telephone.trim()) {
    errors.telephone = 'Le numéro de téléphone est obligatoire.';
  } else if (!/^\d{8}$/.test(form.telephone.replace(/\s/g, ''))) {
    errors.telephone = 'Le numéro doit contenir exactement 8 chiffres.';
  }
  if (!form.ville) errors.ville = 'Veuillez sélectionner votre ville.';
  if (!form.delegation) errors.delegation = 'Veuillez sélectionner votre délégation.';
  if (!form.adresse.trim()) errors.adresse = "L'adresse de livraison est obligatoire.";

  // Prevent submission if a product is selected but not registered in panier
  if (hasPendingProduct) {
    errors.panier = "Vous avez un produit sélectionné non ajouté. Veuillez cliquer sur « Ajouter au panier » pour l'enregistrer dans votre commande ou annuler la sélection.";
  } else if (!form.panier || form.panier.length === 0) {
    errors.panier = 'Veuillez ajouter au moins un produit à votre panier.';
  }

  if (!form.modalite_paiement) errors.modalite_paiement = "Veuillez choisir un mode de paiement d'avance.";
  if (!form.modalite_paiement_reste) errors.modalite_paiement_reste = 'Veuillez choisir un mode de paiement de reste.';
  if ((form.modalite_paiement === 'Virement' || form.modalite_paiement_reste === 'Virement') && !form.nom_personne_virement.trim()) {
    errors.nom_personne_virement = 'Le nom pour le virement est obligatoire.';
  }
  if (!form.confirmation_coordonnees)
    errors.confirmation_coordonnees = 'Vous devez confirmer vos coordonnées.';
  if (!form.confirmation_commande)
    errors.confirmation_commande = 'Vous devez confirmer votre commande.';

  return errors;
}

function getProductRef(index: number): string {
  let ref = '';
  let n = index;
  do {
    ref = String.fromCharCode(97 + (n % 26)) + ref;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return ref;
}

const PRODUCT_COLOR_PATTERN =
  /(?<![\p{L}])(bois\s+et\s+blanc|blanc\s+et\s+bois|blanc\s+uni|bois\s+claire?|bois\s+teint[eé]|bois\s+naturel|ch[eéê]ne|blanc|bois)(?![\p{L}])/giu;

function extractColorFromProductName(productName: string): string {
  const matches = [...productName.matchAll(PRODUCT_COLOR_PATTERN)];
  if (matches.length === 0) return '';
  return matches[matches.length - 1][1].toLowerCase().replace(/\s+/g, ' ').trim();
}

// ---------- App ----------
export default function App() {
  const [form, setForm] = useState<OrderFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [hasPendingProduct, setHasPendingProduct] = useState(false);

  // Dynamic frais de livraison based on location, access, etage, elevator accessibility, and montage
  const fraisLivraison = calculateFraisLivraison(
    form.ville,
    form.acces,
    form.etage,
    form.ascenseur_accessible,
    form.montage
  );

  // Derived list of delegations for the selected city
  const delegationsList = getDelegationsForCity(form.ville);

  // Generic field change
  const handleChange = useCallback(
    (field: string, value: string | boolean | number | CartItem[]) => {
      setForm((prev) => {
        const next = { ...prev, [field]: value };
        if (field === 'modalite_paiement' && typeof value === 'string') {
          if (value === 'Virement') {
            next.Money_avance = 'ATTIJARI';
          } else if (value === 'Espèce' || value === 'Espece') {
            next.Money_avance = 'caisse societe';
          } else if (value === 'Chèque' || value === 'Cheque') {
            next.Money_avance = 'compte de poste';
          } else {
            next.Money_avance = '';
          }
        }
        return next;
      });
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    },
    []
  );

  // City change — reset delegation
  const handleCityChange = useCallback((cityName: string) => {
    setForm((prev) => ({ ...prev, ville: cityName, delegation: '' }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.ville;
      delete next.delegation;
      return next;
    });
  }, []);



  // Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validate(form, hasPendingProduct);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Scroll to first error and focus its input
      setTimeout(() => {
        const firstError = document.querySelector('[data-error="true"]');
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
          // Try to focus the first focusable element inside
          setTimeout(() => {
            const focusable = firstError.querySelector<HTMLElement>(
              'input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            focusable?.focus();
          }, 400);
        }
      }, 50);
      return;
    }

    setIsSubmitting(true);

    const designation_totale = form.panier
      .map((item, index) => {
        const parts: string[] = [];
        const isCustomDimension = item.type_dimension === 'Personnalisée' && !!item.dimensions && item.dimensions.trim().toLowerCase() !== 'standard';
        if (isCustomDimension) parts.push(item.dimensions);
        const note = item.notes_complementaires?.trim() || 'standard';
        parts.push(`Note: ${note}`);
        if (item.finition) parts.push(`Couleur: ${item.finition}`);
        return `${index + 1}. ${parts.join(' | ')} ++++`;
      })
      .join('\\n');

    // Compact version: spaces between details, commas between products
    const designation_cmd = form.panier
      .map(item => {
        const parts: string[] = [item.designation_cmd];
        const isCustomDimension = item.type_dimension === 'Personnalisée' && !!item.dimensions && item.dimensions.trim().toLowerCase() !== 'standard';
        if (isCustomDimension) parts.push(item.dimensions);
        if (item.finition) parts.push(item.finition);
        if (item.quantite > 1) parts.push(`x${item.quantite}`);
        if (item.notes_complementaires) parts.push(item.notes_complementaires);
        return parts.join(' ');
      })
      .join(', ');
    console.log(designation_cmd)
    const total_estime = form.panier.reduce((sum, item) => sum + (item.prix_produit * item.quantite), 0);
    const frais_livraison = fraisLivraison;

    // Add frais_livraison to total
    const total_avec_livraison = parseFloat((total_estime + frais_livraison).toFixed(2));
    const montant_avance = parseFloat((total_avec_livraison * 0.4).toFixed(2));
    const reste_paiement = parseFloat((total_avec_livraison * 0.6).toFixed(2));

    const finition = form.panier
      .map(item => item.finition)
      .filter(Boolean)
      .join(', ');

    const itemImages = form.panier.map(
      item => item.image_url || PRODUCTS.find(p => p.value === item.designation_cmd)?.image_url || ''
    );

    const all_picture = itemImages
      .map((url, index) => (url ? `${index + 1}. ${url}` : ''))
      .filter(Boolean)
      .join('\\n');

    // Colors from the dropdown list (standard colors: e.g. 'chéne clair', 'Blanc', 'Clair')
    const standardColors = form.panier
      .map(item => item.couleur_standard || (item.finition && !item.custom_color && !item.finition.includes('rgb(') && item.finition !== 'Personnalisée' ? item.finition : ''))
      .filter(Boolean);
    const couleur = standardColors.join(', ');

    // Custom RGB colors from palette
    const customColors = form.panier
      .map(item => item.custom_color)
      .filter(Boolean);
    const customcolor = customColors.join(', ');

    const isEligibleDetail = total_estime >= 1000;
    const type_paiement = isEligibleDetail ? (form.type_paiement || 'Comptant') : 'Comptant';

    let echeancier_detail = '';
    let nombre_fois = 1;
    let nb_echeances_reste = 1;
    let montant_par_echeance_reste = reste_paiement;
    let forfait_paiement = '';

    if (type_paiement === 'Détail') {
      const effectiveForfait = total_estime > 3000
        ? (form.forfait_paiement === '3_fois' ? '3_fois' : '4_fois')
        : '3_fois';
      forfait_paiement = effectiveForfait;

      if (effectiveForfait === '3_fois') {
        nombre_fois = 3;
        nb_echeances_reste = 2;
        montant_par_echeance_reste = parseFloat((reste_paiement / 2).toFixed(2));
        echeancier_detail = `Paiement sur 3 fois (Avance 40%: ${montant_avance} DT à la confirmation + Reste sur 2 fois: ${montant_par_echeance_reste} DT x 2)`;
      } else {
        nombre_fois = 4;
        nb_echeances_reste = 3;
        montant_par_echeance_reste = parseFloat((reste_paiement / 3).toFixed(2));
        echeancier_detail = `Paiement sur 4 fois (Avance 40%: ${montant_avance} DT à la confirmation + Reste sur 3 fois: ${montant_par_echeance_reste} DT x 3)`;
      }
    }

    let Money_avance = '';
    if (form.modalite_paiement === 'Virement') {
      Money_avance = 'ATTIJARI';
    } else if (form.modalite_paiement === 'Espèce' || form.modalite_paiement === 'Espece') {
      Money_avance = 'caisse societe';
    } else if (form.modalite_paiement === 'Chèque' || form.modalite_paiement === 'Cheque') {
      Money_avance = 'compte de poste';
    }

    const products = form.panier.map((item, index) => ({
      product: item.designation_cmd,
      dimensions: item.dimensions || '',
      note: item.notes_complementaires || '',
      couleur:
        item.custom_color ||
        extractColorFromProductName(item.designation_cmd) ||
        'standard',
      code_Astral:
        item.code_astral ??
        (item.finition?.match(/Astral\s+[^\s(]+/g)?.join(' + ') || ''),
      ref: getProductRef(index),
      url_img: itemImages[index] || '',
    }));

    const payload = {
      ...form,
      type_paiement,
      au_comptant_ou_detail: type_paiement,
      forfait_paiement: type_paiement === 'Détail' ? forfait_paiement : '',
      nombre_fois: type_paiement === 'Détail' ? nombre_fois : 1,
      echeancier_detail: type_paiement === 'Détail' ? echeancier_detail : '',
      nombre_tranches_reste: type_paiement === 'Détail' ? nb_echeances_reste : 1,
      montant_tranche_reste: type_paiement === 'Détail' ? montant_par_echeance_reste : reste_paiement,
      panier: form.panier.map(item => `${item.designation_cmd} ++++`).join('\\n'),
      finition,
      couleur,
      couleurs: standardColors,
      customcolor,
      custom_color: customcolor,
      customcolors: customColors,
      panier_items: form.panier,
      products,
      designation_totale,
      designation_total: designation_totale,
      designation_cmd: designation_totale,
      total_produits: total_estime,
      total_estime: total_avec_livraison,
      montant_avance,
      reste_paiement,
      frais_livraison,
      mode_paiement_avance: form.modalite_paiement,
      modalite_paiement_avance: form.modalite_paiement,
      modalite_paiement: form.modalite_paiement,
      Money_avance,
      money_avance: Money_avance,
      mode_paiement_reste: form.modalite_paiement_reste,
      modalite_paiement_reste: form.modalite_paiement_reste,
      url_image_1: itemImages[0] || '',
      url_image_2: itemImages[1] || '',
      url_image_3: itemImages[2] || '',
      all_picture,
      source: 'Formulaire Web',
      form_version: '2.0',
      submitted_at: new Date().toISOString(),
    };

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`Erreur serveur: ${res.status}`);

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setSubmitError(
        "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous contacter directement."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setHasPendingProduct(false);
    setErrors({});
    setSubmitError('');
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) return <SuccessScreen onReset={handleReset} />;

  const totalPanier = form.panier.reduce((sum, item) => sum + (item.prix_produit * item.quantite), 0);
  const totalCommande = parseFloat((totalPanier + fraisLivraison).toFixed(2));

  return (
    <div className="min-h-screen relative py-10 px-4 sm:px-6">
      {/* Page Background Image */}
      <div
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: "url('/backgroundafari1.png')" }}
      />
      {/* Subtle overlay for clean contrast */}
      <div className="fixed inset-0 z-0 bg-slate-900/10 backdrop-blur-[1px] pointer-events-none" />

      <div className="max-w-2xl mx-auto relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl shadow-slate-900/20 border border-white/60 p-6 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-600 via-[#FCE3B6] to-blue-500"></div>
          <Header />

          <form onSubmit={handleSubmit} noValidate>
            {/* 1 — Client Info */}
            <ClientInfoSection
              nomPrenom={form.nom_prenom}
              telephone={form.telephone}
              ville={form.ville}
              delegation={form.delegation}
              delegationsList={delegationsList}
              adresse={form.adresse}
              lienLocalisation={form.lien_localisation}
              etage={form.etage}
              acces={form.acces}
              ascenseurAccessible={form.ascenseur_accessible}
              onChange={(field, value) => {
                if (field === 'ville') {
                  handleCityChange(value as string);
                } else {
                  handleChange(field, value);
                }
              }}
              errors={errors}
            />

            {/* 2 — Order */}
            <OrderSection
              panier={form.panier}
              onChangePanier={(panier) => handleChange('panier', panier)}
              errors={errors}
              onPendingProductChange={setHasPendingProduct}
              fraisLivraison={fraisLivraison}
            />

            {/* 3 — Delivery */}
            <DeliverySection
              montage={form.montage}
              instructionsLivraison={form.instructions_livraison}
              onChange={handleChange}
            />

            {/* 4 — Payment */}
            <PaymentSection
              modalitePaiement={form.modalite_paiement}
              modalitePaiementReste={form.modalite_paiement_reste}
              typePaiement={form.type_paiement || 'Comptant'}
              forfaitPaiement={form.forfait_paiement}
              totalPanier={totalPanier}
              totalCommande={totalCommande}
              nomPersonneVirement={form.nom_personne_virement}
              matriculeFiscal={form.matricule_fiscal}
              onChange={handleChange}
              errors={errors}
            />

            {/* 5 — Confirmation */}
            <ConfirmationSection
              confirmationCoordonnees={form.confirmation_coordonnees}
              confirmationCommande={form.confirmation_commande}
              onChange={(field, value) => handleChange(field, value)}
              errors={errors}
            />

            {/* Server error */}
            {submitError && (
              <div className="mt-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium animate-fade-in">
                ⚠️ {submitError}
              </div>
            )}

            {/* Submit button */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98] text-white font-bold text-base shadow-lg shadow-indigo-500/30 transition-all duration-200"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="w-5 h-5 animate-spin"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Envoi en cours…
                  </>
                ) : (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                    Confirmer et envoyer la commande
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                En envoyant ce formulaire, vous acceptez d'être contacté(e) par notre équipe.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
