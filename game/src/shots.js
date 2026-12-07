export function handleQueryParams(world) {
  const params = new URLSearchParams(window.location.search);
  const seedParam = params.get('seed');
  const shotParam = params.get('shot');

  const seed = seedParam !== null ? parseInt(seedParam, 10) : 7;
  world.init(isNaN(seed) ? 7 : seed);

  if (shotParam) {
    world.setShot(shotParam);
  }
}
