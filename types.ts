export interface SchoolDetails {
  name: string;
  udise: string;
  block: string;
  district: string;
  hmName: string;
  date: string;
}

export interface Attendance {
  primary: number;
  upperPrimary: number;
  secondary: number;
  hasSecondary: boolean;
}

export interface Rates {
  rice: number;
  dal: number;
  veg: number;
  oil: number;
  egg: number;
  laddoo: number;
  condimentsPri: number;
  condimentsUp: number;
}

export interface Extras {
  isEggDay: boolean;
  isLaddooDay: boolean;
}

export interface Norms {
  grain: number;
  pulses: number;
  veg: number;
  oil: number;
  cost: number;
}

export interface LevelResult {
  rice: number;
  dal: number;
  veg: number;
  oil: number;
  eggs: number;
  laddoos: number;
  riceCost: number;
  dalCost: number;
  vegCost: number;
  oilCost: number;
  eggCost: number;
  laddooCost: number;
  condimentCost: number;
  totalMarketCost: number;
  allocation: number;
}

export interface CalculatedData {
  primary: LevelResult;
  upperPrimary: LevelResult;
  secondary: LevelResult;
  totals: {
    rice: number;
    dal: number;
    veg: number;
    oil: number;
    eggs: number;
    laddoos: number;
    marketCost: number;
    allocation: number;
  };
}