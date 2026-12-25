// How fast a man falls under Leonardo's tent, once the push of the air equals the weight.
export const BRACCIO = 7 / 12; // metres: twelve braccia are about seven metres
const G = 9.81, AIR = 1.225; // metres a second each second; kilos a cubic metre at sea level
const DRAG = 0.8; // for a square canopy, open below
const MAN = 80, TENT = 85, BUILT = 7.3; // kilos; the canopy of 2000 weighed 85 kilos and was 7.3 metres wide

export function fall(braccia) {
  const side = braccia * BRACCIO, area = side * side;
  const mass = MAN + TENT * (area / (BUILT * BUILT));
  const speed = Math.sqrt((2 * mass * G) / (AIR * DRAG * area));
  return { side, mass, speed, drop: (speed * speed) / (2 * G) }; // drop: the jump that lands you at the same speed
}
