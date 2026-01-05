'use client'
import { getCharacters } from "@/services/api"
import { Character } from "@/types/character"
import { Card } from "@/components/Card"
import { useEffect, useState } from "react"

export default function Home() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)
    getCharacters()
      .then(data => {
        setCharacters(data.results)
        setLoading(false)
      })
      .catch(() => {
        setError('Error loading characters')
        setLoading(false)
      })
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <div className="container-fluid p-4">
      <h1 className="mb-4 text-2xl font-bold">Characters</h1>
      <div className="row">
        {characters.map((char) => (
          <div key={char.id} className="col-md-3 mb-4">
            <Card
              title={char.name}
              imageUrl={char.image}
              species={char.species}
              status={char.status}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
