/* Yu Yu Hakusho 2: Kakutou no Shou — entrou no site como alfa. A copy é da rodada15 (copy/rodada15/):
   quatro copywriters, fusão pela prova, assinatura pelo universo, espanhol traduzido e
   revisado. Texto assinado: mudar aqui sem passar pela equipe é fusão unilateral.
   Montado por ~/.claude/skills/subir-jogo-alfa/scripts/monta_ficha.py. */

const bi = (pt, en, es) => ({ pt, en, es });

export const YYH2 = {
  slug: 'yu-yu-hakusho-2',
  nome: 'Yu Yu Hakusho 2: Kakutou no Shou',
  subtitulo: 'Yū Yū Hakusho 2: Kakutō no Shō',
  jp: '幽☆遊☆白書2 格闘の章',
  publisher: 'Namcot', dev: 'Namcot', ano: 1994, data: '10/06/1994',
  sistema: 'Super Famicom', mapper: 'LoROM FastROM · 2 MB · sem SRAM (não há save)',
  categoria: bi('Tradução', 'Translation', 'Traducción'),
  nivel: 'beta',
  capa: 'yyh2/00-capa-patreon.jpg',
  linha: bi('Yu Yu Hakusho 2 (Super Famicom), um jogo de luta cuja caixa de texto lia 11 caracteres por linha; com a fonte nova cabem cerca de 30 letras.',
            'Yu Yu Hakusho 2 (Super Famicom), a fighting game whose text box held 11 characters a line; with the new font about 30 letters fit.',
            'Yu Yu Hakusho 2 (Super Famicom), un juego de lucha cuya caja de texto admitía 11 caracteres por línea; con la fuente nueva caben unas 30 letras.'),
  resumo: {
    pt: ['Yu Yu Hakusho é o mangá de Togashi (Shueisha) que virou anime no Studio Pierrot: o delinquente Yusuke Urameshi morre ao salvar uma criança e volta como detetive espiritual. Este cartucho da <b>Namcot</b>, de <b>10 de junho de 1994</b>, para Super Famicom, é o <b>jogo de luta</b> da série, de <b>quatro botões</b>, com os modos <b>História, Torneio, Versus e Treino</b>. A história atravessa o arco do <b>Torneio das Trevas</b>, com Yusuke, Kuwabara, Kurama e Hiei.',
          'O cartucho escreve com <b>palavras de 16 bits</b> e glifos de <b>16×16</b> pixels: cada caractere japonês ocupa uma célula, e a linha da caixa tem <b>11</b> células, ou <b>176</b> pixels. Com letras latinas nesse molde, seriam onze por linha. O projeto trocou o desenho por uma <b>fonte de largura variável</b>, em que o «i» e o «l» gastam 3 pixels e o «w», 9. Para a fonte caber, a ROM de <b>2 MB</b>, sem bateria, foi para <b>4 MB</b>. Os nomes de golpes e de personagens seguem a grafia que o dono do projeto decidiu para cada idioma, e a tela de título ganhou um subtítulo em inglês, português e espanhol sob o logo japonês. Antes do título entra uma tela do Patch Clan, que pula com A ou START.',
          'Medido no roteiro em inglês do próprio jogo, cabem <b>cerca de 30</b> letras na linha que antes comportava 11 caracteres. O texto vem de tabelas do cartucho, com <b>296</b> entradas de mensagem (<b>278</b> textos distintos) e <b>64</b> nomes, e cada letra passa pela mesma rotina do motor original. Na prática, a história aparece em frases, e não em sílabas picadas. Esta página acompanha o projeto.'],
    en: ['Yu Yu Hakusho is Togashi\'s manga (Shueisha) turned into an anime by Studio Pierrot: the delinquent Yusuke Urameshi dies saving a child and comes back as a spirit detective. This <b>Namcot</b> cartridge, dated <b>June 10, 1994</b>, for the Super Famicom, is the series\' <b>fighting game</b>, on <b>four buttons</b>, with <b>Story, Tournament, Versus and Training</b> modes. The story runs through the <b>Dark Tournament</b> arc, with Yusuke, Kuwabara, Kurama and Hiei.',
          'The cartridge writes with <b>16-bit words</b> and <b>16×16</b>-pixel glyphs: each Japanese character fills one cell, and a line in the box is <b>11</b> cells, or <b>176</b> pixels. Latin letters in that mould would give eleven a line. The project swapped the drawing for a <b>variable-width font</b>, in which the «i» and the «l» take 3 pixels and the «w» takes 9. To make room for the font, the <b>2 MB</b> ROM, with no battery, grew to <b>4 MB</b>. Move and character names follow the spelling the project owner chose for each language, and the title screen gained a subtitle in English, Portuguese and Spanish under the Japanese logo. Before the title, a Patch Clan screen runs, skipped with A or START.',
          'Measured on the game\'s own English script, <b>about 30</b> letters fit on the line that used to hold 11 characters. The text comes from tables in the cartridge, with <b>296</b> message entries (<b>278</b> distinct texts) and <b>64</b> names, and every letter goes through the same routine as the original engine. In play, the story shows up in sentences, not chopped syllables. This page follows the project.'],
    es: ['Yu Yu Hakusho es el manga de Togashi (Shueisha) que Studio Pierrot llevó al anime: el delincuente juvenil Yusuke Urameshi muere salvando a un niño y vuelve como detective espiritual. Este cartucho de <b>Namcot</b>, del <b>10 de junio de 1994</b>, para Super Famicom, es el <b>juego de lucha</b> de la serie, de <b>cuatro botones</b>, con los modos <b>Historia, Torneo, Batalla y Práctica</b>. La historia recorre el arco del <b>Torneo Oscuro</b>, con Yusuke, Kuwabara, Kurama y Hiei.',
          'El cartucho escribe con <b>palabras de 16 bits</b> y glifos de <b>16×16</b> píxeles: cada carácter japonés ocupa una celda, y la línea de la caja tiene <b>11</b> celdas, es decir, <b>176</b> píxeles. Con letras latinas en ese molde saldrían once por línea. El proyecto cambió el dibujo por una <b>fuente de ancho variable</b>, en la que la «i» y la «l» gastan 3 píxeles y la «w», 9. Para que la fuente cupiera, la ROM de <b>2 MB</b>, sin batería, pasó a <b>4 MB</b>. Los nombres de golpes y de personajes siguen la grafía que decidió el responsable del proyecto para cada idioma, y la pantalla de título ganó un subtítulo en inglés, portugués y español bajo el logo japonés. Antes del título entra una pantalla del Patch Clan, que se salta con A o START.',
          'Medido sobre el guion en inglés del propio juego, caben <b>unas 30</b> letras en la línea que antes admitía 11 caracteres. El texto sale de tablas del cartucho, con <b>296</b> entradas de mensaje (<b>278</b> textos distintos) y <b>64</b> nombres, y cada letra pasa por la misma rutina del motor original. En la práctica, la historia aparece en frases y no en sílabas cortadas. Esta página sigue el proyecto.']
  },
  numeros: [],
  grupos: [],
  patch: { versoes: { en: { arquivo: 'yu-yu-hakusho-2-en.ips' }, pt: { arquivo: 'yu-yu-hakusho-2-pt.ips' }, es: { arquivo: 'yu-yu-hakusho-2-es.ips' } }, rom: 'Yuu Yuu Hakusho 2 - Kakutou no Shou (Japan).sfc', rom_md5: 'd5f4d1a52de393e6ef10d707e92fd2cb' },
  fotos: [
    { f: 'yyh2/01-titulo-en.png', t: bi('A tela de título', 'The title screen', 'La pantalla de título'),
      c: bi('O logo em kanji com o 2 fica, com <code>THE FIGHTING CHAPTER</code> logo abaixo, <code>PUSH START</code>, a marca Namcot e as linhas de copyright: Y. Togashi / Shueisha, Fuji TV / Studio Pierrot e Namco 1994.',
           'The kanji logo with the 2 stays, with <code>THE FIGHTING CHAPTER</code> right below it, <code>PUSH START</code>, the Namcot mark and the copyright lines: Y. Togashi / Shueisha, Fuji TV / Studio Pierrot and Namco 1994.',
           'El logo en kanji con el 2 se queda, con <code>THE FIGHTING CHAPTER</code> justo debajo, <code>PUSH START</code>, la marca Namcot y las líneas de copyright: Y. Togashi / Shueisha, Fuji TV / Studio Pierrot y Namco 1994.') },
    { f: 'yyh2/02-luta-hud-en.png', t: bi('Yusuke contra Hiei', 'Yusuke versus Hiei', 'Yusuke contra Hiei'),
      c: bi('Yusuke e Hiei frente a frente numa arena, com a mensagem «ROUND 1» e «BEGIN» no meio; no alto da tela, cada um tem seu nome em letras e suas barras, uma de cada lado.',
           'Yusuke and Hiei face to face in an arena, with «ROUND 1» and «BEGIN» in the middle; at the top of the screen each has a name in letters and bars of their own, one on each side.',
           'Yusuke y Hiei frente a frente en una arena, con los mensajes «ROUND 1» y «BEGIN» en el centro; en la parte superior de la pantalla cada uno tiene su nombre en letras y sus barras, una a cada lado.') },
    { f: 'yyh2/03-tela-patchclan-pt.png', t: bi('A tela do Patch Clan', 'The Patch Clan screen', 'La pantalla del Patch Clan'),
      c: bi('Antes do título, um céu estrelado com lua, o nome do jogo, o crédito «Tradução: Patch Clan», o convite «Apoie: www.patchclan.com» e © 1994 Namco Ltd. Esta é a versão em português.',
           'Before the title, a starry sky with a moon, the name of the game, the credit «Tradução: Patch Clan», the line «Apoie: www.patchclan.com» and © 1994 Namco Ltd. This is the Portuguese version, so the credit and the call to support are in Portuguese.',
           'Antes del título, un cielo estrellado con luna, el nombre del juego, el crédito «Tradução: Patch Clan», la línea «Apoie: www.patchclan.com» y © 1994 Namco Ltd. Es la versión en portugués, así que el crédito y la invitación a apoyar están en portugués.') }
  ]
};
