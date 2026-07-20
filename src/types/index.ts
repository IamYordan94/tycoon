// Game state types for Canal Empire

export interface Boat {
  id: string;
  name: string;
  type: 'dinghy' | 'sloop' | 'canal-boat' | 'glass-top';
  capacity: number;
  purchasePrice: number;
  maintenanceCost: number;
  speed: number; // 1-10 scale
  prestige: number; // cosmetic/rider appeal
  unlocked: boolean;
  owned: number;
}

export interface Route {
  id: string;
  name: string;
  description: string;
  duration: number; // minutes
  baseTicketPrice: number;
  scenery: number; // 1-10 scale, rider appeal
  unlocked: boolean;
  requiredBoats: number;
  dailyRiders: number;
}

export interface Skipper {
  id: string;
  name: string;
  skill: number; // 1-10
  salary: number;
  hired: boolean;
}

export interface GameState {
  money: number;
  day: number;
  boats: Boat[];
  routes: Route[];
  skippers: Skipper[];
  premiumCurrency: number;
}

export type ScreenName = 'Home' | 'Fleet' | 'Routes' | 'Shop' | 'Stats';
