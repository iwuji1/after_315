async function load({ fetch }) {
  const [boroughs, england] = await Promise.all(["boroughs", "england"].map(async (n) => (await fetch(`/data/${n}.json`)).json()));
  return { boroughs, england };
}
export {
  load
};
