// The parts, in order. The contents panel and the page both read this list.
export const parts = [
  { id: 'who', title: 'Who Leonardo was' },
  { id: 'water', title: 'Water curls like hair' },
  { id: 'heart', title: 'The same curl helps to shut the heart\'s valve' },
  { id: 'air', title: 'Air pushes back' },
  { id: 'trees', title: 'The branches add up to the trunk' },
  { id: 'light', title: 'A bigger light makes a softer shadow' },
  { id: 'body', title: 'Your arms reach as wide as you are tall' },
  { id: 'car', title: 'The armoured car that could not move' },
  { id: 'pages', title: 'Almost nobody saw his pages' },
];
export const titleOf = (id) => parts.find((p) => p.id === id).title;
