/* cerca-alunno.js
 * Cosa fa: campo "🔎 Cerca un alunno" (🏠 Home e 🏫 Classi): cerca per nome o cognome, anche solo una
 *          parte e senza badare ad accenti e maiuscole, in TUTTE le classi; mostra nome, ♂/♀ e classe e,
 *          toccando un risultato, apre la 👤 scheda dell'alunno (e rende attiva la sua classe).
 * Dipende da: App.U, App.Stato, App.Config (sessi), App.UI.SchedaAlunno, App.UI.disegnaContenuto
 * Usato da: ui/pagina-home.js, ui/pagina-classi.js
 */
(function (App) {
  'use strict';

  App.UI = App.UI || {};
  var el = function () { return App.U.el.apply(null, arguments); };
  var MAX = 12;

  // -> [{ classe, alunno }] che contengono tutte le parole cercate
  function cerca(testo) {
    var parole = App.U.chiaveNome(testo).split(' ').filter(Boolean), out = [];
    if (!parole.length) return out;
    App.Stato.dati.classi.forEach(function (c) {
      c.alunni.forEach(function (a) {
        var k = App.U.chiaveNome(a.nome);
        if (parole.every(function (p) { return k.indexOf(p) >= 0; })) out.push({ classe: c, alunno: a });
      });
    });
    return out.sort(function (x, y) { return x.alunno.nome.localeCompare(y.alunno.nome) || x.classe.nome.localeCompare(y.classe.nome); });
  }

  App.UI.cercaAlunno = function () {
    var campo = el('input', { type: 'search', class: 'cerca-alunno-campo', placeholder: '🔎 Cerca un alunno (nome o cognome)', 'aria-label': 'Cerca un alunno', autocomplete: 'off' });
    var risultati = el('ul', { class: 'lista cerca-alunno-risultati', 'aria-live': 'polite' });
    function mostra() {
      App.U.svuota(risultati);
      if (!App.U.spazi(campo.value)) return;
      var r = cerca(campo.value);
      if (!r.length) { risultati.appendChild(el('li', { class: 'piccolo', text: 'Nessun alunno trovato.' })); return; }
      r.slice(0, MAX).forEach(function (x) {
        risultati.appendChild(el('li', {}, el('button', { type: 'button', class: 'cerca-alunno-voce', onclick: function () {
          App.Stato.dati.preferenze.classeAttiva = x.classe.id;
          App.Stato.scrivi();
          campo.value = ''; App.U.svuota(risultati);
          App.UI.disegnaContenuto();
          App.UI.SchedaAlunno.apri(x.classe, x.alunno);
        } }, el('span', { text: x.alunno.nome + (x.alunno.sesso ? ' ' + App.Config.sessi[x.alunno.sesso].icona : '') }),
          el('span', { class: 'etichetta-classe', text: x.classe.nome }))));
      });
      if (r.length > MAX) risultati.appendChild(el('li', { class: 'piccolo', text: 'Altri ' + (r.length - MAX) + ': scrivi qualche lettera in più.' }));
    }
    campo.addEventListener('input', mostra);
    return el('div', { class: 'cerca-alunno' }, campo, risultati);
  };
})(window.App = window.App || {});
