import type { World } from "./types";

export function drawWorld(ctx: CanvasRenderingContext2D, world: World): void {
  ctx.clearRect(0, 0, world.width, world.height);

  // faint grid so motion reads against something
  ctx.strokeStyle = "#1c2823";
  ctx.lineWidth = 1;
  const step = 40;
  ctx.beginPath();
  for (let x = step; x < world.width; x += step) {
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, world.height);
  }
  for (let y = step; y < world.height; y += step) {
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(world.width, y + 0.5);
  }
  ctx.stroke();

  for (const a of world.agents) {
    const light = 45 + a.charge * 35;
    ctx.fillStyle = `hsl(${a.hue} 55% ${light}%)`;
    ctx.beginPath();
    ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}
