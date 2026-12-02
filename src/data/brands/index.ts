import type { BrandSession, FlagshipVehicle } from '../../types/brand';
import { ferrariBrand } from './ferrari';
import { toyotaBrand } from './toyota';
import { mercedesBrand } from './mercedes';
import { porscheBrand } from './porsche';
import { lamborghiniBrand } from './lamborghini';
import { jeepBrand } from './jeep';
import { bydBrand } from './byd';
import { hongqiBrand } from './hongqi';
import { tataBrand } from './tata';
import { scaniaBrand } from './scania';
import { volvoBrand } from './volvo';
import { pontiacBrand } from './pontiac';
import { USA_EXPANDED_BRANDS } from './expanded/usa';
import { JAPAN_KOREA_EXPANDED_BRANDS } from './expanded/japanKorea';
import { GERMANY_ITALY_EXPANDED_BRANDS } from './expanded/germanyItaly';
import { UK_FRANCE_SWEDEN_EXPANDED_BRANDS } from './expanded/ukFranceSweden';
import { CHINA_INDIA_EXPANDED_BRANDS } from './expanded/chinaIndia';

export const DEEP_BRANDS: BrandSession[] = [
  ferrariBrand,
  toyotaBrand,
  mercedesBrand,
  porscheBrand,
  lamborghiniBrand,
  jeepBrand,
  bydBrand,
  hongqiBrand,
  tataBrand,
  scaniaBrand,
  volvoBrand,
  pontiacBrand,
  ...USA_EXPANDED_BRANDS,
  ...JAPAN_KOREA_EXPANDED_BRANDS,
  ...GERMANY_ITALY_EXPANDED_BRANDS,
  ...UK_FRANCE_SWEDEN_EXPANDED_BRANDS,
  ...CHINA_INDIA_EXPANDED_BRANDS,
];

export const DEEP_BRANDS_BY_ID: Record<string, BrandSession> = Object.fromEntries(
  DEEP_BRANDS.map((b) => [b.id, b])
);

export const ALL_FLAGSHIP_CARDS: FlagshipVehicle[] = DEEP_BRANDS.flatMap(
  (b) => b.flagships
);
