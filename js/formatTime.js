/**
 * Display parts: main clock (MM:SS) and milliseconds (mmm).
 * @param {number} elapsedMs
 * @returns {{ main: string; fraction: string }}
 */
export function getStopwatchParts(elapsedMs) {
  const totalMs = Math.max(0, Math.floor(elapsedMs));
  const minutes = Math.floor(totalMs / 60000) % 100;
  const seconds = Math.floor((totalMs % 60000) / 1000);
  const milliseconds = totalMs % 1000;
  const pad2 = (n) => String(n).padStart(2, '0');
  const pad3 = (n) => String(n).padStart(3, '0');
  return {
    main: `${pad2(minutes)}:${pad2(seconds)}`,
    fraction: pad3(milliseconds),
  };
}

/**
 * Screen reader label for elapsed time.
 * @param {number} elapsedMs
 * @returns {string}
 */
export function getTimeAriaLabel(elapsedMs) {
  const totalMs = Math.max(0, Math.floor(elapsedMs));
  const minutes = Math.floor(totalMs / 60000) % 100;
  const seconds = Math.floor((totalMs % 60000) / 1000);
  const milliseconds = totalMs % 1000;
  return `${minutes} minutes, ${seconds} seconds, and ${milliseconds} milliseconds`;
}
