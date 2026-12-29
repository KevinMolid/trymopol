import { useState } from 'react'
import Board from './components/Board'
import PlayerDialog from './components/PlayerDialog'
import PlayerSlot from './components/PlayerSlot'
import { PLAYER_LIMIT, type Player, type PlayerDetails } from './lib/players'

export default function App() {
  const [players, setPlayers] = useState<(Player | null)[]>(() => Array(PLAYER_LIMIT).fill(null))
  const [activeSlot, setActiveSlot] = useState<number | null>(null)

  function savePlayer(details: PlayerDetails) {
    if (activeSlot === null || !details.name.trim()) return
    if (players.some((player, index) => index !== activeSlot && player?.tokenId === details.tokenId)) return
    const slot = activeSlot
    setPlayers((current) => current.map((player, index) =>
      index === slot ? { id: slot, ...details, name: details.name.trim() } : player,
    ))
    setActiveSlot(null)
  }

  function removePlayer() {
    if (activeSlot === null) return
    const slot = activeSlot
    setPlayers((current) => current.map((player, index) => index === slot ? null : player))
    setActiveSlot(null)
  }

  function renderSlot(index: number) {
    return (
      <PlayerSlot
        key={index}
        number={index + 1}
        player={players[index]}
        onClick={() => setActiveSlot(index)}
      />
    )
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#170e29] p-3 sm:p-6">
      <div className="game-layout">
        <aside aria-label="Spiller 1 og 2" className="player-column player-column-left">
          {[0, 1].map(renderSlot)}
        </aside>
        <Board players={players.filter((player): player is Player => player !== null)} />
        <aside aria-label="Spiller 3 og 4" className="player-column player-column-right">
          {[2, 3].map(renderSlot)}
        </aside>
      </div>

      {activeSlot !== null && (
        <PlayerDialog
          key={activeSlot}
          number={activeSlot + 1}
          player={players[activeSlot]}
          occupiedTokens={players.flatMap((player, index) =>
            player && index !== activeSlot ? [player.tokenId] : [],
          )}
          onSave={savePlayer}
          onRemove={removePlayer}
          onClose={() => setActiveSlot(null)}
        />
      )}
    </main>
  )
}
