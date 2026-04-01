import { getStopwatchParts, getTimeAriaLabel } from './formatTime.js';

const DISPLAY_INTERVAL_MS = 16;

/**
 * @typedef {{
 *   displayMain: HTMLElement;
 *   displayFraction: HTMLElement;
 *   displayRoot: HTMLElement;
 *   status: HTMLElement;
 *   panel: HTMLElement;
 *   start: HTMLButtonElement;
 *   pause: HTMLButtonElement;
 *   reset: HTMLButtonElement;
 *   appRoot: HTMLElement;
 * }} StopwatchElements
 */
export class StopwatchController {
  /** @type {import('./Stopwatch.js').Stopwatch} */
  #model;
  /** @type {StopwatchElements} */
  #el;
  /** @type {ReturnType<typeof setInterval> | null} */
  #displayTimer = null;

  /**
   * @param {{ stopwatch: import('./Stopwatch.js').Stopwatch; elements: StopwatchElements }} deps
   */
  constructor({ stopwatch, elements }) {
    this.#model = stopwatch;
    this.#el = elements;
  }

  init() {
    this.#el.start.addEventListener('click', () => this.#handleStart());
    this.#el.pause.addEventListener('click', () => this.#handlePause());
    this.#el.reset.addEventListener('click', () => this.#handleReset());
    this.#el.appRoot.addEventListener('keydown', (e) => this.#onKeydown(e));
    this.#syncButtons();
    this.#syncState();
    this.#render();
  }

  /**
   * @param {KeyboardEvent} e
   */
  #onKeydown(e) {
    const tag = e.target;
    if (tag instanceof HTMLElement && tag.matches('input, textarea, [contenteditable="true"]')) {
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      if (this.#model.isRunning()) {
        this.#handlePause();
      } else {
        this.#handleStart();
      }
      return;
    }
    if (e.key === 'r' || e.key === 'R') {
      if (!e.repeat) this.#handleReset();
    }
  }

  #handleStart() {
    this.#model.start();
    this.#startDisplayLoop();
    this.#syncButtons();
    this.#syncState();
  }

  #handlePause() {
    this.#model.pause();
    this.#stopDisplayLoop();
    this.#render();
    this.#syncButtons();
    this.#syncState();
  }

  #handleReset() {
    this.#model.reset();
    this.#stopDisplayLoop();
    this.#render();
    this.#syncButtons();
    this.#syncState();
  }

  #startDisplayLoop() {
    if (this.#displayTimer !== null) return;
    this.#displayTimer = setInterval(() => this.#render(), DISPLAY_INTERVAL_MS);
  }

  #stopDisplayLoop() {
    if (this.#displayTimer === null) return;
    clearInterval(this.#displayTimer);
    this.#displayTimer = null;
  }

  #render() {
    const ms = this.#model.getElapsedMs();
    const { main, fraction } = getStopwatchParts(ms);
    this.#el.displayMain.textContent = main;
    this.#el.displayFraction.textContent = fraction;
    this.#el.displayRoot.setAttribute('aria-label', getTimeAriaLabel(ms));
  }

  #syncButtons() {
    const running = this.#model.isRunning();
    this.#el.start.disabled = running;
    this.#el.pause.disabled = !running;
  }

  #syncState() {
    const running = this.#model.isRunning();
    this.#el.panel.dataset.state = running ? 'running' : 'idle';
    this.#el.status.textContent = running ? 'Running' : 'Stopped';
  }
}
