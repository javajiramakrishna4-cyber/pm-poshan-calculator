import { Norms } from './types';

export const DEFAULT_NORMS: { primary: Norms; upperPrimary: Norms; secondary: Norms } = {
  primary: {
    grain: 100, // grams
    pulses: 20, // grams
    veg: 50, // grams
    oil: 5, // grams
    cost: 11.15 // INR
  },
  upperPrimary: {
    grain: 150,
    pulses: 30,
    veg: 75,
    oil: 7.5,
    cost: 14.74
  },
  secondary: {
    grain: 150,
    pulses: 30,
    veg: 75,
    oil: 7.5,
    cost: 14.74 // Assumed similar to UP
  }
};