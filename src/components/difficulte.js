//api utilisation

async function getLocations() {
  const response = await fetch(
    "https://rickandmortyapi.com/api/location"
  );

  const data = await response.json();

  return data.results.map(location => ({
    ...location,
    difficulty: calculateDifficulty(location)
  }));
}

getLocations().then(locations => {
  console.log(locations);
});


function calculateDifficulty(location) {
  let difficulty = 1;

  // Selon le type de lieu
  const type = location.type.toLowerCase();

  if (type.includes("planet")) difficulty += 1;
  if (type.includes("space station")) difficulty += 2;
  if (type.includes("microverse")) difficulty += 3;
  if (type.includes("unknown")) difficulty += 2;

  // Selon le nombre de résidents
  const residentsCount = location.residents.length;

  if (residentsCount > 10) difficulty += 1;
  if (residentsCount > 30) difficulty += 1;
  if (residentsCount > 50) difficulty += 1;

  // Selon la dimension
  if (location.dimension.toLowerCase() === "unknown") {
    difficulty += 1;
  }

  // Difficulté maximale : 10
  return Math.min(difficulty, 10);
}
