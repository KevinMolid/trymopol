import type { DiceRoll, DiceValue } from '../lib/game'

const pips: Record<DiceValue, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
}

function Die({ value }: { value: DiceValue }) {
  return (
    <span
      className="die grid aspect-square grid-cols-3 grid-rows-3 place-items-center rounded-[18%] border border-white/60 bg-[#f5f0ff] p-[13%] shadow-lg shadow-black/25"
      aria-label={`Terning viser ${value}`}
      role="img"
    >
      {Array.from({ length: 9 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`aspect-square w-[65%] rounded-full ${pips[value].includes(i) ? 'bg-[#38214f]' : 'bg-transparent'}`}
        />
      ))}
    </span>
  )
}

type DiceProps = {
  roll: DiceRoll | null
  onRoll: () => void
  moving: boolean
}

export default function Dice({ roll, onRoll, moving }: DiceProps) {
  const dice = roll ?? [1, 1]
  const canRoll = roll === null
  const total = dice[0] + dice[1]

  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={onRoll}
        disabled={!canRoll}
        aria-label="Kast begge terningene"
        className="dice-trigger grid grid-cols-2 gap-2 rounded-2xl p-2 transition enabled:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default sm:gap-4"
      >
        <Die value={dice[0]} />
        <Die value={dice[1]} />
      </button>
      <span aria-live="polite" className="dice-caption font-semibold text-[#d6c7e9]">
        {canRoll ? 'Klikk for å kaste' : moving ? `Kast: ${total} · Flytter …` : `Kast: ${total}`}
      </span>
    </div>
  )
}
