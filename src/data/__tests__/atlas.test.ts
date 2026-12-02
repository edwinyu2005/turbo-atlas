import { describe, expect, it } from 'vitest';
import { ALL_FLAGSHIP_CARDS, DEEP_BRANDS } from '../brands';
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
import { getDriverRank } from '../../context/ProgressContext';

describe('Turbo Atlas Data & Game Integrity', () => {
  it('has exactly 12 deep starter brands excluding Isuzu, Hyundai, Peterbilt, and Ford', () => {
    expect(DEEP_BRANDS).toHaveLength(12);
    const deepIds = DEEP_BRANDS.map((b) => b.id);
    expect(deepIds).not.toContain('isuzu');
    expect(deepIds).not.toContain('hyundai');
    expect(deepIds).not.toContain('peterbilt');
    expect(deepIds).not.toContain('ford');

    // Confirm they exist in Quick-Peek Atlas
    const quickIds = QUICK_PEEK_BRANDS.map((b) => b.id);
    expect(quickIds).toContain('isuzu');
    expect(quickIds).toContain('hyundai');
    expect(quickIds).toContain('peterbilt');
    expect(quickIds).toContain('ford');
  });

  it('includes 125+ total global brands, key national makers, and 25+ disappeared brands', () => {
    const total = DEEP_BRANDS.length + QUICK_PEEK_BRANDS.length;
    expect(total).toBeGreaterThanOrEqual(125);

    const allIds = new Set([
      ...DEEP_BRANDS.map((b) => b.id),
      ...QUICK_PEEK_BRANDS.map((b) => b.id),
    ]);
    expect(allIds.size).toBe(total);

    // Key requested countries/brands
    expect(allIds.has('byd')).toBe(true);
    expect(allIds.has('hongqi')).toBe(true);
    expect(allIds.has('faw')).toBe(true);
    expect(allIds.has('jac')).toBe(true);
    expect(allIds.has('tata')).toBe(true);
    expect(allIds.has('mahindra')).toBe(true);
    expect(allIds.has('pontiac')).toBe(true);
    expect(allIds.has('saab')).toBe(true);

    const disappearedTotal =
      DEEP_BRANDS.filter((b) => b.status === 'disappeared').length +
      QUICK_PEEK_BRANDS.filter((b) => b.status === 'disappeared').length;
    expect(disappearedTotal).toBeGreaterThanOrEqual(25);
  });

  it('gives every deep brand complete 7-pit-stop data, classics, concepts, and valid media', () => {
    expect(ALL_FLAGSHIP_CARDS).toHaveLength(48);

    for (const brand of DEEP_BRANDS) {
      expect(brand.quickStats).toHaveLength(4);
      expect(brand.timeline.length).toBeGreaterThanOrEqual(4);
      expect(brand.flagships).toHaveLength(4);
      expect(brand.flagships.some((f) => f.isClassic || f.tags.includes('Legacy Classic'))).toBe(true);
      expect(brand.flagships.some((f) => f.isConcept || f.tags.includes('Concept Car'))).toBe(true);
      expect(MECHANICS_LABS_META[brand.mechanicsLabId]).toBeDefined();
      expect(brand.funFacts.length).toBeGreaterThanOrEqual(4);
      expect(brand.quiz).toHaveLength(4);

      for (const q of brand.quiz) {
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }

      for (const car of brand.flagships) {
        expect(VERIFIED_MEDIA[car.id]?.imageUrl).toMatch(/^https:\/\//);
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

  it('advances driver rank thresholds properly', () => {
    expect(getDriverRank(0).title).toBe('Rookie Spotter');
    expect(getDriverRank(200).title).toBe('Pit Crew Pro');
    expect(getDriverRank(1500).title).toBe('World Turbo Legend');
  });

  it('has valid geo coords, verified YouTube videos, and further reading references', () => {
    for (const brand of DEEP_BRANDS) {
      const coords = BRAND_GEO_COORDS[brand.id];
      expect(coords).toBeDefined();
      expect(coords[0]).toBeGreaterThanOrEqual(-180);
      expect(coords[0]).toBeLessThanOrEqual(180);
      expect(coords[1]).toBeGreaterThanOrEqual(-90);
      expect(coords[1]).toBeLessThanOrEqual(90);

      expect(VERIFIED_VIDEOS[brand.id]?.length).toBeGreaterThanOrEqual(1);
      expect(BRAND_FURTHER_READING[brand.id]?.length).toBeGreaterThanOrEqual(2);

      for (const item of brand.timeline) {
        const key = `${brand.id}:${item.year}`;
        const media = VERIFIED_TIMELINE_MEDIA[key];
        const enrich = TIMELINE_ENRICHMENTS[key];
        expect(media).toBeDefined();
        expect(media.imageUrl).toMatch(/^https:\/\//);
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

  it('has real recorded audio assets for every deep brand sound profile', () => {
    for (const brand of DEEP_BRANDS) {
      const clip = REAL_AUDIO_CLIPS[brand.soundProfile];
      expect(clip).toBeDefined();
      expect(clip.path).toMatch(/^\.\/audio\/.+\.m4a$/);
      expect(clip.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\//);
    }
  });
});
