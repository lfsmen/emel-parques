# Lisboa Parques — EMEL Parking Map

Aplicação web que mostra em tempo real a ocupação dos parques de
estacionamento da EMEL em Lisboa num mapa interativo.

## Setup

```bash
npm install
cp .env.example .env   # adicionar VITE_EMEL_API_KEY
npm run dev
```

## Stack

- React + Vite
- Tailwind CSS
- react-leaflet (tiles Carto Dark Matter)
- `fetch` nativo para a API EMEL Open Data

## Estrutura

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── components/
│   ├── Map.jsx
│   ├── ParkingMarker.jsx
│   ├── Sidebar.jsx
│   └── StatusBadge.jsx
├── hooks/
│   └── useParkingData.js
└── services/
    └── emel.js
```

## Notas

- Sem chave API → `services/emel.js` faz fallback para mock data
  com 8 parques reais de Lisboa e ocupação simulada.
- Polling a cada 60s (configurável via `VITE_POLLING_INTERVAL`).
- Proxy `/api/emel` disponível no `vite.config.js` para dev local
  caso a API da EMEL bloqueie CORS.
