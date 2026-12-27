export const desktopGames = ['till'] as const;
export type DesktopGame = typeof desktopGames[number];

export const arcadeGames = [
  { id: 'paku-paku', name: 'Paku Paku', credit: 'ABA Games', hint: 'Tap to turn and clear the lane.', source: 'https://github.com/abagames/crisp-game-lib-12-games/tree/main/docs/pakupaku' },
  { id: 'a-dark-room', name: 'A Dark Room', credit: 'Doublespeak Games', hint: 'Light the fire.', source: 'https://github.com/doublespeakgames/adarkroom' }
] as const;

export type ArcadeGame = typeof arcadeGames[number];
type GameId = DesktopGame | ArcadeGame['id'];

export function chamberAppFilename(app: GameId) {
  return `${app}.ch`;
}

export function gameIconPath(app: GameId) {
  return `/icons/games/${app}.png`;
}

export function arcadeGameAt(slug: string | undefined) {
  return arcadeGames.find(game => game.id === slug);
}
