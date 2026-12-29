export const PLAYER_LIMIT = 4
export const STARTING_BALANCE = 1000

export const tokens = [
  { id: 'star', name: 'Stjerne', symbol: '★', color: '#f4cc62', ink: '#543509' },
  { id: 'diamond', name: 'Diamant', symbol: '◆', color: '#69c9fa', ink: '#17415f' },
  { id: 'moon', name: 'Måne', symbol: '☾', color: '#c49af5', ink: '#432066' },
  { id: 'club', name: 'Kløver', symbol: '♣', color: '#78d7aa', ink: '#124d3b' },
  { id: 'bolt', name: 'Lyn', symbol: 'ϟ', color: '#f5a06d', ink: '#632a16' },
  { id: 'heart', name: 'Hjerte', symbol: '♥', color: '#f48da7', ink: '#6b1c39' },
] as const

export type TokenId = (typeof tokens)[number]['id']

export type Player = {
  id: number
  name: string
  tokenId: TokenId
  position: number
  balance: number
}

export type PlayerDetails = Pick<Player, 'name' | 'tokenId'>

export function getToken(id: TokenId) {
  return tokens.find((token) => token.id === id)!
}
