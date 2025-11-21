import rawData from '../../data.json';
import type { Variation, RawData } from '../../shared/types';

const data = rawData as RawData;

export const getVariations = (): Variation[] => {
  return data.variations;
};

export const getVariationId = (variation: Variation): string => {
  return variation.id !== undefined ? variation.id.toString() : '0';
};
