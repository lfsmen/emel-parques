import React, { useEffect, useState } from 'react';
import StatusBadge from './StatusBadge.jsx';

function formatAgo(date) {
  if (!date) return '—';
  const s = Math.floor((Date.now() - date.getTime()) / 1000);
  if (s < 60) return `há ${s}s`;
  const m = Math.floor(s / 60);
  return `há ${m}min`;
}

export default function Sidebar({
  lots,
  selectedId,
  onSelect,
  loading,
  error,
  lastUpdated,
}) {
  const [, force] = useState(0);
  // Re-render a cada segundo para atualizar o "há X seg"
  useEffect(() => {
    const t = setInterval(() => force((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);

  const sorted = [...lots].sort((a, b) => b.livres - a.livres);

  return (
    <aside className="flex w-full shrink-0 flex-col border-r border-white/5 bg-surface md:w-80 md:h-full">
      <header className="border-b border-white/5 px-4 py-4">
        <h1 className="font-mono text-lg font-bold text-accent">
          lisboa · parques
        </h1>
        <p className="text-xs opacity-60">EMEL — ocupação em tempo real</p>
      </header>

      {error && (
        <div className="bg-yellow-900/40 px-4 py-2 text-xs text-yellow-200">
          Dados podem estar desatualizados — {error}
        </div>
      )}

      <ul className="flex-1 overflow-y-auto">
        {loading && lots.length === 0 && (
          <li className="p-4 text-sm opacity-60">A carregar…</li>
        )}
        {sorted.map((lot) => {
          const active = lot.id === selectedId;
          return (
            <li key={lot.id}>
              <button
                type="button"
                onClick={() => onSelect(lot.id)}
                className={`flex w-full items-center justify-between gap-3 border-b border-white/5 px-4 py-3 text-left transition hover:bg-white/5 ${
                  active ? 'bg-white/10' : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{lot.nome}</div>
                  <div className="font-mono text-xs opacity-60">
                    {lot.livres} livres · {lot.capacidade} total
                  </div>
                </div>
                <StatusBadge taxa={lot.taxa} estado={lot.estado} />
              </button>
            </li>
          );
        })}
      </ul>

      <footer className="border-t border-white/5 px-4 py-3 font-mono text-[11px] opacity-60">
        Atualizado {formatAgo(lastUpdated)}
      </footer>
    </aside>
  );
}
