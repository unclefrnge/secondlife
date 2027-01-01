import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const template = readFileSync(join(root, 'scripts/records-reader.template.html'), 'utf8');
const manifestPath = 'content/records/publication.json';
const indexPath = 'content/records/index.json';
const documents = 'public/documents/records';
const fail = message => { throw new Error(message); };
const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function object(value, allowed, required, where) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail(where + ': expected an object');
  for (const key of Object.keys(value)) if (!allowed.includes(key)) fail(where + ': unexpected field ' + key);
  for (const key of required) if (!(key in value)) fail(where + ': missing ' + key);
}
function string(value, limit, name, required = false) {
  if (typeof value !== 'string' || value.length > limit || (required && !value.trim())) fail(name + ': invalid text');
}
function date(value, name) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0,10)!==value) fail(name + ': invalid date');
}
function url(value, name, artwork = false, empty = false) {
  if (empty && value === '') return;
  string(value, 2048, name, true);
  let parsed; try { parsed = new URL(value); } catch { fail(name + ': invalid link'); }
  if (!['http:','https:'].includes(parsed.protocol) || parsed.username || parsed.password) fail(name + ': unsafe URL');
  if (artwork && (parsed.protocol !== 'https:' || !(/(^|\.)mzstatic\.com$/.test(parsed.hostname) || ['coverartarchive.org','i.scdn.co'].includes(parsed.hostname)))) fail(name + ': artwork host not accepted');
}
function tags(values, where) {
  if (!Array.isArray(values) || values.length > 30) fail(where + ': invalid tag list');
  values.forEach(value => string(value, 80, where, true));
}
const editionFields = ['schema','id','year','collectionId','slug','title','createdAt','entries','subtitle','introduction','issueDate','illustration'];
const entryFields = ['id','artist','title','format','releaseDate','releaseURL','genres','tags','note','links','artworkURL','recordLabel'];
export function validatePublication(value){return validateManifest(value)}
function validateManifest(value,working=false) {
  object(value,['schema','collections'],['schema','collections'],'Publication');
  if (value.schema !== 'frnge.records.publication.v1' || !Array.isArray(value.collections) || value.collections.length > 100) fail('Expected a Records Desk publication manifest');
  const slugs = new Set(), collections = new Set(), revisions = new Set();
  value.collections.forEach((e,i)=>{
    const where='Edition '+(i+1);
    const top10=e?.schema==='frnge.records.edition.v2';
    object(e,top10?[...editionFields,'layout','rankOrder']:editionFields,top10?[...editionFields.slice(0,8),'layout']:editionFields.slice(0,8),where);
    if('rankOrder' in e&&!['ascending','descending'].includes(e.rankOrder))fail(where+': invalid reading order');
    if (top10?e.layout!=='top10':e.schema!=='frnge.records.edition.v1') fail(where+': invalid edition schema or layout');
    for (const key of ['id','collectionId']) string(e[key],100,where+' '+key,true);
    if (revisions.has(e.id) || collections.has(e.collectionId) || slugs.has(e.slug)) fail('Select one unique frozen edition per collection and slug');
    revisions.add(e.id);collections.add(e.collectionId);slugs.add(e.slug);
    if (typeof e.slug!=='string'||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug)||e.slug.length>150||e.slug==='archive') fail(where+': invalid or reserved slug');
    if (!Number.isInteger(e.year)||e.year<1900||e.year>2100) fail(where+': invalid year');
    string(e.title,200,where+' title',true);
    if (typeof e.createdAt!=='string'||!Number.isFinite(Date.parse(e.createdAt))) fail(where+': invalid snapshot date');
    if ('subtitle' in e) string(e.subtitle,300,where+' subtitle');
    if ('introduction' in e) string(e.introduction,15000,where+' introduction');
    if ('issueDate' in e) date(e.issueDate,where+' issue date');
    if ('illustration' in e) {
      string(e.illustration,450000,where+' illustration',true);
      if (!/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(e.illustration)) fail(where+': invalid illustration');
      const bytes=Buffer.from(e.illustration.slice(23),'base64');
      if(bytes.at(-2)!==255||bytes.at(-1)!==217||bytes.toString('base64')!==e.illustration.slice(23)) fail(where+': invalid illustration');
    }
    if (!Array.isArray(e.entries)||e.entries.length<(top10&&!working?10:1)||e.entries.length>2000) fail(where+': empty or oversized edition');
    const seen = new Set();
    e.entries.forEach((r,j)=>{
      const at=where+' record '+(j+1);
      const extra=top10&&j>=10;
      const listingFields=['id','artist','title','genres','tags'];
      object(r,extra?[...listingFields,'artworkURL']:entryFields,extra?listingFields:entryFields.slice(0,9),at);
      string(r.id,100,at+' id',true);
      if(seen.has(r.id))fail(at+': duplicate record id');seen.add(r.id);
      string(r.artist,300,at+' artist',true);string(r.title,300,at+' title',true);
      tags(r.genres,at+' genres');tags(r.tags,at+' experiences');
      if ('artworkURL' in r) url(r.artworkURL,at+' artwork',true);
      if(extra){if(!working&&!r.genres.length&&!r.tags.length)fail(at+': listing needs public tags');return}
      string(r.format,80,at+' format');
      date(r.releaseDate,at+' date');url(r.releaseURL,at+' primary link',false,true);string(r.note,30000,at+' excerpt',true);
      if ('recordLabel' in r) string(r.recordLabel,300,at+' record label');
      if ('links' in r){
        if(!Array.isArray(r.links)||r.links.length>20)fail(at+': invalid links');
        for(const l of r.links){object(l,['label','url','kind'],['label','url'],at+' link');string(l.label,80,at+' link label',true);url(l.url,at+' link');if('kind' in l&&l.kind!=='search')fail(at+': invalid link kind')}
      }
    });
  });
  return value;
}
function selectOptions(values) {
  return [...new Set(values)].sort((a,b)=>a.localeCompare(b)).map(v=>'<option value="'+esc(v)+'">'+esc(v)+'</option>').join('');
}
function formatDate(value) {
  return new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T00:00:00Z'));
}
function listening(r) {
  const service=url=>{
    const host=new URL(url).hostname.replace(/^www\./,'');
    return Object.entries({'music.apple.com':'Apple Music','itunes.apple.com':'Apple Music','open.spotify.com':'Spotify','bandcamp.com':'Bandcamp','tidal.com':'Tidal','music.youtube.com':'YouTube Music','youtube.com':'YouTube','soundcloud.com':'SoundCloud','qobuz.com':'Qobuz','deezer.com':'Deezer','amazon.com':'Amazon'}).find(([domain])=>host===domain||host.endsWith('.'+domain))?.[1]||'Listen';
  };
  const links=new Map();
  for(const link of r.links||[]){
    const key=new URL(link.url).href;
    const previous=links.get(key);
    if(!previous||previous.kind==='search'&&link.kind!=='search'||previous.label==='Listen'&&link.label!=='Listen')links.set(key,link);
  }
  if(r.releaseURL&&!links.has(new URL(r.releaseURL).href)){
    links.set(new URL(r.releaseURL).href,{label:service(r.releaseURL),url:r.releaseURL});
  }
  return links.size?'<div class="links"><strong>Listen / Buy</strong><div>'+[...links.values()].map(l=>'<a href="'+esc(l.url)+'" target="_blank" rel="noopener noreferrer">'+esc(l.label)+(l.kind==='search'&&!/^search\b/i.test(l.label)?' (search)':'')+'</a>').join('')+'</div></div>':'';
}
function facetLine(label,values) {
  if(!values.length)return '';
  const text=values.map(esc).join(' / ');
  const body=label==='Fit for'?'<em class="experienceText">'+text+'</em>':'<span class="genreText">'+text+'</span>';
  return '<div class="recordFacet"><strong>'+label+'</strong>'+body+'</div>';
}
export function renderEdition(e) {
  validatePublication({schema:'frnge.records.publication.v1',collections:[e]});
  return renderDocument(e);
}
// Explicitly private draft path. Public generation always validates frozen editions.
export function renderWorkingEdition(e){
  validateManifest({schema:'frnge.records.publication.v1',collections:[e]},true);
  return renderDocument(e,true);
}
function renderDocument(e,working=false){
  const top10=e.layout==='top10';
  const genres=selectOptions(e.entries.flatMap(r=>r.genres)),experiences=selectOptions(e.entries.flatMap(r=>r.tags));
  const count=e.entries.length+' '+(e.entries.length===1?'record':'records');
  const heading='<h1>'+esc(e.title)+'</h1><div class="editionDate">'+esc(e.issueDate?formatDate(e.issueDate):e.year)+' · '+count+'</div>'+(e.subtitle?'<p class="subtitle">'+esc(e.subtitle)+'</p>':'');
  const opening=e.illustration?'<div class="illustratedHeading"><img class="editionIllustration" src="'+esc(e.illustration)+'" alt="" width="768" height="768"><div class="editionHeadingCopy">'+heading+'</div></div>':heading;
  const header='<header class="editionHeader">'+opening+(e.introduction?'<p class="intro">'+esc(e.introduction)+'</p>':'')+'</header>';
  const controls='<div class="filterline"><label>Genre<select id="genre-filter" aria-label="Filter by genre"><option value="">All genres</option>'+genres+'</select></label><label>Fit for<select id="experience-filter" aria-label="Fit for"><option value="">Fit for…</option>'+experiences+'</select></label><button id="filter-clear" type="button" aria-label="Clear filters"><svg aria-hidden="true" viewBox="0 0 16 16"><path d="M2 2v5h5M2 7l4-4h6v2h2v7h-2v2H5v-2"/></svg>Clear</button></div>';
  const indexed=e.entries.map((r,i)=>[r,i]);
  const readingOrder=top10&&e.rankOrder==='descending'?[...indexed.slice(0,10).reverse(),...indexed.slice(10)]:indexed;
  const records=readingOrder.map(([r,i])=>{
    const extra=top10&&i>=10;
    const cover=r.artworkURL?'<figure class="recordCover"><span class="artworkFallback" role="status" hidden>Artwork unavailable</span><img referrerpolicy="no-referrer" loading="lazy" src="'+esc(r.artworkURL)+'" alt="'+esc(r.title)+' cover" width="480" height="480" onerror="this.hidden=true;this.previousElementSibling.hidden=false"></figure>':'';
    const facets=facetLine('Main genres',r.genres)+facetLine('Fit for',r.tags);
    const attributes=' id="record-'+(i+1)+'" data-genres="'+esc(JSON.stringify(r.genres))+'" data-tags="'+esc(JSON.stringify(r.tags))+'"';
    if(extra)return (i===10?'<h2 id="other-records" class="otherHeading">Other great records</h2>':'')+'<article class="extraRecord"'+attributes+'>'+cover+'<div class="extraCopy"><h2><span class="recordArtist">'+esc(r.artist)+'</span> <i class="recordTitle">'+esc(r.title)+'</i></h2>'+(facets?'<div class="recordTags">'+facets+'</div>':'')+'</div></article>';
    const rank=top10?'<span class="recordRank" aria-label="Rank '+(i+1)+'">'+(i+1)+'<span aria-hidden="true">.</span></span> ':'';
    const links=listening(r);
    const metadata=[/^album$/i.test(r.format)?'LP':r.format,formatDate(r.releaseDate),r.recordLabel].filter(Boolean).map(esc).join(' · ');
    return '<article'+attributes+'><div class="recordStory'+(cover?' hasCover':'')+'">'+cover+'<div class="recordCopy"><h2>'+rank+'<span class="recordArtist">'+esc(r.artist)+'</span><span class="titleSeparator">, </span><i class="recordTitle">'+esc(r.title)+'</i></h2><small class="recordMeta">'+metadata+'</small><p class="note">'+esc(r.note)+'</p></div>'+((facets||links)?'<div class="recordFooter">'+(facets?'<div class="recordTags">'+facets+'</div>':'')+links+'</div>':'')+'</div></article>';
  }).join('\n');
  return template.replace('<!-- RECORDS_TITLE -->',()=>esc(e.title)+' · FRNGE').replace('<!-- RECORDS_FILTERS -->',()=>controls).replace('<!-- RECORDS_BODY -->',()=>header+(working?'<p class="workingPreview">Private working preview · '+(e.entries.length<10?(10-e.entries.length)+' more records needed':'Reviews may still need approval')+'</p>':'')+'<p id="filter-count" role="status" aria-live="polite" aria-atomic="true"></p><p id="no-matches" hidden>No records match these filters.</p>'+records);
}
export function publicationFiles(value) {
  const manifest=validatePublication(value);
  const index=manifest.collections.map(({slug,title,year,entries,id})=>({slug,title,year,records:entries.length,revision:id,genres:[...new Set(entries.flatMap(r=>r.genres))].sort((a,b)=>a.localeCompare(b)),tags:[...new Set(entries.flatMap(r=>r.tags))].sort((a,b)=>a.localeCompare(b))}));
  const files = new Map([[manifestPath,JSON.stringify(manifest,null,2)+'\n'],[indexPath,JSON.stringify(index,null,2)+'\n']]);
  for(const e of manifest.collections)files.set(documents+'/'+e.slug+'.html',renderEdition(e));
  return files;
}
function expectedFiles() {
  return existsSync(join(root,documents))?readdirSync(join(root,documents)).filter(name=>/^[a-z0-9-]+\.html$/.test(name)).map(name=>documents+'/'+name):[];
}
function importFile(source) {
  const files=publicationFiles(JSON.parse(readFileSync(source,'utf8')));
  // Validation of the entire export must succeed before any site file is written.
  for(const [path,content] of files){const dest=join(root,path);mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,content)}
  for(const path of expectedFiles())if(!files.has(path))unlinkSync(join(root,path));
  console.log('Imported '+(files.size-2)+' frozen editions. Review the diff; nothing has been deployed.');
}
function check() {
  const files=publicationFiles(JSON.parse(readFileSync(join(root,manifestPath),'utf8')));
  for(const [path,content] of files)if(!existsSync(join(root,path))||readFileSync(join(root,path),'utf8')!==content)fail('Stale or missing public reader file: '+path+'. Re-import the Records Desk manifest.');
  for(const path of expectedFiles())if(!files.has(path))fail('Stale public reader file: '+path);
  console.log('Records publication and generated readers are consistent.');
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{if(process.argv[2]==='--import'&&process.argv[3])importFile(resolve(process.argv[3]));else if(process.argv[2]==='--check')check();else fail('Usage: node scripts/records-reader.mjs --import <publication.json> | --check');}
 catch(e){console.error(e.message);process.exitCode=1}
}
