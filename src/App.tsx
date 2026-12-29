import { useEffect, useReducer, useRef, useState } from 'react'
import Board from './components/Board'
import PlayerDialog from './components/PlayerDialog'
import PlayerSlot from './components/PlayerSlot'
import { createGame, gameReducer, getActivePlayer, MOVE_DELAY, rollDice } from './lib/game'
import type { Player, PlayerDetails } from './lib/players'
import { boardSpaces, type SpaceType } from './lib/board'

// Lyd for feltene der spilleren avslutter et terningkast.
const LANDING_SOUNDS: Partial<Record<SpaceType, string>> = {
  door: 'Door.m4a',
  property: 'Gate.m4a',
  start: 'Herregud.m4a',
  people: 'Hei.m4a',
  'free-stop': 'Stopp.m4a',
  war: 'Hahaha.m4a',
}
const PASS_START_SOUND = 'Juhu.m4a'
const STEP_SOUNDS = ['Tripp.m4a', 'Trapp.m4a'] as const
const SOUND_FILES = [...new Set([...Object.values(LANDING_SOUNDS), PASS_START_SOUND, ...STEP_SOUNDS])]

// Forhåndslast lydfilene én gang og aktiver lyd ved et klikk fra
// spilleren. En kø lar START-lyden og landingslyden spilles ferdig
// etter hverandre hvis hendelsene kommer tett på hverandre.
function useGameSounds(sound: string | null, stepCount: number) {
  const contextRef = useRef<AudioContext | null>(null)
  const buffersRef = useRef(new Map<string, Promise<AudioBuffer | null>>())
  const queueRef = useRef<Promise<void>>(Promise.resolve())
  const stepSourceRef = useRef<AudioBufferSourceNode | null>(null)
  const stepDoneRef = useRef<Promise<void>>(Promise.resolve())

  function prepareSounds() {
    try {
      const context = contextRef.current ?? new AudioContext()
      contextRef.current = context
      if (context.state !== 'running') {
        void context.resume().catch((error) => console.warn('Kunne ikke aktivere lyd:', error))
      }

      for (const filename of SOUND_FILES) {
        if (buffersRef.current.has(filename)) continue

        const buffer = fetch(`${import.meta.env.BASE_URL}${filename}`)
          .then((response) => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`)
            return response.arrayBuffer()
          })
          .then((data) => context.decodeAudioData(data))
          .catch((error) => {
            console.warn(`Kunne ikke laste ${filename}:`, error)
            // Tillat et nytt forsøk ved neste terningkast.
            if (contextRef.current === context) buffersRef.current.delete(filename)
            return null
          })

        buffersRef.current.set(filename, buffer)
      }
    } catch (error) {
      console.warn('Lyd er ikke tilgjengelig:', error)
    }
  }

  // Fottrinn spilles idet brikken faktisk flyttes, uavhengig av
  // køen for feltlyder. Tripp/Trapp veksler også mellom spillernes turer.
  useEffect(() => {
    stepDoneRef.current = Promise.resolve()
    if (stepCount === 0) return
    const context = contextRef.current
    const filename = STEP_SOUNDS[(stepCount - 1) % STEP_SOUNDS.length]
    const buffer = buffersRef.current.get(filename)

    // Hvis et fottrinn er lengre enn ett sekund, avbryt det ved neste steg.
    if (stepSourceRef.current) {
      const previous = stepSourceRef.current
      stepSourceRef.current = null
      try { previous.stop() } catch { /* Lydklippet kan allerede være ferdig. */ }
    }
    if (!context || !buffer) return

    let cancelled = false
    stepDoneRef.current = buffer.then(async (audio) => {
      // Ikke spill et forsinket fottrinn når brikken allerede har gått videre.
      if (cancelled || !audio || contextRef.current !== context || context.state === 'closed') return

      await new Promise<void>((resolve, reject) => {
        const source = context.createBufferSource()
        source.buffer = audio
        source.connect(context.destination)
        source.onended = () => {
          if (stepSourceRef.current === source) stepSourceRef.current = null
          source.disconnect()
          resolve()
        }
        try {
          source.start()
          stepSourceRef.current = source
        } catch (error) {
          source.disconnect()
          reject(error)
        }
      })
    }).catch((error) => console.warn(`Kunne ikke spille ${filename}:`, error))

    return () => { cancelled = true }
  }, [stepCount])

  useEffect(() => {
    if (!sound) return
    const context = contextRef.current
    const buffer = buffersRef.current.get(sound)
    if (!context || !buffer) return

    const afterStep = stepDoneRef.current
    queueRef.current = queueRef.current.then(async () => {
      // Spill feltlyden etter fottrinnet som utløste den.
      await afterStep
      const audio = await buffer
      if (!audio || contextRef.current !== context || context.state === 'closed') return

      // Vent til lydklippet er ferdig før neste klipp starter.
      await new Promise<void>((resolve, reject) => {
        const source = context.createBufferSource()
        source.buffer = audio
        source.connect(context.destination)
        source.onended = () => {
          source.disconnect()
          resolve()
        }
        try {
          source.start()
        } catch (error) {
          source.disconnect()
          reject(error)
        }
      })
    }).catch((error) => console.warn(`Kunne ikke spille ${sound}:`, error))
  }, [sound])

  useEffect(() => () => {
    const context = contextRef.current
    contextRef.current = null
    buffersRef.current.clear()
    queueRef.current = Promise.resolve()
    stepSourceRef.current = null
    stepDoneRef.current = Promise.resolve()
    if (context && context.state !== 'closed') {
      void context.close().catch(() => {})
    }
  }, [])

  return prepareSounds
}

export default function App() {
  const [game, dispatch] = useReducer(gameReducer, undefined, createGame)
  const [activeSlot, setActiveSlot] = useState<number | null>(null)
  const { players, turn } = game

  const activePlayer = getActivePlayer(game)
  const isStarted = turn !== null
  const isMoving = Boolean(turn && turn.remainingSteps > 0)
  const rewardPending = Boolean(turn?.startReward)
  const canFinish = Boolean(turn?.roll && !isMoving && !rewardPending)
  // START på første steget før brikken har flyttet seg er ikke en passering.
  // Ved ankomst til START med steg igjen spilles Juhu, ellers Herregud.
  // Andre felt får kun lyd når brikken avslutter kastet på feltet.
  let eventSound: string | null = null
  if (turn?.roll && activePlayer) {
    const space = boardSpaces[activePlayer.position]
    const totalSteps = turn.roll[0] + turn.roll[1]
    if (turn.remainingSteps === 0) {
      eventSound = LANDING_SOUNDS[space?.type] ?? null
    } else if (space?.type === 'start' && turn.remainingSteps < totalSteps) {
      eventSound = PASS_START_SOUND
    }
  }
  const prepareGameSounds = useGameSounds(eventSound, game.stepCount)

  // Ett felt per sekund. Lukking av en belønning skal ikke
  // nullstille tidtakeren for det neste flyttesteget.
  const remainingSteps = turn?.remainingSteps ?? 0
  useEffect(() => {
    if (remainingSteps === 0) return

    const timer = window.setTimeout(() => dispatch({ type: 'move-step' }), MOVE_DELAY)
    return () => window.clearTimeout(timer)
  }, [remainingSteps])

  function savePlayer(details: PlayerDetails) {
    if (isStarted || activeSlot === null) return
    dispatch({ type: 'save-player', slot: activeSlot, details })
    setActiveSlot(null)
  }

  function removePlayer() {
    if (isStarted || activeSlot === null) return
    dispatch({ type: 'remove-player', slot: activeSlot })
    setActiveSlot(null)
  }

  function startGame() {
    prepareGameSounds()
    dispatch({ type: 'start' })
    setActiveSlot(null)
  }

  function renderSlot(index: number) {
    const isActive = activePlayer?.id === index

    return (
      <PlayerSlot
        key={index}
        number={index + 1}
        player={players[index]}
        locked={isStarted}
        active={isActive}
        moving={isActive && isMoving}
        rewardPending={isActive && rewardPending}
        canFinish={isActive && canFinish}
        onClick={() => {
          if (!isStarted) setActiveSlot(index)
        }}
      />
    )
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-[#170e29] p-3 sm:p-6">
      <div className="game-layout">
        <aside aria-label="Spiller 1 og 2" className="player-column player-column-left">
          {[0, 1].map(renderSlot)}
        </aside>

        <Board
          players={players.filter((player): player is Player => player !== null)}
          turn={turn}
          activePlayer={activePlayer}
          onStart={startGame}
          onRoll={() => {
            prepareGameSounds()
            dispatch({ type: 'roll', dice: rollDice() })
          }}
          onFinish={() => dispatch({ type: 'finish' })}
          onDismissReward={() => dispatch({ type: 'dismiss-reward' })}
        />

        <aside aria-label="Spiller 3 og 4" className="player-column player-column-right">
          {[2, 3].map(renderSlot)}
        </aside>
      </div>

      {!isStarted && activeSlot !== null && (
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
