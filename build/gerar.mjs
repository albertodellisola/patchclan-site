import { SEED } from './seed.mjs';
import { JOGOS } from './jogos.mjs';
import { POSTS, NOTICIAS_NA_HOME } from './posts.mjs';
import { ETAPAS, ETAPAS_ORDEM, EXIGE_RELEASE, ETAPAS_HACK } from './etapas.mjs';
import { MANUAL_FJ2 } from './manual-fj2.mjs';
import { MANUAL_DB3 } from './manual-db3.mjs';
import { MANUAL_CT } from './manual-ct.mjs';
import { MANUAL_MKR2 } from './manual-mkr2.mjs';
import { MANUAL_YYHG } from './manual-yyhg.mjs';
import { MANUAL_GORILLA } from './manual-gorilla.mjs';
import { MANUAL_SRW64 } from './manual-srw64.mjs';
import { MANUAL_MANIAC } from './manual-maniac.mjs';
import { MANUAL_TOM } from './manual-tom.mjs';
import { vestirManualTom } from './tom-manual-b.mjs';   // manual do Tom no visual B do detonado (23/11/2026)
import { GUIAS } from './guias.mjs';
import { ES } from './es.mjs';
import { ES_FJ2 } from './es-fj2.mjs';
import { ES_CT } from './es-ct.mjs';
import { ES_DB3 } from './es-db3.mjs';
import { confere as confereTexto } from './gate_texto.mjs';
import { DIARIO } from './diario.mjs';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve(import.meta.dirname, '..');

/* O tamanho de cada patch vem do arquivo, nunca digitado a mao.

   E a PASTA sai do `nivel`, porque as duas pastas nao servem para a mesma coisa:
     release  -> patches/            vai para o GitHub, o site serve o arquivo
     beta/alfa-> patches-privados/   fica FORA do repositorio (gitignored)

   Decisao do dono em 10/09/2026: so release baixa de graca. O beta e o alfa moram
   no Storage do Supabase, com nome-token, e quem entrega o link e a pagina do
   Patreon daquele jogo. O arquivo local so continua aqui para MEDIR o tamanho que
   o cartao mostra e para acender a bandeira do idioma — o site nunca o serve.
   Subir/atualizar no Storage: `python3 build/patreon_patches.py subir`. */
/* Guarda das etapas (etapas.mjs): todo jogo da lista tem a sua linha, com os
   seis valores válidos, e release só com as de EXIGE_RELEASE feitas — a página
   Sobre diz o mesmo. */
for (const g of JOGOS) {
  const et = ETAPAS[g.slug];
  if (!et) throw new Error(`${g.slug}: sem linha em build/etapas.mjs`);
  /* hack (Hacks/Fixes) mede só hacking e testes: não há tradução a fazer (etapas.mjs) */
  const hack = g.tipo === 'hack';
  const ordem = hack ? ETAPAS_HACK : ETAPAS_ORDEM;
  for (const k of ordem) {
    if (!['feito', 'andamento', 'nao'].includes(et[k])) throw new Error(`${g.slug}: etapa "${k}" inválida (${et[k]})`);
  }
  if (Object.keys(et).length !== ordem.length) throw new Error(`${g.slug}: a linha em etapas.mjs não tem as etapas de um ${hack ? 'hack' : 'jogo traduzido'}`);
  /* o nível sai das etapas (régua de 17/09/2026) — mudar um exige mudar o outro */
  const devido = (hack ? ETAPAS_HACK : EXIGE_RELEASE).every(k => et[k] === 'feito') ? 'release'
               : (!hack && et.direcao === 'feito' && et.traducao === 'feito') ? 'beta' : 'alfa';
  if (g.nivel !== devido) {
    throw new Error(`${g.slug} está "${g.nivel}", mas as etapas dizem "${devido}" (release = as seis; beta = hacking e tradução feitos)`);
  }
  g.etapas = et;
  if (g.tipo != null && g.tipo !== 'hack') throw new Error(`${g.slug}: tipo "${g.tipo}" inválido — omita (tradução) ou use 'hack'`);
}

/* NÍVEL POR IDIOMA (08/12/2026, After Armageddon Gaiden: release em inglês, português e espanhol ainda em
   beta). `versoes.<idi>.nivel` ('beta' | 'alfa') só vale em jogo release: o arquivo desse idioma mora em
   patches-privados/ e o botão leva ao Patreon, como num jogo beta. Sem o campo, o idioma tem o nível do jogo. */
const nivelVersao = (g, v) => (v && v.nivel) || g.nivel;
const PASTA_PATCH = (g, v) => (nivelVersao(g, v) === 'release' ? 'patches' : 'patches-privados');
const tamanhoDe = f => { const b = fs.statSync(f).size; return b < 1024 ? b + ' B' : Math.round(b / 1024) + ' KB'; };
for (const g of JOGOS) for (const [idi, v] of Object.entries(g.patch.versoes)) {
  if (!v || v.nivel == null) continue;
  if (!['beta', 'alfa'].includes(v.nivel)) throw new Error(`${g.slug}/${idi}: nivel "${v.nivel}" inválido no idioma — use 'beta' ou 'alfa'`);
  if (g.nivel !== 'release') throw new Error(`${g.slug}/${idi}: nível por idioma só em jogo release (o jogo inteiro está "${g.nivel}")`);
}
/* UMA VERSÃO POR CONSOLE (`patch.consoles`, 08/12/2026, pedido do dono para o After Armageddon Gaiden): jogo de CD
   cujo disco só dá boot no console da região dele. Cada console é { id, nome: {pt,en,es}, sufixo? }; o que não tem
   sufixo é o próprio arquivo do idioma (a região original do disco), os outros são <arquivo sem .ips><sufixo>.ips,
   na MESMA pasta do idioma. Todos se aplicam sobre a mesma ROM da ficha; só muda o início do disco. */
const arquivoConsole = (v, c) => (c.sufixo ? v.arquivo.replace(/(\.[^.]+)$/, c.sufixo + '$1') : v.arquivo);
for (const g of JOGOS) {
  const cs = g.patch.consoles;
  if (cs == null) continue;
  const quem = `${g.slug}: patch.consoles`;
  if (!Array.isArray(cs) || cs.length < 2) throw new Error(`${quem} — lista com 2 consoles ou mais`);
  if (cs.filter(c => !c.sufixo).length !== 1) throw new Error(`${quem} — exatamente um console sem sufixo (o do arquivo do idioma)`);
  if (new Set(cs.map(c => c.id)).size !== cs.length) throw new Error(`${quem} — id repetido`);
  for (const c of cs) for (const l of ['pt', 'en', 'es']) {
    if (!(c.id && c.nome && String(c.nome[l] || '').trim())) throw new Error(`${quem} — console ${c.id || '?'} sem nome.${l}`);
  }
}
/* Sem patches-privados/ (worktree sem o link) o laço abaixo zera a versão de todo beta/alfa
   em silêncio e o botão some do site — foi ao ar assim em 19/09/2026, 18 jogos sem botão. */
if (JOGOS.some(g => g.nivel !== 'release' || Object.values(g.patch.versoes).some(v => v && v.nivel)) &&
    !fs.existsSync(path.join(RAIZ, 'patches-privados'))) {
  throw new Error('patches-privados/ não existe aqui — numa worktree: ln -s ~/patchclan-site/patches-privados patches-privados');
}
for (const g of JOGOS) {
  for (const [idi, v] of Object.entries(g.patch.versoes)) {
    if (!v) continue;
    const nv = nivelVersao(g, v), arqs = [v.arquivo, ...(g.patch.consoles || []).filter(c => c.sufixo).map(c => arquivoConsole(v, c))];
    /* Guarda: patch de projeto inacabado dentro de patches/ vaza para o repositorio
       publico e o gate do Patreon vira enfeite. Falhar alto e melhor que vazar. */
    for (const a of arqs) {
      if (nv !== 'release' && fs.existsSync(path.join(RAIZ, 'patches', a))) {
        throw new Error(`${g.slug}/${idi} e "${nv}", mas patches/${a} existe — mova para patches-privados/`);
      }
    }
    const f = path.join(RAIZ, PASTA_PATCH(g, v), v.arquivo);
    if (!fs.existsSync(f)) { g.patch.versoes[idi] = null; continue; }
    v.tamanho = tamanhoDe(f);   /* patch de conserto tem bytes, não KB: 73 B viraria "0 KB" */
    if (g.patch.consoles) {
      /* console sem arquivo para o site, em vez de sumir em silêncio (a mesma regra do extra) */
      v.consoles = g.patch.consoles.map(c => {
        const arquivo = arquivoConsole(v, c), fc = path.join(RAIZ, PASTA_PATCH(g, v), arquivo);
        if (!fs.existsSync(fc)) throw new Error(`${g.slug}/${idi}: a versão do console ${c.id} (${arquivo}) não existe em ${PASTA_PATCH(g, v)}/`);
        return { id: c.id, arquivo, tamanho: tamanhoDe(fc) };
      });
    }
  }
}
/* Patch EXTRA de um idioma (ficha `patch.extras`, 27/10/2026): um segundo arquivo do mesmo idioma, com
   cartão próprio — o «translation only» do Stadium, pedido da comunidade competitiva. Só em release (sai de
   patches/, de graça), e o arquivo tem de existir: extra sem arquivo para o site, em vez de sumir em silêncio. */
for (const g of JOGOS) {
  for (const x of g.patch.extras || []) {
    const quem = `${g.slug}: patch extra ${x.arquivo}`;
    if (g.nivel !== 'release') throw new Error(`${quem} — extra só em jogo release`);
    if (!g.patch.versoes[x.idioma]) throw new Error(`${quem} — o idioma "${x.idioma}" não tem patch principal`);
    for (const c of ['titulo', 'nota']) for (const l of ['pt', 'en', 'es']) {
      if (!(x[c] && String(x[c][l] || '').trim())) throw new Error(`${quem}: falta ${c}.${l}`);
    }
    const f = path.join(RAIZ, 'patches', x.arquivo);
    if (!fs.existsSync(f)) throw new Error(`${quem} não existe em patches/`);
    const b = fs.statSync(f).size;
    x.tamanho = b < 1024 ? b + ' B' : Math.round(b / 1024) + ' KB';
  }
}

/* Guarda do DIÁRIO (build/diario.mjs, dono, 09/10/2026). A data ao lado de cada botão de
   download é a da entrada mais nova que mexeu naquele idioma — e ela só vale enquanto o arquivo
   for o mesmo: o md5 da entrada tem de bater com o do patch que vai ao ar. Patch trocado sem
   entrada nova = o site não gera. */
const md5_8 = f => crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0, 8);
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const HOJE = new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);   /* horário de Brasília */
for (const g of JOGOS) {
  const ds = DIARIO[g.slug];
  if (!Array.isArray(ds) || !ds.length) throw new Error(`${g.slug}: sem entrada em build/diario.mjs — todo jogo tem diário`);
  ds.forEach((x, i) => {
    const quem = `diario ${g.slug} #${i + 1} (${x.data})`;
    if (!ISO.test(x.data || '') || isNaN(Date.parse(x.data))) throw new Error(`${quem}: data inválida, use AAAA-MM-DD`);
    if (x.data > HOJE) throw new Error(`${quem}: data no futuro`);
    if (i && ds[i - 1].data < x.data) throw new Error(`${quem}: fora de ordem — mais nova primeiro`);
    for (const c of ['titulo', 'texto']) for (const l of ['pt', 'en', 'es']) {
      if (!(x[c] && String(x[c][l] || '').trim())) throw new Error(`${quem}: falta ${c}.${l}`);
    }
    for (const idi of x.idiomas || []) {
      if (!(idi in g.patch.versoes)) throw new Error(`${quem}: idioma "${idi}" não existe no patch deste jogo`);
    }
    for (const a of Object.keys(x.extras || {})) {
      if (!(g.patch.extras || []).some(v => v.arquivo === a)) throw new Error(`${quem}: o extra "${a}" não está na ficha`);
    }
    for (const a of Object.keys(x.consoles || {})) {
      const da = Object.values(g.patch.versoes).some(v => v && (v.consoles || []).some(c => c.arquivo === a && c.arquivo !== v.arquivo));
      if (!da) throw new Error(`${quem}: a versão de console "${a}" não está na ficha (patch.consoles)`);
    }
  });
  for (const [idi, v] of Object.entries(g.patch.versoes)) {
    if (!v) continue;
    const ult = ds.find(x => (x.idiomas || []).includes(idi));
    if (!ult) throw new Error(`${g.slug}: o patch ${idi} não tem entrada no diário — de quando ele é?`);
    const atual = md5_8(path.join(RAIZ, PASTA_PATCH(g, v), v.arquivo));
    const dito = (ult.md5 || {})[idi];
    if (dito !== atual) {
      throw new Error(`${g.slug}: o patch ${idi} (${v.arquivo}, md5 ${atual}) não é o da entrada de ${ult.data} do diário` +
        ` (md5 ${dito || 'nenhum'}). Patch trocado = entrada NOVA em build/diario.mjs, no topo da lista do jogo,` +
        ` com data, o que mudou nos três idiomas e md5: { ${idi}: '${atual}' }.`);
    }
    v.atualizado = ult.data;
    /* Versão de console: o md5 vai em `consoles: { '<arquivo>': '<md5>' }` da entrada, e a entrada que a cita tem de ser a
       do patch do idioma ou uma mais nova — patch do idioma trocado sem refazer as versões de console não gera. */
    for (const c of v.consoles || []) {
      if (c.arquivo === v.arquivo) { c.atualizado = v.atualizado; continue; }
      const uc = ds.find(x => (x.consoles || {})[c.arquivo]);
      const mc = md5_8(path.join(RAIZ, PASTA_PATCH(g, v), c.arquivo));
      if (!uc || uc.consoles[c.arquivo] !== mc || ds.indexOf(uc) > ds.indexOf(ult)) {
        throw new Error(`${g.slug}: a versão de console ${c.arquivo} (md5 ${mc}) não é a da entrada mais nova do diário que a cita` +
          ` (${uc ? uc.data + ', md5 ' + uc.consoles[c.arquivo] : 'nenhuma'}), ou é mais velha que o patch ${idi} (${ult.data}).` +
          ` Refazer as versões de console sobre o patch atual e pôr na entrada: consoles: { '${c.arquivo}': '${mc}' }.`);
      }
      c.atualizado = uc.data;
    }
  }
  /* o extra segue a mesma regra, com o md5 em `extras: { '<arquivo>': '<md5>' }` da entrada */
  for (const v of g.patch.extras || []) {
    const ult = ds.find(x => (x.extras || {})[v.arquivo]);
    const atual = md5_8(path.join(RAIZ, 'patches', v.arquivo));
    if (!ult || ult.extras[v.arquivo] !== atual) {
      throw new Error(`${g.slug}: o patch extra ${v.arquivo} (md5 ${atual}) não é o da entrada mais nova do diário que o cita` +
        ` (${ult ? ult.data + ', md5 ' + ult.extras[v.arquivo] : 'nenhuma'}). Entrada NOVA com extras: { '${v.arquivo}': '${atual}' }.`);
    }
    v.atualizado = ult.data;
  }
  g.diario = ds;
}
for (const s of Object.keys(DIARIO)) {
  if (!JOGOS.some(g => g.slug === s)) console.warn(`aviso: diario.mjs tem "${s}", que não está na lista do site — ignorado`);
}

/* Guarda da contagem de downloads. Um jogo que declara `patch.release` faz o botao
   baixar do GitHub Releases, que e o unico lugar que CONTA download por arquivo.
   Duas coisas so podem dar errado ai, e as duas dao errado em silencio:

     1. subir versao nova reusando a tag antiga -> o GitHub SUBSTITUI o asset e a
        contagem volta a zero, sem erro nenhum. Por isso a tag carrega a versao, e
        aqui se exige que ela bata com o campo `versao` da ficha.
     2. declarar release num projeto que nao e release -> patch de beta/alfa
        publicado de graca, furando o gate do Patreon.

   Falhar alto e melhor que publicar numero errado ou patch que nao devia sair. */
for (const g of JOGOS) {
  const tag = (g.patch || {}).release;
  if (!tag) continue;
  if (g.nivel !== 'release') {
    throw new Error(`${g.slug}: declara patch.release "${tag}" mas nivel e "${g.nivel}" — beta/alfa sai pelo Patreon, nao por release publica.`);
  }
  const n = String(g.versao || '').match(/v\d+(?:\.\d+)*/i);
  if (!n) {
    throw new Error(`${g.slug}: declara patch.release mas o campo versao ("${g.versao}") nao tem numero de versao para conferir contra a tag.`);
  }
  if (!tag.includes(n[0])) {
    throw new Error(`${g.slug}: versao e "${g.versao}" mas a tag da release e "${tag}" — suba a release da versao nova (a contagem da anterior fica preservada) e atualize patch.release.`);
  }
}

// funde o espanhol: cada string do ES vira o campo `es` do par {pt,en} correspondente
function por(alvo, es) {
  if (alvo == null || es == null) return;
  if (typeof es === 'string') { alvo.es = es; return; }
  if (Array.isArray(es)) { es.forEach((v, i) => por(alvo[i], v)); return; }
  for (const [k, v] of Object.entries(es)) por(alvo[k], v);
}
const S = SEED;
por(S.hero, ES.seed.hero);
por(S.patreon, { chamada: ES.seed.patreon.chamada });
ES.seed.patreon.tiers.forEach((t, i) => { por(S.patreon.tiers[i].nota, t.nota); t.itens.forEach((x, k) => por(S.patreon.tiers[i].itens[k], x)); });
ES.seed.rules.forEach((r, i) => { if (!r) return; por(S.rules.items[i].title, r.title); por(S.rules.items[i].text, r.text); });
ES.seed.who.paras.forEach((x, i) => por(S.who.paras[i], x));
por(S.who.sign, ES.seed.who.sign);
por(S.footer.tagline, ES.seed.footer.tagline);
const ES_POR_JOGO = { 'famicom-jump-2': ES_FJ2, 'captain-tsubasa': ES_CT, 'dragon-ball-3': ES_DB3 };
for (const g of JOGOS) {
  const x = ES_POR_JOGO[g.slug];
  if (x) {
    (x.grupos || []).forEach((gr, i) => {
      por(g.grupos[i].titulo, gr.titulo);
      (gr.itens || []).forEach((it, k) => por(g.grupos[i].itens[k].t, it));
    });
    (x.fotos || []).forEach((f, i) => { por(g.fotos[i].t, f.t); por(g.fotos[i].c, f.c); });
  }
  const t = ES.jogos[g.slug]; if (!t) continue;
  por(g.status, t.status); por(g.linha, t.linha);
  if (t.resumo) g.resumo.es = t.resumo;
  (t.numeros || []).forEach((n, i) => por(g.numeros[i].r, n));
}

// o manual do FJ2 (15/11/2026) é gerado por ~/fj2-hack/site_docs/montar.py já com os três idiomas:
// a fusão antiga do es-fj2 (por índice de seção) apagaria o espanhol novo.


const head  = fs.readFileSync(path.join(RAIZ, 'build/head.html'), 'utf8') + '\n<style>/* detonado do Dragon Ball 3 (build/db3-detonado.css) */\n' + fs.readFileSync(path.join(RAIZ, 'build/db3-detonado.css'), 'utf8') + '</style>\n' +
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=M+PLUS+1p:wght@400;500;700;800;900&family=M+PLUS+Rounded+1c:wght@500;700;800&family=DotGothic16&display=swap">\n<style>/* detonado do Tom Sawyer (build/tom-detonado.css, escopado em .dztom) */\n' + fs.readFileSync(path.join(RAIZ, 'build/tom-detonado.css'), 'utf8') + '</style>\n' +
  '<style>/* detonado do After Armageddon Gaiden (build/aag-detonado.css, escopado em .dzaag; gerado por ~/aag-detonado/extras/gera_mjs.py) */\n' + fs.readFileSync(path.join(RAIZ, 'build/aag-detonado.css'), 'utf8') + '</style>\n';
const corpo = fs.readFileSync(path.join(RAIZ, 'build/corpo.html'), 'utf8');

/* prints por idioma: shots/<jogo>/<idi>/<arquivo> e a variante de shots/<jogo>/<arquivo>.
   A lista sai do disco, nao de cadastro: print que nao existe nunca vira link quebrado. */
const IDIOMAS_PRINT = ['pt', 'es'];
function variantes() {
  const m = {};
  IDIOMAS_PRINT.forEach(l => (m[l] = {}));
  const raiz = path.join(RAIZ, 'shots');
  for (const jogo of fs.readdirSync(raiz)) {
    if (!fs.statSync(path.join(raiz, jogo)).isDirectory()) continue;
    for (const l of IDIOMAS_PRINT) {
      const dir = path.join(raiz, jogo, l);
      if (!fs.existsSync(dir)) continue;
      for (const f of fs.readdirSync(dir)) {
        if (!/\.(png|gif|jpe?g)$/i.test(f)) continue;
        const base = `${jogo}/${f}`;
        if (!fs.existsSync(path.join(raiz, base))) {
          console.warn(`aviso: ${jogo}/${l}/${f} nao tem print base ${base} — ignorado`);
          continue;
        }
        m[l][base] = `${jogo}/${l}/${f}`;
      }
    }
  }
  return m;
}
const VARIANTES = variantes();

function montar(seed, extraHead = '', shots = VARIANTES) {
  const c = corpo.replace('__SEED__', JSON.stringify(seed))
                 .replace('__SHOTS_IDI__', JSON.stringify(shots))
                 .replace('__DIMS__', JSON.stringify(DIMS_SITE));
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Patch Clan — a rom hacking workshop. English patches for Famicom and Super Famicom games that never left Japan.">
<meta name="color-scheme" content="light dark">
${head}${extraHead}
<style>html,body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
${c.trim()}
</body>
</html>
`;
}

// 1) index.html do site: imagens como arquivos em shots/
/* Manual e guia entram do mesmo jeito: um objeto por slug, lido no site nos tres idiomas.
   Documento que nao existe simplesmente nao gera link — nada fica esmaecido, nada some. */
const MANUAIS = { 'famicom-jump-2': MANUAL_FJ2, 'dragon-ball-3': MANUAL_DB3, 'captain-tsubasa': MANUAL_CT, 'magic-knight-rayearth-2': MANUAL_MKR2, 'yu-yu-hakusho-gaiden': MANUAL_YYHG, 'gorilla-man': MANUAL_GORILLA, 'super-robot-wars-64': MANUAL_SRW64, 'maniac-mansion': MANUAL_MANIAC, 'tom-sawyer': vestirManualTom(MANUAL_TOM) };
/* Thumbnail do post (dono, 22/10/2026): a notícia pode ter a sua, QUADRADA (`thumb`, conferida mais abaixo,
   depois do dims()); sem ela, vale a regra de 27/09/2026 — a thumbnail é a `capa` da página do jogo. Todo post
   aponta o jogo pelo slug (link "Página do jogo" e thumbnail de reserva); sem isso, não gera. E a
   lista vai da mais nova para a mais velha, porque a primeira abre a home, antes das traduções. */
const quemPost = (p, i) => `post ${i + 1} (${p.date}, ${p.title_pt || p.title_en})`;
POSTS.forEach((p, i) => {
  const g = JOGOS.find(j => j.slug === p.jogo);
  const quem = quemPost(p, i);
  if (!p.jogo) throw new Error(`${quem}: falta jogo:'<slug>' — é o link "Página do jogo" e, sem thumb própria, a thumbnail sai da capa desse jogo`);
  if (!g) throw new Error(`${quem}: jogo '${p.jogo}' não existe no site — publique a página antes do post`);
  if (!g.capa || !fs.existsSync(path.join(RAIZ, 'shots', g.capa)))
    throw new Error(`${quem}: o jogo '${p.jogo}' não tem capa em shots/ — sem thumbnail não publica`);
  if (i && POSTS[i - 1].date < p.date) throw new Error(`${quem}: fora de ordem — mais recente primeiro`);
});
/* Quantos posts abrem a home como notícia (posts.mjs). Fica fora de `content` e de `posts`
   porque esses dois o Supabase substitui no ar; este número só muda por aqui. */
if (!Number.isInteger(NOTICIAS_NA_HOME) || NOTICIAS_NA_HOME < 1 || NOTICIAS_NA_HOME > 4 || NOTICIAS_NA_HOME > POSTS.length)
  throw new Error(`NOTICIAS_NA_HOME = ${NOTICIAS_NA_HOME}: tem de ser inteiro de 1 a 4 e não passar do número de posts (${POSTS.length})`);
/* Aspas tipográficas no manual e no guia (auditoria 01/10/2026, F21): só no TEXTO, nunca dentro
   de tag (atributo de HTML continua com aspa reta). Aspa que segue espaço, parêntese ou travessão
   abre; o resto fecha. O apóstrofo não muda (Dell'Isola leva o sinal reto). */
function aspas(html) {
  let ant = ' ';
  return html.replace(/(<[^>]*>)|([^<]+)/g, (m, tag, txt) => {
    if (tag) { if (!/^<\/?(b|strong|em|i|a|code|span|small|sup|sub)\b/i.test(tag)) ant = ' '; return tag; }
    let out = '';
    for (const ch of txt) { out += ch === '"' ? (/[\s(\[—–]/.test(ant) ? '“' : '”') : ch; ant = ch; }
    return out;
  });
}
function aspasEm(o) {
  for (const [k, v] of Object.entries(o)) {
    if (k === 'slug' || k === 'id' || k === 'foto') continue;
    if (typeof v === 'string') { if (v.includes('"')) o[k] = aspas(v); }
    else if (v && typeof v === 'object') aspasEm(v);
  }
}
[MANUAIS, GUIAS].forEach(col => Object.values(col).forEach(aspasEm));
/* F20 (auditoria 01/10/2026): largura e altura de cada tela PNG, lidas do cabeçalho do arquivo.
   Vão no <img> do manual e do guia (texto pronto) e, pelo DIMS, nas telas que o corpo.html desenha. */
const DIMS = {};
function dims(rel) {
  if (rel in DIMS) return DIMS[rel];
  const f = path.join(RAIZ, 'shots', rel);
  let d = null;
  if (/\.png$/i.test(rel) && fs.existsSync(f)) {
    const b = Buffer.alloc(24); const fd = fs.openSync(f, 'r'); fs.readSync(fd, b, 0, 24, 0); fs.closeSync(fd);
    if (b.toString('ascii', 12, 16) === 'IHDR') d = [b.readUInt32BE(16), b.readUInt32BE(20)];
  } else if (/\.jpe?g$/i.test(rel) && fs.existsSync(f)) {
    const b = fs.readFileSync(f);                 /* JPEG: anda pelos marcadores até o SOF */
    for (let i = 2; i + 9 < b.length && b[i] === 0xFF;) {
      const mk = b[i + 1], len = b.readUInt16BE(i + 2);
      if (mk >= 0xC0 && mk <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(mk)) { d = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; }
      i += 2 + len;
    }
  } else if (/\.webp$/i.test(rel) && fs.existsSync(f)) {
    const b = fs.readFileSync(f);                 /* WebP (22/10/2026, thumb da notícia): VP8X, VP8L ou VP8 */
    if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
      const t = b.toString('ascii', 12, 16);
      if (t === 'VP8X') d = [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
      else if (t === 'VP8L') { const v = b.readUInt32LE(21); d = [1 + (v & 0x3FFF), 1 + ((v >> 14) & 0x3FFF)]; }
      else if (t === 'VP8 ') d = [b.readUInt16LE(26) & 0x3FFF, b.readUInt16LE(28) & 0x3FFF];
    }
  }
  return (DIMS[rel] = d);
}
function medidasEm(o) {
  for (const [k, v] of Object.entries(o)) {
    if (typeof v === 'string') {
      if (v.includes('<img ')) o[k] = v.replace(/<img src="shots\/([^"]+)"(?![^>]*\swidth=)/g,
        (m, rel) => { const d = dims(rel); return d ? `${m} width="${d[0]}" height="${d[1]}"` : m; });
    } else if (v && typeof v === 'object') medidasEm(v);
  }
}
[MANUAIS, GUIAS].forEach(col => Object.values(col).forEach(medidasEm));
JOGOS.forEach(g => {
  [g.capa, ...(g.fotos || []).map(f => f.f), ...(g.grupos || []).flatMap(gr => (gr.itens || []).map(i => i.foto))].forEach(r => r && dims(r));
});
[MANUAIS, GUIAS].forEach(col => Object.values(col).forEach(m => (m.secoes || []).forEach(sec => sec.foto && dims(sec.foto))));
/* Thumbnail QUADRADA da notícia (dono, 22/10/2026: «thumbnail quadrada pra notícia parece melhor com design»).
   `thumb` é opcional; quando vem, o arquivo é MEDIDO: tem de existir em shots/, ser quadrado e ter 600 px ou mais
   de lado (a Redação dos Arautos faz 1080×1080). Thumb larga, que não existe ou que não se mede = não gera. */
const THUMB_MIN = 600;
/* Thumb POR IDIOMA (dono, 17/11/2026: «criar uma versão da thumbnail quadrada em cada um dos idiomas»): `thumb` pode
   ser um caminho só ou { pt, en, es } com os três; cada um é medido como acima e o corpo.html mostra o do idioma da página. */
const THUMB_LINGUAS = ['pt', 'en', 'es'];
function thumbsDe(p, quem) {
  if (typeof p.thumb === 'string') return [p.thumb];
  if (!p.thumb || typeof p.thumb !== 'object' || Array.isArray(p.thumb))
    throw new Error(`${quem}: thumb tem de ser 'noticias/<arquivo>.jpg' ou { pt, en, es }`);
  const ks = Object.keys(p.thumb).sort().join(','), quer = [...THUMB_LINGUAS].sort().join(',');
  if (ks !== quer) throw new Error(`${quem}: thumb por idioma precisa de exatamente ${quer} (veio ${ks})`);
  return THUMB_LINGUAS.map(l => p.thumb[l]);
}
POSTS.forEach((p, i) => {
  if (p.thumb == null) return;
  const quem = quemPost(p, i);
  thumbsDe(p, quem).forEach(t => {
    if (typeof t !== 'string' || !t.trim() || /^(\/|shots\/|https?:)|\.\./.test(t))
      throw new Error(`${quem}: thumb '${t}' — use o caminho dentro de shots/, ex.: thumb:'noticias/<arquivo>.jpg'`);
    if (!fs.existsSync(path.join(RAIZ, 'shots', t)))
      throw new Error(`${quem}: a thumb shots/${t} não existe — sem ela, tire o campo e o post usa a capa do jogo`);
    const d = dims(t);
    if (!d) throw new Error(`${quem}: não deu para medir a thumb shots/${t} — use png, jpg ou webp`);
    if (d[0] !== d[1])
      throw new Error(`${quem}: a thumb shots/${t} tem ${d[0]}×${d[1]}: a thumbnail da notícia é QUADRADA (a Redação faz 1080×1080)`);
    if (d[0] < THUMB_MIN)
      throw new Error(`${quem}: a thumb shots/${t} tem ${d[0]}×${d[1]}: pequena demais (mínimo ${THUMB_MIN}×${THUMB_MIN}; a Redação faz 1080×1080)`);
  });
});
/* DISTINÇÃO (dono, 24/10/2026): «noticias terão a thumbnail quadrada e os jogos terão a sua thumbnail no tamanho
   traidicional». (a) Notícia com date >= 2026-10-24 TEM de ter `thumb` quadrada (posts antigos seguem com a capa do
   jogo). (b) A `capa` da ficha de todo jogo é a thumbnail tradicional LARGA: largura/altura >= CAPA_RAZAO_MIN
   (medidas em 24/10/2026: 1902×827 e 1200×522 = 2,30; 1200×675 e 1672×941 = 1,78; títulos 640×480 = 1,33 e 160×144 = 1,11 (psg, o mais apertado); o padrão é 1902×827, mas o limite 1,1 é o que todas as capas atuais passam; quadrada ou em pé = não gera). */
const NOTICIA_THUMB_DESDE = '2026-10-24', CAPA_RAZAO_MIN = 1.1;
POSTS.forEach((p, i) => {
  if (p.date >= NOTICIA_THUMB_DESDE && !p.thumb)
    throw new Error(`${quemPost(p, i)}: notícia nova (a partir de ${NOTICIA_THUMB_DESDE}) precisa de thumb QUADRADA 1080×1080 dos Arautos (capa_noticia.py): thumb:'noticias/<arquivo>.jpg'`);
});
JOGOS.forEach(g => {
  if (!g.capa) return;
  const d = dims(g.capa);
  if (!d) throw new Error(`jogo '${g.slug}': não deu para medir a capa shots/${g.capa}`);
  if (d[0] / d[1] < CAPA_RAZAO_MIN)
    throw new Error(`jogo '${g.slug}': a capa shots/${g.capa} tem ${d[0]}×${d[1]}: a capa da ficha é a thumbnail tradicional LARGA (padrão 1902×827; largura/altura >= ${CAPA_RAZAO_MIN}), não quadrada nem em pé`);
});
const DIMS_SITE = Object.fromEntries(Object.entries(DIMS).filter(([, d]) => d));
const seedArquivos = { content: SEED, games: JOGOS, posts: POSTS, manuais: MANUAIS, guias: GUIAS, noticiasHome: NOTICIAS_NA_HOME };
/* Gate do texto (regra do dono, 19/09/2026): o site diz testado/jogado, nunca bot, robô que
   joga, teste automático, emulador sem janela nem IA. Lista em build/gate_texto.mjs. */
confereTexto(seedArquivos);
fs.writeFileSync(path.join(RAIZ, 'index.html'), montar(seedArquivos));

// 2) artifact: as mesmas imagens embutidas, porque a previa nao serve arquivos relativos
const b64 = new Map();
function embutir(rel) {
  // Projeto ainda sem captura entra com capa vazia; o corpo.html desenha um bloco neutro.
  if (!rel) return '';
  if (!b64.has(rel)) {
    const p = path.join(RAIZ, 'shots', rel);
    b64.set(rel, 'data:image/' + (/\.jpe?g$/i.test(rel) ? 'jpeg' : /\.webp$/i.test(rel) ? 'webp' : 'png') + ';base64,' + fs.readFileSync(p).toString('base64'));
  }
  return b64.get(rel);
}
const clone = JSON.parse(JSON.stringify(seedArquivos));
clone.games.forEach(g => {
  g.capa = embutir(g.capa);
  (g.fotos || []).forEach(f => { f.f = embutir(f.f); });
  (g.grupos || []).forEach(gr => (gr.itens || []).forEach(i => { if (i.foto) i.foto = embutir(i.foto); }));
});
clone.posts.forEach(p => { if (typeof p.thumb === 'string') p.thumb = embutir(p.thumb);
  else if (p.thumb) p.thumb = Object.fromEntries(Object.entries(p.thumb).map(([l, t]) => [l, embutir(t)])); });   /* thumb quadrada da notícia (22/10/2026) */
[clone.manuais, clone.guias].forEach(col => Object.values(col || {}).forEach(m => {
  (m.secoes || []).forEach(sec => { if (sec.foto) sec.foto = embutir(sec.foto); });
}));
// no artifact o prefixo 'shots/' atrapalha: neutraliza-o com uma <base> inofensiva
// o Artifact envolve o conteudo sozinho: entrega so <head> util + corpo, sem wrappers
const shotsArt = {};
for (const l of IDIOMAS_PRINT) {
  shotsArt[l] = {};
  for (const [base, alt] of Object.entries(VARIANTES[l])) {
    if (!b64.has(base)) continue;              /* print que o site nao usa nao pesa no artifact */
    shotsArt[l][b64.get(base)] = embutir(alt);
  }
}
const corpoArt = corpo.replace('__SEED__', JSON.stringify(clone))
                      .replace('__SHOTS_IDI__', JSON.stringify(shotsArt))
                      .replace('__DIMS__', '{}');
const art = head + '\n' + corpoArt.trim() + '\n';
fs.writeFileSync(path.join(RAIZ, 'build/artifact.html'), art);

const kb = n => Math.round(n / 1024);
console.log(`index.html: ${kb(fs.statSync(path.join(RAIZ,'index.html')).size)} KB (imagens em shots/)`);
console.log(`artifact  : ${kb(art.length)} KB (imagens embutidas)`);
console.log(`jogos: ${JOGOS.map(g => g.slug).join(', ')} · posts: ${POSTS.length} · notícias na home: ${NOTICIAS_NA_HOME}`);
console.log(`manuais: ${Object.keys(MANUAIS).join(', ') || '—'} · guias: ${Object.keys(GUIAS).join(', ') || '—'}`);
console.log(`prints por idioma: ${IDIOMAS_PRINT.map(l => `${l} ${Object.keys(VARIANTES[l]).length}`).join(' · ')}`);
