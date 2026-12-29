import { boardSpaces } from '../lib/board'
import Dice from './Dice'
import PlayerToken from './PlayerToken'
import type { Player } from '../lib/players'

export default function Board({ players }: { players: Player[] }) {
  return (
    <section
      aria-label="Trymopol-spillebrett"
      className="game-board grid aspect-square w-full max-w-[860px] overflow-hidden rounded-xl border border-[#755498] bg-[#755498] p-[2px] shadow-2xl shadow-black/30"
    >
      {boardSpaces.map((space) => (
        <div
          key={space.id}
          data-space={space.id}
          aria-label={space.name || `Felt ${space.id + 1}`}
          className={`flex min-w-0 flex-col items-center justify-center gap-0.5 text-center text-white ${
            space.id === 0
              ? 'bg-[#7045a3] font-black tracking-wider'
              : space.isCorner
                ? 'bg-[#422961]'
                : 'bg-[#302044]'
          }`}
          style={{ gridRow: space.row, gridColumn: space.column }}
        >
          {space.name && <span className="start-label">{space.name}</span>}
          {space.id === 0 && players.length > 0 && (
            <div className="start-tokens" aria-label="Spillere på start">
              {players.map((player) => (
                <span key={player.id} aria-label={player.name} title={player.name}>
                  <PlayerToken tokenId={player.tokenId} className="board-token" />
                </span>
              ))}
            </div>
          )}
        </div>
      ))}

      <div className="board-center relative flex min-w-0 flex-col items-center justify-center overflow-hidden bg-[#231536] text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-[5%] rounded-2xl border border-[#422c5d]" />
        <div className="relative z-10 flex flex-col items-center gap-3 sm:gap-6">
          <h1 className="board-title font-black uppercase tracking-[0.13em]">Trymopol</h1>
          <Dice />
        </div>
      </div>
    </section>
  )
}
