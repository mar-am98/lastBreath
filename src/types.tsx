
export type ControlType = 'forward' | 'back' | 'left' | 'right';

export const Controls = {
  forward: 'forward',
  back: 'back',
  left: 'left',
  right: 'right',
} as const;

export const GROUND_RADIUS = 15

export interface CapsuleData {
  id: string
  position: [number, number, number]
  energyValue: number
  isFake: boolean
}