import { useParams } from 'react-router';

const PokemonDetails = ({ pokemon }) => {
  const { pokemonId } = useParams();
  console.log('pokemonId', pokemonId);

  const singlePokemon = pokemon.find((poke) => {
    return poke._id === Number(pokemonId);
  });

  // Handle case where pokemon is not found
  if (!singlePokemon) {
    return <h2>Whoops, we can't find that Pokémon!</h2>;
  }
  
  return (
    <>
      <h2>{singlePokemon.name}</h2>
      <dl>
        <dt>Weight:</dt>
        <dd>{singlePokemon.weight}</dd>
        <dt>Height:</dt>
        <dd>{singlePokemon.height}</dd>
      </dl>
    </>
  );
};

export default PokemonDetails;
