# Disseny de FichajeEmpresas.es

## Abast (important)
- Estat: **prova pilot**. Aquesta direcció s'aplica només a `/ranking-apps-fichaje` fins que el propietari digui que s'estén a més pàgines.
- Les eines incrustades a inwout.com (`/calculadora-horas`, `/excel-control-horario`, `/calculadora-sanciones`, `/compliance-checker`) mantenen l'aspecte INWOUT i no segueixen aquest document.
- La resta de pàgines públiques queden com estan fins que s'aprovi l'extensió.

## Caràcter
Publicació que compara programes, no pàgina de producte. Ha de semblar un butlletí o una guia de consum: text primer, línies fines, res que "vengui". El lloc l'edita INWOUT i ho diu clarament; el disseny no ha de destacar INWOUT per sobre dels altres.

## Tipografia
- Títols: **Source Serif 4**, pes 600, interlletratge -0.015em. Mai 800/900 ni lletres molt juntes.
- Text i interfície: **IBM Plex Sans**, 400 i 500. Cos 16–17 px, interlínia 1.6, línies de 65–70 caràcters com a màxim.
- Xifres, posicions i dades: **IBM Plex Mono**, amb xifres tabulars.
- Inter no es fa servir a les pàgines amb aquest disseny.

## Color
Tokens a `src/index.css` sota la classe `.ed` (triplets HSL):
- `--ed-paper` blanc, `--ed-ink` tinta gairebé negra, `--ed-ink-2` text secundari, `--ed-ink-3` text menor.
- `--ed-rule` línia fina, `--ed-ink` també per a línies gruixudes de secció.
- `--ed-accent` turquesa fosc d'INWOUT: **només** per a enllaços i focus. Mai com a fons de blocs, botons grans o icones.
- Sense degradats, sense fons foscos de capçalera, sense colors de fons per a etiquetes.

## Forma i espai
- Cantonades de 2 px com a màxim (logos). Res de píndoles ni targetes arrodonides.
- Sense ombres i sense efecte d'aixecar-se en passar el ratolí.
- L'estructura es fa amb línies: 2 px en tinta per obrir una secció, 1 px gris entre files.
- Llistes i taules en lloc de targetes. Mai targetes dins de targetes.
- Contingut alineat a l'esquerra. No centrar capçaleres ni blocs de text.

## Components
- Accions: enllaços de text subratllats amb fletxa (`→`, `↗`), no botons plens. Un botó ple només per a enviar formularis.
- Etiquetes de dades: text en mono separat per `·`, no píndoles de color.
- Icones: només quan aporten informació (enllaç extern, càrrega). Mai una icona dins d'una rodona o quadrat de color sobre un títol.
- Logos de tercers: 40 px, vora fina, fons blanc. Si no n'hi ha, rellotge de Lucide en gris.
- Sense emojis.

## Text
- Castellà, frases curtes i descriptives. Res de superlatius («mejor», «más completo», «líder»).
- No afirmar res d'un tercer que no surti d'una dada. Si no hi ha dada: «Sin dato» o res.
- Sense sobretítols en majúscules espaiades i sense blocs de xifres grans decoratius.

## Moviment
- Només transicions de color en enllaços (120–150 ms, ease-out). Res d'animacions d'entrada.

## Senyals que cal evitar (revisió abans de donar una pàgina per bona)
Inter a tot arreu · títols 800 amb lletres juntes · degradats · targetes amb ombra i cantonada gran · píndoles · icona en rodona de color · bloc de tres xifres · text centrat · emojis · botó turquesa ple com a única idea de color.
