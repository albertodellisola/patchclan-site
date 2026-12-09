/* OS GUIAS. Um por jogo, escrito aqui, lido no site — não existe download.

   O guia NÃO é o manual. O manual diz o que cada comando faz e usa a palavra exata
   que está na tela do patch. O guia diz como jogar BEM: o que priorizar, o que evitar,
   e as armadilhas do cartucho original. Um ensina a operar, o outro ensina a decidir.

   A ESTRUTURA É A MESMA do manual (build/manual-*.mjs), de propósito: o mesmo
   renderizador desenha os dois (paginaDoc em corpo.html), a mesma folha de estilo os
   imprime, e a mesma regra vale para o idioma — cada campo é {pt, en, es}, e o que não
   tiver espanhol cai no inglês.

     { slug, titulo:{pt,en,es}, intro:{pt,en,es},
       secoes: [ { id, titulo:{...}, foto?:'jogo/arquivo.png',
                   paras?:{pt:[],en:[],es:[]}, lista?:[{k, v:{...}}] } ] }

   Jogo sem guia simplesmente não ganha link — nada fica esmaecido, nada aparece vazio.
   Acrescentar um: escrever `guia-<jogo>.mjs`, importar aqui e pôr no objeto abaixo. */

import { GUIA_MKR2 } from './guia-mkr2.mjs';
import { GUIA_MANIAC } from './guia-maniac.mjs';
import { GUIA_YYHG } from './guia-yyhg.mjs';
import { GUIA_TOM } from './guia-tom.mjs';    // gerado por localizacao-de-manual/scripts/site.py --tipo guia
import { GUIA_FJ2 } from './guia-fj2.mjs';   // gerado por ~/fj2-hack/site_docs/montar.py
import { GUIA_SEPTENTRION } from './guia-septentrion.mjs';   // gerado por ~/septentrion-hack/site_docs/montar.py
import { GUIA_DB3 } from './guia-db3.mjs';   // gerado por ~/db3-detonado/extras/gera_mjs.py
import { GUIA_AAG } from './guia-aag.mjs';   // gerado por ~/aag-detonado/extras/gera_mjs.py

export const GUIAS = {
  'magic-knight-rayearth-2': GUIA_MKR2,
  'maniac-mansion': GUIA_MANIAC,
  'yu-yu-hakusho-gaiden': GUIA_YYHG,
  'famicom-jump-2': GUIA_FJ2,
  'tom-sawyer': GUIA_TOM,
  'septentrion': GUIA_SEPTENTRION,
  'dragon-ball-3': GUIA_DB3,
  'after-armageddon-gaiden': GUIA_AAG,
};
