const signals = [
  { name: 'Urgency', pattern: /\b(act now|hurry|ends in|limited time|only \d+ left)\b/i,
    tip: 'Check whether the offer has a clearly stated deadline or stock limit.' },
  { name: 'Guilt-based opt-out', pattern: /\b(no thanks[, ]+i (?:prefer|hate|don.t want)|no[, ]+i (?:prefer|hate))\b/i,
    tip: 'Look for a neutral way to decline.' },
  { name: 'Recurring charge language', pattern: /\b(auto[- ]renew|recurring charge|renews automatically|billed (?:weekly|monthly|annually))\b/i,
    tip: 'Check the renewal price and cancellation terms before continuing.' }
];

export function analyze(text, { preselected = false, hardToDecline = false } = {}) {
  if (typeof text !== 'string' || text.length > 10000 || typeof preselected !== 'boolean' || typeof hardToDecline !== 'boolean') {
    throw new TypeError('Enter up to 10,000 characters and valid checkbox values.');
  }
  const findings = signals.flatMap(({name, pattern, tip}) => {
    const match = text.match(pattern);
    return match ? [{name, evidence: match[0], tip}] : [];
  });
  if (preselected) findings.push({name: 'Preselected extra', evidence: 'You marked an optional item as preselected.', tip: 'Review the cart total after removing extras.'});
  if (hardToDecline) findings.push({name: 'Unequal choices', evidence: 'You marked the decline option as difficult to find.', tip: 'Check the surrounding menu or links for a clear way to decline.'});
  return findings;
}
