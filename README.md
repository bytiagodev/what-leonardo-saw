<p align="center">
  <img src="assets/banner.webp" alt="The words What Leonardo Saw standing in a stream, with threads of water curling off the letters and round a red post" width="100%" />
</p>

<p align="center"><a href="https://bytiagodev.github.io/what-leonardo-saw/"><strong>Step into the stream</strong></a></p>

---

Leonardo da Vinci painted the Mona Lisa. He also stood boards in running water to see what came off their edges, filled the heart of an ox with wax, and checked whether the branches of a tree add up to its trunk. He wrote down what he found in some 13,000 pages of notes, and almost nobody read them for centuries.

What Leonardo Saw takes six things he worked out by looking, and one machine he got wrong, and gives you an experiment for each. You need to know nothing about him to start.

## What you can try

Anything red can be moved or pressed.

- **Water.** Turn a board in a stream and watch the water curl like hair.
- **The heart.** Pump a valve and see its flaps shut on the pressure of the water.
- **Air.** Pull his parachute to any size and find out how hard you would land.
- **Trees.** Cut a tree at any height and see whether the branches fill the trunk.
- **Light.** Move a lamp, make it bigger and watch the shadow lose its edge.
- **The body.** Set the Vitruvian Man to your own height.
- **The armoured car.** Turn the crank as he drew it, then move one gear.

## The water is worked out as you watch

The stream, the heart and the air under the parachute are a fluid simulation running in your browser, with no video and no recorded motion. The title stands in the stream as a solid object, so the water has to go round the letters. Nothing tells the heart valve when to shut: the flaps swing on the pressure of the water around them.

The simulation is a flat slice, and the page says what that leaves out. The valve shows the curl Leonardo drew and it shows the flaps closing. It cannot show how much the one helps the other.

## The drawings are his

Every picture is by Leonardo. The paper is taken out of the scans and the ink is kept, so the drawings sit straight on the page. The blue behind them is measured from a sheet he drew on, a study of a horse and rider. You can open every whole sheet, and turn it round to read his mirror writing.

## Running it

```sh
npm install
npm run dev
```

Then open `http://localhost:4321/what-leonardo-saw/`.

It is a static site built with Astro and plain JavaScript. Each experiment has its own module in `src/lab/`, and the fluid is in `src/lab/flow.js`. Without JavaScript, the text and the drawings are all still there.

`npm test` checks the physics: that a post in the stream sheds eddies, that the valve opens and shuts, that the branches add up to the trunk and that the car goes nowhere until the gear is moved. The tests run on every push to `main`, and the site only deploys if they pass.

## Credits

Leonardo's works are in the public domain, and the scans come from Wikimedia Commons. His words are from Jean Paul Richter's translation of 1883. The typeface is Ysabeau, by Christian Thalmann, under the SIL Open Font License. [CREDITS.md](CREDITS.md) lists every picture, and the site has a page with the source of every fact.

---

<p align="center">
  <sub>Code under the <a href="LICENSE">MIT licence</a> · Built by <a href="https://bytiago.com/en/">Tiago Teixeira</a></sub>
</p>
