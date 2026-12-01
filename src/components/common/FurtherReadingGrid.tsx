import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import type { ReferenceLink } from '../../types/brand';

interface FurtherReadingGridProps {
  title?: string;
  subtitle?: string;
  links: ReferenceLink[];
}

export const FurtherReadingGrid: React.FC<FurtherReadingGridProps> = ({
  title = 'Explore More & Cool Deep-Dives',
  subtitle = 'Verified museums, engineering guides, and fun stories to keep exploring!',
  links,
}) => {
  if (!links || links.length === 0) return null;

  return (
    <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="p-2 rounded-xl bg-sky-500/20 text-sky-300">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">{subtitle}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {links.map((item) => (
          <a
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="group bg-slate-950/85 hover:bg-slate-900 border border-slate-800 hover:border-sky-400/70 rounded-2xl p-4 flex flex-col justify-between gap-2.5 transition"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-2xl">{item.emoji}</span>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30">
                  {item.source}
                </span>
              </div>
              <div className="font-display font-bold text-base text-white group-hover:text-sky-300 transition leading-snug">
                {item.title}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 pt-1">
              <span>Open Article</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
