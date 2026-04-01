import { Stopwatch } from './Stopwatch.js';
import { StopwatchController } from './StopwatchController.js';

function main() {
  const appRoot = document.getElementById('app-root');
  const panel = document.getElementById('panel');
  const displayRoot = document.getElementById('time-display');
  const displayMain = document.getElementById('time-main');
  const displayFraction = document.getElementById('time-fraction');
  const status = document.getElementById('status-label');
  const start = document.getElementById('btn-start');
  const pause = document.getElementById('btn-pause');
  const reset = document.getElementById('btn-reset');

  if (!appRoot || !panel || !displayRoot || !displayMain || !displayFraction || !status || !start || !pause || !reset) {
    console.error('Stopwatch: required DOM elements are missing.');
    return;
  }

  const app = new StopwatchController({
    stopwatch: new Stopwatch(),
    elements: {
      appRoot,
      panel,
      displayRoot,
      displayMain,
      displayFraction,
      status,
      start,
      pause,
      reset,
    },
  });
  app.init();
}

document.addEventListener('DOMContentLoaded', main);
