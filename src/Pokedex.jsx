import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { PokemonGrid } from './components/PokemonGrid';
import { usePokemonList } from './hooks/usePokemonList';

export default function Pokedex() {
  const { pokemonList, isLoading, error } = usePokemonList({ limit: 20 });

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Header />
      
      <main className="flex flex-1 overflow-hidden">
        <Sidebar />
        
        <section className="flex-1 overflow-y-auto p-6">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-500 font-medium">Carregando dados da Pokédex...</p>
            </div>
          )}
          
          {error && (
            <div className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50">
              <p>Ocorreu um erro ao buscar os dados. Verifique sua conexão e tente novamente.</p>
            </div>
          )}
          
          {!isLoading && !error && (
            <PokemonGrid pokemonList={pokemonList}/>
          )}
        </section>
      </main>
    </div>
  );
}