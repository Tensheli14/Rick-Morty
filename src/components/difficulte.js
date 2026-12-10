//api utilisation

export async function getLocations() {
  const response = await fetch(
    "https://rickandmortyapi.com/api/location"
  );

  const data = await response.json();

  return data.results.map(location => ({
      id: location.id,
      name: location.name,
      type: location.type,
      dimension: location.dimension,
      difficulty: calculateDifficulty(location),
    }));
}



function calculateDifficulty(location) {
  let difficulty = 1;

  // Selon le type de lieu
  const type = location.type.toLowerCase();

  if (type.includes("planet")) difficulty += 10;
  if (type.includes("space station")) difficulty += 20;
  if (type.includes("microverse")) difficulty += 30;
  if (type.includes("unknown")) difficulty += 20;

  // Selon le nombre de résidents
  const residentsCount = location.residents.length;

  if (residentsCount > 10) difficulty += 10;
  if (residentsCount > 30) difficulty += 20;
  if (residentsCount > 50) difficulty += 30;

  // Selon la dimension
  if (location.dimension.toLowerCase() === "unknown") {
    difficulty += 1;
  }

  // Difficulté maximale : 200
  return Math.min(difficulty, 200);
}
