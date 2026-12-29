import type { Player } from '../lib/players'
import PlayerToken from './PlayerToken'
import MoneyStack, { formatBalance } from './MoneyStack'

type PlayerSlotProps = {
  number: number
  player: Player | null
  locked: boolean
  active: boolean
  moving: boolean
  rewardPending: boolean
  canFinish: boolean
  onClick: () => void
}

export default function PlayerSlot({ number, player, locked, active, moving, rewardPending, canFinish, onClick }: PlayerSlotProps) {
  const status = rewardPending ? 'Bekreft belønningen' : moving ? 'Flytter brikken …' : canFinish ? 'Trykk Ferdig' : 'Kast terningene'
  const label = locked
    ? player
      ? active ? `${player.name}, din tur: ${status}` : `${player.name}, venter på tur`
      : 'Stengt spillerplass'
    : player ? `Rediger ${player.name}, spiller ${number}` : `Legg til spiller ${number}`

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={locked}
      aria-label={player ? `${label}, saldo ${formatBalance(player.balance)}` : label}
      aria-current={active ? 'true' : undefined}
      data-player-slot={number - 1}
      data-active-player={active ? 'true' : 'false'}
      className={`player-slot group flex w-full min-w-0 flex-col items-center justify-center gap-2 rounded-xl border p-4 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6c7e9] ${
        active
          ? 'border-[#f4cc62] bg-[#422961] ring-2 ring-[#f4cc62]/60 shadow-lg shadow-[#f4cc62]/15'
          : player
            ? `border-[#755498] bg-[#302044] ${locked ? 'opacity-75' : 'hover:bg-[#382653]'}`
            : `border-dashed border-[#674d82] bg-[#231536] text-[#c9b6e1] ${locked ? 'opacity-40' : 'hover:border-[#a680d0] hover:bg-[#302044]'}`
      }`}
    >
      {player ? (
        <>
          <PlayerToken tokenId={player.tokenId} className="slot-token" />
          <span title={player.name} className="max-w-full truncate font-semibold text-white">{player.name}</span>
          {active ? (
            <div className="flex max-w-full flex-col items-center gap-0.5" aria-live="polite">
              <span className="rounded-full bg-[#f4cc62] px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-[#33210a]">Din tur</span>
              <span className="text-xs font-medium text-[#e9def5]">{status}</span>
            </div>
          ) : (
            <span className="text-xs text-[#b9a6d0]">{locked ? 'Venter på tur' : 'Endre spiller'}</span>
          )}
          <MoneyStack balance={player.balance} />
        </>
      ) : locked ? (
        <span className="text-sm font-medium">Ingen spiller</span>
      ) : (
        <>
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-[#674d82] text-2xl font-light leading-none transition-colors group-hover:border-[#b597d5] group-hover:text-white">+</span>
          <span className="text-sm font-medium">Legg til spiller</span>
        </>
      )}
    </button>
  )
}
