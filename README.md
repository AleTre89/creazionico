# Sito creazioni all'uncinetto

Sito statico (HTML + CSS + JavaScript, nessun framework) pensato per GitHub Pages.

## Struttura

```
sito-uncinetto/
├── index.html   → contenuti della pagina
├── style.css    → colori, font, impaginazione
├── script.js    → menu mobile, filtri galleria, animazioni
└── img/         → foto dei lavori + gomitoli.svg (illustrazione della home)
```

## Pubblicare su GitHub Pages

1. Crea un account su github.com (se non c'è già).
2. Crea un nuovo repository pubblico.
   - Se lo chiami `nomeutente.github.io` il sito sarà su `https://nomeutente.github.io`
   - Con un altro nome (es. `uncinetto`) sarà su `https://nomeutente.github.io/uncinetto`
3. Carica i file: **Add file → Upload files**, trascina tutto il contenuto della cartella, poi **Commit changes**.
4. Vai su **Settings → Pages**, alla voce *Source* scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`, **Save**.
5. Dopo un paio di minuti il sito è online all'indirizzo mostrato in quella pagina.

## Aggiungere o cambiare una foto

1. Metti la foto nella cartella `img/` (es. `img/coniglietto.jpg`). Meglio foto leggere, sotto i 500 KB.
2. In `index.html` il blocco della foto è fatto così:
   ```html
   <div class="lavoro__immagine">
     <img src="img/coniglietto.jpg" alt="Coniglietto amigurumi celeste" loading="lazy">
   </div>
   ```

## Aggiungere un nuovo lavoro

Copia un blocco `<article class="lavoro" ...> ... </article>`, incollalo sotto gli altri
e cambia foto, titolo, descrizione e `data-categoria`.

## Aggiungere una categoria

1. Aggiungi un bottone nei filtri: `<button class="filtro" data-filtro="gioielli">Gioielli</button>`
2. Usa lo stesso valore nei lavori: `<article class="lavoro" data-categoria="gioielli">`

Categorie attuali: `borse`, `natale`.

## Cambiare i colori

Tutti i colori sono in cima a `style.css`, dentro `:root`. Cambi un valore lì e cambia ovunque.

## Da personalizzare

- `Nome del Brand` (titolo, logo, footer)
- `[Nome]` e il testo nella sezione *Chi sono*
- La foto nella sezione *Chi sono* (ancora segnaposto)
- I link `#` dei social e l'indirizzo email nella sezione *Contatti*
