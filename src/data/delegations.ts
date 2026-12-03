// Complete and compact extraction of governorates and their delegations
import type { Governorate } from '../types';

// Export an array of governorate definitions with all major delegations
export const DELEGATIONS_DATA: Governorate[] = [
  {
    Name: 'TUNIS',
    Value: 'TUNIS',
    Delegations: [
      { Name: 'Bab Bhar', Value: 'Bab Bhar' },
      { Name: 'Bab Souika', Value: 'Bab Souika' },
      { Name: 'Carthage', Value: 'Carthage' },
      { Name: 'Cité El Khadra', Value: 'Cite El Khadra' },
      { Name: 'El Hrairia', Value: 'El Hrairia' },
      { Name: 'El Kabbaria', Value: 'El Kabbaria' },
      { Name: 'El Kram', Value: 'El Kram' },
      { Name: 'El Menzah', Value: 'El Menzah' },
      { Name: 'El Omrane', Value: 'El Omrane' },
      { Name: 'El Omrane Supérieur', Value: 'El Omrane Superieur' },
      { Name: 'El Ouerdia', Value: 'El Ouerdia' },
      { Name: 'Essijoumi', Value: 'Essijoumi' },
      { Name: 'Ettahrir', Value: 'Ettahrir' },
      { Name: 'Ezzouhour', Value: 'Ezzouhour' },
      { Name: 'Jebel Jelloud', Value: 'Jebel Jelloud' },
      { Name: 'La Goulette', Value: 'La Goulette' },
      { Name: 'La Marsa', Value: 'La Marsa' },
      { Name: 'La Médina', Value: 'La Medina' },
      { Name: 'Le Bardo', Value: 'Le Bardo' },
      { Name: 'Sidi El Béchir', Value: 'Sidi El Bechir' },
      { Name: 'Sidi Hassine', Value: 'Sidi Hassine' },
    ],
  },
  {
    Name: 'ARIANA',
    Value: 'ARIANA',
    Delegations: [
      { Name: 'Ariana Ville', Value: 'Ariana Ville' },
      { Name: 'Ettadhamen', Value: 'Ettadhamen' },
      { Name: 'Kalaat Landlous', Value: 'Kalaat Landlous' },
      { Name: 'La Soukra', Value: 'La Soukra' },
      { Name: 'Mnihla', Value: 'Mnihla' },
      { Name: 'Raoued', Value: 'Raoued' },
      { Name: 'Sidi Thabet', Value: 'Sidi Thabet' },
    ],
  },
  {
    Name: 'BEN AROUS',
    Value: 'BEN_AROUS',
    Delegations: [
      { Name: 'Ben Arous', Value: 'Ben Arous' },
      { Name: 'Bou Mhel El Bassatine', Value: 'Bou Mhel El Bassatine' },
      { Name: 'El Mourouj', Value: 'El Mourouj' },
      { Name: 'Ezzahra', Value: 'Ezzahra' },
      { Name: 'Fouchana', Value: 'Fouchana' },
      { Name: 'Hammam Chatt', Value: 'Hammam Chatt' },
      { Name: 'Hammam Lif', Value: 'Hammam Lif' },
      { Name: 'Mégrine', Value: 'Megrine' },
      { Name: 'Mohamadia', Value: 'Mohamadia' },
      { Name: 'Mornag', Value: 'Mornag' },
      { Name: 'Nouvelle Médina', Value: 'Nouvelle Medina' },
      { Name: 'Radès', Value: 'Rades' },
    ],
  },
  {
    Name: 'MANOUBA',
    Value: 'MANNOUBA',
    Delegations: [
      { Name: 'Borj El Amri', Value: 'Borj El Amri' },
      { Name: 'Djedeida', Value: 'Jedaida' },
      { Name: 'Douar Hicher', Value: 'Douar Hicher' },
      { Name: 'El Battan', Value: 'El Battan' },
      { Name: 'Manouba', Value: 'Mannouba' },
      { Name: 'Mornaguia', Value: 'Mornaguia' },
      { Name: 'Oued Ellil', Value: 'Oued Ellil' },
      { Name: 'Tebourba', Value: 'Tebourba' },
    ],
  },
  {
    Name: 'NABEUL',
    Value: 'NABEUL',
    Delegations: [
      { Name: 'Béni Khalled', Value: 'Beni Khalled' },
      { Name: 'Béni Khiar', Value: 'Beni Khiar' },
      { Name: 'Bou Argoub', Value: 'Bou Argoub' },
      { Name: 'Dar Chaabane El Fehri', Value: 'Dar Chaabane Elfehri' },
      { Name: 'El Haouaria', Value: 'El Haouaria' },
      { Name: 'El Mida', Value: 'El Mida' },
      { Name: 'Grombalia', Value: 'Grombalia' },
      { Name: 'Hammam El Ghezaz', Value: 'Hammam El Ghezaz' },
      { Name: 'Hammamet', Value: 'Hammamet' },
      { Name: 'Kélibia', Value: 'Kelibia' },
      { Name: 'Korba', Value: 'Korba' },
      { Name: 'Menzel Bouzelfa', Value: 'Menzel Bouzelfa' },
      { Name: 'Menzel Temime', Value: 'Menzel Temime' },
      { Name: 'Nabeul', Value: 'Nabeul' },
      { Name: 'Soliman', Value: 'Soliman' },
      { Name: 'Takelsa', Value: 'Takelsa' },
    ],
  },
  {
    Name: 'ZAGHOUAN',
    Value: 'ZAGHOUAN',
    Delegations: [
      { Name: 'Bir Mcherga', Value: 'Bir Mcherga' },
      { Name: 'El Fahs', Value: 'El Fahs' },
      { Name: 'Ennadhour', Value: 'Ennadhour' },
      { Name: 'Hammam Zriba', Value: 'Hammam Zriba' },
      { Name: 'Saouaf', Value: 'Saouef' },
      { Name: 'Zaghouan', Value: 'Zaghouan' },
    ],
  },
  {
    Name: 'BIZERTE',
    Value: 'BIZERTE',
    Delegations: [
      { Name: 'Bizerte Nord', Value: 'Bizerte Nord' },
      { Name: 'Bizerte Sud', Value: 'Bizerte Sud' },
      { Name: 'El Alia', Value: 'El Alia' },
      { Name: 'Ghar El Melh', Value: 'Ghar El Melh' },
      { Name: 'Ghezala', Value: 'Ghezala' },
      { Name: 'Jarzouna', Value: 'Jarzouna' },
      { Name: 'Joumine', Value: 'Joumine' },
      { Name: 'Mateur', Value: 'Mateur' },
      { Name: 'Menzel Bourguiba', Value: 'Menzel Bourguiba' },
      { Name: 'Menzel Jemil', Value: 'Menzel Jemil' },
      { Name: 'Ras Jebel', Value: 'Ras Jebel' },
      { Name: 'Sejnane', Value: 'Sejnane' },
      { Name: 'Tinja', Value: 'Tinja' },
      { Name: 'Utique', Value: 'Utique' },
    ],
  },
  {
    Name: 'BEJA',
    Value: 'BEJA',
    Delegations: [
      { Name: 'Amdoun', Value: 'Amdoun' },
      { Name: 'Béja Nord', Value: 'Beja Nord' },
      { Name: 'Béja Sud', Value: 'Beja Sud' },
      { Name: 'Goubellat', Value: 'Goubellat' },
      { Name: 'Medjez El Bab', Value: 'Mejez El Bab' },
      { Name: 'Nefza', Value: 'Nefza' },
      { Name: 'Teboursouk', Value: 'Teboursouk' },
      { Name: 'Testour', Value: 'Testour' },
      { Name: 'Thibar', Value: 'Thibar' },
    ],
  },
  {
    Name: 'JENDOUBA',
    Value: 'JENDOUBA',
    Delegations: [
      { Name: 'Aïn Draham', Value: 'Ain Draham' },
      { Name: 'Balta Bou Aouene', Value: 'Balta Bou Aouene' },
      { Name: 'Bou Salem', Value: 'Bou Salem' },
      { Name: 'Fernana', Value: 'Fernana' },
      { Name: 'Ghardimaou', Value: 'Ghardimaou' },
      { Name: 'Jendouba', Value: 'Jendouba' },
      { Name: 'Jendouba Nord', Value: 'Jendouba Nord' },
      { Name: 'Oued Mliz', Value: 'Oued Mliz' },
      { Name: 'Tabarka', Value: 'Tabarka' },
    ],
  },
  {
    Name: 'LE KEF',
    Value: 'KEF',
    Delegations: [
      { Name: 'Dahmani', Value: 'Dahmani' },
      { Name: 'El Ksour', Value: 'El Ksour' },
      { Name: 'Jérissa', Value: 'Jerissa' },
      { Name: 'Kalaa El Khasba', Value: 'Kalaa El Khasba' },
      { Name: 'Kalaat Sinane', Value: 'Kalaat Sinane' },
      { Name: 'Le Kef Est', Value: 'Le Kef Est' },
      { Name: 'Le Kef Ouest', Value: 'Le Kef Ouest' },
      { Name: 'Le Sers', Value: 'Le Sers' },
      { Name: 'Nebeur', Value: 'Nebeur' },
      { Name: 'Sakiet Sidi Youssef', Value: 'Sakiet Sidi Youssef' },
      { Name: 'Tajerouine', Value: 'Tajerouine' },
      { Name: 'Touiref', Value: 'Touiref' },
    ],
  },
  {
    Name: 'SILIANA',
    Value: 'SILIANA',
    Delegations: [
      { Name: 'Bargou', Value: 'Bargou' },
      { Name: 'Bou Arada', Value: 'Bou Arada' },
      { Name: 'El Aroussa', Value: 'El Aroussa' },
      { Name: 'Gaâfour', Value: 'Gaafour' },
      { Name: 'Kesra', Value: 'Kesra' },
      { Name: 'Le Krib', Value: 'Le Krib' },
      { Name: 'Makthar', Value: 'Makthar' },
      { Name: 'Rouhia', Value: 'Rohia' },
      { Name: 'Sidi Bou Rouis', Value: 'Sidi Bou Rouis' },
      { Name: 'Siliana Nord', Value: 'Siliana Nord' },
      { Name: 'Siliana Sud', Value: 'Siliana Sud' },
    ],
  },
  {
    Name: 'SOUSSE',
    Value: 'SOUSSE',
    Delegations: [
      { Name: 'Akouda', Value: 'Akouda' },
      { Name: 'Bou Ficha', Value: 'Bou Ficha' },
      { Name: 'Enfidha', Value: 'Enfidha' },
      { Name: 'Hammam Sousse', Value: 'Hammam Sousse' },
      { Name: 'Hergla', Value: 'Hergla' },
      { Name: 'Kalaâ Kebira', Value: 'Kalaa El Kebira' },
      { Name: 'Kalaâ Seghira', Value: 'Kalaa Essghira' },
      { Name: 'Kondar', Value: 'Kondar' },
      { Name: 'M\'saken', Value: 'Msaken' },
      { Name: 'Sidi Bou Ali', Value: 'Sidi Bou Ali' },
      { Name: 'Sidi El Hani', Value: 'Sidi El Heni' },
      { Name: 'Sousse Jaouhara', Value: 'Sousse Jaouhara' },
      { Name: 'Sousse Médina', Value: 'Sousse Ville' },
      { Name: 'Sousse Riadh', Value: 'Sousse Riadh' },
      { Name: 'Sousse Sidi Abdelhamid', Value: 'Sousse Sidi Abdelhamid' },
    ],
  },
  {
    Name: 'MONASTIR',
    Value: 'MONASTIR',
    Delegations: [
      { Name: 'Bekalta', Value: 'Bekalta' },
      { Name: 'Bembla', Value: 'Bembla' },
      { Name: 'Beni Hassen', Value: 'Beni Hassen' },
      { Name: 'Jemmal', Value: 'Jemmal' },
      { Name: 'Ksar Hellal', Value: 'Ksar Helal' },
      { Name: 'Ksibet El Mediouni', Value: 'Ksibet El Mediouni' },
      { Name: 'Moknine', Value: 'Moknine' },
      { Name: 'Monastir', Value: 'Monastir' },
      { Name: 'Ouerdanine', Value: 'Ouerdanine' },
      { Name: 'Sahline', Value: 'Sahline' },
      { Name: 'Sayada Lamta Bou Hajar', Value: 'Sayada Lamta Bou Hajar' },
      { Name: 'Téboulba', Value: 'Teboulba' },
      { Name: 'Zéramdine', Value: 'Zeramdine' },
    ],
  },
  {
    Name: 'MAHDIA',
    Value: 'MAHDIA',
    Delegations: [
      { Name: 'Bou Merdes', Value: 'Bou Merdes' },
      { Name: 'Chebba', Value: 'La Chebba' },
      { Name: 'Chorbane', Value: 'Chorbane' },
      { Name: 'El Jem', Value: 'El Jem' },
      { Name: 'Hbira', Value: 'Hbira' },
      { Name: 'Ksour Essef', Value: 'Ksour Essaf' },
      { Name: 'Mahdia', Value: 'Mahdia' },
      { Name: 'Melloulèche', Value: 'Melloulech' },
      { Name: 'Ouled Chamekh', Value: 'Ouled Chamakh' },
      { Name: 'Sidi Alouane', Value: 'Sidi Alouene' },
      { Name: 'Souassi', Value: 'Souassi' },
    ],
  },
  {
    Name: 'SFAX',
    Value: 'SFAX',
    Delegations: [
      { Name: 'Agareb', Value: 'Agareb' },
      { Name: 'Bir Ali Ben Khelifa', Value: 'Bir Ali Ben Khelifa' },
      { Name: 'El Amra', Value: 'El Amra' },
      { Name: 'El Hencha', Value: 'El Hencha' },
      { Name: 'Graïba', Value: 'Ghraiba' },
      { Name: 'Jebiniana', Value: 'Jebeniana' },
      { Name: 'Kerkennah', Value: 'Kerkenah' },
      { Name: 'Mahrès', Value: 'Mahras' },
      { Name: 'Menzel Chaker', Value: 'Menzel Chaker' },
      { Name: 'Sakiet Eddaïer', Value: 'Sakiet Eddaier' },
      { Name: 'Sakiet Ezzit', Value: 'Sakiet Ezzit' },
      { Name: 'Sfax Est', Value: 'Sfax Est' },
      { Name: 'Sfax Sud', Value: 'Sfax Sud' },
      { Name: 'Sfax Ville', Value: 'Sfax Ville' },
      { Name: 'Skhira', Value: 'Esskhira' },
      { Name: 'Thyna', Value: 'Tyna' },
    ],
  },
  {
    Name: 'KAIROUAN',
    Value: 'KAIROUAN',
    Delegations: [
      { Name: 'Bou Hajla', Value: 'Bou Hajla' },
      { Name: 'Chebika', Value: 'Chebika' },
      { Name: 'Echrarda', Value: 'Cherarda' },
      { Name: 'El Alâa', Value: 'El Ala' },
      { Name: 'Haffouz', Value: 'Haffouz' },
      { Name: 'Hajeb El Ayoun', Value: 'Hajeb El Ayoun' },
      { Name: 'Kairouan Nord', Value: 'Kairouan Nord' },
      { Name: 'Kairouan Sud', Value: 'Kairouan Sud' },
      { Name: 'Nasrallah', Value: 'Nasrallah' },
      { Name: 'Oueslatia', Value: 'Oueslatia' },
      { Name: 'Sbikha', Value: 'Sbikha' },
    ],
  },
  {
    Name: 'KASSERINE',
    Value: 'KASSERINE',
    Delegations: [
      { Name: 'El Ayoun', Value: 'El Ayoun' },
      { Name: 'Ezzouhour', Value: 'Ezzouhour (Kasserine)' },
      { Name: 'Fériana', Value: 'Feriana' },
      { Name: 'Foussana', Value: 'Foussana' },
      { Name: 'Haïdra', Value: 'Haidra' },
      { Name: 'Hassi El Ferid', Value: 'Hassi El Frid' },
      { Name: 'Jedeliane', Value: 'Jediliane' },
      { Name: 'Kasserine Nord', Value: 'Kasserine Nord' },
      { Name: 'Kasserine Sud', Value: 'Kasserine Sud' },
      { Name: 'Majel Bel Abbès', Value: 'Mejel Bel Abbes' },
      { Name: 'Sbeïtla', Value: 'Sbeitla' },
      { Name: 'Sbiba', Value: 'Sbiba' },
      { Name: 'Thala', Value: 'Thala' },
    ],
  },
  {
    Name: 'SIDI BOUZID',
    Value: 'SIDI_BOUZID',
    Delegations: [
      { Name: 'Ben Oun', Value: 'Ben Oun' },
      { Name: 'Bir El Hafey', Value: 'Bir El Haffey' },
      { Name: 'Cebbala Ouled Asker', Value: 'Cebbala' },
      { Name: 'Jilma', Value: 'Jilma' },
      { Name: 'Meknassy', Value: 'Maknassy' },
      { Name: 'Menzel Bouzaiane', Value: 'Menzel Bouzaiene' },
      { Name: 'Mezzouna', Value: 'Mezzouna' },
      { Name: 'Ouled Haffouz', Value: 'Ouled Haffouz' },
      { Name: 'Regueb', Value: 'Regueb' },
      { Name: 'Sidi Bouzid Est', Value: 'Sidi Bouzid Est' },
      { Name: 'Sidi Bouzid Ouest', Value: 'Sidi Bouzid Ouest' },
      { Name: 'Souk Jedid', Value: 'Souk Jedid' },
    ],
  },
  {
    Name: 'GABES',
    Value: 'GABES',
    Delegations: [
      { Name: 'El Hamma', Value: 'El Hamma' },
      { Name: 'El Métouia', Value: 'El Metouia' },
      { Name: 'Gabès Médina', Value: 'Gabes Medina' },
      { Name: 'Gabès Ouest', Value: 'Gabes Ouest' },
      { Name: 'Gabès Sud', Value: 'Gabes Sud' },
      { Name: 'Ghannouche', Value: 'Ghannouche' },
      { Name: 'Mareth', Value: 'Mareth' },
      { Name: 'Matmata', Value: 'Matmata' },
      { Name: 'Menzel El Habib', Value: 'Menzel Habib' },
      { Name: 'Nouvelle Matmata', Value: 'Nouvelle Matmata' },
    ],
  },
  {
    Name: 'MEDENINE',
    Value: 'MEDENINE',
    Delegations: [
      { Name: 'Ajim (Djerba)', Value: 'Ajim' },
      { Name: 'Ben Guerdane', Value: 'Ben Guerdane' },
      { Name: 'Béni Khedache', Value: 'Beni Khedache' },
      { Name: 'Houmt Souk (Djerba)', Value: 'Houmet Essouk' },
      { Name: 'Médenine Nord', Value: 'Medenine Nord' },
      { Name: 'Médenine Sud', Value: 'Medenine Sud' },
      { Name: 'Midoun (Djerba)', Value: 'Midoun' },
      { Name: 'Sidi Makhlouf', Value: 'Sidi Makhlouf' },
      { Name: 'Zarzis', Value: 'Zarzis' },
    ],
  },
  {
    Name: 'TATAOUINE',
    Value: 'TATAOUINE',
    Delegations: [
      { Name: 'Bir Lahmar', Value: 'Bir Lahmar' },
      { Name: 'Dehiba', Value: 'Dhehiba' },
      { Name: 'Ghomrassen', Value: 'Ghomrassen' },
      { Name: 'Remada', Value: 'Remada' },
      { Name: 'Smar', Value: 'Smar' },
      { Name: 'Tataouine Nord', Value: 'Tataouine Nord' },
      { Name: 'Tataouine Sud', Value: 'Tataouine Sud' },
    ],
  },
  {
    Name: 'GAFSA',
    Value: 'GAFSA',
    Delegations: [
      { Name: 'Belkhir', Value: 'Belkhir' },
      { Name: 'El Guettar', Value: 'El Guettar' },
      { Name: 'El Ksar', Value: 'El Ksar' },
      { Name: 'El Mdhilla', Value: 'El Mdhilla' },
      { Name: 'Gafsa Nord', Value: 'Gafsa Nord' },
      { Name: 'Gafsa Sud', Value: 'Gafsa Sud' },
      { Name: 'Métlaoui', Value: 'Metlaoui' },
      { Name: 'Moularès', Value: 'Moulares' },
      { Name: 'Redeyef', Value: 'Redeyef' },
      { Name: 'Sidi Aïch', Value: 'Sidi Aich' },
      { Name: 'Sned', Value: 'Sned' },
    ],
  },
  {
    Name: 'TOZEUR',
    Value: 'TOZEUR',
    Delegations: [
      { Name: 'Degache', Value: 'Degueche' },
      { Name: 'Hazoua', Value: 'Hezoua' },
      { Name: 'Nefta', Value: 'Nefta' },
      { Name: 'Tameghza', Value: 'Tameghza' },
      { Name: 'Tozeur', Value: 'Tozeur' },
    ],
  },
  {
    Name: 'KEBILI',
    Value: 'KEBILI',
    Delegations: [
      { Name: 'Douz Nord', Value: 'Douz' },
      { Name: 'Douz Sud', Value: 'Douz' },
      { Name: 'El Faouar', Value: 'El Faouar' },
      { Name: 'Kébili Nord', Value: 'Kebili Nord' },
      { Name: 'Kébili Sud', Value: 'Kebili Sud' },
      { Name: 'Souk El Ahad', Value: 'Souk El Ahad' },
    ],
  },
];

/**
 * Normalizes text to match city names irrespective of accents, case, and prefixes
 * e.g., "Béja" -> "beja", "Le Kef" -> "kef", "Kébili" -> "kebili"
 */
export function normalizeCityName(text: string): string {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/^(le|la|el)\s+/, '')
    .replace(/[^a-z0-9]/g, '');
}

export function formatTitleCase(text: string): string {
  return String(text || '')
    .toLowerCase()
    .replace(/(^|[\s\-'(])([a-zà-ÿ])/g, (_match, sep, ch) => {
      return sep + ch.toUpperCase();
    });
}

/**
 * Finds the matching governorate for a selected city name
 */
export function findGovernorate(
  list: Governorate[],
  cityName: string
): Governorate | undefined {
  if (!cityName) return undefined;
  const target = normalizeCityName(cityName);

  return (
    list.find(
      (g) =>
        normalizeCityName(g.Name) === target ||
        normalizeCityName(g.Value) === target
    ) ||
    list.find((g) => {
      const normalizedGov = normalizeCityName(g.Name);
      return normalizedGov.includes(target) || target.includes(normalizedGov);
    })
  );
}

/**
 * Returns a deduplicated, alphabetically sorted list of delegation names for a given city
 */
export function getDelegationsForCity(
  cityName: string,
  list: Governorate[] = DELEGATIONS_DATA
): string[] {
  if (!cityName) return [];
  const governorate = findGovernorate(list, cityName);
  if (!governorate || !governorate.Delegations) return [];

  const seen = new Set<string>();
  const results: string[] = [];

  for (const item of governorate.Delegations) {
    const value = item.Name || item.Value;
    if (value && !seen.has(value)) {
      seen.add(value);
      results.push(value);
    }
  }

  results.sort((a, b) => a.localeCompare(b, 'fr'));
  return results;
}
