import { useEffect, useState } from "react";

// ✅ Reusable Card Component
export const Card = ({ name, image, types, description }) => {
  return (
    <div className=" p-4 max-w-xs bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300  text-center transform hover:scale-105 transition-transform duration-150 border-2 border-blue-600">
      <h1 className="text-gray-800 font-extrabold text-2xl mb-2 tracking-wide capitalize">
        {name}
      </h1>
      <img
        src={image}
        alt={name}
        className="mx-auto w-32 h-32 transform hover:scale-110 transition-transform duration-300"
      />
      <div className="mt-3">
        {types.map((t, idx) => (
          <span
            key={idx}
            className={`inline-block bg-${t.type.name}-200 text-${t.type.name}-800 text-sm font-semibold px-3 py-1 rounded-full m-1`}
          >
            {t.type.name}
          </span>
        ))}
      </div>
      <p className="mt-3 text-gray-600 text-sm">{description}</p>
    </div>
  );
};

// ✅ Main Component
export const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
  const [search, setSearch] = useState("");

  const api = "https://pokeapi.co/api/v2/pokemon?limit=1000";

  const getPokemon = async () => {
    const res = await fetch(api);
    const data = await res.json();

    // fetch detail of each pokemon
    const detailPromises = data.results.map(async (item) => {
      const res = await fetch(item.url);
      const detail = await res.json();
      return {
        id: detail.id,
        name: detail.name,
        image: detail.sprites.other["official-artwork"].front_default,
        types: detail.types,
        description: `This is ${detail.name}, a ${detail.types
          .map((t) => t.type.name)
          .join(", ")} type Pokémon.`,
      };
    });

    const details = await Promise.all(detailPromises);
    setPokemon(details);
  };

  const searchdata= pokemon.filter((item)=>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    getPokemon();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-200 to-yellow-300">
      <h1 className="text-blue-600 text-4xl font-extrabold text-center m-5">
        Let’s Catch Pokémon!
      </h1>

      {/* Search Bar */}
      <div className="flex justify-center">
        <label htmlFor="pokemon-input" className="mt-3 mr-2 text-black font-bold">
          Search
        </label>
        <input
          type="text"
          id="pokemon-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for Pokémon..."
          className="border-2 p-2 rounded-md border-blue-400 hover:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-shadow-white font-bold"
        />
      </div>

      {/* Pokémon Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-10">
        {searchdata.map((poke) => (
          <Card
            key={poke.id}
            name={poke.name}
            image={poke.image}
            types={poke.types}
            description={poke.description}
          />
        ))}
      </div>
    </div>
  );
};
