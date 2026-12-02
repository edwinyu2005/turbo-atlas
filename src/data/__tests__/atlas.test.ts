import { describe, expect, it } from 'vitest';
import { ALL_FLAGSHIP_CARDS, DEEP_BRANDS, DEEP_BRANDS_BY_ID } from '../brands';
import { REAL_AUDIO_CLIPS } from '../audioCredits';
import { QUICK_PEEK_BRANDS } from '../quickPeekBrands';
import { MECHANICS_LABS_META } from '../mechanicsLabsMeta';
import { VERIFIED_MEDIA } from '../verifiedMedia';
import { VERIFIED_VIDEOS } from '../verifiedVideos';
import { BRAND_GEO_COORDS } from '../brandGeoCoords';
import { BRAND_FURTHER_READING, LAB_FURTHER_READING } from '../furtherReading';
import { TIMELINE_ENRICHMENTS } from '../timelineEnrichments';
import { VERIFIED_TIMELINE_MEDIA } from '../timelineMedia';
import { QUICK_PEEK_WIKI_LINKS } from '../quickPeekWikiLinks';
import { FLAGSHIP_EXTRA_SPECS } from '../flagshipExtraSpecs';
import { QUICK_PEEK_HERO_SPECS } from '../quickPeekHeroSpecs';
import { compareShowdownStat } from '../../components/game/StatShowdownView';
import {
  computeHillSlope,
  computeQuarterMileStep,
  getVehicleArcadeProfile,
} from '../../utils/arcadePhysics';
import {
  computeResetBrandProgress,
  DEFAULT_PROGRESS,
  getDriverRank,
} from '../../context/ProgressContext';

describe('Turbo Atlas Data & Game Integrity', () => {
  it('has 50 full deep brand sessions and 93 quick-peek brands with zero ID overlap', () => {
    expect(DEEP_BRANDS).toHaveLength(50);
    expect(QUICK_PEEK_BRANDS).toHaveLength(93);

    const deepIds = DEEP_BRANDS.map((b) => b.id);
    const quickIds = QUICK_PEEK_BRANDS.map((b) => b.id);

    // Promoted key makers are now full interactive sessions
    expect(deepIds).toContain('ford');
    expect(deepIds).toContain('nissan');
    expect(deepIds).toContain('mazda');
    expect(deepIds).toContain('tesla');
    expect(deepIds).toContain('hyundai');
    expect(deepIds).toContain('isuzu');
    expect(deepIds).toContain('peterbilt');
    expect(deepIds).toContain('saab');
    expect(deepIds).toContain('delorean');

    const total = DEEP_BRANDS.length + QUICK_PEEK_BRANDS.length;
    expect(total).toBe(143);

    const allIds = new Set([...deepIds, ...quickIds]);
    expect(allIds.size).toBe(143);
  });

  it('includes disappeared legends and key global automotive hubs', () => {
    const allIds = new Set([
      ...DEEP_BRANDS.map((b) => b.id),
      ...QUICK_PEEK_BRANDS.map((b) => b.id),
    ]);

    expect(allIds.has('byd')).toBe(true);
    expect(allIds.has('hongqi')).toBe(true);
    expect(allIds.has('faw')).toBe(true);
    expect(allIds.has('jac')).toBe(true);
    expect(allIds.has('tata')).toBe(true);
    expect(allIds.has('mahindra')).toBe(true);
    expect(allIds.has('pontiac')).toBe(true);
    expect(allIds.has('saab')).toBe(true);
    expect(allIds.has('delorean')).toBe(true);

    const disappearedTotal =
      DEEP_BRANDS.filter((b) => b.status === 'disappeared').length +
      QUICK_PEEK_BRANDS.filter((b) => b.status === 'disappeared').length;
    expect(disappearedTotal).toBeGreaterThanOrEqual(25);
  });

  it('gives every deep brand complete session data, classics, concepts, relevant optional labs, and valid media', () => {
    expect(ALL_FLAGSHIP_CARDS).toHaveLength(200);
    expect(Object.keys(MECHANICS_LABS_META)).toHaveLength(11);
    expect(DEEP_BRANDS_BY_ID['nissan']?.mechanicsLabId).toBe('cvt-transmission');
    expect(DEEP_BRANDS_BY_ID['mazda']?.mechanicsLabId).toBe('rotary-wankel');
    expect(DEEP_BRANDS_BY_ID['toyota']?.mechanicsLabId).toBe('hybrid-hev');

    // Only brands where highly relevant carry a mechanics lab
    const withoutLab = DEEP_BRANDS.filter((b) => !b.mechanicsLabId);
    expect(withoutLab.length).toBeGreaterThanOrEqual(15);
    expect(DEEP_BRANDS_BY_ID['ford']?.mechanicsLabId).toBeUndefined();
    expect(DEEP_BRANDS_BY_ID['pontiac']?.mechanicsLabId).toBeUndefined();
    expect(DEEP_BRANDS_BY_ID['hongqi']?.mechanicsLabId).toBeUndefined();

    for (const brand of DEEP_BRANDS) {
      expect(brand.quickStats).toHaveLength(4);
      expect(brand.timeline.length).toBeGreaterThanOrEqual(4);
      expect(brand.flagships).toHaveLength(4);
      expect(brand.flagships.every((f) => f.brandId === brand.id)).toBe(true);
      expect(brand.flagships.some((f) => f.isClassic || f.tags.includes('Legacy Classic'))).toBe(true);
      expect(brand.flagships.some((f) => f.isConcept || f.tags.includes('Concept Car'))).toBe(true);
      if (brand.mechanicsLabId) {
        expect(MECHANICS_LABS_META[brand.mechanicsLabId]).toBeDefined();
      }
      expect(brand.funFacts.length).toBeGreaterThanOrEqual(4);
      expect(brand.quiz).toHaveLength(4);

      for (const q of brand.quiz) {
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }

      for (const car of brand.flagships) {
        expect(VERIFIED_MEDIA[car.id]?.imageUrl).toMatch(/^https:\/\//);
        expect(VERIFIED_MEDIA[car.id]?.imageUrl).not.toMatch(/\.svg/i);
      }
    }
  });

  it('computes Stat Showdown winners properly including lower-is-better 0-60 mph', () => {
    const sf90 = ALL_FLAGSHIP_CARDS.find((c) => c.id === 'ferrari-sf90')!;
    const scania770 = ALL_FLAGSHIP_CARDS.find((c) => c.id === 'scania-770s')!;

    expect(compareShowdownStat(sf90, scania770, 'topSpeedMph')).toBe('win');
    expect(compareShowdownStat(sf90, scania770, 'zeroToSixtySec')).toBe('win'); // 2.5s < 19.0s
    expect(compareShowdownStat(sf90, scania770, 'torqueNm')).toBe('lose'); // 800 < 3700
    expect(compareShowdownStat(sf90, scania770, 'weightTons')).toBe('lose'); // 1.73 < 60
  });

  it('advances driver rank thresholds properly and resets single-brand progress cleanly', () => {
    expect(getDriverRank(0).title).toBe('Rookie Spotter');
    expect(getDriverRank(200).title).toBe('Pit Crew Pro');
    expect(getDriverRank(1500).title).toBe('World Turbo Legend');

    // Simulate completing Ferrari + Pagani (both share badge-aero) plus Mazda (exclusive badge-rotary)
    const state = {
      ...DEFAULT_PROGRESS,
      completedPitStops: {
        ferrari: [0, 1, 2, 3, 4, 5, 6],
        mazda: [0, 1, 2, 3, 4, 5, 6],
      },
      completedBrands: ['ferrari', 'mazda'],
      unlockedCards: ['ferrari-250-gto', 'ferrari-f40', 'mazda-787b', 'mazda-rx7-fd'],
      earnedBadges: ['badge-aero', 'badge-rotary'],
      xp: 520,
    };

    const afterResetMazda = computeResetBrandProgress(
      state,
      'mazda',
      ['mazda-787b', 'mazda-rx7-fd', 'mazda-mx5-miata', 'mazda-iconic-sp'],
      ['badge-aero']
    );

    expect(afterResetMazda.completedPitStops['mazda']).toBeUndefined();
    expect(afterResetMazda.completedPitStops['ferrari']).toEqual([0, 1, 2, 3, 4, 5, 6]);
    expect(afterResetMazda.completedBrands).toEqual(['ferrari']);
    expect(afterResetMazda.unlockedCards).toEqual(['ferrari-250-gto', 'ferrari-f40']);
    expect(afterResetMazda.earnedBadges).toEqual(['badge-aero']);
    expect(afterResetMazda.xp).toBe(520 - (7 * 20 + 120));
  });

  it('has valid geo coords, verified YouTube videos, timeline media, and further reading references', () => {
    for (const brand of DEEP_BRANDS) {
      const coords = BRAND_GEO_COORDS[brand.id];
      expect(coords).toBeDefined();
      expect(coords[0]).toBeGreaterThanOrEqual(-180);
      expect(coords[0]).toBeLessThanOrEqual(180);
      expect(coords[1]).toBeGreaterThanOrEqual(-90);
      expect(coords[1]).toBeLessThanOrEqual(90);

      if (VERIFIED_VIDEOS[brand.id]) {
        expect(VERIFIED_VIDEOS[brand.id].length).toBeGreaterThanOrEqual(1);
      }
      expect(brand.videos.length).toBeGreaterThanOrEqual(1);
      expect(BRAND_FURTHER_READING[brand.id]?.length).toBeGreaterThanOrEqual(2);

      for (const item of brand.timeline) {
        const key = `${brand.id}:${item.year}`;
        const media = VERIFIED_TIMELINE_MEDIA[key];
        const enrich = TIMELINE_ENRICHMENTS[key];
        expect(media).toBeDefined();
        expect(media.imageUrl).toMatch(/^https:\/\//);
        expect(media.imageUrl).not.toMatch(/\.svg/i);
        expect(media.wikiUrl).toMatch(/^https:\/\/en\.wikipedia\.org\/wiki\//);
        const highlights = item.highlights ?? enrich?.highlights ?? [];
        expect(highlights.length).toBeGreaterThanOrEqual(2);
      }
    }

    for (const labId of Object.keys(MECHANICS_LABS_META)) {
      expect(
        LAB_FURTHER_READING[labId as keyof typeof LAB_FURTHER_READING]?.length
      ).toBeGreaterThanOrEqual(2);
    }

    for (const qb of QUICK_PEEK_BRANDS) {
      const coords = BRAND_GEO_COORDS[qb.id];
      expect(coords).toBeDefined();
      expect(QUICK_PEEK_WIKI_LINKS[qb.id]).toMatch(/^https:\/\/en\.wikipedia\.org\/wiki\//);
      const spec = QUICK_PEEK_HERO_SPECS[qb.id];
      expect(spec).toBeDefined();
      expect(spec.topSpeedMph).toBeGreaterThan(0);
      expect(spec.horsepower).toBeGreaterThan(0);
      expect(spec.torqueNm).toBeGreaterThan(0);
      expect(spec.weightTons).toBeGreaterThan(0);
    }

    for (const car of ALL_FLAGSHIP_CARDS) {
      expect(FLAGSHIP_EXTRA_SPECS[car.id]).toBeDefined();
      expect(FLAGSHIP_EXTRA_SPECS[car.id].engine.length).toBeGreaterThan(2);
    }
  });

  it('computes arcade physics profiles and hill terrain accurately', () => {
    const sf90 = ALL_FLAGSHIP_CARDS.find((c) => c.id === 'ferrari-sf90')!;
    const unimog = ALL_FLAGSHIP_CARDS.find((c) => c.id === 'mercedes-unimog')!;

    const sf90Prof = getVehicleArcadeProfile(sf90);
    const unimogProf = getVehicleArcadeProfile(unimog);

    expect(sf90Prof.accelRate).toBeGreaterThan(unimogProf.accelRate);
    expect(sf90Prof.maxSpeedMph).toBeGreaterThan(unimogProf.maxSpeedMph);
    expect(unimogProf.shieldCharges).toBeGreaterThan(sf90Prof.shieldCharges);
    expect(unimogProf.torqueClimbBonus).toBeGreaterThan(1.5);

    const step = computeQuarterMileStep(0, 0.05, sf90Prof, 1.2);
    expect(step.nextSpeedMph).toBeGreaterThan(0);
    expect(step.deltaFeet).toBeGreaterThan(0);

    const hill = computeHillSlope(1000);
    expect(hill.height).toBeGreaterThan(0);
    expect(typeof hill.slope).toBe('number');
  });

  it('has clean recorded audio assets for non-EV engine sound profiles (and omits noisy EV voices)', () => {
    expect(REAL_AUDIO_CLIPS['ev']).toBeUndefined();
    for (const brand of DEEP_BRANDS) {
      if (brand.soundProfile === 'ev') continue;
      const clip = REAL_AUDIO_CLIPS[brand.soundProfile];
      expect(clip).toBeDefined();
      expect(clip.path).toMatch(/^\.\/audio\/.+\.m4a$/);
      expect(clip.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
    }
  });
});
