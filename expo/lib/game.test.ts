import { expect, test } from "bun:test";

import { GAME_URL, isGameAddress } from "./game";

test("the game's own pages may load", () => {
  expect(isGameAddress(GAME_URL)).toBe(true);
  expect(isGameAddress(`${GAME_URL}game/index-v6.js`)).toBe(true);
});

test("other sites and malformed addresses are refused", () => {
  expect(isGameAddress("https://example.com/")).toBe(false);
  expect(isGameAddress(GAME_URL.replace("https://", "https://evil.example/?"))).toBe(false);
  expect(isGameAddress("not a url")).toBe(false);
});
