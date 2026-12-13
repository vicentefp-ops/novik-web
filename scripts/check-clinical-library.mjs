import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const rows=[
  [
    "en",
    "/clinical-topics/doac-dental-extraction",
    "/clinical-topics/doac-dental-extraction",
    "/es/clinical-topics/acod-extraccion-dental",
    "Dental extraction in patients taking a DOAC",
    "guide"
  ],
  [
    "es",
    "/es/clinical-topics/acod-extraccion-dental",
    "/clinical-topics/doac-dental-extraction",
    "/es/clinical-topics/acod-extraccion-dental",
    "Extracción dental en pacientes que toman un ACOD",
    "guide"
  ],
  [
    "en",
    "/clinical-topics/warfarin-inr-dental",
    "/clinical-topics/warfarin-inr-dental",
    "/es/clinical-topics/sintrom-inr-tratamiento-dental",
    "Warfarin, acenocoumarol and INR in dentistry",
    "guide"
  ],
  [
    "es",
    "/es/clinical-topics/sintrom-inr-tratamiento-dental",
    "/clinical-topics/warfarin-inr-dental",
    "/es/clinical-topics/sintrom-inr-tratamiento-dental",
    "Sintrom, warfarina e INR en el tratamiento dental",
    "guide"
  ],
  [
    "en",
    "/clinical-topics/mronj-bisphosphonates",
    "/clinical-topics/mronj-bisphosphonates",
    "/es/clinical-topics/bifosfonatos-osteonecrosis-maxilar",
    "Bisphosphonates and medication-related osteonecrosis of the jaw (MRONJ)",
    "guide"
  ],
  [
    "es",
    "/es/clinical-topics/bifosfonatos-osteonecrosis-maxilar",
    "/clinical-topics/mronj-bisphosphonates",
    "/es/clinical-topics/bifosfonatos-osteonecrosis-maxilar",
    "Bifosfonatos y osteonecrosis de los maxilares asociada a medicamentos",
    "guide"
  ],
  [
    "en",
    "/clinical-topics/antibiotic-prophylaxis-dentistry",
    "/clinical-topics/antibiotic-prophylaxis-dentistry",
    "/es/clinical-topics/profilaxis-antibiotica-odontologia",
    "Antibiotic prophylaxis before dental procedures",
    "guide"
  ],
  [
    "es",
    "/es/clinical-topics/profilaxis-antibiotica-odontologia",
    "/clinical-topics/antibiotic-prophylaxis-dentistry",
    "/es/clinical-topics/profilaxis-antibiotica-odontologia",
    "Profilaxis antibiótica antes de procedimientos dentales",
    "guide"
  ],
  [
    "en",
    "/clinical-topics/diabetes-dental-treatment",
    "/clinical-topics/diabetes-dental-treatment",
    "/es/clinical-topics/paciente-diabetico-odontologia",
    "Dental treatment for patients with diabetes",
    "guide"
  ],
  [
    "es",
    "/es/clinical-topics/paciente-diabetico-odontologia",
    "/clinical-topics/diabetes-dental-treatment",
    "/es/clinical-topics/paciente-diabetico-odontologia",
    "Atención odontológica de pacientes con diabetes",
    "guide"
  ],
  [
    "en",
    "/about",
    "/about",
    "/es/sobre-novik",
    "What is Novik AI?",
    "about"
  ],
  [
    "es",
    "/es/sobre-novik",
    "/about",
    "/es/sobre-novik",
    "¿Qué es Novik AI?",
    "about"
  ]
];
const host='https://novik.ai';
const config=JSON.parse(await readFile('vercel.json','utf8'));
const sitemap=await readFile('redesign/static/sitemap.xml','utf8');
const read=path=>readFile('redesign/static'+path+'/index.html','utf8');
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
for(const [lang,path,en,es,title,type] of rows){
 const html=await read(path);
 const url=host+path;
 assert.equal(config.rewrites.filter(r=>r.source===path&&r.destination===path+'/index.html').length,1,path);
 assert.equal(sitemap.split('<loc>'+url+'</loc>').length,2,path);
 assert.ok(html.includes('<html lang="'+lang+'">'),path);
 assert.ok(html.includes('rel="canonical" href="'+url+'"'),path);
 for(const [code,alt] of [['en',en],['es',es],['x-default',en]])assert.ok(html.includes('hreflang="'+code+'" href="'+host+alt+'"'),path);
 assert.ok(html.includes('<a lang="es" href="'+es+'"')&&html.includes('<a lang="en" href="'+en+'"'),path);
 assert.ok(html.includes('<h1>'+escape(title)+'</h1>'),path);
 assert.doesNotMatch(html,/Vicente Ferrer|reviewedBy/,path);
 const [,json] = html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/);
 const {['@graph']:graph}=JSON.parse(json);
 const page=graph.find(r=>r.url===url), crumb=graph.find(r=>r['@type']==='BreadcrumbList');
 assert.equal(page['@type'],type==='guide'?'MedicalWebPage':'AboutPage',path);
 assert.equal(page.breadcrumb['@id'],crumb['@id'],path);
 assert.equal(crumb.itemListElement.at(-1).item,url,path);
 if(type==='guide'){
  const hub=(lang==='es'?'/es':'')+'/clinical-topics';
  assert.ok((await read(hub)).includes('href="'+path+'"'),path);
  for(const reference of page.citation)assert.ok(html.includes('href="'+escape(reference)+'"'),path);
  const faq=graph.find(r=>r['@type']==='FAQPage');
  assert.equal(page.mainEntity['@id'],faq['@id'],path);
  assert.equal(faq.mainEntity.length,3,path);
  for(const q of faq.mainEntity)assert.ok(html.includes('<h2>'+escape(q.name)+'</h2><p>'+escape(q.acceptedAnswer.text)+'</p>'),path);
 }
}
console.log('Verified '+rows.length+' public clinical and identity routes: canonical, hreflang, routes, public references and matching FAQ markup.');
