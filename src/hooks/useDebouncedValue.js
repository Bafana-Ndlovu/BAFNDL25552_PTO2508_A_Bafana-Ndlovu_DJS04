/**
 * @file src/hooks/useDebouncedValue.js
 * A tiny reusable hook that "debounces" a fast-changing value: it returns a
 * copy that only updates after the input has stopped changing for `delay`
 * milliseconds.
 *
 * Used for search. The text input stays perfectly responsive (its own state
 * updates on every keystroke), but the *filtering* reads the debounced value,
 * so we don't re-run the search pipeline on every single character. The result
 * is the "updates as you type" feel without the wasted work on fast typists.
 */
import { useEffect, useState } from "react";

/**
 * Return a debounced copy of `value` that lags behind by `delay` ms.
 *
 * @template T
 * @param {T} value      The rapidly-changing source value (e.g. search text).
 * @param {number} [delay] Quiet period in milliseconds before the value settles.
 * @returns {T}          The value as it was `delay` ms after the last change.
 */
export function useDebouncedValue(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    // Start (or restart) the timer whenever `value` changes.
    const timer = setTimeout(() => setDebounced(value), delay);
    // Cleanup cancels the pending timer if `value` changes again before it
    // fires — this is what actually produces the debounce: only the final,
    // un-cancelled timer in a burst of changes gets to run.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
