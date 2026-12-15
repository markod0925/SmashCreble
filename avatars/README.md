# Smash Creble • I 50 avatar kawaii

Scegli un personaggio nella [tavola del cast](cast.png). Nella tabella sotto trovi i collegamenti ai singoli file.

- **PNG** con sfondo trasparente da 1024 × 1024 pixel, pronti da inserire nelle scene.
- **SVG** vettoriali con sfondo trasparente, per modificare forme e colori o ingrandire il disegno.

![I 50 personaggi di Smash Creble](cast.png)

## Archivio

| Personaggio | Immagine | Vettoriale |
| --- | --- | --- |
| Rivet | [PNG](png/rivet.png) | [SVG](svg/rivet.svg) |
| Bramble | [PNG](png/bramble.png) | [SVG](svg/bramble.svg) |
| Vesper | [PNG](png/vesper.png) | [SVG](svg/vesper.svg) |
| Kiln | [PNG](png/kiln.png) | [SVG](svg/kiln.svg) |
| Dragon Boy | [PNG](png/dragon-boy.png) | [SVG](svg/dragon-boy.svg) |
| Eid | [PNG](png/eid.png) | [SVG](svg/eid.svg) |
| Incantus | [PNG](png/incantus.png) | [SVG](svg/incantus.svg) |
| Beina | [PNG](png/beina.png) | [SVG](svg/beina.svg) |
| Gangar | [PNG](png/gangar.png) | [SVG](svg/gangar.svg) |
| Vi | [PNG](png/vi.png) | [SVG](svg/vi.svg) |
| Bomm | [PNG](png/bomm.png) | [SVG](svg/bomm.svg) |
| Gioppino | [PNG](png/gioppino.png) | [SVG](svg/gioppino.svg) |
| Huuuuu!! | [PNG](png/huuuuu.png) | [SVG](svg/huuuuu.svg) |
| 67 | [PNG](png/shark-67.png) | [SVG](svg/shark-67.svg) |
| Inga inga | [PNG](png/inga-inga.png) | [SVG](svg/inga-inga.svg) |
| Bid | [PNG](png/bid.png) | [SVG](svg/bid.svg) |
| Olivar | [PNG](png/olivar.png) | [SVG](svg/olivar.svg) |
| Packman | [PNG](png/packman.png) | [SVG](svg/packman.svg) |
| Ciclope | [PNG](png/ciclope.png) | [SVG](svg/ciclope.svg) |
| Vidarr | [PNG](png/vidarr.png) | [SVG](svg/vidarr.svg) |
| Funny Kings | [PNG](png/funny-kings.png) | [SVG](svg/funny-kings.svg) |
| Nuvol | [PNG](png/nuvol.png) | [SVG](svg/nuvol.svg) |
| ii! | [PNG](png/ii.png) | [SVG](svg/ii.svg) |
| DragonBall | [PNG](png/dragonball.png) | [SVG](svg/dragonball.svg) |
| Luffy | [PNG](png/luffy.png) | [SVG](svg/luffy.svg) |
| Maestra | [PNG](png/maestra.png) | [SVG](svg/maestra.svg) |
| Nurofen Caps | [PNG](png/nurofen-caps.png) | [SVG](svg/nurofen-caps.svg) |
| Pinco Palino | [PNG](png/pinco-palino.png) | [SVG](svg/pinco-palino.svg) |
| Che Addominali! | [PNG](png/che-addominali.png) | [SVG](svg/che-addominali.svg) |
| Budino | [PNG](png/budino.png) | [SVG](svg/budino.svg) |
| SuperLibroGirl | [PNG](png/super-libro-girl.png) | [SVG](svg/super-libro-girl.svg) |
| Murena Man | [PNG](png/murena-man.png) | [SVG](svg/murena-man.svg) |
| HarriPotter | [PNG](png/harri-potter.png) | [SVG](svg/harri-potter.svg) |
| Cerbero | [PNG](png/cerbero.png) | [SVG](svg/cerbero.svg) |
| Zunchy | [PNG](png/zunchy.png) | [SVG](svg/zunchy.svg) |
| Draga Mamma | [PNG](png/draga-mamma.png) | [SVG](svg/draga-mamma.svg) |
| Maradona | [PNG](png/maradona.png) | [SVG](svg/maradona.svg) |
| Ho-Ho-Ho | [PNG](png/ho-ho-ho.png) | [SVG](svg/ho-ho-ho.svg) |
| KillyWilly | [PNG](png/killy-willy.png) | [SVG](svg/killy-willy.svg) |
| Kirbi | [PNG](png/mimora.png) | [SVG](svg/mimora.svg) |
| Markok | [PNG](png/markok.png) | [SVG](svg/markok.svg) |
| Aaaa! | [PNG](png/aaaa.png) | [SVG](svg/aaaa.svg) |
| Ramen | [PNG](png/ramen.png) | [SVG](svg/ramen.svg) |
| Papà | [PNG](png/papa.png) | [SVG](svg/papa.svg) |
| Aaa!h | [PNG](png/aaah.png) | [SVG](svg/aaah.svg) |
| Che! | [PNG](png/che.png) | [SVG](svg/che.svg) |
| Drago Papà | [PNG](png/drago-papa.png) | [SVG](svg/drago-papa.svg) |
| Ee! | [PNG](png/ee.png) | [SVG](svg/ee.svg) |
| Niente! | [PNG](png/niente.png) | [SVG](svg/niente.svg) |
| Uuuu!h e Aiah! | [PNG](png/uuuu-e-aiah.png) | [SVG](svg/uuuu-e-aiah.svg) |

## Come modificare i disegni

Il file `roster.json` conserva identificativo, nome e colore dei combattenti nell’ordine usato da `draw.py`. I nomi dei file corrispondono agli identificativi del gioco. Per esempio, Kirbi usa `mimora` e 67 usa `shark-67`.

Le funzioni `actor` e `shark` riprendono i sette disegni del trailer. La funzione `draw` contiene le varianti degli altri personaggi. Ogni avatar rappresenta una posa statica.

Per rigenerare le due cartelle di immagini e la tavola del cast, esegui `python3 avatars/draw.py` dalla radice del progetto con Python 3, Pycairo, Pillow e il font DejaVu Sans. Salva altrove eventuali modifiche manuali agli SVG prima di rigenerarli.
