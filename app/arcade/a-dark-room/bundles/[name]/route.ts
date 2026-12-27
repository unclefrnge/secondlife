import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const dynamic = 'force-static';
export const dynamicParams = false;

// Translation files run between the libraries and the game definitions.
const bundles: Record<string, string[]> = {
  'libraries.js': [
    'lib/jquery.min.js', 'lib/jquery.color-2.1.2.min.js', 'lib/jquery.event.move.js',
    'lib/jquery.event.swipe.js', 'lib/base64.js', 'lib/translate.js',
    'lang/langs.js',
  ],
  'game.js': [
    'script/Button.js', 'script/audioLibrary.js', 'script/audio.js',
    'script/layout.js', 'script/engine.js', 'script/state_manager.js',
    'script/header.js', 'script/notifications.js', 'script/events.js',
    'script/room.js', 'script/outside.js', 'script/world.js',
    'script/path.js', 'script/ship.js', 'script/space.js',
    'script/fabricator.js', 'script/prestige.js', 'script/scoring.js',
    'script/events/global.js', 'script/events/room.js', 'script/events/outside.js',
    'script/events/encounters.js', 'script/events/setpieces.js', 'script/events/marketing.js',
    'script/events/executioner.js', 'script/localization.js',
  ],
};

export function generateStaticParams() {
  return Object.keys(bundles).map(name => ({ name }));
}

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!Object.hasOwn(bundles, name)) return new Response(null, { status: 404 });
  const directory = path.join(process.cwd(), 'public/arcade/a-dark-room');
  const scripts = await Promise.all(bundles[name].map(file => readFile(path.join(directory, file), 'utf8')));
  return new Response(scripts.join('\n;\n'), { headers: { 'Content-Type': 'text/javascript; charset=utf-8' } });
}
