// The drive of Leonardo's armoured car, seen from the side, with the front to the right.
// One shaft runs the length of the car. The crew turn it with a crank. At each end a lantern gear, a drum of
// bars, pushes down on the pegs of a wheel. Pushed down on its right edge a wheel rolls right; on its left, left.
export const TEETH = { gear: 8, wheel: 20 };

// side: which edge of the wheel the gear bears on. -1 is the left edge, 1 the right.
export const push = (side) => side; // turning forwards is positive

export const drawn = { rear: 1, front: -1 }; // both gears on the edges nearest the crew
export const mended = { rear: 1, front: 1 };

// How far the car goes for each turn of the crank. The ground lets a wheel roll only one way at a time,
// so two wheels that push against each other hold the car where it is.
export function drive(gears, turn) {
  const rear = push(gears.rear) * turn * (TEETH.gear / TEETH.wheel), front = push(gears.front) * turn * (TEETH.gear / TEETH.wheel);
  return rear === front ? rear : 0; // in radians of the wheel
}
