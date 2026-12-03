export const CITIES = [
  'Tunis',
  'Ariana',
  'Ben Arous',
  'Manouba',
  'Nabeul',
  'Zaghouan',
  'Bizerte',
  'Béja',
  'Jendouba',
  'Le Kef',
  'Siliana',
  'Sousse',
  'Monastir',
  'Mahdia',
  'Sfax',
  'Kairouan',
  'Kasserine',
  'Sidi Bouzid',
  'Gabès',
  'Médenine',
  'Tataouine',
  'Gafsa',
  'Tozeur',
  'Kébili',
] as const;

export const STANDARD_DIMENSIONS = [
  '90 × 190 cm',
  '120 × 190 cm',
  '140 × 190 cm',
  '160 × 200 cm',
  '180 × 200 cm',
] as const;

export const ETAGES = [
  'RDC',
  '1er étage',
  '2ème étage',
  '3ème étage',
  '4ème étage',
  '5ème étage',
  '6ème étage',
  'Autre',
] as const;

export const ACCES_OPTIONS = [
  'Ascenseur',
  'Escalier',
  'Les deux',
] as const;

export const PAYMENT_MODALITIES = [
  { value: 'Virement', label: 'Virement' },
  { value: 'Espèce', label: 'Espèce' },
  { value: 'Chèque', label: 'Chèque' },
] as const;

export const PAYMENT_MODALITIES_RESTE = [
  { value: 'Espèce', label: 'Espèce' },
  { value: 'Chèque', label: 'Chèque' },
  { value: 'Traite', label: 'Traite' },
] as const;

export const MONTAGE_OPTIONS = [
  { value: 'Montage', label: 'Oui, avec montage' },
  { value: 'Non', label: 'Non, sans montage' },
] as const;

export const WEBHOOK_URL =
  'https://n8n-fly-misty-river-5952.fly.dev/webhook/86208c28-4c15-431f-bc24-91c99f5f19a7';

/**
 * Calcule les frais de livraison en fonction de la ville, de l'étage et de l'option montage.
 * Si sans montage : fixe 120 DT.
 * Sinon :
 * Base (1er étage / RDC) : Kairouan, Sousse, Monastir = 120 DT, autres villes = 180 DT.
 * Ajoute toujours +20 DT par étage supplémentaire (2ème étage = +20 DT, 3ème étage = +40 DT, etc.).
 */
export function calculateFraisLivraison(
  ville?: string,
  _acces?: string,
  etage?: string,
  _ascenseurAccessible?: string,
  montage?: string
): number {
  // Si sans montage choisi, frais fixe de 120 DT
  if (montage === 'Non' || montage?.toLowerCase().includes('sans')) {
    return 120;
  }

  // Base : Kairouan, Sousse, Monastir = 120 DT, autres = 180 DT
  let frais = ['Kairouan', 'Sousse', 'Monastir'].includes(ville || '') ? 120 : 180;

  // Surcharge par étage : toujours +20 DT par étage à partir du 2ème étage
  const etagesSurcharge: Record<string, number> = {
    'RDC': 0,
    '1er étage': 0,
    '2ème étage': 20,
    '3ème étage': 40,
    '4ème étage': 60,
    '5ème étage': 80,
    '6ème étage': 100,
    'Autre': 100,
  };

  if (etage && etagesSurcharge[etage] !== undefined) {
    frais += etagesSurcharge[etage];
  }

  return frais;
}