// Refresh reviewed public recording links using a self-hosted Iframely instance.
// npm run music:import -- https://...  (no arguments refreshes the saved links)
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = fileURLToPath(new URL('../content/music/sources.json', import.meta.url));
const read = () => existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
const endpoint = new URL('/iframely', process.env.IFRAMELY_URL || 'http://127.0.0.1:18279');
const args = process.argv.slice(2);
const urls = [...new Set(args.length ? args : Object.keys(read()))];
const providers = /(^|\.)(bandcamp\.com|soundcloud\.com|mixcloud\.com|youtube\.com|youtu\.be|music\.apple\.com)$/;
const updates = {};
let errors = 0;

async function lookup(href) {
  const source = new URL(href);
  if (source.protocol !== 'https:' || !providers.test(source.hostname) || source.username || source.password || source.port)
    throw new Error('Use an HTTPS music provider link.');
  const request = new URL(endpoint);
  request.searchParams.set('url', source.href);
  request.searchParams.set('group', 'true');
  const response = await fetch(request, { signal: AbortSignal.timeout(35000) });
  if (!response.ok) throw new Error('Iframely returned ' + response.status);
  const data = await response.json();
  const embed = data.links?.player?.find(link => {
    if (link.type !== 'text/html' || !link.href) return false;
    const url = new URL(link.href);
    return url.protocol === 'https:' && providers.test(url.hostname) && !url.username && !url.password;
  });
  if (!embed || !data.meta?.title) throw new Error('No recognised player and title');
  const cover = data.links?.thumbnail?.find(link => link.href?.startsWith('https://'))?.href;
  return { title: data.meta.title, embed: embed.href, ...(cover && { cover }) };
}
async function refresh(href) {
  try { updates[href] = await lookup(href); }
  catch (error) { errors++; console.error(href, error.message); }
}
for (let i = 0; i < urls.length; i += 3) await Promise.all(urls.slice(i, i + 3).map(refresh));
if (Object.keys(updates).length) {
  const merged = Object.entries({ ...read(), ...updates }).sort(([a], [b]) => a.localeCompare(b));
  const tmp = file + '.' + process.pid + '.tmp';
  writeFileSync(tmp, JSON.stringify(Object.fromEntries(merged), null, 2) + '\n');
  renameSync(tmp, file);
}
console.log('Saved', Object.keys(updates).length, 'recording links.', errors, 'failed.');
if (errors) process.exitCode = 1;
