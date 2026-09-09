import { create } from 'zustand'

interface GameState {
  oxygen: number
  stationEnergy: number
  isSafeZone: boolean
  isFloating: boolean
  gameOver: boolean
  decreaseOx: (amount: number) => void
  increaseOx: (amount: number) => void
  decStationEnergy: (amount: number) => void
  energyToStation: (amount: number) => void
  setSafeZone: (value: boolean) => void
  setIsFloating: (value: boolean) => void
  playerPosition: [number, number, number]
  collectedCaps: string[]
  updatePlayerPosition: (pos: [number, number, number]) => void
  collectCaps: (id: string) => void

  carriedEnergy: number
  addCarriedEnergy: (amount: number) => void
  depositEnergyToStation: () => void
  restart: ()=> void
}

export const GameStore = create<GameState>((set) => ({
  oxygen: 100,
  stationEnergy: 80,
  isSafeZone: true,
  isFloating: false,
  gameOver: false,

  decreaseOx: (amount) =>
    set((state) => {
      const newOxygen = Math.max(0, state.oxygen - amount)
      return { oxygen: newOxygen, gameOver: state.gameOver || newOxygen <= 0 }
    }),

  increaseOx: (amount) =>
    set((state) => ({ oxygen: Math.min(100, state.oxygen + amount) })),

  decStationEnergy: (amount) =>
    set((state) => {
      const newEnergy = Math.max(0, state.stationEnergy - amount)
      return { 
        stationEnergy: newEnergy, 
        gameOver: state.gameOver || newEnergy <= 0 
      }
    }),

  energyToStation: (amount) =>
    set((state) => ({
      stationEnergy: Math.min(100, state.stationEnergy + amount),
    })),

  setSafeZone: (value) => set({ isSafeZone: value }),
  setIsFloating: (value) => set({ isFloating: value }),

  playerPosition: [0, -9.2, 0],
  collectedCaps: [] as string[],
  updatePlayerPosition: (pos)=> set({ playerPosition: pos }),
  collectCaps: (id: string)=> set((state)=> ({ collectedCaps: [...state.collectedCaps, id] })),

  carriedEnergy: 0,

  addCarriedEnergy: (amount) =>
    set((state) => ({
      carriedEnergy: Math.max(0, state.carriedEnergy + amount),
    })),

  depositEnergyToStation: () =>
    set((state) => {
      if (state.carriedEnergy <= 0) return state
      const newStationEnergy = Math.min(100, state.stationEnergy + state.carriedEnergy)
      return {
        stationEnergy: newStationEnergy,
        carriedEnergy: 0,
      }
    }),
  
  restart: ()=>
    set({
      oxygen: 100,
      stationEnergy: 80,
      isSafeZone: true,
      isFloating: false,
      gameOver: false,
      playerPosition: [0, -9.2, 0],
      collectedCaps: [],
      carriedEnergy: 0,
    })
}))