import { ApiResponse } from "@/types/character"

export async function getCharacters(): Promise<ApiResponse> {
  const response = await fetch("https://rickandmortyapi.com/api/character")
  const data: ApiResponse = await response.json()
  return data
}
