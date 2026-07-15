export function formatPopulation(population) {

  if (
    population === undefined ||
    population === null ||
    population === "N/A"
  ) {
    return "N/A";
  }

  const number = Number(population);

  if (Number.isNaN(number)) {
    return "N/A";
  }

  if (number >= 1000000000) {
    return `${(number / 1000000000).toFixed(2)} Billion (${number.toLocaleString()})`;
  }

  if (number >= 1000000) {
    return `${(number / 1000000).toFixed(2)} Million (${number.toLocaleString()})`;
  }

  if (number >= 1000) {
    return number.toLocaleString();
  }

  return number.toString();

}