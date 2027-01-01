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

function topTen(){
 const standard=clone().collections[0],entry=standard.entries[0];
 return {...standard,schema:'frnge.records.edition.v2',layout:'top10',slug:'top-ten-synthetic',id:'top-ten-synthetic-revision',collectionId:'top-ten-synthetic-collection',entries:[
  ...Array.from({length:10},(_,i)=>({...entry,id:'rank-'+i,artist:'Synthetic artist '+(i+1),note:'Exact synthetic review '+(i+1),genres:[i===6?'Seventh':'Ranked']})),
  ...Array.from({length:3},(_,i)=>({id:'extra-'+i,artist:'Synthetic extra '+(i+1),title:'Fictional title',genres:['Extras'],tags:['Walking']}))
 ]};
}
test('mixed edition versions validate with distinct positional allowlists and original visible ranks',()=>{
 const e=topTen(),mixed={schema:'frnge.records.publication.v1',collections:[...clone().collections,e]};
 validatePublication(mixed);
 const html=renderEdition(e);
 assert.equal((html.match(/class="recordRank"/g)||[]).length,10);
 assert.equal((html.match(/class="extraRecord"/g)||[]).length,3);
 assert.equal((html.match(/class="note"/g)||[]).length,10);
 assert.match(html,/aria-label="Rank 7">7/);
 assert.match(html,/Other great records/);
 assert.doesNotMatch(html,/Rank 11|Review in progress/);
 const index=JSON.parse(publicationFiles(mixed).get('content/records/index.json')).at(-1);
 assert.equal(index.records,13);assert(index.genres.includes('Extras'));assert(index.tags.includes('Walking'));
 for(const bad of [
  e=>delete e.layout,e=>e.layout='standard',e=>e.schema='frnge.records.edition.v1',e=>e.entries=e.entries.slice(0,9),
  e=>delete e.entries[0].note,e=>e.entries[0].note=' ',e=>e.entries[10].note='',e=>e.entries[10].links=[],
  e=>e.entries[10].releaseDate='2026-02-02',e=>e.entries[10].privateNotes='PRIVATE',
  e=>e.entries[10].artworkURL='https://evil.test/cover',e=>e.entries[10].id=e.entries[0].id
 ]){const invalid=topTen();bad(invalid);assert.throws(()=>validatePublication({schema:mixed.schema,collections:[invalid]}))}
 const exact=topTen();exact.entries=exact.entries.slice(0,10);assert.doesNotMatch(renderEdition(exact),/id="other-records"/);
});

test('countdown reverses only the ranked articles and keeps their original rank identities',()=>{
 const e=topTen();e.rankOrder='descending';
 const html=renderEdition(e);
 assert.deepEqual([...html.matchAll(/aria-label="Rank (\d+)"/g)].map(m=>Number(m[1])),[10,9,8,7,6,5,4,3,2,1]);
 assert(html.indexOf('aria-label="Rank 1"')<html.indexOf('id="other-records"'));
 assert.match(html,/<article id="record-7"[^>]*>.*?aria-label="Rank 7"/);
 assert.throws(()=>renderEdition({...e,rankOrder:'unknown'}));
});

test('optional edition illustration accepts a bounded JPEG and rejects unsafe image sources',()=>{
 const e=clone().collections[0], image='data:image/jpeg;base64,/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAgDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAj/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AKpAB//Z';
 e.illustration=image;
 const html=renderEdition(e);assert(html.includes('<img class="editionIllustration" src="'+image+'"'));
 assert(!renderEdition(clone().collections[0]).includes('<img class="editionIllustration"'));
 for(const invalid of ['https://example.org/illustration.jpg','data:image/svg+xml;base64,PHN2Zz4=','data:image/jpeg;base64,/9j/AAAA',image+'A']){e.illustration=invalid;assert.throws(()=>renderEdition(e),/illustration/)}
});
