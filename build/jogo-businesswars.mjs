/* Business Wars / ビジネスウォーズ (Famicom, Hect, cartucho HCT-78). Ficha medida em vps2:/root/businesswars-hack;
   nada aqui sem fonte num arquivo do projeto.
   - RELEASE nos três idiomas: EN build/bwars_en.nes (898cc99e), PT build/bwars_pt.nes (f2ef9319), ES build/bwars_es.nes
     (21a35caf); PROXIMA_ABA.md (lp9/lp10): PUBLICA = RELEASE, zerada do power-on, longplay A gravada nos três.
     São três ROMs e três IPS separados, todos sobre a mesma ROM japonesa (md5 0cb1e0e5…).
   - Ineditismo (arautos_en/midia/ineditismo.json): frase base «Business Wars (ビジネスウォーズ), the Famicom game by Hect,
     fan-translated into English by Patch Clan.»; nada de first/only/primeira; ano de LANÇAMENTO fora do texto (as fontes
     divergem, 1991 × 1992). `ano`/`data` = 1992 do © do próprio jogo: tela de título da ROM japonesa «MCMXCII © HECT JAPAN»
     (caca/sonda_tpc_e72b/jp/f0690.png) e manual «©HECT 1992» (referencia/manuais/manual_jp_ocr.txt, l. 2598).
     `dev` = Hect só porque o título diz «© HECT JAPAN» e o manual chama de «ヘクトのファミリーコンピュータ用カセット»: o
     desenvolvedor não está provado (com dev = publisher o site mostra um nome só).
   - mapper: cabeçalho iNES medido (rom 10 00 40 08 = mapper 4 MMC3, 16×16 KB, CHR-RAM, sem bateria; build 20 00 = 512 KB)
     e referencia/decomp/SENHAS.md («Sem bateria no cartucho: a senha é o único save»).
   Números:
     24 = diagramacao/CAIXAS.json (o JP enche 12 células de 16 px = 24 letras de 8 px na tradução; 4 linhas);
      5 = capítulos 1-5 (referencia/decomp/SENHAS.md §2; títulos m17-80..84 em revisao/<md5>/textos.tsv dos três idiomas);
     40 = referencia/decomp/SENHAS.md §1 e §4 (uma senha por cena, 40 cenas).
   Resumo: manual (premissa, assembleia de acionistas, piscina e telefonema do Jim, 3ª do setor nos EUA, M&A資料編, SELECT,
   CONTINUE «各シーンの最初から»); m16-73 (Super Dynamics, nº 1 por M&A); preparo/GLOSSARIO.tsv (Jim Jones, Joy Grant,
   Steve Connor, Ben Montgomery/Lionel Brothers, Glen Ellington/New England Bank); referencia/FINAIS.md (final único, sem
   game over, escolha errada = aviso e a cena continua); preparo/TEXTO_MONTADO.md (menu de verbos, Golf só no campo de
   golfe); PROXIMA_ABA.md (senha em A-Z 0-9 no lugar dos kana; fonte 8×16); graficos/APROVACAO.json (logos PT/ES, tela do
   Patch Clan «Wall Street à noite»); alfa/<md5>/TEXTO.json (traduzidos = total, 0 exceção), revisao/<md5>/FECHADA.json,
   diagramacao/<md5>/FECHADA.json (0 marcados), leitura/<md5>/FECHADA.json, nos três idiomas.
   Prints (256×240, nativos, sem escala), mesma cena nos três idiomas, cada um da build do seu idioma:
     01 título    = caca/menus_{en_e81,pt_e88,es_e88}/capturas/*_m_titulo.png
     02 créditos  = EN caca/sonda_tpc_e72b/en/f0240.png (898cc99e); PT/ES caca/sonda_tit_e86/{pt,es}/f0240.png
     03-06        = caca/caca_{en,pt,es}_lp7/capturas/*_p129 (cena 7, cap. 1), p289 (cena 18, cap. 3),
                    p403 (cena 25, cap. 4), p610 (cena 38, cap. 5). */

const bi = (pt, en, es) => ({ pt, en, es });

export const BUSINESSWARS = {
  slug: 'business-wars',
  nome: 'Business Wars',
  subtitulo: '',
  jp: 'ビジネスウォーズ',
  publisher: 'Hect', dev: 'Hect', ano: 1992, data: '1992',
  sistema: 'Famicom', mapper: 'MMC3 · 256 KB expandido para 512 KB · CHR-RAM de 8 KB · sem bateria: o progresso vai por senha',
  categoria: bi('Tradução', 'Translation', 'Traducción'),
  nivel: 'release',
  versao: 'English v1.0 · Português v1.0 · Español v1.0',
  capa: 'businesswars/00-capa.jpg',
  linha: bi('Você é o CEO da US Aircraft, a terceira maior fabricante de aviões dos Estados Unidos, e alguém começou a comprar as ações da sua empresa.',
            'You are the CEO of US Aircraft, the third-largest aircraft maker in the United States, and someone has started buying up your company\'s shares.',
            'Eres el CEO de US Aircraft, el tercer fabricante de aviones de Estados Unidos, y alguien ha empezado a comprar las acciones de tu empresa.'),
  resumo: {
    pt: ['<b>Business Wars</b> (ビジネスウォーズ) é o jogo de Famicom da Hect que o Patch Clan traduziu, numa tradução de fã, para inglês, português e espanhol. É uma aventura em que você escolhe comandos, e o assunto é M&A, as fusões e aquisições de empresas. Você é o CEO da US Aircraft, a terceira maior fabricante de aviões dos Estados Unidos, e o rival é a Super Dynamics, a número um do setor, um conglomerado que cresceu à base de M&A. O manual japonês avisava que, nessa guerra entre empresas, quem erra a estratégia pode acabar engolido pela empresa que queria engolir, e reservava uma seção inteira para explicar como funciona o M&A.',
          'A história começa na assembleia de acionistas da US Aircraft, num hotel de luxo em Nova York: é o prólogo. Depois, num dia de folga à beira da piscina, o CEO recebe um telefonema do vice-presidente Jim Jones: alguém está comprando as ações da empresa. Vêm então cinco capítulos, <i>O Tubarão do Caribe</i>, <i>O Cavaleiro Branco</i>, <i>A Carta Verde</i>, <i>Arbitragem</i> e <i>Xeque-mate</i>, em que a US Aircraft ora se defende de uma tomada de controle, ora parte para o ataque. Você joga escolhendo comandos num menu: olhar, pensar, conversar, beber, telefonar, mudar de lugar e, em certas cenas, outros, como dar opinião, planejar, negociar ou jogar golfe. Os conselheiros ajudam a decidir: Jim, a consultora de M&A Joy Grant e o advogado Steve Connor; Ben Montgomery, do banco de investimento Lionel Brothers, também entra no jogo.',
          'Não há game over: a escolha errada rende um aviso e a cena continua até você achar o caminho; o jogo chega sempre ao mesmo final. O botão SELECT abre uma consulta com explicações dos termos de negócios de cada capítulo, fichas das empresas e das pessoas, e a senha. O cartucho não tem bateria: cada uma das <b>40</b> cenas tem a sua senha, e o CONTINUE da tela de título leva ao começo daquela cena.',
          'O patch traduz todo o texto: as falas, as listas, os nomes embaixo dos retratos, o menu de comandos, a consulta do SELECT e a tela de senha, onde letras e números tomam o lugar dos kana. Na caixa de diálogo do original, cada linha leva <b>12</b> caracteres japoneses; a tradução usa uma fonte nova, com letras da metade da largura, e cada linha passa a levar <b>24</b>. A ROM passa de 256 para <b>512 KB</b>. O logo do título, que o cartucho japonês já trazia em letras latinas, fica como era em inglês e ganha uma versão em português e outra em espanhol, desenhadas no mesmo estilo. Antes do título entra a tela do Patch Clan, com a versão do patch.',
          'Em cada idioma, o texto foi revisado contra o japonês, cada caixa de texto foi medida e todo texto foi visto e lido na tela. As três versões foram jogadas do começo ao fim. São três patches separados, um por idioma, e cada um se aplica à mesma ROM japonesa; o Patch Clan distribui o patch, nunca a ROM.'],
    en: ['<b>Business Wars</b> (ビジネスウォーズ) is the Famicom game by Hect, fan-translated into English, Portuguese and Spanish by Patch Clan. It is an adventure where you pick commands, and its subject is M&A, mergers and acquisitions. You are the CEO of US Aircraft, the third-largest aircraft maker in the United States, and your rival is Super Dynamics, number one in the industry, a conglomerate that grew through M&A. The Japanese manual warned that, in this war between companies, a firm that gets its strategy wrong can end up swallowed by the very company it meant to swallow, and it set aside a whole section to explain how M&A works.',
          'The story opens at US Aircraft\'s shareholders\' meeting, in a luxury hotel in New York: that is the prologue. Then, on a day off by the pool, the CEO gets a call from vice president Jim Jones: someone is buying up the company\'s shares. Five chapters follow, <i>The Caribbean Shark</i>, <i>The White Knight</i>, <i>Greenmail</i>, <i>Arbitrage</i> and <i>Checkmate</i>, in which US Aircraft sometimes fends off a takeover and sometimes goes on the attack. You play by picking commands from a menu: look, think, talk, drink, call, move and, in some scenes, others such as giving views, planning, negotiating or playing golf. Your advisers help you decide: Jim, M&A consultant Joy Grant and lawyer Steve Connor; Ben Montgomery, of the investment bank Lionel Brothers, also gets involved.',
          'There is no game over: a wrong choice brings a warning and the scene goes on until you find the way forward; the game always reaches the same ending. The SELECT button opens a reference with explanations of the business terms of each chapter, profiles of the companies and the people, and the password. The cartridge has no battery: each of the <b>40</b> scenes has its own password, and CONTINUE on the title screen takes you to the start of that scene.',
          'The patch translates all of the text: the dialogue, the lists, the names under the portraits, the command menu, the SELECT reference and the password screen, where letters and numbers take the place of the kana. In the original dialogue box, each line holds <b>12</b> Japanese characters; the translation uses a new font with letters half as wide, so each line now holds <b>24</b>. The ROM grows from 256 to <b>512 KB</b>. The title logo, which the Japanese cartridge already had in Latin letters, stays as it was in English and gets a Portuguese and a Spanish version, drawn in the same style. Before the title comes the Patch Clan screen, with the patch version.',
          'In each language, the text was checked against the Japanese, every text box was measured and every text was seen and read on screen. All three versions were played from start to finish. There are three separate patches, one per language, and each one applies to the same Japanese ROM; Patch Clan distributes the patch, never the ROM.'],
    es: ['<b>Business Wars</b> (ビジネスウォーズ) es el juego de Famicom de Hect que Patch Clan tradujo, en una traducción de fans, al inglés, el portugués y el español. Es una aventura en la que eliges comandos, y el tema es la M&A, las fusiones y adquisiciones de empresas. Eres el CEO de US Aircraft, el tercer fabricante de aviones de Estados Unidos, y tu rival es Super Dynamics, el número uno del sector, un conglomerado que creció a base de M&A. El manual japonés advertía que, en esta guerra entre empresas, quien se equivoca de estrategia puede acabar devorado por la empresa que quería devorar, y dedicaba una sección entera a explicar cómo funciona la M&A.',
          'La historia empieza en la junta de accionistas de US Aircraft, en un hotel de lujo de Nueva York: es el prólogo. Después, en un día libre junto a la piscina, el CEO recibe una llamada del vicepresidente Jim Jones: alguien está comprando las acciones de la empresa. Siguen cinco capítulos, <i>El tiburón del Caribe</i>, <i>El caballero blanco</i>, <i>Greenmail</i>, <i>Arbitraje</i> y <i>Jaque mate</i>, en los que US Aircraft unas veces se defiende de una toma de control y otras pasa al ataque. Juegas eligiendo comandos en un menú: mirar, pensar, hablar, beber, llamar, cambiar de lugar y, en algunas escenas, otros, como opinar, planear, negociar o jugar al golf. Los consejeros te ayudan a decidir: Jim, la consultora de M&A Joy Grant y el abogado Steve Connor; Ben Montgomery, del banco de inversión Lionel Brothers, también entra en juego.',
          'No hay game over: una elección equivocada trae un aviso y la escena sigue hasta que encuentras el camino; el juego llega siempre al mismo final. El botón SELECT abre una consulta con explicaciones de los términos de negocios de cada capítulo, fichas de las empresas y de las personas, y la contraseña. El cartucho no tiene batería: cada una de las <b>40</b> escenas tiene su contraseña, y el CONTINUE de la pantalla de título lleva al comienzo de esa escena.',
          'El parche traduce todo el texto: los diálogos, las listas, los nombres bajo los retratos, el menú de comandos, la consulta del SELECT y la pantalla de contraseña, donde letras y números ocupan el lugar de los kana. En la caja de diálogo del original, cada línea lleva <b>12</b> caracteres japoneses; la traducción usa una fuente nueva, con letras de la mitad de ancho, y cada línea pasa a llevar <b>24</b>. La ROM pasa de 256 a <b>512 KB</b>. El logo del título, que el cartucho japonés ya traía en letras latinas, queda como era en inglés y recibe una versión en portugués y otra en español, dibujadas con el mismo estilo. Antes del título aparece la pantalla de Patch Clan, con la versión del parche.',
          'En cada idioma, el texto se revisó contra el japonés, cada caja de texto se midió y todo el texto se vio y se leyó en pantalla. Las tres versiones se jugaron de principio a fin. Son tres parches separados, uno por idioma, y cada uno se aplica a la misma ROM japonesa; Patch Clan distribuye el parche, nunca la ROM.']
  },
  numeros: [
    { v: '24', r: bi('letras por linha na caixa de diálogo, onde o japonês põe 12 caracteres', 'letters per line in the dialogue box, where the Japanese fits 12 characters', 'letras por línea en la caja de diálogo, donde el japonés pone 12 caracteres') },
    { v: '5', r: bi('capítulos depois do prólogo, do Tubarão do Caribe ao Xeque-mate', 'chapters after the prologue, from The Caribbean Shark to Checkmate', 'capítulos después del prólogo, de El tiburón del Caribe a Jaque mate') },
    { v: '40', r: bi('cenas, cada uma com a sua senha: o cartucho não tem bateria', 'scenes, each with its own password: the cartridge has no battery', 'escenas, cada una con su contraseña: el cartucho no tiene batería') }
  ],
  grupos: [],
  patch: { versoes: { en: { arquivo: 'business-wars-en.ips' }, pt: { arquivo: 'business-wars-pt.ips' }, es: { arquivo: 'business-wars-es.ips' } }, rom: 'Business Wars (Japan).nes', rom_md5: '0cb1e0e51794a91c2f3577a137a1e010' },
  fotos: [
    { f: 'businesswars/01-titulo.png', t: bi('Tela de título', 'Title screen', 'Pantalla de título'),
      c: bi('O logo do cartucho japonês já vinha em letras latinas, <code>BUSINESS WARS</code>, e fica assim em inglês; em português ele vira <code>GUERRA DOS NEGÓCIOS</code> e, em espanhol, <code>GUERRA DE NEGOCIOS</code>, no mesmo estilo.',
            'The Japanese cartridge\'s logo was already in Latin letters, <code>BUSINESS WARS</code>, and it stays that way in English; in Portuguese it becomes <code>GUERRA DOS NEGÓCIOS</code> and, in Spanish, <code>GUERRA DE NEGOCIOS</code>, in the same style.',
            'El logo del cartucho japonés ya venía en letras latinas, <code>BUSINESS WARS</code>, y así queda en inglés; en portugués pasa a ser <code>GUERRA DOS NEGÓCIOS</code> y, en español, <code>GUERRA DE NEGOCIOS</code>, con el mismo estilo.') },
    { f: 'businesswars/02-creditos.png', t: bi('Créditos do patch', 'Patch credits', 'Créditos del parche'),
      c: bi('A tela de abertura da tradução, antes do logo da Hect e do título: a versão do patch, sobre Wall Street à noite.',
            'The translation\'s opening screen, before the Hect logo and the title: the patch version, over Wall Street at night.',
            'La pantalla de apertura de la traducción, antes del logo de Hect y del título: la versión del parche, sobre Wall Street de noche.') },
    { f: 'businesswars/03-pacman.png', t: bi('A defesa Pac-Man', 'The Pac-Man defense', 'La defensa Pac-Man'),
      c: bi('Capítulo 1. Na sala de reunião, Jim ouve a ideia de contra-atacar com a defesa Pac-Man: comprar ações de quem está tentando comprar a sua empresa.',
            'Chapter 1. In the boardroom, Jim hears the idea of striking back with a Pac-Man defense: buying shares in the company that is trying to buy yours.',
            'Capítulo 1. En la sala de reuniones, Jim oye la idea de contraatacar con la defensa Pac-Man: comprar acciones de quien intenta comprar tu empresa.') },
    { f: 'businesswars/04-golfe.png', t: bi('No campo de golfe', 'On the golf course', 'En el campo de golf'),
      c: bi('Capítulo 3. Entre uma tacada e outra, Glen Ellington, presidente do New England Bank, conta as novidades do mercado.',
            'Chapter 3. Between shots, Glen Ellington, president of New England Bank, passes on the latest market news.',
            'Capítulo 3. Entre golpe y golpe, Glen Ellington, presidente del New England Bank, cuenta las novedades del mercado.') },
    { f: 'businesswars/05-jato.png', t: bi('Ligação do jato', 'A call from the jet', 'Llamada desde el jet'),
      c: bi('Capítulo 4. A bordo do jato da empresa, o CEO telefona para Jim, que estranha a ligação no meio da viagem.',
            'Chapter 4. Aboard the company jet, the CEO phones Jim, who is surprised to hear from him in the middle of the trip.',
            'Capítulo 4. A bordo del jet de la empresa, el CEO llama a Jim, que se extraña de la llamada en pleno viaje.') },
    { f: 'businesswars/06-fusao.png', t: bi('A fusão', 'The merger', 'La fusión'),
      c: bi('Capítulo 5. Joy mede o tamanho da empresa que sairia de uma fusão com a Super Dynamics.',
            'Chapter 5. Joy sizes up the company that a merger with Super Dynamics would create.',
            'Capítulo 5. Joy calcula el tamaño de la empresa que saldría de una fusión con Super Dynamics.') }
  ]
};
