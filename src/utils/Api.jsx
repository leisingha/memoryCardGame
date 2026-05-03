export async function fetchPokemonCards(ids) {
  const responses = await Promise.all(
    ids.map((id) =>
      fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((r) => r.json()),
    ),
  );

  return responses.map((p) => ({
    id: p.id,
    name: p.name,
    imageUrl: p.sprites.other["official-artwork"].front_default,
  }));
}
