import { boardSpaces } from './board.ts'
import { PLAYER_LIMIT, STARTING_BALANCE, type Player, type PlayerDetails } from './players.ts'

export const MIN_PLAYERS = 2
export const MOVE_DELAY = 1000
export const PASS_START_REWARD = 100
export const LAND_START_REWARD = 500

export type DiceValue = 1 | 2 | 3 | 4 | 5 | 6
export type DiceRoll = [DiceValue, DiceValue]

export type StartReward = {
  kind: 'pass' | 'land'
  amount: number
}

export type Turn = {
  order: number[]
  index: number
  roll: DiceRoll | null
  remainingSteps: number
  startReward: StartReward | null
}

export type GameState = {
  players: (Player | null)[]
  // Teller faktiske flyttesteg gjennom hele spillet.
  stepCount: number
  // null betyr at spillet ennå ikke har startet.
  turn: Turn | null
}

export type GameAction =
  | { type: 'save-player'; slot: number; details: PlayerDetails }
  | { type: 'remove-player'; slot: number }
  | { type: 'start' }
  | { type: 'roll'; dice: DiceRoll }
  | { type: 'move-step' }
  | { type: 'dismiss-reward' }
  | { type: 'finish' }

export function createGame(): GameState {
  return {
    players: Array.from({ length: PLAYER_LIMIT }, () => null),
    stepCount: 0,
    turn: null,
  }
}

export function getActivePlayer(state: GameState): Player | null {
  if (!state.turn) return null
  return state.players[state.turn.order[state.turn.index]] ?? null
}

export function rollDice(): DiceRoll {
  const rollOne = () => (Math.floor(Math.random() * 6) + 1) as DiceValue
  return [rollOne(), rollOne()]
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'save-player': {
      if (state.turn || !Number.isInteger(action.slot) || action.slot < 0 || action.slot >= PLAYER_LIMIT || !action.details.name.trim()) return state
      if (state.players.some((player, index) => index !== action.slot && player?.tokenId === action.details.tokenId)) return state
      return {
        ...state,
        players: state.players.map((player, index) =>
          index === action.slot
            ? {
              id: index,
              ...action.details,
              name: action.details.name.trim(),
              position: 0,
              balance: state.players[index]?.balance ?? STARTING_BALANCE,
            }
            : player,
        ),
      }
    }
    case 'remove-player': {
      if (state.turn) return state
      return { ...state, players: state.players.map((player, index) => index === action.slot ? null : player) }
    }
    case 'start': {
      if (state.turn) return state
      const order = state.players.flatMap((player) => player ? [player.id] : [])
      if (order.length < MIN_PLAYERS) return state
      return {
        players: state.players.map((player) => player ? { ...player, position: 0, balance: STARTING_BALANCE } : null),
        stepCount: 0,
        turn: { order, index: 0, roll: null, remainingSteps: 0, startReward: null },
      }
    }
    case 'roll': {
      if (!state.turn || state.turn.roll !== null) return state
      if (!action.dice.every((die) => Number.isInteger(die) && die >= 1 && die <= 6)) return state
      return {
        ...state,
        turn: {
          ...state.turn,
          roll: action.dice,
          remainingSteps: action.dice[0] + action.dice[1],
        },
      }
    }
    case 'move-step': {
      const turn = state.turn
      if (!turn || !turn.roll || turn.remainingSteps <= 0) return state
      const activePlayer = getActivePlayer(state)
      if (!activePlayer) return state

      const position = (activePlayer.position + 1) % boardSpaces.length
      const remainingSteps = turn.remainingSteps - 1
      // Belønningen gis kun på steget inn på START. Dersom kastet
      // ender der, gis landingsbelønningen i stedet for passering.
      const reward: StartReward | null = boardSpaces[position].type === 'start'
        ? remainingSteps === 0
          ? { kind: 'land', amount: LAND_START_REWARD }
          : { kind: 'pass', amount: PASS_START_REWARD }
        : null

      return {
        players: state.players.map((player) =>
          player?.id === activePlayer.id
            ? { ...player, position, balance: player.balance + (reward?.amount ?? 0) }
            : player,
        ),
        stepCount: state.stepCount + 1,
        turn: { ...turn, remainingSteps, startReward: reward ?? turn.startReward },
      }
    }
    case 'dismiss-reward': {
      if (!state.turn?.startReward) return state
      return { ...state, turn: { ...state.turn, startReward: null } }
    }
    case 'finish': {
      const turn = state.turn
      if (!turn?.roll || turn.remainingSteps > 0 || turn.startReward) return state
      return {
        ...state,
        turn: {
          ...turn,
          index: (turn.index + 1) % turn.order.length,
          roll: null,
          remainingSteps: 0,
          startReward: null,
        },
      }
    }
  }
}
