import { useEffect, useRef, useState } from 'react';
import { fetchParkingLots } from '../services/emel.js';

const POLLING_INTERVAL = Number(
  import.meta.env.VITE_POLLING_INTERVAL ?? 60000,
);

/**
 * Hook que faz fetch inicial + polling dos parques EMEL.
 * Faz fallback para mock data se a API falhar e mantém o
 * último estado conhecido em caso de erro subsequente.
 */
export default function useParkingData() {
  const [lots, setLots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await fetchParkingLots();
        if (cancelled) return;
        setLots(data);
        setLastUpdated(new Date());
        setError(null);
      } catch (err) {
        if (cancelled) return;
        setError(err.message ?? 'Erro ao obter dados');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    intervalRef.current = setInterval(load, POLLING_INTERVAL);

    return () => {
      cancelled = true;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return { lots, loading, error, lastUpdated };
}
