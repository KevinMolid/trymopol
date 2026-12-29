// De fire hjørnene deles mellom to sider, så 8 felt per side gir 28 unike felt.
export const SIDE_LENGTH = 8

export type SpaceType =
  | 'start'
  | 'door'
  | 'people'
  | 'property'
  | 'empty'
  | 'jail'
  | 'shop'
  | 'free-stop'
  | 'casino'
  | 'station'
  | 'war'

type SpaceDetails = {
  name: string
  type: SpaceType
  price?: number
  subtitle?: string
}

export type BoardSpace = SpaceDetails & {
  id: number
  row: number
  column: number
  isCorner: boolean
}

// Felt 0 er START nederst til høyre. Derfra følger banen bunnen mot venstre.
const fieldDetails: SpaceDetails[] = [
  // Nederst: høyre mot venstre (0–6)
  { name: 'START', type: 'start' },
  { name: 'Dør', type: 'door' },
  { name: 'Folk', type: 'people' },
  { name: 'Løten', type: 'property', price: 100 },
  { name: 'Furnes', type: 'property', price: 200 },
  { name: 'Dør', type: 'door' },
  { name: 'Togstasjon', type: 'station' },

  // Venstre side: nedenfra og opp (7–13)
  { name: 'Fengsel', type: 'jail' },
  { name: 'Folk', type: 'people' },
  { name: 'Dør', type: 'door' },
  { name: 'Moelv', type: 'property', price: 300 },
  { name: 'Butikk', type: 'shop' },
  { name: 'Dør', type: 'door' },
  { name: 'Hamar', type: 'property', price: 500 },

  // Øverst: venstre mot høyre (14–20)
  { name: 'Gratisstopp', type: 'free-stop', subtitle: 'Passkontroll' },
  { name: 'Dør', type: 'door' },
  { name: 'Gjøvik', type: 'property', price: 800 },
  { name: 'Folk', type: 'people' },
  { name: 'Lillehammer', type: 'property', price: 1000 },
  { name: 'Casino', type: 'casino' },
  { name: 'Togstasjon', type: 'station' },

  // Høyre side: ovenfra og ned (21–27)
  { name: 'Krig', type: 'war' },
  { name: 'Folk', type: 'people' },
  { name: 'Dør', type: 'door' },
  { name: 'Folk', type: 'people' },
  { name: 'Brumunddal', type: 'property', price: 2000 },
  { name: 'Elverum', type: 'property', price: 4000 },
  { name: 'Folk', type: 'people' },
]

export const boardSpaces: BoardSpace[] = (() => {
  const coordinates: [number, number][] = []
  const last = SIDE_LENGTH

  for (let col = last; col >= 1; col--) coordinates.push([last, col])
  for (let row = last - 1; row >= 1; row--) coordinates.push([row, 1])
  for (let col = 2; col <= last; col++) coordinates.push([1, col])
  for (let row = 2; row < last; row++) coordinates.push([row, last])

  if (fieldDetails.length !== coordinates.length) {
    throw new Error('Antall felt i fieldDetails må stemme overens med brettstørrelsen.')
  }

  return coordinates.map(([row, column], id) => ({
    id,
    row,
    column,
    ...fieldDetails[id],
    isCorner: (row === 1 || row === last) && (column === 1 || column === last),
  }))
})()
