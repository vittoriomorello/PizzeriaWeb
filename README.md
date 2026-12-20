# pizzeriaWeb
progetto di gruppo A-B-C

Applicazione web per la pizzeria **Pizzeria bella Napoli**: un menù composto da tre sezioni (Pizze, Dolci, Bevande).

## Compiti
Ogni sviluppatore deve aggiungere due portate nel proprio menù:
- sviluppatore A Doddis: assegnato al menù **Pizze**
- sviluppatore B Simone: assegnato al menù **Dolci**
- sviluppatore C Romeo: assegnato al menù **Bevande**

## Struttura del progetto
- `index.html`: pagina del menù (file modificato da tutti gli sviluppatori)
- `css/style.css`: stile della pagina
- `js/main.js`: gestione delle schede Pizze / Dolci / Bevande
- `img/`: immagini delle portate

## Regole di lavoro (GitHub Flow)
1. Tutto ciò che è nel branch `main` è pubblicabile (deployable).
2. Ogni sviluppatore lavora su un branch descrittivo: `menuPizza`, `menuDolci`, `menuBibite`.
3. Fai push sul tuo branch il prima possibile.
4. Quando il lavoro è pronto apri una pull request.
5. Il project manager (PM) revisiona, approva e fa il merge su `main`.

## Come aggiungere una voce
Copia il blocco `<div class="tm-list-item">` di esempio (il Caffè Espresso nelle Bevande), incollalo dentro il `<div class="tm-list">` della tua sezione e cambia nome, prezzo e descrizione.
