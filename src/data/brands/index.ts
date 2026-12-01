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
];

export const DEEP_BRANDS_BY_ID: Record<string, BrandSession> = Object.fromEntries(
  DEEP_BRANDS.map((b) => [b.id, b])
);

export const ALL_FLAGSHIP_CARDS: FlagshipVehicle[] = DEEP_BRANDS.flatMap(
  (b) => b.flagships
);
