import type { Agent, World } from "./types";

/**
 * Per-agent thinking step. Rewrite this (and helpers below) to explore
 * new movement rules. Keep it cheap — it runs for every agent every tick.
 */
export function updateAgent(agent: Agent, world: World, dt: number): void {
  wander(agent, dt);
  separate(agent, world, dt);
  bounceWorld(agent, world);
}

/**
 * Pairwise impact reaction. Called once per overlapping pair.
 * This is the main place to invent collision / social / combat rules.
 */
export function onImpact(a: Agent, b: Agent): void {
  // Elastic-ish shove along the contact normal.
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = dx / dist;
  const ny = dy / dist;

  const overlap = a.radius + b.radius - dist;
  if (overlap <= 0) return;

  // Separate so they don't stick.
  const push = overlap * 0.5;
  a.x -= nx * push;
  a.y -= ny * push;
  b.x += nx * push;
  b.y += ny * push;

  // Exchange a bit of velocity along the normal.
  const dvx = a.vx - b.vx;
  const dvy = a.vy - b.vy;
  const closing = dvx * nx + dvy * ny;
  if (closing > 0) return;

  const impulse = closing * 0.9;
  a.vx -= impulse * nx;
  a.vy -= impulse * ny;
  b.vx += impulse * nx;
  b.vy += impulse * ny;

  // Toy reaction: bump raises charge, which tint intensifies in the renderer.
  a.charge = Math.min(1, a.charge + 0.08);
  b.charge = Math.min(1, b.charge + 0.08);
}

function wander(agent: Agent, dt: number): void {
  agent.vx += (Math.random() - 0.5) * 40 * dt;
  agent.vy += (Math.random() - 0.5) * 40 * dt;

  const speed = Math.hypot(agent.vx, agent.vy);
  const max = 60 + agent.charge * 40;
  if (speed > max) {
    agent.vx = (agent.vx / speed) * max;
    agent.vy = (agent.vy / speed) * max;
  }

  agent.x += agent.vx * dt;
  agent.y += agent.vy * dt;
  agent.charge = Math.max(0, agent.charge - 0.15 * dt);
}

/** Soft personal-space push — cheap flocking precursor. */
function separate(agent: Agent, world: World, dt: number): void {
  const comfort = agent.radius * 3;
  let fx = 0;
  let fy = 0;
  let n = 0;

  for (const other of world.agents) {
    if (other.id === agent.id) continue;
    const dx = agent.x - other.x;
    const dy = agent.y - other.y;
    const d = Math.hypot(dx, dy);
    if (d > 0 && d < comfort) {
      fx += dx / d;
      fy += dy / d;
      n++;
    }
  }

  if (n === 0) return;
  agent.vx += (fx / n) * 30 * dt;
  agent.vy += (fy / n) * 30 * dt;
}

function bounceWorld(agent: Agent, world: World): void {
  if (agent.x < agent.radius) {
    agent.x = agent.radius;
    agent.vx = Math.abs(agent.vx);
  } else if (agent.x > world.width - agent.radius) {
    agent.x = world.width - agent.radius;
    agent.vx = -Math.abs(agent.vx);
  }

  if (agent.y < agent.radius) {
    agent.y = agent.radius;
    agent.vy = Math.abs(agent.vy);
  } else if (agent.y > world.height - agent.radius) {
    agent.y = world.height - agent.radius;
    agent.vy = -Math.abs(agent.vy);
  }
}
