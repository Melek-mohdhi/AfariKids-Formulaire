export interface DelegationItem {
  Name: string;
  NameAr?: string;
  Value?: string;
  PostalCode?: string;
  Latitude?: number;
  Longitude?: number;
}

export interface Governorate {
  Name: string;
  NameAr?: string;
  Value: string;
  Latitude?: number;
  Longitude?: number;
  Delegations?: DelegationItem[];
}

export interface Product {
  id: string;
  label: string;
  value: string;
  price: number;
  image_url?: string;
  category?: string;
}

export interface CartItem {
  id: string;
  designation_cmd: string;
  prix_produit: number;
  type_dimension: 'Standard' | 'Personnalisée';
  dimensions: string;
  finition: string;
  couleur_standard?: string;
  custom_color?: string;
  custom_colors?: string[];
  code_astral?: string;
  quantite: number;
  notes_complementaires: string;
  image_url?: string;
}

export interface OrderFormData {
  // Client Info
  nom_prenom: string;
  telephone: string;
  telephone_secondaire: string;
  ville: string;
  delegation: string;
  adresse: string;
  lien_localisation: string;
  etage: string;
  acces: string;
  ascenseur_accessible: string;
  repere_adresse: string;

  // Order Info
  panier: CartItem[];

  // Delivery
  montage: string;
  instructions_livraison: string;

  // Payment
  type_paiement?: string;
  forfait_paiement?: string;
  nom_personne_virement: string;
  modalite_paiement: string;
  modalite_paiement_reste: string;
  Money_avance?: string;
  money_avance?: string;

  // Additional Info
  matricule_fiscal: string;

  // Confirmation
  confirmation_coordonnees: boolean;
  confirmation_commande: boolean;

  // Metadata
  designation_totale?: string;
  designation_total?: string;
  total_estime?: number;
  source?: string;
  form_version?: string;
  submitted_at?: string;
  finition?: string;
  couleur?: string;
  couleurs?: string[];
  customcolor?: string;
  custom_color?: string;
  customcolors?: string[];
  panier_items?: CartItem[];
  products?: Array<{
    product: string;
    dimensions: string;
    note: string;
    couleur: string;
    code_Astral: string;
    ref: string;
    url_img: string;
  }>;
}
