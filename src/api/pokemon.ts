export type Pokemon = {
  name: string
  url: string
}

export async function getPokemons(): Promise<Pokemon[]> {
  const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=6')
  const data = await response.json()
  return data.results
}