// El menú y la tienda usan el mismo vocabulario y el mismo orden de relevancia.
export const normalize = (value) => String(value).normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, ' ');

// Las claves son los id de products.js. Agregá cada expresión solo a las
// prendas que describe. Una frase como «sin mangas» funciona como una unidad.
const synonyms = {
  'remera-oversized': [
    'camiseta', 'playera', 't-shirt', 'tshirt', 'tee', 'polera', 'remerón', 'oversize',
    'holgada', 'suelta', 'amplia', 'corte amplio', 'corte relajado',
    'manga corta', 'cuello redondo', 'básica',
  ],
  'cardigan-tejido': [
    'saco', 'suéter', 'sweater', 'saquito', 'saco de punto',
    'saco tejido', 'chaqueta de punto', 'suéter tejido', 'suéter abierto',
    'sweater abierto', 'cárdigan de punto', 'rebeca', 'tricot', 'punto', 'botones',
    'abotonado', 'escote en V', 'manga larga', 'bolsillos', 'bolsillos frontales', 'abrigo',
  ],
  'jean-recto': [
    'vaquero', 'tejano', 'denim', 'mezclilla', 'pantalón de jean',
    'pantalón de mezclilla', 'pantalón vaquero', 'straight', 'straight leg',
    'straight fit', 'corte recto', 'pierna recta', 'bota recta',
  ],
  'gorra-clasica': [
    'cachucha', 'cap', 'baseball cap', 'béisbol', 'beisbolera', 'visera', 'quepi',
    'visera curva', 'strapback', 'gorrita', 'regulable', 'ajustable', 'seis paneles',
    '6 paneles', 'curva', 'bordado', 'logo bordado', 'correa regulable',
  ],
  'polo-tejido': [
    'chomba', 'polera con cuello', 'polo shirt', 'remera tipo polo', 'camiseta polo',
    'manga corta', 'cuello clásico', 'cuello polo', 'botones', 'cierre de botones', 'de punto',
    'acanalado', 'tejido acanalado', 'punto acanalado', 'rib', 'ribbed', 'canalé',
  ],
  'pantalon-sastrero': [
    'sastrería', 'de vestir', 'formal', 'elegante', 'oficina', 'traje',
    'pantalón de traje', 'pantalón de vestir', 'dress pants', 'tailored pants',
    'pinzas', 'presillas', 'sastre',
  ],
  'cinturon-cuero': [
    'cinto', 'correa', 'belt', 'leather belt', 'hebilla',
    'hebilla metálica', 'hebilla rectangular', 'ajustable', 'cinto de cuero',
  ],
  'top-asimetrico': [
    'un hombro', 'un solo hombro', 'hombro descubierto', 'hombro al aire',
    'one shoulder', 'escote asimétrico', 'drapeado', 'drapeado lateral',
    'diagonal', 'entallado', 'ajustado', 'sin mangas', 'asimetría',
  ],
  'neceser': [
    'cosmetiquera', 'cartuchera', 'estuche', 'portacosméticos', 'porta cosméticos',
    'organizador', 'estuche de viaje', 'organizador de viaje', 'bolsa de aseo',
    'toiletry bag', 'makeup bag', 'tipo cuero', 'efecto cuero', 'cierre', 'cierre superior', 'asa lateral',
    'compacto', 'viaje', 'maquillaje',
  ],
  'vestido-camisero': [
    'vestido camisa', 'camisola', 'chemise', 'shirt dress', 'shirtdress',
    'maxivestido', 'maxi vestido', 'largo', 'manga corta', 'cuello camisero',
    'con cinturón', 'cintura marcada', 'pliegues', 'con vuelta', 'abotonado',
  ],
  'buzo-oversized': [
    'sudadera', 'hoodie', 'zip hoodie', 'zip up', 'canguro', 'campera', 'sweatshirt',
    'campera con capucha', 'polerón', 'oversize', 'holgado', 'amplio',
    'capucha', 'cierre', 'cierre frontal', 'cremallera', 'abrigo', 'manga larga',
  ],
  'bolso-tote': [
    'bolsa', 'bolsón', 'tote bag', 'totebag', 'shopper', 'shopping bag', 'bolsa de compras',
    'bolsa de hombro', 'bolsa grande', 'asas largas', 'tirantes largos', 'cartera',
    'tipo cuero', 'efecto cuero', 'amplio', 'grande', 'costuras al tono',
  ],
  'musculosa-basica': [
    'esqueleto', 'camisilla', 'tank', 'tank top', 'remera sin mangas',
    'camiseta sin mangas', 'sin mangas', 'sisa', 'sin manga', 'corte recto',
    'cuello redondo', 'escote redondo', 'minimalista', 'lisa',
  ],
  'bermuda-chino': [
    'short', 'short chino', 'chino shorts', 'pantalón corto', 'short de vestir',
    'bermuda de vestir', 'corte recto', 'presillas', 'botón frontal', 'cierre',
    'cintura estructurada', 'cierre frontal', 'de vestir',
  ],
  'camisa-relaxed-fit': [
    'camisa holgada', 'camisa suelta', 'camisa de botones', 'relaxed shirt',
    'shirt', 'relajada', 'holgada', 'suelta', 'corte relajado', 'manga larga',
    'cuello clásico', 'bolsillo', 'bolsillo frontal', 'bolsillo en el pecho', 'botones', 'abotonada',
  ],
  'pantalon-wide-leg': [
    'ancho', 'palazzo', 'palazo', 'wideleg', 'pantalón ancho', 'pierna ancha', 'bota ancha',
    'pata ancha', 'tiro alto', 'cintura alta', 'high waist', 'high rise', 'pinzas',
    'pinzas frontales', 'amplio', 'holgado', 'corte amplio', 'elegante',
  ],
  'chaleco-cargo': [
    'utilitario', 'inspiración utilitaria', 'utility', 'utility vest', 'cargo vest',
    'multibolsillos', 'multi bolsillos', 'funcional', 'urbano', 'bolsillos',
    'múltiples bolsillos', 'bolsillos múltiples', 'ajustes laterales',
    'cierre frontal', 'cremallera', 'cierre', 'sin mangas',
  ],
  'short-de-lino': [
    'bermuda de lino', 'pantalón corto', 'linen shorts', 'shorts', 'lino',
    'pinzas', 'bolsillos', 'pinzas delanteras', 'pinzas frontales', 'bolsillos laterales',
    'botón veteado', 'pierna amplia', 'amplio', 'holgado',
  ],
  'medias-acanaladas': [
    'tejido', 'calcetín', 'calcetines', 'calcetas', 'socks', 'crew socks', 'calceta', 'caña media',
    'media caña', 'acanalado', 'tejido acanalado', 'punto acanalado',
    'rib', 'ribbed', 'canalé',
  ],
  'blusa-relaxed': [
    'blusita', 'blouse', 'blusa suelta', 'blusa holgada', 'holgada', 'suelta',
    'relajada', 'amplia', 'escote en V', 'cuello en V', 'cuello camisero',
    'manga corta', 'puños anchos', 'pliegue central', 'corte holgado',
  ],
  'camisa-lino': [
    'linen', 'linen shirt', 'shirt', 'camisa de botones', 'camisa suelta',
    'relajada', 'suelta', 'corte relajado', 'manga larga', 'cuello clásico',
    'botones', 'botones frontales', 'abotonada', 'bolsillo en el pecho', 'bolsillo', 'bolsillo frontal',
  ],
  'chaleco-tejido': [
    'chaleco de punto', 'suéter sin mangas', 'sweater vest', 'knit vest',
    'chaleco de botones', 'punto', 'tricot', 'cuello redondo', 'sin mangas',
    'botones', 'abotonado', 'cierre de botones', 'relajado', 'suave',
    'acanalado', 'terminaciones acanaladas', 'bordes acanalados',
  ],
  'billetera': [
    'portabilletes', 'billetero', 'wallet', 'bifold', 'bi fold', 'plegable',
    'billetera de bolsillo', 'compacta', 'costuras al tono', 'minimalista',
  ],
  'pantalon-cargo': [
    'cargo pants', 'pantalón utilitario', 'utility pants', 'pantalón de carga', 'pantalón con bolsillos',
    'multibolsillos', 'multi bolsillos', 'bolsillos', 'bolsillos laterales',
    'bolsillos cargo', 'funcional', 'urbano', 'cómodo',
  ],
  'panuelo-estampado': [
    'pañoleta', 'bandana', 'bandanna', 'fular', 'foulard', 'scarf', 'pañuelo de cuello',
    'pañuelo para el pelo', 'cuadrado', 'geométrico', 'líneas', 'líneas concéntricas',
    'estampado geométrico', 'borde en contraste', 'para el cabello',
  ],
  'top-halter': [
    'top de punto', 'top tejido', 'tejido',
    'halterneck', 'halter neck', 'cuello halter', 'escote halter', 'escote redondo',
    'escote redondeado', 'hombros descubiertos', 'sin mangas', 'entallado',
    'ajustado', 'acanalado', 'tejido acanalado', 'punto acanalado', 'rib', 'ribbed', 'canalé',
  ],
  'cartera': [
    'bandolera', 'carterita', 'handbag', 'purse', 'shoulder bag', 'de hombro',
    'cartera de hombro', 'correa larga', 'correa fina', 'correa regulable',
  ],
  'bermuda-jean': [
    'short', 'short de jean', 'pantalón corto', 'short vaquero', 'jean shorts',
    'denim shorts', 'jorts', 'denim', 'mezclilla', 'bermuda vaquera', 'corte recto',
    'cinco bolsillos', 'bolsillos', '5 bolsillos', 'desgastado', 'lavado',
  ],
  'gorro-beanie': [
    'gorrito', 'gorro de punto', 'gorro tejido', 'tejido', 'gorro de invierno', 'knit hat', 'beanie hat',
    'invierno', 'de punto', 'vuelta ancha', 'doblez', 'puño doblado', 'copa redondeada',
    'acanalado', 'tejido acanalado', 'punto acanalado', 'rib', 'ribbed', 'canalé',
  ],
  'falda-satinada': [
    'pollera', 'maxifalda', 'maxi falda', 'maxi skirt', 'satin skirt', 'skirt',
    'satén', 'satín', 'satinado', 'larga', 'evasé', 'corte en A', 'cintura lisa',
  ],
};

// Estos nombres tienen un equivalente directo en el catálogo. También
// sirven para que el menú sugiera, por ejemplo, «Polo tejido» al escribir «chomba».
const directNames = new Map([
  ['calcetin', 'medias'], ['calcetines', 'medias'], ['calceta', 'medias'],
  ['sock', 'medias'], ['chomba', 'polo'], ['cinto', 'cinturon'], ['pollera', 'falda'],
  ['cachucha', 'gorra'], ['cosmetiquera', 'neceser'], ['gorrito', 'gorro'],
  ['panoleta', 'panuelo'], ['sudadera', 'buzo'], ['billetero', 'billetera'],
]);

export function normalizeQuery(term) {
  return normalize(term).replace(/[-‐‑–]+/g, ' ').split(/\s+/).map((word) => {
    // Mantenemos el autocompletado desde «calc» sin forzar «gorr» a gorro o gorra.
    if (word.length >= 4 && 'calcetines'.startsWith(word)) return 'medias';
    return directNames.get(word) ?? directNames.get(word.replace(/s$/, '')) ?? word;
  }).join(' ').trim();
}

// Unificamos solo adjetivos conocidos. «Gorra» y «gorro» son productos distintos.
const adjectives = new Set([
  'acanalado', 'utilitario', 'holgado', 'suelto', 'amplio', 'relajado', 'entallado',
  'ajustado', 'drapeado', 'asimetrico', 'largo', 'corto', 'redondo', 'redondeado',
  'abotonado', 'satinado', 'sastrero', 'recto', 'ancho', 'alto', 'clasico', 'basico',
  'estampado', 'cuadrado', 'geometrico', 'compacto', 'urbano', 'comodo', 'desgastado',
  'lavado', 'bordado', 'liso', 'tejido', 'curvo', 'delantero', 'metalico', 'estructurado',
  'marcado', 'descubierto', 'veteado', 'fino', 'vaquero',
]);

function keyword(word) {
  const adjective = word.replace(/[oa]s?$/, 'o');
  if (adjectives.has(adjective)) return adjective;
  if (word === 'shorts') return 'short';
  // Conservamos «jeans» como categoría, distinta de «bermuda de jean».
  if (word === 'jeans') return word;
  if (/(ones|ales|ores|eres|enes)$/.test(word)) return word.slice(0, -2);
  return word.length > 3 && /[aeiou]s$/.test(word) ? word.slice(0, -1) : word;
}

const connectors = new Set(['de', 'del', 'el', 'la', 'los', 'las', 'en', 'para', 'un', 'una']);
function tokens(text) {
  return text.split(' ').filter((word) => word && !connectors.has(word)).map(keyword);
}

// Preparamos el vocabulario una sola vez, no en cada pulsación.
const aliasesById = new Map();
const phrases = new Set();
for (const [id, labels] of Object.entries(synonyms)) {
  const aliases = new Set(labels.map((label) => tokens(normalizeQuery(label)).join(' ')));
  aliasesById.set(id, aliases);
  for (const alias of aliases) {
    if (alias.includes(' ')) phrases.add(alias);
  }
}

const longestPhrase = Math.max(1, ...[...phrases].map((phrase) => phrase.split(' ').length));

// Reconocer primero la expresión más larga evita confundir «tejido acanalado»
// con un chaleco tejido que solo tiene los bordes acanalados.
function searchTerms(query) {
  const words = tokens(query);
  const terms = [];
  for (let i = 0; i < words.length;) {
    let length = Math.min(longestPhrase, words.length - i);
    while (length > 1 && !phrases.has(words.slice(i, i + length).join(' '))) length--;
    const term = words.slice(i, i + length).join(' ');
    if (term !== 'con' && term !== 'talle' && term !== 'talla') terms.push(term);
    i += length;
  }
  return terms.length || !query ? terms : query.split(' ');
}

// "Gorra negra" se convierte en q=gorra&color=Negro. El texto que ve
// el cliente conserva sus tildes y su ortografía al volver a la tienda.
function parseQuery(term, colors) {
  const words = term.trim().split(/\s+/).filter(Boolean);
  const normalized = words.map(normalize);
  const params = new URLSearchParams();
  let color;
  for (const name of colors) {
    const parts = normalize(name).split(' ');
    const index = normalized.findIndex((_, i) => parts.every((part, j) => {
      const word = normalized[i + j];
      if (part === 'negro') return /^negr[oa]s?$/.test(word);
      if (part === 'blanco') return /^blanc[oa]s?$/.test(word);
      return word === part || word === part + 's';
    }));
    if (index < 0) continue;
    color = name;
    words.splice(index, parts.length);
    break;
  }
  const text = words.join(' ');
  if (text) params.set('q', text);
  if (color) params.set('color', color);
  return { query: normalizeQuery(text), color, search: params.size ? '?' + params : '' };
}

export function searchCatalog(catalog, term) {
  const colors = [...new Set(catalog.flatMap((p) => p.colors.map((c) => c.name)))]
    .sort((a, b) => b.length - a.length);
  const { query, color, search } = parseQuery(term, colors);
  const terms = searchTerms(query);
  const results = [];

  for (const product of catalog) {
    if (color && !product.colors.some((c) => c.name === color)) continue;
    const name = normalize(product.name);
    const type = normalize(product.type);
    // No leemos la descripción: mencionar jeans para combinar un top
    // no convierte al top en un resultado de «jeans».
    const words = tokens(normalize([
      name, type, product.category, ...product.colors.map((c) => c.name),
    ].join(' ')));
    const sizes = (product.sizes || []).map(normalize);
    const aliases = aliasesById.get(product.id) || new Set();
    const matches = terms.every((word) => {
      if (/^(xs|s|m|l|xl|xxl|[0-9]{2})$/.test(word)) return sizes.includes(word);
      if (words.some((part) => part.startsWith(word)) || aliases.has(word)) return true;
      return word.length >= 4 && [...aliases].some((alias) =>
        !alias.includes(' ') && alias.startsWith(word)
      );
    });
    if (!matches) continue;

    const score = name === query ? 5 : type === query ? 4
      : name.startsWith(query) ? 3 : name.includes(query) ? 2
      : aliases.has(terms.join(' ')) ? 1 : 0;
    results.push({ product, score });
  }

  results.sort((a, b) => b.score - a.score);
  return { matches: results.map((r) => r.product), color, search, query };
}

// Priorizar complementos de la búsqueda y después artículos similares.
// Las ventas solo sirven para ordenar dentro de cada grupo.
const complements = {
  Jeans: ['Cinturones', 'Remeras', 'Polos', 'Camisas'],
  Bolsos: ['Neceseres', 'Billeteras', 'Carteras'],
  Medias: ['Gorros', 'Gorras', 'Cinturones'],
};

export function recommendProducts(candidates, matches, limit) {
  if (!matches.length) return [];
  const seen = new Set(matches.map((p) => p.id));
  const types = new Set(matches.map((p) => p.type));
  const categories = new Set(matches.map((p) => p.category));
  const related = new Set(matches.flatMap((p) => complements[p.type] || []));

  function rank(product) {
    if (types.has(product.type)) return 3;
    if (related.has(product.type)) return 2;
    return categories.has(product.category) ? 1 : 0;
  }

  return candidates.filter((p) => !seen.has(p.id) && rank(p) > 0)
    .sort((a, b) => rank(b) - rank(a) || (b.sales || 0) - (a.sales || 0))
    .slice(0, limit);
}
