/* As cinco etapas por onde todo patch passa, por jogo. É a faixa da ficha do
   projeto, e os nomes dos cargos vêm de SEED.equipe.

   Seis etapas, três valores: 'feito' · 'andamento' · 'nao' (não começou).

   O critério de cada etapa, para não derivar entre sessões:
     direcao   pipeline de inserção funcionando e build completa gerada por ele
     traducao  roteiro INTEIRO do inglês traduzido e inserido
     revisao   uma passada de revisão sobre o roteiro inteiro, conferida com o
               manual e os guias japoneses
     arte      nenhum japonês em imagem na build (título, logos, tiles, texturas)
     testes    a build traduzida atravessada até TODOS os finais, sem pendência
     longplay  cada final gravado em vídeo, do power-on, na build traduzida
               (<jogo>_longplay_A.mp4, _B...; em 16/09/2026 nenhum projeto tinha)

   Guarda em gerar.mjs: release exige as de EXIGE_RELEASE em 'feito', e todo jogo da lista
   precisa de uma linha aqui. Mudou o estado de um projeto? Atualize a linha. */
export const ETAPAS_ORDEM = ['direcao', 'traducao', 'revisao', 'arte', 'testes', 'longplay'];

/* O que release exige: as SEIS. Decisão do dono em 17/09/2026, que rebaixou
   Guevara e Rayearth 2 para beta por isso. A página Sobre diz o mesmo
   (SEED.equipe.intro): mudou aqui, muda lá. */
export const EXIGE_RELEASE = ETAPAS_ORDEM;

/* Hacks/Fixes (`tipo: 'hack'`): o jogo fica no idioma original, então tradução, revisão,
   arte e longplay da tradução não existem. A linha de um hack tem só as duas etapas que
   se aplicam, e a faixa da ficha mostra só elas (19/09/2026, o primeiro hack):
     direcao   os consertos aplicados por script, com o IPS conferido byte a byte
     testes    cada conserto provado jogando até TODOS os finais, do power-on — na
               própria ROM consertada ou numa build que carrega os mesmos bytes
   Release = as duas feitas; o resto é alfa. */
export const ETAPAS_HACK = ['direcao', 'testes'];

const F = 'feito', A = 'andamento', N = 'nao';
const h = (direcao, testes) => ({ direcao, testes });
const l = (direcao, traducao, revisao, arte, testes, longplay = N) =>
  ({ direcao, traducao, revisao, arte, testes, longplay });

export const ETAPAS = {
  // levantado em 16/09/2026 das memórias e dos RETOMAR/BLOCOS de cada projeto
  'guevara':                   l(F, F, F, F, A),  // ninguém registrou jogatina até SEE YOU / NEXT PLAY
  'magic-knight-rayearth-2':   l(F, F, F, F, F, F),  // RELEASE v1.5 build 126 (29/09; refluxo de cena, meia página, placa do festival, 4m texto montado); antes v1.4.4 build 102 (19/09): 11/11 finais, carregar/nome/som vistos, regressão VG+R7 na 102, longplay A-K (exceção do dono p/ nomes)
  'captain-tsubasa':           l(F, F, F, F, F, F),  // RELEASE EN V1.2.0 build aa0bc053 (08/11/2026, dono "sim" na conversa): ZERAR do power-on nos dois finais, revisão e leitura fechadas, longplay A e B; PT/ES seguem fora do site
  'tom-sawyer':                l(F, F, F, F, F, F),  // release EN 73e1fe95: PUBLICA RELEASE (diag_S367); longplay A gravada (21/11/2026)
  'ultraman-club-2':           l(F, F, F, F, F, F),  // RELEASE EN v1.0 build e2a2b3a5 (23/10/2026): ZERAR do power-on (JP zv11 + caça EN r1), revisão fechada, leitura 4885 telas, longplay A
  'gaia-saver':                l(F, F, A, F, A),  // ninguém jogou do começo ao fim
  'nekketsu-kakutou-densetsu': l(F, F, F, A, A),  // placa 土足厳禁 e marca circular em japonês
  'gozonji':                   l(A, A, A, F, A),  // ~1.786 falas; bancos 10 e 11
  'ultraman-club-3':           l(F, A, A, F, A),  // tela ITEM (banco 13); 17 nomes provisórios; bug 3
  'monster-maker':             l(F, A, N, F, A),  // tela de status não mapeada; lote sem revisão
  'yu-yu-hakusho-gaiden':      l(F, F, F, F, F, F),  // RELEASE 1.0.1 build 12 (04/11): 3 finais do power-on, revisão 2 agentes, leitura 3.944 telas, 8 artes aprovadas, longplay A/B/C
  'famicom-jump-2':            l(F, F, F, F, A),  // testes 70%, sem jogatina completa
  'dragon-ball-3':             l(F, F, F, F, F, F),  // RELEASE v1.1 (14/10/2026): EN 20eee2a2 / PT ff1ed701 / ES 1538ca89, mesmo link. Antes: RELEASE v1.0 (11/10/2026): EN 7c09e769 / PT 97dc2d55 / ES 9d2456fe; revisão, censo, cobertura, menus e leitura fechados nas 3, ZERAR do power-on nos finais A/B (diagnóstico PUBLICA RELEASE), longplay EN A/B gravada e carimbada (longplay/7c09e769/GRAVADA.json)
  'pocket-monsters-stadium':   l(F, F, F, F, F, F),  // RELEASE 1.1 build 42 (05/11/2026, ea34a784; antes 1.0 build 41, 23/10/2026, 5cbf2b8b): 6 finais do power-on, revisão fechada, telas aprovadas, longplay A-F
  'maniac-mansion':            l(F, F, F, F, F, F),  // RELEASE EN v1.2 build 10 (19/10/2026, f12819c0, mesmo link: quadro rasgado ao clicar, TURN ON/OFF, pausa, あ do teste de som, tela PC dos artistas); ES v1.1 build 2 (19/10/2026, 77a19396, mesmo link: os mesmos consertos + bios do Dave e do Bernard); PT v1.1 build 2 (19/10/2026, cf0bdd68, mesmo link: os mesmos consertos + seta da senha). Antes: RELEASE v1.0.1 build 7 (21/09: bugs B6, B11, B17 do cartucho consertados); v1.0 build 6 (19/09): revisão 2 agentes, 5 telas de arte aprovadas, caça 7/7 ramos, debug 814/814, longplay A-G
  'hanjuku-hero':              l(A, A, A, F, A),  // 382/425; 33 golpes esperando o dono
  'robot-poncots-64':          l(A, A, A, A, A),  // 201 listas seguradas; texturas 834 e 257
  'ninja-burai-densetsu':      l(F, F, F, A, A),  // 04/10: BETA v0.1 build 15 (8579ad6e): roteiro inteiro em inglês, revisão fechada; falta o ZERAR
  'gorilla-man':               l(F, F, F, F, F, F),  // RELEASE v1.4 build 88 (19/09) -> build 93 no mesmo link (22/09): censo de caixas, caça 3 finais e revisão refeitos, longplay A/B/C na 93 -> build 94 no mesmo link (25/09): placa SCHOOL do portão, caça, cobertura 540/540 e longplay A/B/C na 94
  'neko-zamurai':             l(F, A, F, A, A),  // ALFA v0.1 (22/10/2026): EN, os 3 discos num zip de 3 xdelta (d1 0bc605a2, d2 b379f667, d3 f1ac5fc8; o roteiro, 63.969 mensagens, é o mesmo arquivo nos 3); tradução fica em andamento como o dono aprovou na prévia da página (22/10); arte = telas dos 30 primeiros min + tela de troca de disco + tela do Patch Clan, aprovadas pelo dono; legendas queimadas nos filmes depois dos 30 min seguem em japonês; testes = fumaça de 30 min do power-on; sem longplay
  'septentrion':              l(F, F, F, A, A),  // BETA v0.1 (27/10/2026): EN/PT-BR/ES traduzidos direto do japonês, 7.183 mensagens; ROM 1→2 MB; consertos B2-B5; ZERAR e longplay ainda não.
  'dark-kingdom':             l(F, F, F, A, A),  // BETA v0.1 (11/11/2026): EN/PT-BR/ES direto do japonês; leitura EN/PT/ES fechada; bugs B1/B2 do cartucho sem conserto; sem ZERAR nem longplay
  'dragon-ball-z-super-gokuden-kakusei-hen': l(F, F, F, A, A),  // BETA v0.1 PT (02/12/2026): build 43830497, texto revisado e lido, tela do Patch Clan aprovada; ZERAR e longplay ainda não
  'yu-yu-hakusho-2':          l(F, F, F, A, A),  // BETA v0.1 build 41 (04/12/2026): EN b08f3d8e / PT 4650398f / ES 8ba801e3, caçadora light liberada, tela do Patch Clan aprovada; ZERAR e longplay ainda não
  'genpei-touma-den':         l(F, F, F, A, A),  // BETA v0.1 build 1 (01/12/2026): EN c2affae4, caçadora light liberada, tela do Patch Clan aprovada; ZERAR e longplay ainda não
  'tatakae-ramenman':         l(F, F, F, A, A),  // BETA v0.9 build 123 (07/11/2026): EN b356bb9a / PT 7bbca364 / ES 7af31090, traduzidos do japonês; caçadora light (12 elos) e leitura humana fechada nas 3; tela do Patch Clan aprovada; ZERAR e longplay ainda não
  'maka-maka':                l(F, F, F, F, A),  // BETA v0.1 (19/10/2026): EN fce2c319; roteiro inteiro traduzido do japonês e inserido (ROM 1→2 MB, VWF), revisão SENTIDO+LEITOR fechada, censo, cobertura, menus, núcleo e janelas em pé; logo e tela do Patch Clan aprovados pelo dono; bugs do cartucho do LEIA-ME consertados; ZERAR aberto; sem longplay
  'shining-force-gaiden':      l(F, F, F, F, A),  // BETA v1.0 (17/10/2026): EN 83ec05b6 / PT e73a9fdc / ES 1a47aa43; 719 mensagens + 190 nomes + menus fora do motor em EN/PT/ES (PT/ES do japonês), revisão fechada nas 3, censo, cobertura 906/906, menus, núcleo, janelas e leitura humana; logo GAIDEN e tela do Patch Clan aprovados pelo dono; ZERAR (rota real até o fim) aberto; sem longplay
  'gorilla-man-bugfix':        h(F, F),  // só os 2 bugs do cartucho (19/09): IPS de 34 bytes; provados na EN (caça 3 finais, hp0b); a ROM só-fix não foi jogada (dono dispensou)
  'maniac-mansion-bugfix':     h(F, F),  // os 3 bugs do cartucho (21/09): IPS de 197 B, 134 bytes na ROM de 256 KB; B11/B17 = bytes da EN v1.0.1, B6 reescrito no banco 11; testes: caça 7/7 na própria ROM consertada (21/09 13h27: mesmos textos, marcos e finais A-G da base japonesa; BUG_B11 OK)
  'dragon-ball-3-bugfix':      h(F, F),  // os 8 defeitos do cartucho (16/10/2026): IPS 19974c9e, ROM 75016ac4 (~/db3-hack/bugfix); cada conserto provado na própria ROM (20 rodadas, B7 0) e os mesmos na v1.1 EN, jogada até os finais A/B do power-on (piscadas lá com os registradores $80xx do submapper 5); a ROM só-fix não foi jogada até o fim, como no Gorilla
  'phantasy-star-gaiden':      l(F, F, F, F, A),  // BETA (05/11/2026): EN 729f8d8c / PT bf05a0ae / ES c5e50300; texto, menus e nomes do japonês, kana vivo zerado, revisão SENTIDO+LEITOR; sem jogada inteira até os finais
  'slam-dunk':                 l(F, F, A, A, A),  // BETA v0.1 build 3 (25/09): 602 msgs + E2 relida contra o japonês (sem manual); telas de fim (A1d) não vistas; ninguém jogou até o fim (E1)
  'super-robot-wars-64':       l(F, F, F, F, A),  // BETA build 124c07c6 (27/09): roteiro inteiro traduzido e inserido, revisão SENTIDO+LEITOR fechada, telas de imagem 4b fechadas, kana 0; ZERAR (6 rotas) aberto
  'super-robot-wars-link-battler': l(F, F, F, F, F, F),  // RELEASE EN v1.0 build ea5e24fc (24/11/2026): ZERAR do power-on (anos D-C-B-A-S), revisão e leitura fechadas, longplay EN; PT/ES BETA 5 seguem fora do site (só Patreon)
  'taekwondo':                 l(F, F, F, F, F, F),  // RELEASE v1.0 EN+ES build b651ff2b (03/10): revisão fechada (539 textos por idioma), censo 1.065 caixas, telas de imagem traduzidas, cobertura 288/288 e 57/57 nos dois idiomas, leitura 1.600 telas, ZERAR do power-on (diagnóstico PUBLICA RELEASE), longplay A-G gravada e carimbada (longplay/b651ff2b/GRAVADA.json)
  'famicom-jump-1':            l(F, F, F, F, F, F),  // RELEASE EN v2.0 build bcbab3a9 (22/10, ordem do dono, página R11 aprovada): longplay F1 EN do power-on ao final (17 pernas, assinatura de RAM = referência), laudo, revisão 775/775, B7 limpo com as exceções do dono; PT/ES seguem BETA no Patreon (o site tem um nível por jogo)
  'digimon-xros-wars-blue':    l(F, F, F, A, A),  // BETA v0.1 EN build aed76ac3 (24/10): 15.977 textos traduzidos e vistos na tela, revisão e leitura de 352 telas fechadas; 4 telas de cobertura e 11 de menu dispensadas só para o beta; ZERAR aberto; sem longplay
  'digimon-xros-wars-red':     l(F, F, F, A, A),  // BETA v0.1 EN build d34ca37d (24/10): 15.977 textos, leitura de 410 telas fechada; mesmas dispensas; ZERAR aberto; sem longplay
  'after-armageddon-gaiden':   l(F, F, F, F, A),  // BETA v0.3.1 (11/11): EN 642df16e / PT 7c6389f8 / ES 7d01301e = a v0.3 com a escolha de personagem consertada (prévia embaixo); revisão, censo, janelas, menus, núcleo, cobertura 4.791/4.791 e leitura fechados nas 3; antes, BETA v0.3 build 3 (10/11): EN e31f04ff / PT 046b3016 / ES 3bbae56a; menus sem abreviação, nomes inteiros, 23 avisos da luta, barra ES/PT, realce do original, BOOK (títulos, VOLTA/SEGUE, ATRÁS/SIGUE), ARQUIVO/ARCHIVO; censo, janelas, revisão (ponte), menus, núcleo, cobertura e leitura fechados nas 3; antes, BETA v0.2 build 2 (06/11): EN 1a11acec / PT 86b34a20 / ES 8984fcc1; janelas (0 estouro), menus 23/23, núcleo 18/18 e leitura das telas fechados nas 3; antes, BETA v0.1 build 1 (07/10): EN 0a9de11c / PT 380fe8e0 / ES 54d73776; roteiro inteiro (5.675 textos) traduzido do JP e inserido (ISO remontada), revisão SENTIDO+LEITOR com manual e guias fechada nas 3, censo de caixas, cobertura 4.791/4.791 e leitura humana; telas de imagem (título, abertura, BOOK, epílogo, Patch Clan) aprovadas pelo dono; ZERAR (rota real até o fim) aberto; sem longplay
};
