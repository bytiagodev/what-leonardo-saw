import { Runner } from './runner.js';

let runner;
self.onmessage = ({ data }) => {
  if (data.start) runner = new Runner(data.canvas, data.start, data.options, data, (m) => self.postMessage(m));
  else runner.message(data);
};
