import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import type { BrandSession, ReferenceLink } from '../../../types/brand';
import { TIMELINE_ENRICHMENTS } from '../../../data/timelineEnrichments';
import { VERIFIED_TIMELINE_MEDIA } from '../../../data/timelineMedia';
import { soundEngine } from '../../../utils/soundEngine';

interface TimelineStopProps {
  brand: BrandSession;
}

export const TimelineStop: React.FC<TimelineStopProps> = ({ brand }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setSelectedIdx(0);
  }, [brand.id]);

  const safeIdx = Math.min(selectedIdx, Math.max(0, brand.timeline.length - 1));
  const active = brand.timeline[safeIdx];
  const mediaKey = active ? `${brand.id}:${active.year}` : '';
  const enrichment = mediaKey ? TIMELINE_ENRICHMENTS[mediaKey] : undefined;
  const media = mediaKey ? VERIFIED_TIMELINE_MEDIA[mediaKey] : undefined;

  useEffect(() => {
    setImgLoaded(false);
    setImgFailed(false);
  }, [brand.id, safeIdx, media?.imageUrl]);

  const eraTag = active?.eraTag ?? enrichment?.eraTag;
  const highlights = active?.highlights ?? enrichment?.highlights ?? [];
  const imageCaption = active?.imageCaption ?? enrichment?.imageCaption ?? active?.title;

  const refLinks: ReferenceLink[] = [];
  if (media?.wikiUrl) {
    refLinks.push({
      title: `${media.pageTitle || active?.wikiPageTitle || active?.title} — History`,
      url: media.wikiUrl,
      source: 'Wikipedia',
      emoji: active?.emoji || '📖',
      description: `Read the full historical background and specifications behind ${brand.name}'s ${active?.year} milestone.`,
    });
  }
  const extraRefs = active?.references ?? enrichment?.extraRefs ?? [];
  for (const r of extraRefs) {
    if (!refLinks.some((existing) => existing.url === r.url)) {
      refLinks.push(r);
    }
  }

  const progressPct =
    brand.timeline.length > 1
      ? Math.round((safeIdx / (brand.timeline.length - 1)) * 100)
      : 100;

  return (
    <div className="space-y-5">
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              ⏳ Time Machine: How {brand.name} Made History
            </h3>
            <p className="text-sm text-slate-300">
              Tap each milestone year along the track for photos, key engineering moments, and reference articles!
            </p>
          </div>
          <span className="font-mono-tech text-xs px-3 py-1 rounded-full bg-slate-800 text-amber-300 border border-slate-700">
            Milestone {safeIdx + 1} of {brand.timeline.length}
          </span>
        </div>

        {/* Track Progress Indicator */}
        <div className="h-1.5 w-full rounded-full bg-slate-950 overflow-hidden border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-300"
            style={{ width: `${Math.max(12, progressPct)}%` }}
          />
        </div>

        {/* Horizontal Year Selector */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {brand.timeline.map((item, idx) => {
            const isSelected = idx === safeIdx;
            return (
              <button
                key={`${item.year}-${idx}`}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedIdx(idx);
                }}
                className={`shrink-0 px-4 py-3 rounded-2xl border-2 text-left transition cursor-pointer min-w-[140px] ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-lg scale-[1.02]'
                    : 'bg-slate-950/80 text-slate-200 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="text-xl mb-0.5">{item.emoji}</div>
                <div className="font-mono-tech text-xs font-extrabold">
                  {item.year}
                </div>
                <div className="text-xs font-bold line-clamp-1">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Two-Column Rich History Spotlight */}
        {active && (
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 sm:p-6 space-y-5">
            <div className="grid lg:grid-cols-12 gap-5 items-start">
              {/* Left / Top: Historical Photo */}
              <div className="lg:col-span-5 space-y-2">
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/80">
                  {media?.imageUrl && !imgFailed ? (
                    <>
                      {!imgLoaded && (
                        <div className="absolute inset-0 animate-pulse bg-slate-800/80 flex items-center justify-center text-xs text-slate-400">
                          Loading archive photo...
                        </div>
                      )}
                      <img
                        key={media.imageUrl}
                        src={media.imageUrl}
                        alt={`${brand.name} ${active.year} - ${active.title}`}
                        loading="lazy"
                        onLoad={() => setImgLoaded(true)}
                        onError={() => setImgFailed(true)}
                        className={`w-full h-full object-cover transition-opacity duration-300 ${
                          imgLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </>
                  ) : (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center p-4 text-center"
                      style={{
                        background: `radial-gradient(circle at top, ${brand.accentPrimary}33, #0f172a 75%)`,
                      }}
                    >
                      <div className="text-5xl mb-2">{active.emoji}</div>
                      <div className="font-mono-tech text-xs font-bold text-amber-300">
                        YEAR {active.year}
                      </div>
                      <div className="font-display text-sm font-bold text-white mt-0.5">
                        {active.title}
                      </div>
                    </div>
                  )}

                  <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-950/85 border border-slate-700 font-mono-tech text-[11px] font-bold text-amber-300">
                    {active.year}
                  </div>
                </div>

                {imageCaption && (
                  <p className="text-xs text-slate-300 leading-snug">
                    {imageCaption}
                  </p>
                )}
                {media?.attribution && !imgFailed && (
                  <p className="text-[10px] text-slate-500 truncate">
                    📷 {media.attribution}
                  </p>
                )}
              </div>

              {/* Right: Story, Highlights & Reference Links */}
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="font-mono-tech text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">
                      YEAR {active.year}
                    </span>
                    {eraTag && (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30">
                        {active.emoji} {eraTag}
                      </span>
                    )}
                  </div>
                  <h4 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {active.title}
                  </h4>
                  <p className="text-slate-200 text-sm sm:text-base mt-2 leading-relaxed">
                    {active.description}
                  </p>
                </div>

                {/* Highlights */}
                {highlights.length > 0 && (
                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                      ✨ What Made {active.year} Historic
                    </div>
                    <ul className="space-y-1.5">
                      {highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Year References & Further Reading */}
                {refLinks.length > 0 && (
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-300">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Explore This Milestone — Verified References</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {refLinks.map((ref) => (
                        <a
                          key={ref.url}
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group bg-slate-900 hover:bg-slate-800/90 border border-slate-700/80 hover:border-sky-400/70 rounded-xl p-3 flex flex-col justify-between gap-2 transition"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-lg">{ref.emoji}</span>
                              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30">
                                {ref.source}
                              </span>
                            </div>
                            <div className="font-display font-bold text-sm text-white group-hover:text-sky-300 transition leading-snug">
                              {ref.title}
                            </div>
                            <p className="text-[11px] text-slate-400 leading-snug line-clamp-2">
                              {ref.description}
                            </p>
                          </div>
                          <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300">
                            <span>Open Reference</span>
                            <ExternalLink className="w-3 h-3" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Prev / Next Milestone Stepper */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedIdx((i) => Math.max(0, i - 1));
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs sm:text-sm font-bold text-slate-200 disabled:opacity-35 inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed hover:border-slate-500"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Earlier Milestone</span>
              </button>

              <button
                type="button"
                disabled={safeIdx >= brand.timeline.length - 1}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedIdx((i) => Math.min(brand.timeline.length - 1, i + 1));
                }}
                className="px-3.5 py-2 rounded-xl bg-slate-900 border border-amber-400/50 text-xs sm:text-sm font-bold text-amber-300 disabled:opacity-35 inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed hover:bg-amber-400/15"
              >
                <span>Next Milestone</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Special Explainer for Disappeared Brands */}
      {brand.disappearedStory && (
        <div className="bg-rose-950/35 border-2 border-rose-400/50 rounded-3xl p-5 sm:p-6 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-wider text-rose-300">
            🕰️ Time Capsule Mystery
          </div>
          <h4 className="font-display text-2xl font-bold text-white">
            {brand.disappearedStory.headline}
          </h4>
          <ul className="space-y-2 text-sm text-rose-100">
            {brand.disappearedStory.reasons.map((r) => (
              <li key={r} className="flex items-start gap-2">
                <span className="text-amber-300 font-bold">•</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <div className="bg-slate-950/60 border border-rose-400/30 rounded-2xl p-3.5 text-xs sm:text-sm text-amber-200">
            <strong>Today:</strong> {brand.disappearedStory.legacyToday}
          </div>
        </div>
      )}
    </div>
  );
};
