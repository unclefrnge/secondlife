import { notFound } from 'next/navigation';
import { arcadeGameAt, arcadeGames } from '@/lib/desktop-games';

type Props = { params: Promise<{ path?: string[] }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ path: [] }, ...arcadeGames.map(game => ({ path: [game.id] }))];
}

export async function generateMetadata({ params }: Props) {
  const { path = [] } = await params;
  return { title: (arcadeGameAt(path[0])?.name ?? 'Games') + ' · ChamberOS' };
}

export default async function GamesPage({ params }: Props) {
  const { path = [] } = await params;
  if (path.length > 1 || (path.length && !arcadeGameAt(path[0]))) notFound();
  return null;
}
