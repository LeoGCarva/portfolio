import { connection } from "next/server";
import { heroes, type Hero } from "@/content/heroes";

/**
 * Picks one of the hero photos at random, on every request.
 * `connection()` tells Next not to run this at build time (Cache Components),
 * so each visit can get a different photo.
 */
export async function pickRandomHero(): Promise<Hero> {
  await connection();
  return heroes[Math.floor(Math.random() * heroes.length)];
}
