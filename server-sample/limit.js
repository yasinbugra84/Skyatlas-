// So that no one player uses up the key's requests: this many different looks in this long. Counted where the instance runs.

const WINDOW_MILLIS = 5 * 60 * 1000;
const MOST = 30;
const looks = new Map();

/** Seconds to wait; 0 when the look is allowed. */
export function wait(who, now = Date.now()) {
  const mine = (looks.get(who) ?? []).filter((at) => now - at < WINDOW_MILLIS);

  if (mine.length >= MOST) {
    return Math.ceil((mine[0] + WINDOW_MILLIS - now) / 1000);
  }

  mine.push(now);
  looks.delete(who);
  looks.set(who, mine);

  if (looks.size > 5000) {
    looks.delete(looks.keys().next().value);
  }

  return 0;
}
