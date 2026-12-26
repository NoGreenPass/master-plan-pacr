# Master plan

Il piano di studio come checklist del giorno, installabile sul telefono.

- **Oggi:** in alto l'anello di quello che c'è da fare, e la settimana. Con un obiettivo in slide ha una tacca per slide (per esempio 25 al giorno dal lunedì al sabato); con un calendario ha un arco per ogni cosa da spuntare, lungo quanto il tempo che chiede. Sotto, la prossima cosa da fare in grande con i suoi passi, le altre in ordine e quelle già fatte su una riga. Poi gli esami in programma con i giorni che mancano, le scadenze vicine e il prossimo passo di ogni altro esame.
- **Calendario:** un esame può avere lezioni, prove e ripassi, ognuno nel suo giorno. Quello che resta indietro passa a oggi e si vede di quando era; un ripasso a +1 o +3 giorni si conta da quando la lezione è finita davvero, e non arriva mai prima del giorno previsto. «Oggi ne faccio meno» sposta qualcosa a domani, «Anticipa» porta avanti la prossima lezione. Gli approfondimenti facoltativi stanno a parte: niente giorno, niente ripassi, non contano nell'avanzamento.
- **Esami:** avanzamento di ogni esame, con tutte le attività da spuntare: capitolo per capitolo, o giorno per giorno se c'è un calendario. Un esame si può mettere in programma solo oggi, tenere nella lista di ogni giorno (con «Togli da oggi» per saltare un giorno) o mettere in pausa. Ogni esame può avere una data (esame o consegna): si mette dalla scheda e in Oggi si vede quanti giorni mancano.
- **Andamento:** giorni di fila con l'obiettivo o con la lista finita; slide della settimana e data prevista di fine, oppure ore previste e fatte giorno per giorno.
- **Dati:** restano solo sul dispositivo (localStorage). Al primo avvio la checklist nasce dal piano già salvato dalla versione precedente, che resta intatto. Il repository contiene solo il codice dell'app, nessun dato personale.
- **dati.enc:** backup cifrato (PBKDF2-SHA256 600k, AES-GCM-256) che si apre solo con il codice, che non è nel repository.
- **aggiornamenti4.enc:** aggiornamenti della checklist, cifrati allo stesso modo (esami, attività, fatto/da fare, obiettivo). Con il codice salvato l'app li applica appena si apre, rifà la lista di oggi e dice cosa è cambiato, con «Annulla». Un pacchetto può chiedere una versione minima dell'app (`minApp`): finché l'app non è aggiornata, aspetta. `aggiornamenti.enc`, `aggiornamenti2.enc` e `aggiornamenti3.enc` restano per le versioni precedenti dell'app.
- **Offline:** dopo la prima apertura funziona anche senza connessione.

Font: Mona Sans (SIL Open Font License), testo della licenza in `LICENSES.txt`.
