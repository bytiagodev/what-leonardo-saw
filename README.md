# What Leonardo Saw

Leonardo da Vinci watched water, hearts, trees and birds until he could say how they work. This site takes six things he worked out by looking, and one he got wrong, and lets you test each of them.

| Part | What you do |
| --- | --- |
| Water curls like hair | Turn a board in a stream and watch the curls come off it |
| The same curl shuts the heart | Pump a heart valve whose flaps move only on the pressure of the water |
| Air pushes back | Size Leonardo's parachute and see how hard a man lands |
| The branches add up to the trunk | Cut a tree at any height and fit the cut ends together |
| A bigger light makes a softer shadow | Move and resize the lamp that lights a ball |
| You are as wide as you are tall | Set the Vitruvian Man to your own height |
| He never saw this one move | Crank the armoured car, then move the gear he put in the wrong place |

## Run it

```
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the site into `dist/` |
| `npm test` | Tests the physics: the stream, the valve, the parachute, the tree, the car |
| `npm run prose` | Reads the built pages for filler, em dashes and long sentences |
| `npm run ink` | Lifts his ink off the scans listed in `data/drawings.json` |
| `npm run paper` | Makes the page's paper from the blue sheet of the rider |
| `npm run painting` | Crops the Mona Lisa |

The last three need the full-size scans in `originals/`, which stay out of git. `CREDITS.md` names each one.

## How it works

- Astro, plain JavaScript and one typeface. No framework.
- `src/lab/flow.js` is a two-dimensional fluid (lattice Boltzmann). It runs in a worker, so the page stays smooth, and it stops when it leaves the screen.
- `src/lab/strands.js` lets threads of ink go into that fluid. The title of the page stands in it as a solid object, letter by letter.
- `src/lab/valve.js` never tells the flaps to shut. The tests check that they do.
- Everything red can be dragged, touched or moved with the keyboard. The text and drawings read whole without JavaScript.

`docs/review.md` says what was wrong with the versions before this one. `docs/plan.md` says what this one is for.
