/**
 * In-memory storage for saved solutions.
 *
 * Solutions are stored in a Map and are lost when the server restarts.
 */

import { randomBytes } from 'node:crypto';

const solutions = new Map();

/** Save a solution and return an ID for its share link. */
export function saveSolution(input, result) {
    const id = randomBytes(4).toString('hex'); // Example: "9f3c1a7b"
  solutions.set(id, {
    id,
    input,
    result,
    createdAt: new Date().toISOString(),
  });
  return id;
}

export function getSolution(id) {
  return solutions.get(id) ?? null;
}

export function countSolutions() {
  return solutions.size;
}