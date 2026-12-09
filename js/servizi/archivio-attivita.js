/* archivio-attivita.js
 * Cosa fa: 📚 Archivio delle attività (⛹️ Attività → 📚 Archivio): attività scritte una volta (titolo,
 *          descrizione, note, foto) da assegnare poi alle classi con una data (diventano attività della
 *          classe, senza voti, con le foto duplicate). Un'attività di una classe si può salvare
 *          nell'archivio per riusarla. Dalla v7.28 le attività delle classi entrano nell'archivio da sole
 *          (raccogli, all'avvio e a ogni salvataggio), tranne quelle che il docente ha tolto (archivioEsclusi).
 * Dipende da: App.U, App.Stato, App.Config (attivita), App.Attivita, App.Foto
 * Usato da: ui/pagina-attivita.js, ui/finestra-archivio-attivita.js, ui/finestra-attivita.js,
 *           ui/finestra-copia-attivita.js, dati/foto.js, dati/unisci-backup.js
 *
 * Dati: dati.archivioAttivita = [{ id, titolo, descrizione, note, foto: [id…], tag: [...], fotoDa: { idFotoClasse: idFotoArchivio } }]; dati.archivioEsclusi = [titoli tolti]
 */
(function (App) {
  'use strict';

  function lista() { var d = App.Stato.dati; d.archivioAttivita = d.archivioAttivita || []; return d.archivioAttivita; }
  function k(n) { return App.U.chiaveNome(n || ''); }

  function errore(x, escludiId) {
    var c = App.Config.attivita, t = App.U.spazi(x.titolo);
    if (!t) return 'Scrivi il titolo dell\'attività.';
    if (t.length > c.titolo) return 'Il titolo può avere al massimo ' + c.titolo + ' caratteri.';
    if (App.U.spazi(x.descrizione).length > c.descrizione || App.U.spazi(x.note).length > c.descrizione) return 'Descrizione e note: al massimo ' + c.descrizione + ' caratteri.';
    if (lista().some(function (y) { return y.id !== escludiId && k(y.titolo) === k(t); })) return 'Nell\'archivio c\'è già "' + t + '".';
    return null;
  }

  App.ArchivioAttivita = {
    errore: errore,
    tutte: function () { return lista().slice().sort(function (a, b) { return a.titolo.localeCompare(b.titolo); }); },
    trova: function (id) { return lista().filter(function (x) { return x.id === id; })[0] || null; },

    // -> { errore } | { voce }
    salva: function (x, id) {
      var e = errore(x, id);
      if (e) return { errore: e };
      var v = id ? App.ArchivioAttivita.trova(id) : { id: App.U.nuovoId() };
      v.titolo = App.U.spazi(x.titolo); v.descrizione = App.U.spazi(x.descrizione); v.note = App.U.spazi(x.note); v.foto = (x.foto || []).slice(); v.tag = (x.tag || []).slice();
      if (!id) lista().push(v);
      return { voce: v };
    },

    // Toglie dall'archivio e ricorda il titolo, così non torna dentro da solo (dati.archivioEsclusi)
    elimina: function (id) {
      var d = App.Stato.dati, v = App.ArchivioAttivita.trova(id);
      d.archivioAttivita = lista().filter(function (x) { return x.id !== id; });
      if (v) { d.archivioEsclusi = d.archivioEsclusi || []; if (d.archivioEsclusi.indexOf(k(v.titolo)) < 0) d.archivioEsclusi.push(k(v.titolo)); }
    },

    // v7.28: mette nell'archivio le attività delle classi che non ci sono ancora (stesso titolo = c'è già;
    // la più recente se in più classi); salta quelle tolte dal docente. v7.31: a quelle già presenti
    // arrivano le foto nuove (voce.fotoDa ricorda quali sono già state copiate) e i campi vuoti.
    // -> { aggiunte, aggiornate, foto: [{ da, a }] }
    raccogli: function () {
      var d = App.Stato.dati, esclusi = d.archivioEsclusi || [], tutte = [], out = { aggiunte: 0, foto: [] };
      d.classi.forEach(function (c) { (c.attivita || []).forEach(function (a) { tutte.push(a); }); });
      tutte.sort(function (a, b) { return a.data < b.data ? 1 : a.data > b.data ? -1 : 0; });
      out.aggiornate = 0;
      tutte.forEach(function (a) {
        var kk = k(a.titolo);
        if (!kk || esclusi.indexOf(kk) >= 0) return;
        var v = lista().filter(function (x) { return k(x.titolo) === kk; })[0];
        if (!v) {
          var r = App.ArchivioAttivita.daAttivita(a);
          if (!r.errore) { out.aggiunte++; out.foto = out.foto.concat(r.foto); }
          return;
        }
        // v7.31: l'attività c'è già: le arrivano le foto nuove della classe e i campi che le mancano
        if (!v.fotoDa) {                                    // voci di prima: le foto erano copiate in ordine dalla più recente
          v.fotoDa = {};
          (a.foto || []).forEach(function (id, i) { if (v.foto && v.foto[i]) v.fotoDa[App.Foto.radice(id)] = v.foto[i]; });
        }
        var cambiata = false;
        v.foto = v.foto || [];
        var giaQui = v.foto.map(function (x) { return App.Foto.radice(x); });
        (a.foto || []).forEach(function (id) {
          var r = App.Foto.radice(id);                      // copie della stessa foto = una sola foto
          if (v.fotoDa[r] || giaQui.indexOf(r) >= 0 || v.foto.length >= App.Config.foto.max) return;
          var nuovo = App.U.nuovoId();
          v.foto.push(nuovo); v.fotoDa[r] = nuovo; App.Foto.origine(nuovo, id); giaQui.push(r);
          out.foto.push({ da: id, a: nuovo }); cambiata = true;
        });
        if (!v.descrizione && a.descrizione) { v.descrizione = a.descrizione; cambiata = true; }
        if (!v.note && a.note) { v.note = a.note; cambiata = true; }
        if (!(v.tag || []).length && (a.tag || []).length) { v.tag = a.tag.slice(); cambiata = true; }
        if (cambiata) out.aggiornate++;
      });
      return out;
    },

    // Duplica le foto (dopo daAttivita o raccogli), poi toglie dall'archivio le foto identiche
    copiaFoto: function (foto) {
      return Promise.all((foto || []).map(function (f) { return App.Foto.leggi(f.da).then(function (u) { if (u) return App.Foto.salva(f.a, u); }); }))
        .then(function () { return App.ArchivioAttivita.togliDoppioni(); }).catch(function () {});
    },

    // v7.31: in ogni voce dell'archivio tiene una sola foto per immagine (copie identiche = doppioni,
    // es. attività copiate in più classi prima della v7.31). -> Promise<foto tolte>
    togliDoppioni: function () {
      var tolte = 0;
      return Promise.all(lista().filter(function (v) { return (v.foto || []).length > 1; }).map(function (v) {
        return App.Foto.leggiMolte(v.foto).then(function (m) {
          var visti = {}, via = [];
          v.foto.forEach(function (id) { var u = m[id]; if (!u) return; if (visti[u]) via.push(id); else visti[u] = true; });
          if (!via.length) return;
          v.foto = v.foto.filter(function (id) { return via.indexOf(id) < 0; });
          via.forEach(function (id) { App.Foto.elimina(id).catch(function () {}); });
          tolte += via.length;
        });
      })).then(function () { if (tolte) App.Stato.salva(); return tolte; });
    },

    // Classi in cui è stata assegnata (stesso titolo)
    usataIn: function (v) {
      return App.Stato.dati.classi.filter(function (c) { return (c.attivita || []).some(function (a) { return k(a.titolo) === k(v.titolo); }); })
        .map(function (c) { return c.nome; });
    },

    // Da un'attività di una classe: copia nell'archivio (foto con id nuovi). -> { errore } | { voce, foto: [{ da, a }] }
    daAttivita: function (att) {
      var foto = (att.foto || []).map(function (id) { return { da: id, a: App.U.nuovoId() }; });
      var r = App.ArchivioAttivita.salva({ titolo: att.titolo, descrizione: att.descrizione, note: att.note, tag: att.tag, foto: foto.map(function (f) { return f.a; }) });
      if (r.errore) return r;
      r.voce.fotoDa = {};                                   // foto della classe (radice) -> sua copia nell'archivio
      foto.forEach(function (f) { App.Foto.origine(f.a, f.da); r.voce.fotoDa[App.Foto.radice(f.da)] = f.a; });
      return { voce: r.voce, foto: foto };
    }
  };
})(window.App = window.App || {});
