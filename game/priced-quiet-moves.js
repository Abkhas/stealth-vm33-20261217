// Every move has a price and the prices talk to each other: waiting
// tolls the folio, the bell that freezes the stacks spends silence,
// and a folio carried through a red cone loses value by the second.
// There is no free safe move; the rail prints all three prices.

export const PRICES = {
  // Slip now, inside the quiet aisle before the turn: free of eyes,
  // but only while the aisle lasts.
  slipSeen: 0,
  // Wait for the next turn: the folio's buyer cools by the second.
  waitTollPerSecond: 11,
  waitSeconds: 4,
  // Ring the return bell: stacks pause, every head turns to you.
  bellSeen: 84,
  bellNoiseTiles: 5,
  bellPauseSeconds: 6,
  // Dash across open floor: fast, loud, priced in suspicion.
  dashSeenPerSecond: 38,
  // Throw a bookmark: one librarian looks away, two bookmarks a level.
  bookmarks: 2,
  // A folio seen in a cone is "handled": value bleeds while exposed.
  handledLossPerSecond: 18,
};

export function waitToll(seconds = PRICES.waitSeconds) {
  return Math.round(PRICES.waitTollPerSecond * seconds);
}

export function nextMoves(folioDollars) {
  return [
    {
      key: '1', name: 'SLIP NOW',
      line: `seen +${PRICES.slipSeen}% · keep $${folioDollars.toLocaleString()}`,
      note: 'aisle holds 2.6 s',
    },
    {
      key: '2', name: 'WAIT A TURN',
      line: `toll −$${waitToll()} · Maud resets`,
      note: 'next aisle east',
    },
    {
      key: '3', name: 'RING THE BELL',
      line: `seen +${PRICES.bellSeen}% · noise ${PRICES.bellNoiseTiles}`,
      note: `stacks pause ${PRICES.bellPauseSeconds}.0 s`,
    },
  ];
}

export const TRICKS = [
  ['E', 'lift the folio', 'hands full, slower'],
  ['Q', 'throw a bookmark ×2', 'one head turns'],
  ['F', 'ring return bell', `seen +${PRICES.bellSeen}% · noise ${PRICES.bellNoiseTiles}`],
  ['Shift', 'dash', `seen +${PRICES.dashSeenPerSecond}%/s`],
  ['Space', 'wait', `toll −$${PRICES.waitTollPerSecond}/s`],
];
