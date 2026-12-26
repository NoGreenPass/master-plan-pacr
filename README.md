# Master plan

Il piano di studio come checklist del giorno, installabile sul telefono.

- **Oggi:** in alto l'anello dell'obiettivo fisso, con una tacca per slide (per esempio 25 slide di un esame dal lunedì al sabato), e la settimana. Sotto, la prossima sezione da fare in grande, le altre in ordine e quelle già fatte su una riga; ogni sezione ha i suoi passi (Lettura, Schema). Poi gli esami in programma con i giorni che mancano, le scadenze vicine e il prossimo passo di ogni altro esame.
- **Esami:** avanzamento di ogni esame, capitolo per capitolo, con tutte le attività da spuntare. Una sezione può avere più intervalli di slide («pp 4-17, 19-21»). Gli approfondimenti facoltativi stanno in fondo alla scheda e non contano nelle slide, nell'avanzamento e nella lista di oggi. Un esame si può mettere in programma solo oggi, tenere nella lista di ogni giorno (con «Togli da oggi» per saltare un giorno) o mettere in pausa. Ogni esame può avere una data (esame o consegna): si mette dalla scheda e in Oggi si vede quanti giorni mancano.
- **Piano:** quanto manca per ogni esame: un numero grande (blocchi di argomenti, o punti per un progetto), una tacca per ognuno divise per capitolo, la percentuale. Sotto, come dividerlo fino alla data: quanti al giorno, quando si finisce, e giorno per giorno cosa fare. Il ritmo si cambia con − e +; quello consigliato lascia libero l'ultimo giorno e rispetta i giorni di studio dell'obiettivo.
- **Andamento:** giorni di fila con l'obiettivo, slide della settimana, grafico delle ultime due settimane e data prevista di fine.
- **Dati:** restano solo sul dispositivo (localStorage). Al primo avvio la checklist nasce dal piano già salvato dalla versione precedente, che resta intatto. Il repository contiene solo il codice dell'app, nessun dato personale.
- **dati.enc:** backup cifrato (PBKDF2-SHA256 600k, AES-GCM-256) che si apre solo con il codice, che non è nel repository.
- **aggiornamenti4.enc:** aggiornamenti della checklist, cifrati allo stesso modo (esami, attività, fatto/da fare, obiettivo). Con il codice salvato l'app li applica appena si apre, rifà la lista di oggi e dice cosa è cambiato, con «Annulla». Un pacchetto può chiedere una versione minima dell'app (`minApp`): finché l'app non è aggiornata, aspetta. `aggiornamenti.enc`, `aggiornamenti2.enc` e `aggiornamenti3.enc` restano per le versioni precedenti dell'app.
- **Offline:** dopo la prima apertura funziona anche senza connessione.

Font: Mona Sans (SIL Open Font License), testo della licenza in `LICENSES.txt`.
