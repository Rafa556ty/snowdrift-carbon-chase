// The game is a WebGL bundle with no native port; the phone opens the published game.
// Change the address here when the published address changes.
export const GAME_URL = "https://snowdrift-carbon-chase.lovable.app/";

export const GAME_ORIGIN = new URL(GAME_URL).origin;

/** Whether the game view may navigate to this address: only the game's own pages. */
export function isGameAddress(url: string): boolean {
  if (url === "about:blank") return true;
  try {
    return new URL(url).origin === GAME_ORIGIN;
  } catch {
    return false;
  }
}
