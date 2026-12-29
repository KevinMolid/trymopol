// De fire hjørnene deles mellom to sider, så 10 felt per side gir 36 unike felt.
export const SIDE_LENGTH = 10

export type BoardSpace = {
  id: number
  row: number
  column: number
  name: string
  isCorner: boolean
}

// Felt 0 er start nederst til høyre. Derfra går banen langs bunnen mot venstre.
export const boardSpaces: BoardSpace[] = (() => {
  const coordinates: [number, number][] = []
  const last = SIDE_LENGTH

  for (let col = last; col >= 1; col--) coordinates.push([last, col])
  for (let row = last - 1; row >= 1; row--) coordinates.push([row, 1])
  for (let col = 2; col <= last; col++) coordinates.push([1, col])
  for (let row = 2; row < last; row++) coordinates.push([row, last])

  return coordinates.map(([row, column], id) => ({
    id,
    row,
    column,
    name: id === 0 ? 'START' : '',
    isCorner: (row === 1 || row === last) && (column === 1 || column === last),
  }))
})()
