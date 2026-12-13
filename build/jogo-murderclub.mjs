/* Murder Club / さつじん くらぶ (Famicom, Seta; © Riverhillsoft). Ficha medida em vps2:/root/murderclub-hack.
   Nome no site = «Murder Club»: é o que a tela de título da ROM mostra (logo «MurderClub» + subtítulo «さつじん くらぶ»,
   «SeTa», «© RIVERHILLSOFT»; preparo/TELAS.md R05). «J.B. Harold» não aparece no título, só na capa do manual
   («J.B.ハロルド捜査手帳») e no nome ocidental, que vai no resumo.
   Editora e copyright: Seta (logo no título; contracapa do manual: 株式会社セタ) e Riverhillsoft (© no título e no
   manual). ANO: nem o título nem o manual (referencia/manual/manual_FC_JP_600dpi.pdf, capa e contracapa) trazem ano;
   30/06/1989 vem de referencia/FONTES.md e foi conferido em 12/12/2026 em rarity.club, GameFAQs e HandWiki (iguais).
   Ineditismo (arautos_en/midia/ineditismo.json): o jogo saiu em inglês no TurboGrafx-CD, então nada de primeiro/único;
   a frase em inglês é a permitida lá.
   Números: 2102 = revisao/{3201a916,073c0a72,fcebbd81}/FECHADA.json («textos»: 2102 nos três, revisados contra o jp de
   revisao/<md5>/textos.tsv); 512 KB = rom/ROM_INFO.txt (262160 bytes, PRG 128 KB + CHR 128 KB, sem bateria) contra
   build/a3/murderclub_<l>_a3.nes (524304 bytes); 3 = longplay/{3201a916,073c0a72,fcebbd81}/GRAVADA.json (do power-on ao
   fim, carimbo dono1212) e PROXIMA_ABA.md CONF-1212b (diagnostico PUBLICA = RELEASE nas três).
   Fatos do resumo: manual (referencia/manual/TRANSCRICAO.md: laudo p.2, relatório p.3, carta p.4-7, mapa p.8, controle
   p.11, fichas p.12-41, folhas de senha e 捜査記録 p.42-48); menus, falas e lugares nas capturas da caca/fz39_e288_<l>;
   «Investigation status» (5 itens) + senha no SAVE: caca/alc_d6_e303_<l>; caixas: diagramacao/<md5>/FECHADA.json
   (2097 EN, 2103 PT, 2100 ES). Sem spoiler: nada de culpado, confissão nem final.
   Prints (256×240): 01 título = render da VRAM por script (preparo/a3_prova_<l>, builds de 03/12) passado à paleta do
   Mesen; os bytes do título (banco 1 do PRG e toda a CHR) são iguais nas builds de release e o quadro 90 da longplay
   (longplay/bruto/lp_fz41_c1212_<l>/grava/video.avi) bate pixel a pixel; 02 = quadro 10 desse AVI; 03 = quadro 420;
   04-06 = caca/fz39_e288_<l>/capturas (mesma fala nos três idiomas). Patches: release v1.0 das builds a3
   (EN 3201a916, PT 073c0a72, ES fcebbd81), cada um aplicado à mesma ROM japonesa. */

const bi = (pt, en, es) => ({ pt, en, es });

export const MURDERCLUB = {
  slug: 'murder-club',
  nome: 'Murder Club',
  subtitulo: '',
  jp: 'さつじん くらぶ',
  publisher: 'Seta', dev: 'Riverhillsoft', ano: 1989, data: '30/06/1989',  /* data: rarity.club/games/Famicom/Murder-Club, GameFAQs e HandWiki (30/06/1989, Seta), conferido 12/12/2026; ROM e manual não trazem ano */
  sistema: 'Famicom', mapper: 'MMC3 · 256 KB expandido para 512 KB · sem bateria: o progresso vai por senha',
  categoria: bi('Tradução', 'Translation', 'Traducción'),
  nivel: 'release',
  versao: 'English v1.0 · Português v1.0 · Español v1.0',
  capa: 'murderclub/00-capa.jpg',
  linha: bi('O detetive J.B. Harold investiga um assassinato numa cidade de três distritos, de testemunha em testemunha, só com menus. Em inglês, português e espanhol.',
            'Detective J.B. Harold investigates a murder across a city of three districts, one witness at a time, all through menus. In English, Portuguese and Spanish.',
            'El detective J.B. Harold investiga un asesinato en una ciudad de tres distritos, de testigo en testigo, todo con menús. En inglés, portugués y español.'),
  resumo: {
    pt: ['<i>Murder Club</i> é uma aventura de mistério da Riverhillsoft que a Seta lançou em cartucho de Famicom. Você é o detetive J.B. Harold e investiga a morte de Bill Robbins, que dirigia uma revenda de carros: morto por volta da uma da manhã, ele foi encontrado esfaqueado dentro do próprio carro, perto do portão da Faculdade Howlington. No manual, o caso chega a J.B. por uma carta de um antigo parceiro, depois de dez dias sem avanço.',
         'O jogo também saiu no TurboGrafx-CD, que teve versão em inglês com o nome <i>J.B. Harold Murder Club</i>. Esta página é a do cartucho: J.B. Harold Murder Club, o jogo de Famicom, jogável em inglês com o nosso patch de tradução de fã, e também em português e espanhol.',
         'Tudo se joga por menus. Da delegacia, J.B. sai para a cidade, dividida em três distritos (o centro, o bairro residencial e o subúrbio), e escolhe aonde ir: a empresa da vítima, o pub onde Bill foi visto pela última vez, a faculdade, o cinema, a igreja, o hotel. Em cada lugar ele olha, entra e conversa: cumprimenta, pergunta sobre a própria pessoa, sobre os conhecidos dela e sobre o que mais ela sabe, e chama outra pessoa. De volta à delegacia, leva provas à perícia, procura casos parecidos no arquivo, pede ao promotor mandados de busca e de prisão e interroga quem foi preso. O cartucho não tem bateria: ao salvar, o jogo mostra a situação da investigação, com pontos em cinco itens (provas, perguntas, interrogatórios, dados e fase), e uma senha para anotar.',
         'O patch traduz os <b>2.102 textos</b> do jogo, e os três idiomas foram revisados contra o japonês. Cada idioma vem num patch próprio, aplicado à mesma ROM japonesa. O logo «MurderClub» do título já vinha em letra latina e ficou como era; o subtítulo em japonês, embaixo dele, foi traduzido. Antes do título entra a tela do Patch Clan, com a versão do patch. A ROM passou de 256 KB para <b>512 KB</b>.',
         'As mais de 2.000 caixas de texto de cada idioma foram medidas na tela, e cada idioma foi jogado do começo ao fim, com a partida inteira gravada em vídeo.'],
    en: ['<i>Murder Club</i> is a mystery adventure by Riverhillsoft that Seta released on a Famicom cartridge. You are detective J.B. Harold, investigating the death of Bill Robbins, who ran a car dealership: killed at around one in the morning, he was found stabbed inside his own car near the gate of Howlington College. In the manual, the case reaches J.B. through a letter from a former partner, after ten days with no progress.',
         'The game also came out on the TurboGrafx-CD, which had an English version called <i>J.B. Harold Murder Club</i>. This page is about the cartridge: J.B. Harold Murder Club, the Famicom game, playable in English with our fan translation patch, and in Portuguese and Spanish as well.',
         'Everything is played through menus. From the police station, J.B. heads out into the city, split into three districts (downtown, the residential area and the suburbs), and picks where to go: the victim\'s company, the pub where Bill was last seen, the college, the movie theater, the church, the hotel. At each place he looks around, goes inside and talks: he greets people, asks about them, about the people they know and about whatever else they know, and calls someone else in. Back at the station, he takes evidence to forensics, searches the records for similar cases, asks the district attorney for search and arrest warrants, and interrogates whoever has been arrested. The cartridge has no battery: when you save, the game shows the investigation status, with points in five categories (evidence, inquiries, interviews, intel and phase), and a password to write down.',
         'The patch translates the game\'s <b>2,102 texts</b>, and all three languages were checked against the Japanese. Each language comes as its own patch, applied to the same Japanese ROM. The «MurderClub» logo on the title screen was already in Latin letters and stays as it was; the Japanese subtitle under it was translated. Before the title comes the Patch Clan screen, with the patch version. The ROM grew from 256 KB to <b>512 KB</b>.',
         'More than 2,000 text boxes in each language were measured on screen, and each language was played from start to finish, with the whole game recorded on video.'],
    es: ['<i>Murder Club</i> es una aventura de misterio de Riverhillsoft que Seta lanzó en cartucho de Famicom. Eres el detective J.B. Harold e investigas la muerte de Bill Robbins, que dirigía un concesionario de coches: muerto hacia la una de la madrugada, lo hallaron apuñalado dentro de su propio coche, cerca de la puerta del Colegio Howlington. En el manual, el caso le llega a J.B. por una carta de un antiguo compañero, después de diez días sin avances.',
         'El juego también salió en TurboGrafx-CD, que tuvo versión en inglés con el nombre <i>J.B. Harold Murder Club</i>. Esta página es la del cartucho: J.B. Harold Murder Club, el juego de Famicom, jugable en inglés con nuestro parche de traducción de fan, y también en portugués y español.',
         'Todo se juega con menús. Desde la comisaría, J.B. sale a la ciudad, dividida en tres distritos (el centro, la zona residencial y las afueras), y elige adónde ir: la empresa de la víctima, el pub donde vieron a Bill por última vez, el colegio, el cine, la iglesia, el hotel. En cada lugar mira, entra y conversa: saluda, pregunta por la propia persona, por sus conocidos y por lo que más sepa, y llama a otra persona. De vuelta en la comisaría, lleva pruebas al forense, busca casos parecidos en el archivo, pide al fiscal órdenes de registro y de arresto e interroga a quien haya sido arrestado. El cartucho no tiene batería: al guardar, el juego muestra el estado de la investigación, con puntos en cinco apartados (pruebas, preguntas, interrogatorios, informes y fase), y una contraseña para apuntar.',
         'El parche traduce los <b>2102 textos</b> del juego, y los tres idiomas se revisaron contra el japonés. Cada idioma llega en un parche propio, aplicado a la misma ROM japonesa. El logo «MurderClub» del título ya venía en letra latina y quedó como estaba; el subtítulo en japonés, debajo de él, se tradujo. Antes del título aparece la pantalla de Patch Clan, con la versión del parche. La ROM pasó de 256 KB a <b>512 KB</b>.',
         'Las más de 2000 cajas de texto de cada idioma se midieron en pantalla, y cada idioma se jugó de principio a fin, con la partida entera grabada en vídeo.']
  },
  numeros: [
    { v: '2102', r: bi('textos traduzidos em cada idioma, revisados contra o japonês', 'translated texts in each language, checked against the Japanese', 'textos traducidos en cada idioma, revisados contra el japonés') },
    { v: '512 KB', r: bi('de ROM traduzida, o dobro do cartucho original', 'of translated ROM, twice the original cartridge', 'de ROM traducida, el doble del cartucho original') },
    { v: '3', r: bi('idiomas jogados do começo ao fim, cada partida gravada em vídeo', 'languages played from start to finish, each game recorded on video', 'idiomas jugados de principio a fin, cada partida grabada en vídeo') }
  ],
  grupos: [],
  patch: { versoes: { en: { arquivo: 'murder-club-en.ips' }, pt: { arquivo: 'murder-club-pt.ips' }, es: { arquivo: 'murder-club-es.ips' } }, rom: 'Murder Club - Honkaku Mystery Adventure (Japan).nes', rom_md5: '7436448e677f078c38cbd6201d561be4' },
  fotos: [
    { f: 'murderclub/01-titulo.png', t: bi('Tela de título', 'Title screen', 'Pantalla de título'),
      c: bi('O logo do cartucho, que já vinha em letra latina; o subtítulo, antes em japonês, agora está traduzido.', 'The cartridge\'s logo, already in Latin letters; the subtitle, once in Japanese, is now translated.', 'El logo del cartucho, que ya venía en letra latina; el subtítulo, antes en japonés, ahora está traducido.') },
    { f: 'murderclub/02-creditos.png', t: bi('Créditos do patch', 'Patch credits', 'Créditos del parche'),
      c: bi('A tela de abertura da tradução, antes do título, com a versão.', 'The translation opening screen, before the title, with the version.', 'La pantalla de apertura de la traducción, antes del título, con la versión.') },
    { f: 'murderclub/03-delegacia.png', t: bi('Na delegacia', 'At the station', 'En la comisaría'),
      c: bi('Daqui J.B. sai para investigar e chega à perícia, ao arquivo e ao promotor.', 'From here J.B. heads out to investigate and reaches forensics, the records and the district attorney.', 'Desde aquí J.B. sale a investigar y llega al forense, al archivo y al fiscal.') },
    { f: 'murderclub/04-promotor.png', t: bi('O promotor', 'The district attorney', 'El fiscal'),
      c: bi('É ele quem libera os mandados de busca e de prisão.', 'He is the one who grants search and arrest warrants.', 'Es él quien concede las órdenes de registro y de arresto.') },
    { f: 'murderclub/05-faculdade.png', t: bi('O local do crime', 'The scene of the crime', 'El lugar de los hechos'),
      c: bi('Na Faculdade Howlington, um guarda recebe o detetive.', 'At Howlington College, a guard greets the detective.', 'En el Colegio Howlington, un guardia recibe al detective.') },
    { f: 'murderclub/06-cinema.png', t: bi('No cinema', 'At the movie theater', 'En el cine'),
      c: bi('A bilheteira pede o ingresso; o cartaz na parede diz Murder Club.', 'The ticket clerk asks you to buy a ticket; the poster on the wall says Murder Club.', 'La taquillera pide que compres la entrada; el cartel de la pared dice Murder Club.') }
  ]
};
