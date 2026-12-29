import type { CSSProperties } from 'react'
import { getToken, type TokenId } from '../lib/players'

type PlayerTokenProps = {
  tokenId: TokenId
  className?: string
}

export default function PlayerToken({ tokenId, className = '' }: PlayerTokenProps) {
  const token = getToken(tokenId)

  return (
    <span
      aria-hidden="true"
      className={`player-token ${className}`}
      style={{ '--token-color': token.color, '--token-ink': token.ink } as CSSProperties}
    >
      {token.symbol}
    </span>
  )
}
