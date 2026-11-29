/** One simulated entity. Add fields freely as behaviors need them. */
export type Agent = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  /** hue 0–360 for cheap visual identity */
  hue: number;
  /** Scratch energy / mood / charge — use however you want */
  charge: number;
};

export type World = {
  width: number;
  height: number;
  agents: Agent[];
};
