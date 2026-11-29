import { drawWorld } from "./render";
import { createWorld, stepWorld } from "./world";
import type { World } from "./types";

const canvas = document.querySelector<HTMLCanvasElement>("#world")!;
const ctx = canvas.getContext("2d")!;
const toggleBtn = document.querySelector<HTMLButtonElement>("#toggle")!;
const resetBtn = document.querySelector<HTMLButtonElement>("#reset")!;
const speedInput = document.querySelector<HTMLInputElement>("#speed")!;
const countInput = document.querySelector<HTMLInputElement>("#count")!;
const stats = document.querySelector<HTMLElement>("#stats")!;

let world: World = createWorld(canvas.width, canvas.height, Number(countInput.value));
let running = true;
let last = performance.now();
let speed = Number(speedInput.value);

function reset(): void {
  world = createWorld(canvas.width, canvas.height, Number(countInput.value));
}

toggleBtn.addEventListener("click", () => {
  running = !running;
  toggleBtn.textContent = running ? "Pause" : "Resume";
  last = performance.now();
});

resetBtn.addEventListener("click", reset);
speedInput.addEventListener("input", () => {
  speed = Number(speedInput.value);
});
countInput.addEventListener("change", reset);

function frame(now: number): void {
  const raw = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (running) stepWorld(world, raw * speed);
  drawWorld(ctx, world);

  let charged = 0;
  for (const a of world.agents) if (a.charge > 0.2) charged++;
  stats.textContent = `${world.agents.length} agents · ${charged} charged · ×${speed.toFixed(2)}`;

  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
