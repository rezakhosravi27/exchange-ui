export function formatPhone(num: string): string {
  if (!num) return '';

  // Normalize: keep leading + or 00 or 0, strip spaces/dashes/parentheses
  const raw = num.trim().replace(/[\s\-()]/g, '');
  const hasPlus = raw.startsWith('+');
  const hasDoubleZero = raw.startsWith('00');
  const hasLeadingZero = raw.startsWith('0');

  // Extract prefix and digits
  let prefix = '';
  let digits = raw;

  if (hasPlus) {
    prefix = '+';
    digits = raw.slice(1);
  } else if (hasDoubleZero) {
    prefix = '00';
    digits = raw.slice(2);
  } else if (hasLeadingZero) {
    prefix = '0';
    digits = raw.slice(1);
  }

  // Country detection (basic)
  const country = (() => {
    if ((prefix === '+' || prefix === '00') && digits.startsWith('46'))
      return 'SE';
    if ((prefix === '+' || prefix === '00') && digits.startsWith('98'))
      return 'IR';
    if (prefix === '0' && digits.startsWith('9')) return 'IR'; // Iranian mobile in national format
    return 'UNK';
  })();

  // Country-specific formatting
  if (country === 'SE') {
    // Sweden (+46): common mobile pattern: 7x operator, then space groups
    // Example desired: +46 70 406 3626
    const cc = digits.slice(0, 2); // 46
    const rest = digits.slice(2); // national
    // If starts with 7x (mobile), split as 2-3-rest
    if (/^7\d/.test(rest)) {
      const p1 = rest.slice(0, 2);
      const p2 = rest.slice(2, 5);
      const p3 = rest.slice(5);
      const national = [p1, p2, p3].filter(Boolean).join(' ');
      return `${prefix}${cc} ${national}`;
    }
    // Fallback: chunk from end in 3s
    const national = chunkFromEnd(rest, 3).join(' ');
    return `${prefix}${cc} ${national}`;
  }

  if (country === 'IR') {
    // Iran (+98 or 0): mobile format 9xx xxx xxxx
    if ((prefix === '+' || prefix === '00') && digits.startsWith('98')) {
      const cc = digits.slice(0, 2); // 98
      const rest = digits.slice(2); // should start with 9...
      const p1 = rest.slice(0, 3);
      const p2 = rest.slice(3, 6);
      const p3 = rest.slice(6);
      const national = [p1, p2, p3].filter(Boolean).join(' ');
      return `${prefix}${cc} ${national}`;
    }
    // National: 0 9xx xxx xxxx
    if (prefix === '0') {
      const p1 = digits.slice(0, 3);
      const p2 = digits.slice(3, 6);
      const p3 = digits.slice(6);
      const national = [p1, p2, p3].filter(Boolean).join(' ');
      return `0 ${national}`;
    }
  }

  // Generic fallback: keep prefix and group digits from the end in 3s
  const grouped = chunkFromEnd(digits, 3).join(' ');
  return prefix ? `${prefix}${grouped}` : grouped;
}

function chunkFromEnd(s: string, size: number): Array<string> {
  const out: Array<string> = [];
  for (let i = s.length; i > 0; i -= size) {
    const start = Math.max(0, i - size);
    out.unshift(s.slice(start, i));
  }
  return out;
}
