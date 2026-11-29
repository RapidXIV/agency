import { onImpact, updateAgent } from "./behavior";
import type { Agent, World } from "./types";

let nextId = 1;

export function createWorld(width: number, height: number, count: number): World {
  nextId = 1;
  const agents: Agent[] = [];
  for (let i = 0; i < count; i++) agents.push(spawnAgent(width, height));
  return { width, height, agents };
}

export function spawnAgent(width: number, height: number): Agent {
  const radius = 3 + Math.random() * 3;
  const angle = Math.random() * Math.PI * 2;
  const speed = 20 + Math.random() * 40;
  return {
    id: nextId++,
    x: radius + Math.random() * (width - radius * 2),
    y: radius + Math.random() * (height - radius * 2),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius,
    hue: Math.floor(Math.random() * 360),
    charge: 0,
  };
}

export function stepWorld(world: World, dt: number): void {
  for (const agent of world.agents) updateAgent(agent, world, dt);
  resolveImpacts(world);
}

function resolveImpacts(world: World): void {
  const { agents } = world;
  for (let i = 0; i < agents.length; i++) {
    for (let j = i + 1; j < agents.length; j++) {
      const a = agents[i];
      const b = agents[j];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const min = a.radius + b.radius;
      if (dx * dx + dy * dy < min * min) onImpact(a, b);
    }
  }
}
