# Smash Creble · Trailer animato

- [Trailer completo con 67 e Snake Dance (34 secondi)](shared/Smash-Creble-67.mp4)
- [Trailer originale (24 secondi)](shared/Smash-Creble.mp4)

Entrambe le versioni sono in formato MP4, 1280 × 720 a 30 fotogrammi al secondo, con video H.264 e audio AAC stereo. Se GitHub non mostra il lettore, apri il file e seleziona **Download raw file**.

## Sorgenti e materiali

| File | Contenuto |
| --- | --- |
| [movie.py](scratch/movie.py) | Disegni vettoriali, attacchi, titoli e animazione dei sei combattenti |
| [party.py](scratch/party.py) | Finale con 67, i sei serpenti e la coreografia di gruppo |
| [sound.py](scratch/sound.py) e [song.wav](scratch/song.wav) | Sintesi e traccia stereo dei primi 24 secondi |
| [beat.py](scratch/beat.py) e [beat.wav](scratch/beat.wav) | Sintesi e traccia stereo del finale |
| [start.mp4](scratch/start.mp4) e [end.mp4](scratch/end.mp4) | Segmenti video senza audio usati nel montaggio |
| [clips.txt](scratch/clips.txt) | Ordine dei segmenti per FFmpeg |
| [render.sh](render.sh) | Rigenerazione delle tracce, dei segmenti e dei due trailer |

I disegni sono definiti direttamente nel codice Python con Cairo. Per modificare un personaggio presente in entrambe le scene, aggiorna la funzione `actor` sia in `movie.py` sia in `party.py`. La funzione `shark` disegna 67.

## Rigenerare i video

Su Debian o Ubuntu esegui questi comandi dalla radice del repository.

```sh
sudo apt install python3 python3-cairo python3-numpy ffmpeg fonts-dejavu-core
PYTHON=/usr/bin/python3 sh trailer/render.sh
```

Lo script scrive le nuove versioni in `trailer/build/shared/` e i materiali intermedi in `trailer/build/scratch/`. Ogni esecuzione sostituisce le copie in `build/` e conserva gli originali pubblicati.
