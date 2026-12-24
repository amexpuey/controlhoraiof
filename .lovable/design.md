# Disseny de FichajeEmpresas.es

## Abast
Estil aplicat a `/ranking-apps-fichaje`, `/directorio` i `/directorio/:slug`. La resta de pàgines, el peu compartit i les eines publicades i incrustades a inwout.com queden com estan.

## Direcció
El propietari ha rebutjat el disseny editorial anterior. La referència és la llista de programes de Capterra: directori pràctic, tipografia sans, columna lateral, fitxes amples amb contorn i accions visibles. Adaptar la composició, no copiar la marca, els textos o les valoracions de Capterra.

## Tipografia i color
- IBM Plex Sans en títols, text i controls; títols de pes 600, cos 16 px amb interlínia 1.55.
- Fons blanc, tinta gris fosc, línies grises i fons secundari gris molt clar.
- Blau per als noms i enllaços; taronja per a l'acció principal de cada fitxa, igual per a totes les apps.
- Tokens HSL a `src/index.css`, limitats a `.rk-catalog`.

## Composició
- Amplada màxima 1120 px. Capçalera esquerra, títol compacte i explicació breu.
- Franja de secció amb línia blava. Columna lateral de 230 px per al context i l'avís de selecció; no inventar filtres.
- Fitxes blanques amb vora fina, radi de 8 px i ombra mínima estàtica. Logo de 56 px sobre blanc, nom blau, posició discreta i acció a la dreta.
- Descripció sota la capçalera i franja inferior per a dades disponibles i enllaç web.
- En mòbil, una sola columna i accions sense desbordaments.

## Integritat de contingut
- Mantenir el títol «10 software de control horario comparados» i la URL.
- No recuperar estrelles, notes, vots, segells, etiquetes negatives de tercers ni filtres descartats.
- Preus només d'INWOUT. En revisió: sense etiquetes ni preus.
- INWOUT ha de portar «Nuestro producto», sense tractament visual privilegiat.
- Mantenir l'avís que INWOUT edita i decideix l'ordre.
- No canviar dades, càlculs ni permisos per un canvi de disseny.

## Moviment
Només transicions breus de color i focus visible; sense animacions d'entrada ni targetes que s'aixequen.
