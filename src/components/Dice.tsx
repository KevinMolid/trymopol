import { useState } from 'react'

type DiceValue = 1 | 2 | 3 | 4 | 5 | 6

// 3 × 3 rutenett med en posisjon for hver mulig prikk.
const pips: Record<DiceValue, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
}

function rollDie(): DiceValue {
  return (Math.floor(Math.random() * 6) + 1) as DiceValue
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
          className={`aspect-square w-[65%] rounded-full ${
            pips[value].includes(i) ? 'bg-[#38214f]' : 'bg-transparent'
          }`}
        />
      ))}
    </span>
  )
}

export default function Dice() {
  const [dice, setDice] = useState<[DiceValue, DiceValue]>([1, 1])

  return (
    <div className="flex flex-col items-center gap-2 sm:gap-3">
      <button
        type="button"
        onClick={() => setDice([rollDie(), rollDie()])}
        aria-label="Kast begge terningene"
        className="dice-trigger grid grid-cols-2 gap-2 rounded-2xl p-2 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:translate-y-0 sm:gap-4"
      >
        <Die value={dice[0]} />
        <Die value={dice[1]} />
      </button>
      <span aria-live="polite" className="sr-only">
        Terningene viser {dice[0]} og {dice[1]}, til sammen {dice[0] + dice[1]}.
      </span>
      <span className="dice-caption font-medium text-[#d6c7e9]">Klikk for å kaste</span>
    </div>
  )
}
