import React, { useState } from 'react';
import { Scene } from './components/Scene';
import { Overlay } from './components/Overlay';
import { TreeMode } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<TreeMode>('FORMED');

  const toggleMode = () => {
    setMode((prev) => (prev === 'FORMED' ? 'CHAOS' : 'FORMED'));
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden selection:bg-yellow-500/30">
      {/* The 3D Layer */}
      <div className="absolute inset-0 z-0">
        <Scene mode={mode} />
      </div>
      
      {/* The UI Layer */}
      <Overlay mode={mode} onToggleMode={toggleMode} />
    </div>
  );
};

export default App;