# Master plan PACR

Pianificatore di studio installabile sul telefono: coda di attività per materia, settimana tipo con impegni ed eccezioni, calendario che riempie gli spazi liberi da adesso in avanti.

- **Installazione:** apri il sito dal telefono e aggiungilo alla schermata Home (Safari: Condividi → «Aggiungi alla schermata Home»; Chrome: ⋮ → «Installa app»).
- **Dati:** restano solo sul dispositivo. Il repository contiene solo il codice dell'app, nessun dato personale: il piano si importa da un backup (Dati → Importa da file).
- **dati.enc:** backup cifrato (PBKDF2-SHA256 600k, AES-GCM-256): si apre solo con il codice, che non è nel repository.
- **aggiornamenti2.enc:** aggiornamenti del piano, cifrati allo stesso modo: nuove attività e modifiche (attività fatte, spostate, scadenze). Con il codice salvato l'app li applica appena si apre, una volta sola, e dice cosa è cambiato con «Annulla»; materie, attività e blocchi che l'aggiornamento non nomina restano come sono. `aggiornamenti.enc` resta per la versione precedente dell'app.
- **Scadenze:** un'attività con scadenza passa avanti alle altre, prima quella più vicina; il piano segnala quando una scadenza non ci sta e quante ore mancano.
- **Offline:** dopo la prima apertura funziona anche senza connessione.

Font: Barlow e Barlow Condensed (SIL Open Font License), testo della licenza in `LICENSES.txt`.
