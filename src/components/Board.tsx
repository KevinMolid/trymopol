import { boardSpaces, SIDE_LENGTH } from '../lib/board'
import Dice from './Dice'
import PlayerToken from './PlayerToken'
import type { Player } from '../lib/players'

const priceFormatter = new Intl.NumberFormat('nb-NO')

function DoorIcon({ row, column }: { row: number; column: number }) {
  // Nederst er originalretningen. De andre sidene roteres mot midten.
  const rotation = row === SIDE_LENGTH ? 0 : row === 1 ? 180 : column === 1 ? 90 : -90
  const sideways = Math.abs(rotation) === 90

  // PNG-en har transparent luft rundt døren. Forstørr motivet etter
  // feltets faktiske bredde og høyde, uten å endre dørens proporsjoner.
  const size = sideways ? 'min(150cqw, 210cqh)' : 'min(150cqh, 210cqw)'

  return (
    <div className="absolute inset-0 overflow-hidden [container-type:size]">
      <img
        src={`${import.meta.env.BASE_URL}door.png`}
        alt=""
        aria-hidden="true"
        data-field-icon="door"
        className="pointer-events-none absolute left-1/2 top-1/2 max-w-none select-none object-contain"
        style={{
          width: size,
          height: size,
          // Midtstill selve dørmotivet, ikke den transparente bildeflaten.
          transformOrigin: '48.3% 49.3%',
          transform: `translate(-48.3%, -49.3%) rotate(${rotation}deg)`,
        }}
        draggable={false}
      />
    </div>
  )
}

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
          aria-label={[space.name || `Tomt felt ${space.id + 1}`, space.subtitle, space.price !== undefined ? `${priceFormatter.format(space.price)} kr` : undefined].filter(Boolean).join(', ')}
          className={`relative flex min-h-0 min-w-0 flex-col items-center justify-center gap-0.5 overflow-hidden p-0.5 text-center text-white ${
            space.id === 0
              ? 'bg-[#7045a3] font-black tracking-wider'
              : space.isCorner
                ? 'bg-[#422961]'
                : 'bg-[#302044]'
          }`}
          style={{ gridRow: space.row, gridColumn: space.column }}
        >
          {space.type === 'door' && <DoorIcon row={space.row} column={space.column} />}
          {space.name && space.type !== 'door' && (
            <span className={`max-w-full font-semibold leading-tight [overflow-wrap:anywhere] ${
              space.isCorner ? 'start-label' : 'text-[clamp(7px,1.6cqw,14px)]'
            }`}>
              {space.name}
            </span>
          )}
          {space.subtitle && (
            <span className="max-w-full text-[clamp(6px,1.3cqw,12px)] leading-tight text-[#d6c7e9] [overflow-wrap:anywhere]">
              {space.subtitle}
            </span>
          )}
          {space.price !== undefined && (
            <span className="max-w-full text-[clamp(6px,1.3cqw,12px)] font-medium leading-tight text-[#d6c7e9]">
              {priceFormatter.format(space.price)} kr
            </span>
          )}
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

      <div className="board-center relative min-h-0 min-w-0 overflow-hidden bg-[#231536] text-white">
        <h1 className="sr-only">Trymopol!!!</h1>
        <img
          src={`${import.meta.env.BASE_URL}sentrum.png`}
          alt="Trymopol-maskoten med utstrakte armer og snakkeboblen Hahaha"
          className="pointer-events-none absolute inset-0 size-full select-none object-cover"
          draggable={false}
        />
        <div className="center-dice absolute inset-x-0 bottom-[1.5%] z-10 flex justify-center">
          <Dice />
        </div>
      </div>
    </section>
  )
}
