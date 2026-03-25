import { useState, useEffect } from 'react';

// Hook responsável por encapsular a lógica de busca na PokéAPI.
export function usePokemonList({ limit = 20 } = {}) {
  const [pokemonList, setPokemonList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPokemons = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
        
        if (!response.ok) {
          throw new Error(`Erro HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        setPokemonList(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPokemons();
  }, [limit]);

  return { pokemonList, isLoading, error };
}