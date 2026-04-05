import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

/** Devolve a cor correspondente ao nível de ocupação. */
function colorFor(taxa, estado) {
  if (estado === 'Fechado') return '#6b7280';
  if (estado === 'Lotado' || taxa > 0.85) return '#ef4444';
  if (taxa >= 0.6) return '#facc15';
  return '#4ade80';
}

/** Cria um DivIcon circular SVG para o marcador. */
function buildIcon(color, selected) {
  const size = selected ? 28 : 22;
  const stroke = selected ? '#ffffff' : '#0f1117';
  const html = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" fill="${color}" stroke="${stroke}" stroke-width="2"/>
      <text x="12" y="16" text-anchor="middle" font-family="DM Mono, monospace"
            font-size="11" font-weight="700" fill="#0f1117">P</text>
    </svg>
  `;
  return L.divIcon({
    html,
    className: 'parking-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

export default function ParkingMarker({ lot, isSelected, onClick }) {
  const color = colorFor(lot.taxa, lot.estado);
  const icon = buildIcon(color, isSelected);
  const gmaps = `https://www.google.com/maps/dir/?api=1&destination=${lot.lat},${lot.lng}`;

  return (
    <Marker
      position={[lot.lat, lot.lng]}
      icon={icon}
      eventHandlers={{ click: onClick }}
    >
      <Popup>
        <div className="font-sans text-sm">
          <div className="font-bold text-base">{lot.nome}</div>
          <div className="font-mono mt-1">
            {lot.livres} / {lot.capacidade} lugares livres
          </div>
          <div className="font-mono text-xs opacity-70">
            {Math.round(lot.taxa * 100)}% ocupado
          </div>
          {lot.morada && <div className="mt-1 text-xs">{lot.morada}</div>}
          {lot.tarifa && <div className="text-xs opacity-70">{lot.tarifa}</div>}
          <a
            href={gmaps}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-xs underline"
          >
            Direções no Google Maps →
          </a>
        </div>
      </Popup>
    </Marker>
  );
}
