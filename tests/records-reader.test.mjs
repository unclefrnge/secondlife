import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script,createContext } from 'node:vm';
import { validatePublication,renderEdition,publicationFiles } from '../scripts/records-reader.mjs';
const manifest=JSON.parse(readFileSync(new URL('./fixtures/records-publication.synthetic.json',import.meta.url),'utf8'));
const clone=()=>structuredClone(manifest);

test('actual Desk frozen test export is valid and only selected public fields are present',()=>{
 assert.equal(validatePublication(manifest),manifest);
 assert.equal(manifest.collections.length,2);
 assert.equal(manifest.collections.flatMap(e=>e.entries).length,3);
 assert(!JSON.stringify(manifest).includes('PRIVATE_'));
 assert(manifest.collections.every(e=>e.title.includes('reader test')));
 assert(manifest.collections.every(e=>e.entries.every(r=>r.note.includes('synthetic approved excerpt'))));
});
test('strict allowlists reject private material, duplicate editions, unsafe paths and unsafe media',()=>{
 for(const bad of [
  m=>m.privateBackup={},
  m=>m.collections[0].drafts=[],
  m=>m.collections[0].entries[0].notes=['PRIVATE'],
  m=>m.collections[0].entries[0].links[0].public=false,
  m=>m.collections.push(structuredClone(m.collections[0])),
  m=>m.collections[0].slug='../secret',
  m=>m.collections[0].slug='archive',
  m=>m.collections[0].entries[0].releaseURL='javascript:alert(1)',
  m=>m.collections[0].entries[0].artworkURL='https://example.org/cover.png',
  m=>m.collections[0].entries[0].links[0].url='https://name:password@example.org'
 ]){const m=clone();bad(m);assert.throws(()=>validatePublication(m))}
});
test('document preserves exact prose, escapes markup, labels searches and is unranked',()=>{
 const e=clone().collections[0],r=e.entries[0];
 r.note='My exact words.\n\n<script>alert(1)</script> $& {test}';
 r.links=[{label:'Bandcamp',url:'https://bandcamp.com/search?q=example',kind:'search'}];
 r.artworkURL='https://i.scdn.co/image/test';
 const html=renderEdition(e);
 assert(html.includes('My exact words.\n\n&lt;script&gt;alert(1)&lt;/script&gt; $&amp; {test}'));
 assert(!html.includes('<script>alert(1)</script>'));
 assert(html.includes('Bandcamp (search)'));assert(html.includes('https://i.scdn.co/image/test'));
 assert(html.includes('id="genre-filter"'));assert(html.includes('id="experience-filter"'));
 assert(!html.includes('counter-increment:album'));assert(!html.includes('My favourite records of 2026'));
 assert(html.includes('alt="'+r.title+' cover"'));assert(html.includes('onerror="this.hidden=true;this.previousElementSibling.hidden=false"'));
 assert(html.includes('noindex,nofollow'));
});
test('editorial layout uses a plain heading, readable date, distinct titles and separate facets',()=>{
 const e=clone().collections.find(c=>c.year===2026);
 e.entries[0].artworkURL='https://i.scdn.co/image/test';
 const html=renderEdition(e);
 assert(!html.includes('editionAuthor'));
 assert(html.includes('27 Dec 2026'));
 assert(html.includes('class="recordArtist">Synthetic Artist A'));
 assert(html.includes('class="recordTitle">Test Record One'));
 assert(html.includes('class="recordCover"'));
 assert(html.includes('class="recordFacet"><strong>Main genres</strong><span class="genreText">Ambient / IDM</span>'));
 assert(html.includes('class="recordFacet"><strong>Fit for</strong><em class="experienceText">Headphones / Late night</em>'));
 assert(html.includes('.experienceText{font:italic 400 1em/1.5 Georgia,serif;color:#737373'));
 assert.equal((html.match(/<figure class="recordCover">/g)||[]).length,1);
 assert(html.includes('.recordCover{float:left;width:40%'));
 assert(html.includes('.recordCopy{min-width:0;text-align:left}'));
 assert(html.includes('h1,h2,p{margin:0;text-align:left}'));
 assert(!html.includes('id="center"'));
 assert(!html.includes('id="colour"'));
 assert(html.includes('--ui-blue:#208ef4'));
 assert(!html.includes('facetTag'));
 assert(!/id="(font|zoom|lines|reset|focus)"/.test(html));
 assert(html.indexOf('id="genre-filter"')<html.indexOf('id="paper"'));
 assert(html.includes('class="recordStory hasCover"'));
 assert(html.includes('class="recordCopy"><h2>'));
 assert(html.includes('.reader-compact .recordCover{float:none;width:100%'));
 assert(html.includes('<span class="artworkFallback" role="status" hidden>'));
 assert(html.indexOf('<figure class="recordCover">')<html.indexOf('<h2><span class="recordArtist">'));
 assert(html.includes('.links a{text-decoration:underline'));
 assert(html.includes('.recordTags{display:flex;flex-wrap:wrap'));
 assert(html.includes('.hosted .tools{display:none}'));
 assert(!html.includes('undefined'));
});
test('generated readers and index are deterministic and match the actual export',()=>{
 const live=JSON.parse(readFileSync(new URL('../content/records/publication.json',import.meta.url),'utf8'));
 const outputs=publicationFiles(live);
 assert.equal(outputs.size,2+live.collections.length);
 for(const [path,contents] of outputs)assert.equal(readFileSync(new URL('../'+path,import.meta.url),'utf8'),contents);
 const idx=JSON.parse(outputs.get('content/records/index.json'));
 assert.deepEqual(idx.map(e=>e.slug),live.collections.map(e=>e.slug));
 assert(idx.every(e=>!('note' in e)&&!('entries' in e)));
 const sample=JSON.parse(publicationFiles(manifest).get('content/records/index.json'));
 for(const edition of sample){
  const source=manifest.collections.find(e=>e.slug===edition.slug);
  assert.deepEqual(new Set(edition.genres),new Set(source.entries.flatMap(r=>r.genres)));
  assert.deepEqual(new Set(edition.tags),new Set(source.entries.flatMap(r=>r.tags)));
 }
});
test('reader controls execute: filter genres and experiences, clear and print',()=>{
 const e=manifest.collections.find(c=>c.year===2026),html=renderEdition(e);
 const js=html.match(/<script>([\s\S]+)<\/script>/)[1];
 const nodes = new Map(),css=new Map(),classes=new Map(),events=new Map(),papers=[];
 const createNode=(id='')=>({id,hidden:false,value:'',selectedIndex:0,style:{},attrs:{},setAttribute(k,v){this.attrs[k]=v},focus(){this.focused=true},scrollIntoView(){this.scrolled=true},addEventListener(){},querySelector(){return createNode()},replaceChildren(){},append(){},contains(){return false}});
 for(const id of ['popup','zoom','font','paper','list','print','lines','reset','focus','exit','chrome','genre-filter','experience-filter','filter-count','no-matches','filter-clear'])nodes.set(id,createNode(id));
 for(const r of e.entries)papers.push({...createNode(),dataset:{genres:JSON.stringify(r.genres),tags:JSON.stringify(r.tags)}});
 const document={getElementById:id=>nodes.get(id),documentElement:{style:{setProperty:(k,v)=>css.set(k,v)},classList:{toggle:(k,v)=>classes.set(k,v)}},querySelectorAll:q=>q==='main article'?papers:[],querySelector:()=>createNode(),addEventListener(){},createElement:()=>createNode()};
 let prints=0;const parent={postMessage(){}},window={parent,location:{origin:'https://frn.ge'},print(){prints++},addEventListener:(k,v)=>events.set(k,v)};
 const context=createContext({document,window,innerWidth:1000,JSON,parseInt,console});
 new Script(js).runInContext(context);
 assert.equal(nodes.get('filter-count').textContent,'2 of 2 records');
 assert.equal(classes.get('reader-compact'),false);
 events.get('message')({source:parent,origin:'https://example.org',data:{type:'frnge-records-width',width:390}});
 assert.equal(classes.get('reader-compact'),false);
 events.get('message')({source:parent,origin:'https://frn.ge',data:{type:'frnge-records-width',width:390,height:400}});
 assert.equal(classes.get('reader-compact'),true);
 assert.equal(css.get('--host-height'),'400px');assert.equal(classes.get('reader-short'),true);
 assert.equal(css.get('--host-width'),'390px');
 events.get('message')({source:parent,origin:'https://frn.ge',data:{type:'frnge-records-width',width:1000}});
 assert.equal(classes.get('reader-compact'),false);
 nodes.get('genre-filter').value='Ambient';nodes.get('genre-filter').onchange();assert.deepEqual(papers.map(p=>p.hidden),[false,true]);
 nodes.get('experience-filter').value='Dance';nodes.get('experience-filter').onchange();assert.equal(nodes.get('no-matches').hidden,false);assert.equal(nodes.get('filter-count').textContent,'0 of 2 records');assert.equal(nodes.get('filter-count').attrs['data-active'],'true');assert.equal(nodes.get('filter-count').scrolled,true);
 nodes.get('filter-clear').onclick();assert(papers.every(p=>!p.hidden));assert.equal(nodes.get('filter-count').attrs['data-active'],'false');assert.equal(nodes.get('genre-filter').focused,true);
 for(const origin of ['https://example.org','https://frn.ge'])events.get('message')({source:parent,origin,data:{type:'frnge-reading-tool',action:'print'}});
 assert.equal(prints,1);
 events.get('message')({source:parent,origin:'https://example.org',data:{type:'frnge-records-filters',genre:'Ambient',experience:''}});
 assert(papers.every(p=>!p.hidden));
 events.get('message')({source:parent,origin:'https://frn.ge',data:{type:'frnge-records-filters',genre:'Ambient',experience:''}});
 assert.deepEqual(papers.map(p=>p.hidden),[false,true]);
 assert.equal(nodes.get('filter-clear').disabled,false);
 events.get('message')({source:parent,origin:'https://frn.ge',data:{type:'frnge-records-filters',genre:'',experience:'Dance'}});
 assert.deepEqual(papers.map(p=>p.hidden),[true,false]);
 events.get('message')({source:parent,origin:'https://frn.ge',data:{type:'frnge-records-filters',genre:'',experience:''}});
 assert(papers.every(p=>!p.hidden));
});

test('release metadata displays LP, date and optional escaped record label',()=>{
 const m=clone(),e=m.collections[0],r=e.entries[0];
 r.format='Album';r.recordLabel='Example & Records';
 validatePublication(m);assert.match(renderEdition(e),/LP · [^<]+ · Example &amp; Records/);
 delete r.recordLabel;validatePublication(m);assert(!renderEdition(e).includes('Example &amp; Records'));
 r.recordLabel={private:'no'};assert.throws(()=>validatePublication(m));
});
