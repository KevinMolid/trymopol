import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { tokens, type Player, type PlayerDetails, type TokenId } from '../lib/players'
import PlayerToken from './PlayerToken'

type PlayerDialogProps = {
  number: number
  player: Player | null
  occupiedTokens: TokenId[]
  onSave: (details: PlayerDetails) => void
  onRemove: () => void
  onClose: () => void
}

export default function PlayerDialog({
  number,
  player,
  occupiedTokens,
  onSave,
  onRemove,
  onClose,
}: PlayerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [name, setName] = useState(player?.name ?? '')
  const [selectedToken, setSelectedToken] = useState<TokenId | null>(player?.tokenId ?? null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
    return () => {
      if (dialog?.open) dialog.close()
    }
  }, [])

  const canSave = name.trim().length > 0 && selectedToken !== null && !occupiedTokens.includes(selectedToken)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSave || !selectedToken) return
    onSave({ name: name.trim(), tokenId: selectedToken })
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="player-dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="player-dialog m-auto w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-[#755498] bg-[#231536] p-0 text-white shadow-2xl"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-5 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <h2 id="player-dialog-title" className="text-xl font-bold">
            {player ? 'Rediger spiller' : `Legg til spiller ${number}`}
          </h2>
          <button
            type="button"
            aria-label="Lukk"
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-lg text-2xl text-[#d6c7e9] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"
          >
            ×
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="player-name" className="text-sm font-semibold text-[#e6d9f3]">Navn</label>
          <input
            id="player-name"
            autoFocus
            required
            maxLength={24}
            autoComplete="off"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Skriv inn navn"
            className="w-full rounded-lg border border-[#674d82] bg-[#170e29] px-3 py-2.5 text-white placeholder:text-[#9f8bb9] focus:border-[#c49af5] focus:outline-none focus:ring-2 focus:ring-[#c49af5]/30"
          />
        </div>

        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-semibold text-[#e6d9f3]">Velg spillebrikke</legend>
          <div className="grid grid-cols-3 gap-2">
            {tokens.map((token) => {
              const isOccupied = occupiedTokens.includes(token.id)
              const isSelected = selectedToken === token.id

              return (
                <label
                  key={token.id}
                  className={`relative flex min-w-0 flex-col items-center gap-2 rounded-lg border p-2.5 text-center transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white ${
                    isOccupied
                      ? 'cursor-not-allowed border-[#422961] bg-[#1d132d] opacity-50'
                      : isSelected
                        ? 'cursor-pointer border-[#c49af5] bg-[#422961] ring-1 ring-[#c49af5]'
                        : 'cursor-pointer border-[#57406e] bg-[#302044] hover:border-[#a680d0]'
                  }`}
                >
                  <input
                    className="sr-only"
                    type="radio"
                    name="player-token"
                    value={token.id}
                    disabled={isOccupied}
                    checked={isSelected}
                    onChange={() => setSelectedToken(token.id)}
                  />
                  <PlayerToken tokenId={token.id} className="picker-token" />
                  <span className="text-xs font-medium text-[#e6d9f3]">{token.name}</span>
                  {isOccupied && <span className="text-[10px] text-[#c9b6e1]">Opptatt</span>}
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center justify-end gap-2">
          {player && (
            <button type="button" onClick={onRemove} className="mr-auto rounded-lg px-2 py-2 text-sm text-[#f4a4af] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-white">
              Fjern
            </button>
          )}
          <button type="button" onClick={onClose} className="rounded-lg border border-[#674d82] px-4 py-2.5 text-sm text-[#e6d9f3] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-white">
            Avbryt
          </button>
          <button
            type="submit"
            disabled={!canSave}
            className="rounded-lg bg-[#9e76cf] px-4 py-2.5 text-sm font-bold text-[#170e29] hover:bg-[#b390e0] focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {player ? 'Lagre' : 'Legg til'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
