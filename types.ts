export type OrnamentColor = '#FFFFFF' | '#E0F7FA' | '#94A3B8' | '#CBD5E1' | '#1E293B' | '#C0C0C0';

export interface Position {
  x: number;
  y: number;
  z: number;
}

export type TreeMode = 'CHAOS' | 'FORMED';

export interface TreeStateProps {
  mode: TreeMode;
}