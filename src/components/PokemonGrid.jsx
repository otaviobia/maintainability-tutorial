import { PokemonCard } from './PokemonCard';

export function PokemonGrid({ pokemonList }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {pokemonList.map((pokemon, id) => (
        <PokemonCard 
          key={id} 
          name={pokemon.name} 
          imageUrl={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id + 1}.png`} 
        />
      ))}
    </div>
  );
}