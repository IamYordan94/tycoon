import { create } from 'zustand';
import { GameState, Boat, Route, Skipper } from '../types';

interface GameStore extends GameState {
  addMoney: (amount: number) => void;
  buyBoat: (boatId: string) => void;
  unlockRoute: (routeId: string) => void;
  hireSkipper: (skipperId: string) => void;
  advanceDay: () => void;
}

const initialBoats: Boat[] = [
  { id: 'dinghy', name: 'Dinghy', type: 'dinghy', capacity: 4, purchasePrice: 500, maintenanceCost: 10, speed: 3, prestige: 1, unlocked: true, owned: 1 },
  { id: 'sloop', name: 'Sloop', type: 'sloop', capacity: 8, purchasePrice: 2000, maintenanceCost: 30, speed: 5, prestige: 3, unlocked: false, owned: 0 },
  { id: 'canal-boat', name: 'Canal Boat', type: 'canal-boat', capacity: 20, purchasePrice: 8000, maintenanceCost: 80, speed: 4, prestige: 6, unlocked: false, owned: 0 },
  { id: 'glass-top', name: 'Glass-Top Cruiser', type: 'glass-top', capacity: 40, purchasePrice: 25000, maintenanceCost: 200, speed: 5, prestige: 10, unlocked: false, owned: 0 },
];

const initialRoutes: Route[] = [
  { id: 'grachtengordel', name: 'Grachtengordel', description: 'The famous canal belt', duration: 60, baseTicketPrice: 15, scenery: 8, unlocked: true, requiredBoats: 1, dailyRiders: 50 },
  { id: 'jordaan', name: 'Jordaan Canals', description: 'Charming Jordaan district', duration: 45, baseTicketPrice: 12, scenery: 7, unlocked: false, requiredBoats: 1, dailyRiders: 40 },
  { id: 'red-light', name: 'Red Light District', description: 'Infamous nightlife canals', duration: 30, baseTicketPrice: 20, scenery: 5, unlocked: false, requiredBoats: 2, dailyRiders: 80 },
  { id: 'museum', name: 'Museum Quarter', description: 'Rijksmuseum & Van Gogh', duration: 75, baseTicketPrice: 25, scenery: 9, unlocked: false, requiredBoats: 3, dailyRiders: 60 },
];

const initialSkippers: Skipper[] = [
  { id: 'jan', name: 'Jan', skill: 3, salary: 50, hired: true },
  { id: 'marieke', name: 'Marieke', skill: 5, salary: 100, hired: false },
  { id: 'pieter', name: 'Pieter', skill: 8, salary: 200, hired: false },
];

export const useGameStore = create<GameStore>((set) => ({
  money: 1000,
  day: 1,
  boats: initialBoats,
  routes: initialRoutes,
  skippers: initialSkippers,
  premiumCurrency: 50,

  addMoney: (amount) => set((state) => ({ money: state.money + amount })),

  buyBoat: (boatId) =>
    set((state) => ({
      boats: state.boats.map((b) =>
        b.id === boatId ? { ...b, owned: b.owned + 1 } : b
      ),
    })),

  unlockRoute: (routeId) =>
    set((state) => ({
      routes: state.routes.map((r) =>
        r.id === routeId ? { ...r, unlocked: true } : r
      ),
    })),

  hireSkipper: (skipperId) =>
    set((state) => ({
      skippers: state.skippers.map((s) =>
        s.id === skipperId ? { ...s, hired: true } : s
      ),
    })),

  advanceDay: () => set((state) => ({ day: state.day + 1 })),
}));
