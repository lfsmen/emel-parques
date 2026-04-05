// Service para comunicar com a API Open Data da EMEL.
// Endpoint: https://emel.city-platform.com/opendata/parking/lots/
//
// Normaliza a resposta para o formato interno:
// { id, nome, lat, lng, capacidade, ocupacao, taxa, livres, estado, tarifa, morada }

const API_BASE =
  import.meta.env.VITE_EMEL_API_BASE ??
  'https://emel.city-platform.com/opendata';
const API_KEY = import.meta.env.VITE_EMEL_API_KEY;

/** Parques EMEL reais de Lisboa usados como seed/mock fallback. */
const MOCK_LOTS_SEED = [
  { id: 'marques', nome: 'Parque Marquês de Pombal', lat: 38.7223, lng: -9.15, capacidade: 420, morada: 'Pç. Marquês de Pombal', tarifa: '1,60€/h' },
  { id: 'campo-grande', nome: 'Parque do Campo Grande', lat: 38.7597, lng: -9.1603, capacidade: 600, morada: 'Campo Grande', tarifa: '0,90€/h' },
  { id: 'mayer', nome: 'Parque Mayer', lat: 38.7196, lng: -9.1468, capacidade: 180, morada: 'R. do Salitre', tarifa: '1,40€/h' },
  { id: 'portas-sol', nome: 'Parque Portas do Sol', lat: 38.7106, lng: -9.1317, capacidade: 90, morada: 'Lg. Portas do Sol', tarifa: '1,20€/h' },
  { id: 'chao-loureiro', nome: 'Parque Chão do Loureiro', lat: 38.7101, lng: -9.1362, capacidade: 200, morada: 'R. Chão do Loureiro', tarifa: '1,20€/h' },
  { id: 'principe-real', nome: 'Parque do Príncipe Real', lat: 38.7145, lng: -9.1487, capacidade: 150, morada: 'Pç. do Príncipe Real', tarifa: '1,40€/h' },
  { id: 'saldanha', nome: 'Parque Saldanha', lat: 38.7328, lng: -9.1436, capacidade: 350, morada: 'Pç. Duque de Saldanha', tarifa: '1,60€/h' },
  { id: 'roma', nome: 'Parque Roma', lat: 38.7407, lng: -9.1334, capacidade: 280, morada: 'Av. de Roma', tarifa: '1,20€/h' },
];

/** Normaliza um registo bruto da API EMEL para o formato interno. */
function normalize(raw) {
  const capacidade = Number(raw.capacidade_max ?? 0);
  const ocupacao = Number(raw.ocupacao_atual ?? 0);
  const taxa =
    raw.taxa_ocupacao != null
      ? Number(raw.taxa_ocupacao)
      : capacidade > 0
        ? ocupacao / capacidade
        : 0;
  return {
    id: raw.id_parque ?? raw.id,
    nome: raw.nome,
    lat: Number(raw.latitude),
    lng: Number(raw.longitude),
    capacidade,
    ocupacao,
    taxa,
    livres: Math.max(0, capacidade - ocupacao),
    estado: raw.estado ?? 'Aberto',
    tarifa: raw.tarifa ?? '',
    morada: raw.morada ?? '',
  };
}

/** Gera mock data coerente com ocupação simulada aleatória. */
function buildMockLots() {
  return MOCK_LOTS_SEED.map((seed) => {
    const taxa = Math.random();
    const ocupacao = Math.floor(seed.capacidade * taxa);
    return {
      ...seed,
      ocupacao,
      taxa,
      livres: seed.capacidade - ocupacao,
      estado: taxa >= 0.98 ? 'Lotado' : 'Aberto',
    };
  });
}

/**
 * Devolve a lista de parques normalizada.
 * Tenta a API oficial; em caso de erro, devolve mock data.
 */
export async function fetchParkingLots() {
  try {
    const res = await fetch(`${API_BASE}/parking/lots/`, {
      headers: API_KEY ? { Authorization: `Bearer ${API_KEY}` } : {},
    });
    if (!res.ok) throw new Error(`EMEL API ${res.status}`);
    const json = await res.json();
    const items = Array.isArray(json) ? json : (json.results ?? json.data ?? []);
    return items.map(normalize);
  } catch (err) {
    console.warn('[emel] fallback para mock data:', err.message);
    return buildMockLots();
  }
}
