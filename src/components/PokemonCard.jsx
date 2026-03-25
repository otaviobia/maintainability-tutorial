export function PokemonCard({ name, imageUrl }) {
  return (
    <article className="bg-white p-4 border-2 border-gray-800 rounded-xl text-center flex flex-col items-center hover:shadow-lg transition-shadow">
      <img 
        src={imageUrl} 
        alt={`Sprite do Pokémon ${name}`} 
        className="w-24 h-24 object-contain" 
        loading="lazy"
      />
      
      <h3 className="capitalize mt-2 mb-4 text-lg font-semibold text-gray-800">
        {name}
      </h3>
    </article>
  );
}