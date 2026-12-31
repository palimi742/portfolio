// Push a dot away from the cursor with a soft, finite-radius falloff.
export function hoverOffset(x, y, pointer, radius = 30, force = 9) {
  if (!pointer) return [0, 0];

  const dx = x - pointer.x;
  const dy = y - pointer.y;
  const distance = Math.hypot(dx, dy);
  if (distance >= radius) return [0, 0];

  const amount = force * (1 - distance / radius) ** 1.75;
  if (distance < 0.001) return [amount, 0];
  return [(dx / distance) * amount, (dy / distance) * amount];
}
