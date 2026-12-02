import React, { useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import type { MechanicsLabId } from '../../types/brand';
import { MECHANICS_LABS_META } from '../../data/mechanicsLabsMeta';
import { LAB_FURTHER_READING } from '../../data/furtherReading';
import { speakText, stopSpeaking } from '../../utils/readAloud';
import { FurtherReadingGrid } from '../common/FurtherReadingGrid';
import { FourStrokeLab } from './FourStrokeLab';
import { DieselVsGasLab } from './DieselVsGasLab';
import { TurboBoostLab } from './TurboBoostLab';
import { FourByFourLab } from './FourByFourLab';
import { AeroWindTunnelLab } from './AeroWindTunnelLab';
import { AirBrakesLab } from './AirBrakesLab';
import { GearRatiosLab } from './GearRatiosLab';
import { HybridHevLab } from './HybridHevLab';
import { ElectricEvLab } from './ElectricEvLab';
import { CvtTransmissionLab } from './CvtTransmissionLab';
import { RotaryWankelLab } from './RotaryWankelLab';

interface MechanicsLabHostProps {
  labId: MechanicsLabId;
  brandTieIn?: string;
}

export const MechanicsLabHost: React.FC<MechanicsLabHostProps> = ({
  labId,
  brandTieIn,
}) => {
  const meta = MECHANICS_LABS_META[labId];
  const [speaking, setSpeaking] = useState(false);

  const toggleSpeak = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      setSpeaking(true);
      const script = `${meta.title}. ${meta.summary} ${brandTieIn || ''} How it works: ${meta.threeSteps.map((s) => `${s.title}: ${s.detail}`).join('. ')}`;
      speakText(script, () => setSpeaking(false));
    }
  };

  return (
    <div className="space-y-5">
      {/* Header + Read Aloud */}
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 mb-2">
              <span>{meta.badgeEmoji}</span>
              <span>Interactive Mechanics Lab • {meta.difficulty}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {meta.title}
            </h3>
            <p className="text-slate-300 text-sm sm:text-base mt-1 max-w-3xl">
              {meta.summary}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleSpeak}
            className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-sm font-bold text-sky-300 flex items-center gap-2 cursor-pointer shrink-0"
          >
            {speaking ? <Square className="w-4 h-4 fill-current" /> : <Volume2 className="w-4 h-4" />}
            {speaking ? 'Stop Voice' : 'Read Lab Aloud'}
          </button>
        </div>

        {brandTieIn && (
          <div className="mt-4 bg-sky-500/10 border border-sky-400/30 rounded-2xl p-3.5 text-sm text-sky-100">
            <strong className="text-sky-300">Why This Brand Rocks At This:</strong> {brandTieIn}
          </div>
        )}
      </div>

      {/* Playable Simulator Stage */}
      <div className="bg-slate-900/85 border border-slate-700/80 rounded-3xl p-4 sm:p-6">
        {labId === 'four-stroke' && <FourStrokeLab />}
        {labId === 'diesel-vs-gas' && <DieselVsGasLab />}
        {labId === 'turbo-boost' && <TurboBoostLab />}
        {labId === 'four-by-four' && <FourByFourLab />}
        {labId === 'aero-wind-tunnel' && <AeroWindTunnelLab />}
        {labId === 'air-brakes' && <AirBrakesLab />}
        {labId === 'gear-ratios' && <GearRatiosLab />}
        {labId === 'hybrid-hev' && <HybridHevLab />}
        {labId === 'electric-ev' && <ElectricEvLab />}
        {labId === 'cvt-transmission' && <CvtTransmissionLab />}
        {labId === 'rotary-wankel' && <RotaryWankelLab />}
      </div>

      {/* How It Works in 3 Steps + Fun Fact */}
      <div className="grid md:grid-cols-3 gap-3">
        {meta.threeSteps.map((step) => (
          <div
            key={step.title}
            className="bg-slate-900/80 border border-slate-700/70 rounded-2xl p-4"
          >
            <div className="text-2xl mb-1">{step.emoji}</div>
            <div className="font-display font-bold text-amber-300 text-base">
              {step.title}
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
              {step.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-amber-400/10 border border-amber-400/30 rounded-2xl p-4 text-sm text-amber-100">
        <strong className="text-amber-300">🤯 Garage Secret:</strong> {meta.funFact}
      </div>

      <FurtherReadingGrid
        title="📚 Engineering Deep-Dive References"
        subtitle="Want to explore the real physics and mechanical diagrams behind this lab?"
        links={LAB_FURTHER_READING[labId] ?? []}
      />
    </div>
  );
};
