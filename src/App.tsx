import React, { useState } from 'react';
import { ProgressProvider } from './context/ProgressContext';
import { DEEP_BRANDS_BY_ID } from './data/brands';
import { TopNav, type AppTab } from './components/layout/TopNav';
import { WorldAtlasView } from './components/atlas/WorldAtlasView';
import { BrandSessionView } from './components/session/BrandSessionView';
import { WorkshopHubView } from './components/mechanics/WorkshopHubView';
import { GaragePassportView } from './components/garage/GaragePassportView';
import { StatShowdownView } from './components/game/StatShowdownView';
import { ArcadeHubView } from './components/arcade/ArcadeHubView';
import { ErrorBoundary } from './components/common/ErrorBoundary';

const TurboAtlasShell: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('atlas');
  const [activeBrandId, setActiveBrandId] = useState<string | null>(null);

  const activeBrand = activeBrandId ? DEEP_BRANDS_BY_ID[activeBrandId] : null;

  const handleSelectTab = (tab: AppTab) => {
    setActiveBrandId(null);
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <TopNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        inSession={Boolean(activeBrand)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-7">
        <ErrorBoundary
          key={`${activeTab}-${activeBrandId ?? 'home'}`}
          onReset={() => {
            setActiveBrandId(null);
            setActiveTab('atlas');
          }}
        >
          {activeBrand ? (
            <BrandSessionView
              brand={activeBrand}
              onExitToAtlas={() => setActiveBrandId(null)}
              onGoToGarage={() => {
                setActiveBrandId(null);
                setActiveTab('garage');
              }}
            />
          ) : (
            <>
              {activeTab === 'atlas' && (
                <WorldAtlasView onStartSession={(id) => setActiveBrandId(id)} />
              )}
              {activeTab === 'workshop' && <WorkshopHubView />}
              {activeTab === 'arcade' && <ArcadeHubView />}
              {activeTab === 'showdown' && <StatShowdownView />}
              {activeTab === 'garage' && (
                <GaragePassportView
                  onStartBrand={(id) => setActiveBrandId(id)}
                />
              )}
            </>
          )}
        </ErrorBoundary>
      </main>
    </div>
  );
};

export function App() {
  return (
    <ProgressProvider>
      <TurboAtlasShell />
    </ProgressProvider>
  );
}

export default App;
