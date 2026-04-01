/**
 * Stopwatch logic with no DOM dependency (single responsibility).
 * Uses performance.now() instead of setInterval accumulation to avoid drift.
 */
export class Stopwatch {
  /** @type {number | null} */
  #startAt = null;
  /** @type {number} */
  #elapsedBeforePauseMs = 0;
  /** @type {boolean} */
  #running = false;

  start() {
    if (this.#running) return;
    this.#startAt = performance.now();
    this.#running = true;
  }

  pause() {
    if (!this.#running || this.#startAt === null) return;
    this.#elapsedBeforePauseMs += performance.now() - this.#startAt;
    this.#startAt = null;
    this.#running = false;
  }

  reset() {
    this.#startAt = null;
    this.#elapsedBeforePauseMs = 0;
    this.#running = false;
  }

  isRunning() {
    return this.#running;
  }

  /** @returns {number} */
  getElapsedMs() {
    if (this.#running && this.#startAt !== null) {
      return this.#elapsedBeforePauseMs + (performance.now() - this.#startAt);
    }
    return this.#elapsedBeforePauseMs;
  }
}
