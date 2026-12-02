import React, { useMemo, useRef, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldData from 'world-atlas/countries-110m.json';
import { ZoomIn, ZoomOut, RotateCcw, LocateFixed } from 'lucide-react';
import type { BrandSession, QuickPeekBrand } from '../../types/brand';
import {
  AUTO_POWERHOUSE_COUNTRY_IDS,
  BRAND_GEO_COORDS,
} from '../../data/brandGeoCoords';
import { soundEngine } from '../../utils/soundEngine';

interface InteractiveWorldMapProps {
  deepBrands: BrandSession[];
  quickBrands: QuickPeekBrand[];
  completedBrandIds: string[];
  spinHighlightId: string | null;
  onSelectDeep: (brandId: string) => void;
  onSelectQuick: (brand: QuickPeekBrand) => void;
}

interface RegionPreset {
  id: string;
  label: string;
  emoji: string;
  zoom: number;
  lonLat: [number, number];
}

const MAP_W = 1000;
const MAP_H = 500;

const REGION_PRESETS: RegionPreset[] = [
  { id: 'world', label: 'Whole World', emoji: '🌍', zoom: 1, lonLat: [10, 15] },
  { id: 'europe', label: 'Europe', emoji: '🇪🇺', zoom: 3.4, lonLat: [10, 49] },
  { id: 'east-asia', label: 'East Asia', emoji: '🌏', zoom: 3.1, lonLat: [121, 35] },
  { id: 'india-mena', label: 'India & MENA', emoji: '🇮🇳', zoom: 3.2, lonLat: [72, 23] },
  { id: 'americas', label: 'North America', emoji: '🌎', zoom: 2.6, lonLat: [-94, 38] },
];

export const InteractiveWorldMap: React.FC<InteractiveWorldMapProps> = ({
  deepBrands,
  quickBrands,
  completedBrandIds,
  spinHighlightId,
  onSelectDeep,
  onSelectQuick,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [activePreset, setActivePreset] = useState('world');
  const [hovered, setHovered] = useState<{
    name: string;
    country: string;
    flag: string;
    status: string;
    isDeep: boolean;
    x: number;
    y: number;
  } | null>(null);

  const dragRef = useRef<{
    dragging: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
  }>({
    dragging: false,
    moved: false,
    startX: 0,
    startY: 0,
    origPanX: 0,
    origPanY: 0,
  });

  // Build Natural Earth projection & country vector features once
  const { countriesGeo, countryPaths, graticulePath, projection } = useMemo(() => {
    const topology = worldData as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const countries = feature(topology, topology.objects.countries);
    const proj = geoNaturalEarth1().fitExtent(
      [
        [14, 14],
        [MAP_W - 14, MAP_H - 14],
      ],
      countries
    );
    const pathGen = geoPath(proj);
    const paths = countries.features.map((f, i) => ({
      key: String(f.id ?? i),
      id: String(f.id ?? ''),
      d: pathGen(f) ?? '',
      isAutoHub: AUTO_POWERHOUSE_COUNTRY_IDS.has(String(f.id ?? '')),
    }));
    const grat = pathGen(geoGraticule10()) ?? '';
    return {
      countriesGeo: countries,
      countryPaths: paths,
      graticulePath: grat,
      projection: proj,
    };
  }, []);

  void countriesGeo;

  const clampPan = (px: number, py: number, z: number) => {
    const maxOffsetX = (MAP_W * (z - 1)) / 2 + 40;
    const maxOffsetY = (MAP_H * (z - 1)) / 2 + 30;
    return {
      x: Math.max(-maxOffsetX, Math.min(maxOffsetX, px)),
      y: Math.max(-maxOffsetY, Math.min(maxOffsetY, py)),
    };
  };

  const applyZoom = (nextZoom: number, focalSvg?: { x: number; y: number }) => {
    const clampedZ = Math.max(1, Math.min(6, Number(nextZoom.toFixed(2))));
    if (clampedZ === 1) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      setActivePreset('world');
      return;
    }
    setActivePreset('');
    if (focalSvg) {
      const dx = focalSvg.x - MAP_W / 2;
      const dy = focalSvg.y - MAP_H / 2;
      const scaleRatio = clampedZ / zoom;
      const nextPan = clampPan(
        dx - (dx - pan.x) * scaleRatio,
        dy - (dy - pan.y) * scaleRatio,
        clampedZ
      );
      setZoom(clampedZ);
      setPan(nextPan);
    } else {
      setZoom(clampedZ);
      setPan((p) => clampPan(p.x, p.y, clampedZ));
    }
  };

  const focusPreset = (preset: RegionPreset) => {
    soundEngine.playClick();
    setActivePreset(preset.id);
    if (preset.zoom === 1) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      return;
    }
    const projected = projection(preset.lonLat);
    if (!projected) return;
    const [px, py] = projected;
    const targetPan = clampPan(
      (MAP_W / 2 - px) * preset.zoom,
      (MAP_H / 2 - py) * preset.zoom,
      preset.zoom
    );
    setZoom(preset.zoom);
    setPan(targetPan);
  };

  const getSvgPoint = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return { x: MAP_W / 2, y: MAP_H / 2 };
    return {
      x: ((clientX - rect.left) / rect.width) * MAP_W,
      y: ((clientY - rect.top) / rect.height) * MAP_H,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest('button, [data-map-pin="true"]')) return;
    dragRef.current = {
      dragging: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dxPx = e.clientX - dragRef.current.startX;
    const dyPx = e.clientY - dragRef.current.startY;
    if (Math.abs(dxPx) > 3 || Math.abs(dyPx) > 3) {
      dragRef.current.moved = true;
    }
    const scaleX = MAP_W / rect.width;
    const scaleY = MAP_H / rect.height;
    setPan(
      clampPan(
        dragRef.current.origPanX + dxPx * scaleX,
        dragRef.current.origPanY + dyPx * scaleY,
        zoom
      )
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current.dragging) {
      dragRef.current.dragging = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if not captured
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.24 : 0.8;
    applyZoom(zoom * factor, getSvgPoint(e.clientX, e.clientY));
  };

  const pinInvScale = 1 / Math.pow(zoom, 0.72);
  const showQuickLabels = zoom >= 2.4;
  const showDeepLabels = zoom >= 1.75;
  const ANCHOR_DEEP_IDS = new Set([
    'ferrari',
    'porsche',
    'toyota',
    'byd',
    'tata',
    'ford',
    'tesla',
    'bmw',
    'volvo',
    'mclaren',
  ]);

  // Project brand markers
  const projectedQuick = useMemo(
    () =>
      quickBrands
        .map((b) => {
          const coords = BRAND_GEO_COORDS[b.id];
          const pt = coords ? projection(coords) : null;
          if (!pt) return null;
          return { brand: b, x: pt[0], y: pt[1] };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
    [quickBrands, projection]
  );

  const projectedDeep = useMemo(
    () =>
      deepBrands
        .map((b) => {
          const coords = BRAND_GEO_COORDS[b.id];
          const pt = coords ? projection(coords) : null;
          if (!pt) return null;
          return { brand: b, x: pt[0], y: pt[1] };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null),
    [deepBrands, projection]
  );

  // Transform around center of SVG viewBox (500, 250)
  const mapTransform = `translate(${MAP_W / 2 + pan.x}, ${MAP_H / 2 + pan.y}) scale(${zoom}) translate(${-MAP_W / 2}, ${-MAP_H / 2})`;

  return (
    <div className="mt-5 bg-slate-950/90 border border-slate-700/80 rounded-2xl p-3 space-y-2.5">
      {/* Map Toolbar: Region Quick-Zoom + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-extrabold text-slate-300 mr-1 inline-flex items-center gap-1">
            <LocateFixed className="w-3.5 h-3.5 text-amber-400" />
            Zoom Region:
          </span>
          {REGION_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => focusPreset(preset)}
              className={`px-2.5 py-1 rounded-full text-xs font-bold border transition cursor-pointer ${
                activePreset === preset.id
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                  : 'bg-slate-900 text-slate-200 border-slate-700 hover:border-slate-500'
              }`}
            >
              {preset.emoji} {preset.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-400 inline-block ring-2 ring-amber-400/40" />
            Full Session ({deepBrands.length})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
            Quick-Peek ({quickBrands.length})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />
            Disappeared ⏳
          </span>
        </div>
      </div>

      {/* Main Interactive Map Canvas */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        onDoubleClick={(e) => applyZoom(zoom * 1.6, getSvgPoint(e.clientX, e.clientY))}
        className="relative w-full aspect-[2/1] min-h-[290px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-slate-800 bg-[#071526] select-none cursor-grab active:cursor-grabbing touch-none"
      >
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="w-full h-full block">
          <defs>
            <radialGradient id="oceanGlow" cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#0f294a" />
              <stop offset="100%" stopColor="#050d1a" />
            </radialGradient>
          </defs>

          {/* Ocean Background */}
          <rect x="0" y="0" width={MAP_W} height={MAP_H} fill="url(#oceanGlow)" />

          {/* Pan + Zoom Layer */}
          <g transform={mapTransform}>
            {/* Latitude/Longitude Graticule */}
            <path
              d={graticulePath}
              fill="none"
              stroke="rgba(148, 163, 184, 0.10)"
              strokeWidth={0.75 / zoom}
            />

            {/* Real World Country Vector Polygons */}
            {countryPaths.map((c) => (
              <path
                key={c.key}
                d={c.d}
                fill={c.isAutoHub ? '#243b55' : '#162538'}
                stroke="#3b5370"
                strokeWidth={0.65 / Math.sqrt(zoom)}
                className="transition-colors duration-200 hover:fill-[#2d4a6b]"
              />
            ))}

            {/* Quick-Peek Brand Dots */}
            {projectedQuick.map(({ brand, x, y }) => {
              const isRetired = brand.status === 'disappeared';
              return (
                <g
                  key={brand.id}
                  data-map-pin="true"
                  transform={`translate(${x}, ${y}) scale(${pinInvScale})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    soundEngine.playClick();
                    onSelectQuick(brand);
                  }}
                  onMouseEnter={() =>
                    setHovered({
                      name: brand.name,
                      country: brand.country,
                      flag: brand.flagEmoji,
                      status: isRetired
                        ? `${brand.foundedYear}–${brand.defunctYear}`
                        : `Est. ${brand.foundedYear}`,
                      isDeep: false,
                      x,
                      y,
                    })
                  }
                  onMouseLeave={() => setHovered(null)}
                  className="cursor-pointer"
                >
                  <circle r="10" fill="transparent" />
                  <circle
                    r="4.2"
                    fill={isRetired ? '#fb7185' : '#38bdf8'}
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                  {showQuickLabels && (
                    <text
                      y="-7"
                      textAnchor="middle"
                      fill={isRetired ? '#fecdd3' : '#e0f2fe'}
                      fontSize="8.5"
                      fontWeight="700"
                      style={{ paintOrder: 'stroke', stroke: '#050d1a', strokeWidth: '2.5px' }}
                    >
                      {brand.name}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Deep Interactive Session Pins */}
            {projectedDeep.map(({ brand, x, y }) => {
              const done = completedBrandIds.includes(brand.id);
              const isSpin = spinHighlightId === brand.id;
              const isRetired = brand.status === 'disappeared';
              const showBadgePill =
                showDeepLabels ||
                isSpin ||
                hovered?.name === brand.name ||
                ANCHOR_DEEP_IDS.has(brand.id);
              const pinFill = done
                ? '#34d399'
                : isRetired
                  ? '#f43f5e'
                  : '#fbbf24';

              return (
                <g
                  key={brand.id}
                  data-map-pin="true"
                  transform={`translate(${x}, ${y}) scale(${pinInvScale * (isSpin ? 1.35 : 1)})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    soundEngine.playClick();
                    onSelectDeep(brand.id);
                  }}
                  onMouseEnter={() =>
                    setHovered({
                      name: brand.name,
                      country: brand.country,
                      flag: brand.flagEmoji,
                      status: 'Full Interactive Mission ⭐',
                      isDeep: true,
                      x,
                      y,
                    })
                  }
                  onMouseLeave={() => setHovered(null)}
                  className="cursor-pointer"
                >
                  <circle r="14" fill="transparent" />
                  <circle r="11" fill={pinFill} opacity="0.22" />
                  <circle
                    r="6"
                    fill={pinFill}
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                  {showBadgePill && (
                    <>
                      <rect
                        x="-28"
                        y="-21"
                        width="56"
                        height="13"
                        rx="6.5"
                        fill="#0f172a"
                        fillOpacity="0.9"
                        stroke={pinFill}
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="-11.8"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="8"
                        fontWeight="800"
                      >
                        {brand.flagEmoji} {brand.name.split(' ')[0]}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
          </g>
        </svg>

        {/* Floating Zoom Controls (Top Right) */}
        <div className="absolute top-3 right-3 z-20 flex flex-col gap-1.5 bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-2xl p-1.5 shadow-xl">
          <button
            type="button"
            onClick={() => applyZoom(zoom * 1.45)}
            title="Zoom In"
            aria-label="Zoom In"
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-white flex items-center justify-center transition cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="text-center font-mono-tech text-[10px] font-bold text-amber-300 py-0.5">
            {zoom.toFixed(1)}×
          </div>
          <button
            type="button"
            onClick={() => applyZoom(zoom / 1.45)}
            title="Zoom Out"
            aria-label="Zoom Out"
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-white flex items-center justify-center transition cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => focusPreset(REGION_PRESETS[0])}
            title="Reset Map"
            aria-label="Reset Map"
            className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-sky-400 hover:text-slate-950 text-slate-200 flex items-center justify-center transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Hover Tooltip */}
        {hovered && (
          <div className="pointer-events-none absolute top-3 left-3 z-20 bg-slate-900/95 border border-amber-400/60 rounded-2xl px-3.5 py-2 shadow-xl">
            <div className="flex items-center gap-2">
              <span className="text-lg">{hovered.flag}</span>
              <div>
                <div className="font-display font-bold text-sm text-white leading-tight">
                  {hovered.name}
                </div>
                <div className="text-[11px] text-amber-300 font-semibold">
                  {hovered.country} • {hovered.status}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Helpful Hint Strip */}
        <div className="pointer-events-none absolute bottom-2.5 left-3 bg-slate-950/80 border border-slate-800 rounded-full px-3 py-1 text-[11px] text-slate-300">
          💡 Scroll or double-click to zoom • Drag to pan • Zoom in (2.4×+) to reveal all city brand names!
        </div>
      </div>
    </div>
  );
};
