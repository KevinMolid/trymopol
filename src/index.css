@import "tailwindcss";

:root {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  color-scheme: dark;
  background: #170e29;
  color: white;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
}

body {
  min-width: 280px;
  margin: 0;
}

.game-board {
  grid-template-columns: repeat(10, minmax(0, 1fr));
  grid-template-rows: repeat(10, minmax(0, 1fr));
  gap: 2px;
  /* Bordet skalerer både etter skjermbredde og skjermhøyde. */
  max-width: min(860px, calc(100dvh - 24px));
  container-type: inline-size;
}

.board-center {
  grid-area: 2 / 2 / 10 / 10;
}

.start-label {
  font-size: clamp(7px, 2.1cqw, 17px);
}

.board-title {
  font-size: clamp(16px, 6cqw, 50px);
}

.dice-trigger {
  cursor: pointer;
  width: clamp(76px, 22cqw, 190px);
}

.dice-caption {
  font-size: clamp(9px, 2cqw, 14px);
}

@media (min-width: 640px) {
  .game-board {
    max-width: min(860px, calc(100dvh - 48px));
  }
}

@media (prefers-reduced-motion: reduce) {
  .dice-trigger {
    transition: none;
  }
}
