import React from 'react';

export default function StatusBadge({ taxa, estado }) {
  let color = 'bg-green-500/20 text-green-300';
  let label = `${Math.round((taxa ?? 0) * 100)}%`;

  if (estado === 'Fechado') {
    color = 'bg-gray-500/20 text-gray-300';
    label = 'Fechado';
  } else if (estado === 'Lotado' || taxa > 0.85) {
    color = 'bg-red-500/20 text-red-300';
    label = estado === 'Lotado' ? 'Lotado' : label;
  } else if (taxa >= 0.6) {
    color = 'bg-yellow-500/20 text-yellow-300';
  }

  return (
    <span
      className={`font-mono rounded-full px-2 py-0.5 text-[11px] font-medium ${color}`}
    >
      {label}
    </span>
  );
}
