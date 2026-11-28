// The Friday Ledger: verdicts on deals.
//
// A verdict answers one question for a shopper: is this sale price really a
// bargain, or just a sticker with a line through it? It is computed from the
// discount alone plus one fact the researcher confirmed for the deal: whether
// a price tracker or the source called this the lowest price seen for it.
//
//   NEW LOW    discount >= 40% and the source confirms a lowest price
//   STRONG     discount >= 40%
//   GOOD       discount >= 25%
//   ROUTINE    anything smaller: a real sale, but not a bargain worth rushing for
//
// The label and the one-line reason travel with the deal everywhere it is
// shown, so a shopper never has to take the discount at face value.

export function verdictFor(deal) {
  const off = Math.round((1 - deal.price / deal.was) * 100);
  if (deal.low && off >= 40) {
    return { label: 'New low', tone: 'low', reason: 'Lowest price the source has tracked for this item.' };
  }
  if (off >= 40) {
    return { label: 'Strong deal', tone: 'strong', reason: 'A deep cut on a well-known item — worth acting on.' };
  }
  if (off >= 25) {
    return { label: 'Good deal', tone: 'good', reason: 'A solid saving, though not the deepest this item has seen.' };
  }
  return { label: 'Routine sale', tone: 'routine', reason: 'A real discount, but close to its usual sale price.' };
}

export function savings(deal) {
  return deal.was - deal.price;
}

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}
