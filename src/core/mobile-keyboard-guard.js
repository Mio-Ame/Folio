// Time limits cover ST's deferred focus after loading a character (200–300ms)
// and synchronous refocus in the send/regenerate click handlers.
const focusWindows = { open: 550, send: 400 };

export function mobileInput({ mobile, narrow, touch }) {
  return Boolean(mobile || (narrow && touch));
}

export function createKeyboardGuard() {
  let until = 0;
  return {
    arm(reason, now) {
      until = Math.max(until, now + focusWindows[reason]);
    },
    allowInput() {
      until = 0;
    },
    suppress(now) {
      return now < until;
    },
  };
}
