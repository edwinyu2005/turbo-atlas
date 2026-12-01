import React, { useState } from 'react';
import { Film, ExternalLink, CheckCircle2 } from 'lucide-react';
import type { BrandSession } from '../../../types/brand';
import { useProgress } from '../../../context/ProgressContext';
import { VERIFIED_VIDEOS } from '../../../data/verifiedVideos';
import { soundEngine } from '../../../utils/soundEngine';

interface VideoTheaterStopProps {
  brand: BrandSession;
}

export const VideoTheaterStop: React.FC<VideoTheaterStopProps> = ({ brand }) => {
  const { progress } = useProgress();
  const [fallbackMode, setFallbackMode] = useState(false);
  const [clipIdx, setClipIdx] = useState(0);

  const verifiedList = VERIFIED_VIDEOS[brand.id];
  const clips =
    verifiedList && verifiedList.length > 0
      ? verifiedList.map((v) => ({
          youtubeId: v.youtubeId,
          title: v.title,
          authorName: v.authorName,
          caption: v.caption,
          highlights: v.highlights,
        }))
      : brand.videos.map((v) => ({
          youtubeId: v.youtubeId,
          title: v.title,
          authorName: 'YouTube',
          caption: v.caption,
          highlights: v.highlights,
        }));

  const safeIdx = Math.min(clipIdx, Math.max(0, clips.length - 1));
  const activeClip = clips[safeIdx];

  return (
    <div className="space-y-5">
      <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl font-bold text-white flex items-center gap-2">
              <Film className="w-6 h-6 text-amber-400" />
              <span>Action Theater: See {brand.name} in Motion!</span>
            </h3>
            <p className="text-sm text-slate-300 mt-0.5">
              Verified playable video clips — switch between clips below or open directly on YouTube!
            </p>
          </div>
          {progress.showVideos && (
            <button
              type="button"
              onClick={() => setFallbackMode((f) => !f)}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-500 cursor-pointer"
            >
              {fallbackMode ? 'Show Video Player' : 'Offline Storyboard Mode'}
            </button>
          )}
        </div>

        {/* Multi-Clip Switcher */}
        {clips.length > 1 && (
          <div className="flex flex-wrap gap-2">
            {clips.map((c, idx) => (
              <button
                key={c.youtubeId}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setClipIdx(idx);
                }}
                className={`px-3.5 py-2 rounded-2xl text-xs font-bold border transition cursor-pointer ${
                  safeIdx === idx
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                    : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-slate-500'
                }`}
              >
                🎬 Clip {idx + 1}: {c.title.slice(0, 46)}
                {c.title.length > 46 ? '…' : ''}
              </button>
            ))}
          </div>
        )}

        {activeClip && (
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-display text-lg sm:text-xl font-bold text-amber-300">
                  {activeClip.title}
                </h4>
                <div className="text-xs text-slate-400">
                  Channel: <span className="text-slate-200 font-semibold">{activeClip.authorName}</span>
                </div>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${activeClip.youtubeId}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-400/40 text-xs font-bold text-rose-200"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {progress.showVideos && !fallbackMode ? (
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-700">
                <iframe
                  key={activeClip.youtubeId}
                  title={activeClip.title}
                  src={`https://www.youtube-nocookie.com/embed/${activeClip.youtubeId}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            ) : (
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950/70 border border-slate-700 p-6 text-center space-y-3">
                <div className="text-4xl">🎬</div>
                <div className="font-display text-lg font-bold text-white">
                  {progress.showVideos
                    ? 'Offline Action Storyboard'
                    : 'Video Embeds Turned Off in Settings'}
                </div>
                <p className="text-sm text-slate-300 max-w-lg mx-auto">
                  {activeClip.caption}
                </p>
              </div>
            )}

            <p className="text-sm text-slate-300">{activeClip.caption}</p>

            <div className="grid sm:grid-cols-2 gap-2.5">
              {activeClip.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-2 bg-slate-900 border border-slate-800 rounded-xl p-3 text-xs sm:text-sm text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
