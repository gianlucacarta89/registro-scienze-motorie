/* config.js — Registro Scienze Motorie
 * Cosa fa: impostazioni e REGOLE dell'app (nome, archivio, mesi, simboli, testi).
 *          È l'unica parte da cambiare per creare un'app "sorella".
 * Dipende da: nulla (è il primo file caricato).
 * Usato da: tutti i moduli.
 */
(function (App) {
  'use strict';

  App.Config = {
    nome: 'Registro S.Mot',          // nome mostrato (l'archivio dei dati qui sotto NON va cambiato)
    versione: '7.36',

    // Menu principale: una pagina per voce (ui/pagina.js). "corto" = etichetta sul telefono
    menu: [
      { id: 'home', icona: '🏠', nome: 'Home', corto: 'Home' },
      { id: 'classi', icona: '🏫', nome: 'Classi', corto: 'Classi' },
      { id: 'test', icona: '📚', nome: 'Test', corto: 'Test' },
      { id: 'sessioni', icona: '⏱️', nome: 'Sessioni', corto: 'Sessioni' },
      { id: 'attivita', icona: '⛹️', nome: 'Attività', corto: 'Attività' },
      { id: 'giust', icona: '📋', nome: 'Giustificazioni', corto: 'Giustif.' },
      { id: 'riepilogo', icona: '📄', nome: 'Riepilogo', corto: 'Riepilogo' },
      { id: 'backup', icona: '💾', nome: 'Backup', corto: 'Backup' }
    ],

    // Nome dell'archivio nel browser: DEVE essere diverso per ogni app.
    archivio: {
      db: 'registro-scienze-motorie',
      store: 'dati',
      chiave: 'stato',
      chiaveRiserva: 'registro-scienze-motorie__stato',
      soloRiserva: false          // true = usa solo localStorage (per le prove)
    },

    // Backup
    backup: {
      id: 'registro-scienze-motorie',   // riconosce i backup di questa app
      nomeFile: 'registro-sm_backup'
    },

    // Anno scolastico: da settembre a giugno
    meseInizio: 9,
    mesi: [
      { num: 9, nome: 'Settembre', breve: 'Set' },
      { num: 10, nome: 'Ottobre', breve: 'Ott' },
      { num: 11, nome: 'Novembre', breve: 'Nov' },
      { num: 12, nome: 'Dicembre', breve: 'Dic' },
      { num: 1, nome: 'Gennaio', breve: 'Gen' },
      { num: 2, nome: 'Febbraio', breve: 'Feb' },
      { num: 3, nome: 'Marzo', breve: 'Mar' },
      { num: 4, nome: 'Aprile', breve: 'Apr' },
      { num: 5, nome: 'Maggio', breve: 'Mag' },
      { num: 6, nome: 'Giugno', breve: 'Giu' }
    ],

    // Modulo Test
    prove: [
      { id: 1, nome: '1ª prova' },
      { id: 2, nome: '2ª prova' },
      { id: 3, nome: '3ª prova' }
    ],
    tipiTest: {
      numero: { nome: 'Numero (cm, m, ripetizioni, kg…)', esempio: 'es. 145 oppure 3,5', migliore: 'alto' },
      tempo: { nome: 'Tempo', esempio: 'es. 12,8 (secondi) oppure 3:45 (minuti:secondi)', migliore: 'basso' }
    },

    // Tipologie dei test (menu a tendina); con "Altro…" se ne scrive una a mano.
    // L'ordine conta: le colonne dei test si mettono da sole in quest'ordine
    // (le tipologie scritte a mano e i test senza tipologia vanno in fondo).
    tipologie: ['Forza arti superiori', 'Forza arti inferiori', 'Velocità', 'Resistenza', 'Core',
      'Flessibilità', 'Equilibrio', 'Coordinazione', 'Abilità miste'],

    // Grafico a ragnatela dell'alunno: ogni capacità raccoglie i voti dei test di queste tipologie
    capacita: [
      { id: 'forza', nome: 'Forza', tipologie: ['Forza arti superiori', 'Forza arti inferiori', 'Core'] },
      { id: 'velocita', nome: 'Velocità', tipologie: ['Velocità'] },
      { id: 'resistenza', nome: 'Resistenza', tipologie: ['Resistenza'] },
      { id: 'coordinazione', nome: 'Coordinazione', tipologie: ['Coordinazione', 'Equilibrio', 'Abilità miste'] },
      { id: 'flessibilita', nome: 'Flessibilità', tipologie: ['Flessibilità'] }
    ],

    // Parametri modificabili dei test del libro (servizi/parametri-test.js): si cambia la distanza o il peso,
    // anche diverso per alunni e alunne, e le soglie dei voti si ricalcolano da quelle del libro con un modello:
    //   sprint: tempo × (1 + k × (d − base) / base)      (k = 0,8: dopo la partenza si corre più veloci)
    //   lancio: distanza × (peso base / peso)^e          (e = 0,5)
    //   corsa:  tempo × (d / base)^e                     (e = 1,06, formula di Riegel)
    parametri: [
      { libro: 'Sprint', nome: 'Distanza', unita: 'm', base: 30, valori: [30, 40, 50, 60, 80, 100], modello: 'sprint', k: 0.8,
        titolo: 'Sprint', strumento: '{v} m' },
      { libro: 'Lancio avanti palla medica 3 kg', nome: 'Peso della palla', unita: 'kg', base: 3, valori: [1, 2, 3, 4, 5], modello: 'lancio', e: 0.5,
        titolo: 'Lancio avanti palla medica {v} kg', strumento: 'Palla medica {v} kg' },
      { libro: 'Getto palla medica 2 kg da seduti', nome: 'Peso della palla', unita: 'kg', base: 2, valori: [1, 2, 3, 4, 5], modello: 'lancio', e: 0.5,
        titolo: 'Getto palla medica {v} kg da seduti', strumento: 'Palla medica {v} kg' },
      { libro: 'Corsa di 1 km', nome: 'Distanza', unita: 'm', base: 1000, valori: [800, 1000, 1200, 1500, 2000, 3000], modello: 'corsa', e: 1.06,
        titolo: 'Corsa di {v} m', strumento: '{v} m' }
    ],

    // Fasce d'età delle tabelle dei voti del libro: la classe sceglie dal numero nel nome (1G -> 1° biennio)
    fasce: [
      { id: 'b1', nome: '1° biennio (1ª-2ª)', anni: [1, 2] },
      { id: 'b2', nome: '2° biennio (3ª-4ª)', anni: [3, 4] },
      { id: 'q', nome: 'Quinto anno (5ª)', anni: [5] }
    ],

    // Scheda del test (servizi/scheda-test.js): campi descrittivi, tutti facoltativi
    schedaTest: [
      { id: 'descrizione', nome: 'A che cosa serve', righe: 2 },
      { id: 'materiale', nome: 'Materiale', righe: 2 },
      { id: 'esecuzione', nome: 'Come si fa', righe: 3 },
      { id: 'misura', nome: 'Come si misura (e regole)', righe: 3 },
      { id: 'differenze', nome: 'Differenze tra alunni e alunne', righe: 2 }
    ],

    // Come si scrive un tempo: per la velocità secondi e decimi, per la resistenza minuti:secondi
    formatiTempo: {
      sec: { nome: 'Secondi e decimi (es. 12,8)', esempio: 'es. 12,8 (secondi e decimi, con la virgola)' },
      min: { nome: 'Minuti e secondi (es. 3:45)', esempio: 'es. 3:45 — dal telefono puoi scrivere anche 3,45 o 3.45' }
    },

    // Voti automatici dei test (tabelle del libro di testo)
    voti: { min: 4, max: 10, passo: 0.5, sufficienza: 6, righeIniziali: [10, 9, 8, 7, 6, 5, 4],
      // v7.17: tra due soglie il voto è in proporzione, arrotondato PER DIFETTO a "passo" (v7.18)
      // (false = solo i voti della tabella)
      proporzione: { attiva: true, passo: 0.5 } },
    sessi: { M: { icona: '♂', nome: 'Alunno' }, F: { icona: '♀', nome: 'Alunna' } },
    // 🏆 Segnapunti (dalla Home): nomi iniziali, quante azioni si possono annullare, lunghezza dei nomi
    segnapunti: { nomi: ['Squadra A', 'Squadra B'], annulla: 100, lunghezzaNome: 24 },
    // ⛹️ Tag delle attività (v7.29): si scelgono nella finestra dell'attività e filtrano gli elenchi
    tagAttivita: [
      { id: 'forza', icona: '💪', nome: 'Forza' }, { id: 'velocita', icona: '⚡', nome: 'Velocità' },
      { id: 'resistenza', icona: '🫀', nome: 'Resistenza' }, { id: 'coordinazione', icona: '🤸', nome: 'Coordinazione' },
      { id: 'sport', icona: '⚽', nome: 'Sport' }
    ],
    // ⛹️ Attività valutate: voti da votoMin a votoMax, interi o con mezzo punto (passo); lunghezze massime
    attivita: { votoMin: 1, votoMax: 10, passo: 0.5, titolo: 60, descrizione: 800 },
    // 📷 Foto delle attività: archivio a parte, lato lungo massimo in pixel, qualità JPEG, quante per attività
    foto: { db: 'registro-scienze-motorie-foto', lato: 1280, qualita: 0.72, max: 6 },
    // 🗒️ Osservazioni quotidiane per alunno (👍/👎 + nota): solo promemoria per il voto
    osservazioni: { tipi: [{ id: 'pos', icona: '👍', nome: 'Positiva' }, { id: 'neg', icona: '👎', nome: 'Negativa' }], testo: 200 },
    // Quadrimestri: mese-giorno di inizio e fine (da settembre a gennaio il 1°); per i conteggi delle osservazioni
    quadrimestri: [{ id: 1, nome: '1° quadrimestre', da: '09-01', a: '01-31' }, { id: 2, nome: '2° quadrimestre', da: '02-01', a: '08-31' }],
    // Spunte per alunno (scheda dell'alunno, ✏️ Correggi): solo promemoria, nessun calcolo sui voti
    partecipazioni: [
      { id: 'torneo', icona: '🏐', nome: 'Partecipa al torneo scolastico' },
      { id: 'giochi', icona: '🏅', nome: 'Partecipa ai giochi della gioventù' }
    ],
    // ♂/♀ proposti dal nome quando si caricano gli alunni (servizi/nomi-sesso.js)
    // v7.20: ♂/♀ solo dal nome di battesimo conosciuto (elenchi in servizi/nomi-sesso.js), mai dal cognome
    sessoDaiNomi: {
      particelle: ['de', 'di', 'del', 'della', 'dello', 'dei', 'degli', 'da', 'dal', 'dalla', 'lo', 'la', 'li', 'le', 'el', 'al', 'van', 'von', 'mc', 'mac'],
    },

    // Modulo Giustificazioni: legenda dei simboli
    simboli: [
      // sigla = lettera usata nei PDF (i font dei PDF non hanno le emoji)
      // certificato = si può spuntare "con certificato medico"
      { id: 'salute', icona: '🤒', sigla: 'S', nome: 'Problemi di salute', certificato: true },
      { id: 'infortunio', icona: '🩹', sigla: 'I', nome: 'Infortunio', certificato: true },
      { id: 'ciclo', icona: '🌸', sigla: 'C', nome: 'Ciclo mestruale', certificato: true },
      { id: 'attrezzatura', icona: '👟', sigla: 'A', nome: 'Mancata attrezzatura' },
      // notaObbligatoria = il motivo si scrive nella nota
      { id: 'generica', icona: '📝', sigla: 'G', nome: 'Giustificazione generica', notaObbligatoria: true },
      { id: 'assenza', icona: '🚫', sigla: 'AS', nome: 'Assenza' },
      // v7.36: presente a scuola ma fuori dalla lezione (es. altra attività, uscita didattica)
      { id: 'fuori', icona: '🚪', sigla: 'F', nome: 'Presente fuori classe' }
    ],
    // Spunta "con certificato medico" (nei PDF: sigla + "M", es. "5 SM")
    certificato: { icona: '📄', sigla: 'M', nome: 'Con certificato medico' },

    // PDF da consegnare a colleghi e famiglie
    pdf: {
      docente: '',      // vuoto: ogni docente scrive il suo nome una volta in 📄 Riepilogo (l'app si condivide)
      librerie: ['lib/jspdf-2.5.1.umd.min.js', 'lib/jspdf-autotable-3.8.2.min.js']
    },

    limiti: {
      nomeClasse: 20,
      nomeAlunno: 60,
      nomeTest: 40,
      tipologia: 60,
      noteTest: 200,
      schedaTest: 800,
      strumento: 60,
      unita: 12,
      nota: 120,
      valoreMax: 100000
    },

    // Prime parole che indicano una riga di intestazione nei file con i nomi
    paroleIntestazione: ['cognome', 'nome', 'nominativo', 'alunno', 'alunna', 'alunni', 'studente',
      'studentessa', 'studenti', 'elenco', 'classe', 'n.', 'n°', 'nr', 'nr.', 'num.', 'istituto', 'scuola',
      'liceo', 'registro', 'anno', 'a.s.', 'pagina', 'pag.', 'totale', 'docente', 'data', 'sezione', 'plesso',
      'il', 'la', 'firma', 'dirigente', 'coordinatore', 'timbro', 'stampato', 'generato', 'luogo', 'indirizzo'],

    // File accettati per caricare i nomi
    fileNomi: '.xlsx,.docx,.pdf,.csv,.txt',

    // 📥 Importa test in un proprio libro (servizi/importa-test.js, dati/ocr.js, ui/finestra-importa-test.js)
    importaTest: {
      file: '.xlsx,.docx,.pdf,.csv,.txt,.json,image/*',
      // Livelli scritti nei libri -> voto (si prova in quest'ordine: prima le frasi più lunghe).
      // Il 4 (scarso) non diventa una soglia: vale da solo per tutto ciò che sta oltre l'ultima.
      livelli: [
        ['^gravemente insuff', 4], ['^molto scars', 4], ['^non suff', 5], ['^insuff', 5],
        ['^eccellen', 10], ['^ottim', 10], ['^distint', 9], ['^buon', 8], ['^discret', 7],
        ['^suff', 6], ['^medi[oa]$', 6], ['^mediocr', 5], ['^debol', 5], ['^scars', 4]
      ],
      // Lettura delle foto (OCR) sul dispositivo: la libreria si scarica da internet la prima volta
      ocr: { script: 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js', lingua: 'ita', lato: 2400 }
    },

    testi: {
      regoleTest: [
        'Ogni test ha fino a tre prove (per esempio inizio, metà e fine anno). Scegli la prova sopra la tabella; la 3ª è facoltativa.',
        'Numeri: si accettano solo cifre, con la virgola per i decimali (es. 3,5).',
        'Tempi: minuti e secondi con i due punti (es. 3:45) oppure solo secondi (es. 12,8).',
        'Una casella vuota resta vuota: non conta come zero.',
        'Voto automatico: con la tabella dei voti (📏, separata per alunni e alunne) sotto ogni risultato compare il voto. Serve indicare ♂/♀ di ogni alunno (🏫 Classi, tocca il nome). Un risultato peggiore dell\'ultima riga della tabella prende il voto più basso.',
        'La colonna Media voti fa la media dei voti dei test della prova scelta (i test senza voto non contano).',
        'In "Confronto" vedi le prove in fila e la differenza dalla 1ª all\'ultima prova svolta; il verde indica un miglioramento, il rosso un peggioramento, secondo la regola del test (↑ meglio più alto, ↓ meglio più basso).',
        'Ogni valore si salva da solo mentre scrivi. Un valore non valido resta in rosso e non viene salvato.'
      ],
      regoleGiust: [
        'Tocca una casella per aggiungere, modificare o cancellare le giustificazioni di quel mese.',
        'La data deve appartenere al mese della colonna. Non si possono avere due giustificazioni nello stesso giorno.',
        'Il totale conta le giustificazioni dell\'anno scolastico mostrato.'
      ],
      // Passaggio dei dati tra dispositivi con una cartella di Google Drive
      backupPassi: [
        'Finito di lavorare: tocca "⬇️ Esporta backup" e salva il file nella cartella "Registro SM" del tuo Google Drive.',
        'Prima di lavorare su un altro dispositivo: tocca "⬆️ Importa backup", scegli Google Drive, apri il file più recente (il nome contiene data e ora) e tocca "➕ Unisci": si aggiunge ciò che manca e non si perde nulla.'
      ],
      backupDispositivi: [
        'iPhone / iPad: al salvataggio scegli "Salva su File" → Google Drive. Per importare: Sfoglia → Google Drive.',
        'Android: il file finisce in Download; aprilo dalla notifica → Condividi → Drive. Per importare: nel selettore tocca ☰ → Drive.',
        'Computer: con "Google Drive per desktop" salva direttamente nella cartella di Drive; altrimenti trascina il file su drive.google.com.'
      ],
      backupNota: 'I dati restano sul dispositivo e l\'app funziona anche senza connessione. Serve internet solo nel momento in cui il file passa da Google Drive. Con "➕ Unisci" non si cancella nulla; "⬆️ Sostituisci tutto" invece cancella i dati del dispositivo. Tieni l\'app aperta in una sola finestra per volta.',
      notaPrivacy: 'Per rispetto della privacy degli alunni usa il simbolo e, se serve, una nota generica: evita diagnosi o dettagli sanitari.'
    }
  };
})(window.App = window.App || {});
