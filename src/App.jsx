import React, { useState } from 'react';
import Map from './components/Map.jsx';
import Sidebar from './components/Sidebar.jsx';
import useParkingData from './hooks/useParkingData.js';

export default function App() {
  const { lots, loading, error, lastUpdated } = useParkingData();
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="flex h-full w-full flex-col md:flex-row">
      <Sidebar
        lots={lots}
        selectedId={selectedId}
        onSelect={setSelectedId}
        loading={loading}
        error={error}
        lastUpdated={lastUpdated}
      />
      <main className="relative flex-1">
        <Map
          lots={lots}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </main>
    </div>
  );
}
