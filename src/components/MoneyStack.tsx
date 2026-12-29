import type { CSSProperties } from 'react'

const NOTE_VALUE = 100
const MAX_VISIBLE_NOTES = 12
const formatter = new Intl.NumberFormat('nb-NO')

export function formatBalance(balance: number) {
  return `${formatter.format(balance)} kr`
}

type MoneyStackProps = {
  balance: number
}

export default function MoneyStack({ balance }: MoneyStackProps) {
  const noteCount = Math.max(0, Math.floor(balance / NOTE_VALUE))
  const visibleNotes = Math.min(noteCount, MAX_VISIBLE_NOTES)

  return (
    <span className="player-money" data-player-balance={balance}>
      <span
        className="money-stack"
        data-note-count={noteCount}
        aria-hidden="true"
        style={{ '--note-layers': Math.max(0, visibleNotes - 1) } as CSSProperties}
      >
        {visibleNotes === 0 ? (
          <span className="money-stack-empty" />
        ) : (
          Array.from({ length: visibleNotes }, (_, index) => (
            <span
              key={index}
              className="money-note"
              style={{ '--note-index': index, zIndex: visibleNotes - index } as CSSProperties}
            >
              {index === 0 && (
                <span className="money-note-face">
                  <span className="money-note-title">TRYMOPOL</span>
                  <span className="money-note-value">100<span> KR</span></span>
                  <span className="money-note-corner">100</span>
                </span>
              )}
            </span>
          ))
        )}
      </span>
      <span className="money-balance">{formatBalance(balance)}</span>
    </span>
  )
}
