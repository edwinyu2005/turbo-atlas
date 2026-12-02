import React, { useState } from 'react';
import { ProgressProvider } from './context/ProgressContext';
import { DEEP_BRANDS_BY_ID } from './data/brands';
import { SidebarNav, type AppTab } from './components/layout/SidebarNav';
import { HomeHubView } from './components/home/HomeHubView';
import { WorldAtlasView } from './components/atlas/WorldAtlasView';
import { BrandSessionView } from './components/session/BrandSessionView';
import { WorkshopHubView } from './components/mechanics/WorkshopHubView';
import { GaragePassportView } from './components/garage/GaragePassportView';
import { PlayHubView } from './components/play/PlayHubView';
import { ErrorBoundary } from './components/common/ErrorBoundary';

const TurboAtlasShell: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [activeBrandId, setActiveBrandId] = useState<string | null>(null);

  const activeBrand = activeBrandId ? DEEP_BRANDS_BY_ID[activeBrandId] : null;

  const handleSelectTab = (tab: AppTab) => {
    setActiveBrandId(null);
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-[#262421] text-[#f5f3ef] flex flex-col md:flex-row">
      <SidebarNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        inSession={Boolean(activeBrand)}
      />

      <main className="flex-1 min-w-0 w-full px-4 sm:px-7 py-5 sm:py-7 pb-24 md:pb-8">
        <ErrorBoundary
          key={`${activeTab}-${activeBrandId ?? 'home'}`}
          onReset={() => {
            setActiveBrandId(null);
            setActiveTab('home');
          }}
        >
          {activeBrand ? (
            <div className="max-w-6xl mx-auto">
              <BrandSessionView
                brand={activeBrand}
                onExitToAtlas={() => setActiveBrandId(null)}
                onGoToGarage={() => {
                  setActiveBrandId(null);
                  setActiveTab('garage');
                }}
              />
            </div>
          ) : (
            <>
              {activeTab === 'home' && (
                <HomeHubView
                  onStartBrand={(id) => setActiveBrandId(id)}
                  onNavigateTab={handleSelectTab}
                />
              )}
              {activeTab === 'explore' && (
                <WorldAtlasView onStartSession={(id) => setActiveBrandId(id)} />
              )}
              {activeTab === 'play' && <PlayHubView />}
              {activeTab === 'learn' && <WorkshopHubView />}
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
