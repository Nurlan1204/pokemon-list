import { useEffect, useState } from "react";
import { getPokemons, type Pokemon } from "../api/pokemon";
import "./Cards.scss";

function Cards() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPokemons()
      .then(setPokemons)
      .catch((err) => {
        setError(
          err instanceof Error ? err.message : "Не удалось загрузить покемонов",
        );
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="status">Загрузка...</p>;
  if (error) return <p className="status status--error">{error}</p>;

  return (
    <div className="cards">
      {pokemons.map((pokemon) => (
        <div className="card" key={pokemon.name}>
          <img src={`/pokemons/${pokemon.name}.png`} alt={pokemon.name} />
          <p>{pokemon.name}</p>
        </div>
      ))}
    </div>
  );
}

export { Cards };
