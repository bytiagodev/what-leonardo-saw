// The parts, in order. The contents panel and the page both read this list.
export const parts = [
  { id: 'who', title: 'The painter who tested everything' },
  { id: 'water', title: 'Water curls like hair' },
  { id: 'heart', title: 'The same curl shuts the heart' },
  { id: 'air', title: 'Air pushes back' },
  { id: 'trees', title: 'The branches add up to the trunk' },
  { id: 'light', title: 'A bigger light makes a softer shadow' },
  { id: 'body', title: 'You are as wide as you are tall' },
  { id: 'car', title: 'He never saw this one move' },
  { id: 'pages', title: 'Almost nobody saw his pages' },
];
export const titleOf = (id) => parts.find((p) => p.id === id).title;
