import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import ParkingMarker from './ParkingMarker.jsx';

const LISBOA_CENTER = [38.7169, -9.1399];
const DEFAULT_ZOOM = 13;

export default function Map({ lots, selectedId, onSelect }) {
  return (
    <MapContainer
      center={LISBOA_CENTER}
      zoom={DEFAULT_ZOOM}
      scrollWheelZoom
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />
      {lots.map((lot) => (
        <ParkingMarker
          key={lot.id}
          lot={lot}
          isSelected={lot.id === selectedId}
          onClick={() => onSelect(lot.id)}
        />
      ))}
    </MapContainer>
  );
}
