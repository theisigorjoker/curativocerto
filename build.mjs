import fs from 'node:fs';import sharp from 'sharp';
const B='https://curativocerto.lovable.app/__l5e/assets-v1/';
const M={'smartphone-guia':'8511266b-67c5-407f-ad1f-5314dc54ac61','enfermeira-compara-curativos':'aaf1cab4-f0bb-4337-97bf-c0b31423b113','guia-telas':'8a21b857-0be9-4010-bbc3-ebbad40c46a0','passo-olhe-ferida':'c6614b19-2224-4b9f-a707-27b5fe035519','passo-ache-guia':'de803639-96ee-4d41-985f-b96b5addf1c5','passo-trabalhe-seguro':'5fe89599-9a3a-464a-937a-416c14da982f','bonus-mapa-coberturas':'2d0e8242-8194-4097-bb1f-bff00800e45f','bonus-checklist-ferida':'0f935343-3d4f-4d4b-b77a-e4cba2bc9c6f','oferta-pacote-completo':'33c3ea6d-d647-4b1f-9b03-7ed099c858a3','modelos-evolucao-feridas':'89482cd3-c0f2-48fd-b2ec-1799927b7f76','curativo-home-care':'245de148-5f4c-4e5d-b33d-27aff4063bb5'};
fs.mkdirSync('public/img',{recursive:true});
fs.copyFileSync('index.html','public/index.html');
for(const [n,id] of Object.entries(M)){
  const r=await fetch(B+id+'/'+n+'.png');if(!r.ok)throw new Error(n+' '+r.status);
  const buf=Buffer.from(await r.arrayBuffer());
  await sharp(buf).resize({width:n==='smartphone-guia'?900:800,withoutEnlargement:true}).webp({quality:74}).toFile('public/img/'+n+'.webp');
  console.log('ok',n);
}
