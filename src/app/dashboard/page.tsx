'use client';

import { useEffect, useMemo, useState } from 'react';
import { Card } from '@/components/Card';
import { Character, ApiResponse } from '@/types/character';
import { getCharacters } from '@/services/api';
import StatsCard from '@/components/StatsCard';
import FiltersPanel from '@/components/FiltersPanel';

interface Stats {
  total: number;
  alive: number;
  dead: number;
  unknown: number;
}

export default function DashboardPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [stats, setStats] = useState<Stats>({
    total: 0,
    alive: 0,
    dead: 0,
    unknown: 0
  });


  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCharacters();

      setCharacters(data.results);
      setFilteredCharacters(data.results);
      calculateStats(data.results);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unexpected error';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (list: Character[]) => {
    const alive = list.filter(c => c.status === 'Alive').length;
    const dead = list.filter(c => c.status === 'Dead').length;
    const unknown = list.filter(c => c.status === 'unknown').length;

    setStats({
      total: list.length,
      alive,
      dead,
      unknown,
    });
  };

  useEffect(() => {
    let temp = [...characters];

    if (search) {
      temp = temp.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      temp = temp.filter(c => c.status === statusFilter);
    }

    setFilteredCharacters(temp);
  }, [search, statusFilter, characters]);


  const totalCharacters = filteredCharacters.length;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="spinner-border text-primary"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger m-4">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div className="container-fluid p-4">
      <h1 className="mb-4 text-2xl font-bold">Dashboard</h1>

      {/* Estadísticas */}
      <div className="row mb-4">
        <div className="col-md-3">
          <StatsCard title="Total" value={stats.total} variant="default" />
        </div>
        <div className="col-md-3">
          <StatsCard title="Alive" value={stats.alive} variant="success" />
        </div>
        <div className="col-md-3">
          <StatsCard title="Dead" value={stats.dead} variant="danger" />
        </div>
        <div className="col-md-3">
          <StatsCard title="Unknown" value={stats.unknown} variant="warning" />
        </div>
      </div>


      {/* Filtros */}
      <FiltersPanel
        search={search}
        status={statusFilter}
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
      />
      <div className="mb-2 text-start">
        <span className="text-muted">
          Total visible results: {totalCharacters}
        </span>
      </div>


      {/* Lista */}
      <div className="row">
        {filteredCharacters.map(character => (
          <div key={character.id} className="col-md-3 mb-4">
            <Card
              title={character.name}
              imageUrl={character.image}
              species={character.species}
              status={character.status}
            />
          </div>
        ))}
      </div>

      {filteredCharacters.length === 0 && (
        <div className="alert alert-info mt-4">
          results not found.
        </div>
      )}
    </div>
  );
}
