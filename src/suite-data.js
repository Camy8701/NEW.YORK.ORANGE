import { suites } from "./config";
import content from "./content.json";
export function suiteDescription(i) {
  const a = content["suite-types"].paragraphs.filter((t) =>
    /^The Classic|^The Ruby|^Introducing|^The Opus/.test(t),
  );
  return a[i]
    .replace("3,527", suites[i].area)
    .replace(
      /(?:two|four) luxurious bathrooms/,
      `${["zero", "one", "two", "three", "four", "five"][suites[i].bathrooms]} luxurious bathrooms`,
    );
}
export const benefits = content["suite-types"].benefits;
