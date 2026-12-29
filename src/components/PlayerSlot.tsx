import type { Player } from '../lib/players'
import PlayerToken from './PlayerToken'

type PlayerSlotProps = {
  number: number
  player: Player | null
  onClick: () => void
}

export default function PlayerSlot({ number, player, onClick }: PlayerSlotProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={player ? `Rediger ${player.name}, spiller ${number}` : `Legg til spiller ${number}`}
      className={`player-slot group flex w-full min-w-0 flex-col items-center justify-center gap-3 rounded-xl border p-4 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6c7e9] ${
        player
          ? 'border-[#755498] bg-[#302044] hover:bg-[#382653]'
          : 'border-dashed border-[#674d82] bg-[#231536] text-[#c9b6e1] hover:border-[#a680d0] hover:bg-[#302044]'
      }`}
    >
      {player ? (
        <>
          <PlayerToken tokenId={player.tokenId} className="slot-token" />
          <span title={player.name} className="max-w-full truncate font-semibold text-white">{player.name}</span>
          <span className="text-xs text-[#b9a6d0]">Endre spiller</span>
        </>
      ) : (
        <>
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-[#674d82] text-2xl font-light leading-none transition-colors group-hover:border-[#b597d5] group-hover:text-white">+</span>
          <span className="text-sm font-medium">Legg til spiller</span>
        </>
      )}
    </button>
  )
}
