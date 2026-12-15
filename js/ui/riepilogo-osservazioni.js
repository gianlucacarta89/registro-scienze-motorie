/* riepilogo-osservazioni.js
 * Cosa fa: finestra "📋 Riepilogo osservazioni" di una classe: tutte le 👍/👎 raggruppate per giorno
 *          (più recenti prima), con alunno e nota; per ogni giorno il conto 👍/👎. Filtri: periodo
 *          (anno scolastico, 1° o 2° quadrimestre) e tipo (tutte, solo 👍, solo 👎). Solo lettura:
 *          si aggiungono da "🗒️ Osservazioni" e si eliminano dalla 👤 scheda dell'alunno.
 * Dipende da: App.U, App.Config (osservazioni, sessi), App.Osservazioni, App.Calendario, App.Finestra
 * Usato da: ui/pagina-classi.js, ui/finestra-osservazioni.js
 */
(function (App) {
  'use strict';

  App.UI = App.UI || {};
  var el = function () { return App.U.el.apply(null, arguments); };
  var GIORNI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];

  function giornoSett(iso) { var p = iso.split('-'); return GIORNI[new Date(+p[0], +p[1] - 1, +p[2]).getDay()]; }

  // Osservazioni della classe nel periodo per (o tutte), del tipo (o tutti) -> [{ data, voci: [{ alunno, o }] }]
  function perGiorno(classe, per, tipo) {
    var giorni = {};
    classe.alunni.forEach(function (a) {
      App.Osservazioni.di(classe, a.id).forEach(function (o) {
        if (per && (o.data < per.primo || o.data > per.ultimo)) return;
        if (tipo && o.tipo !== tipo) return;
        (giorni[o.data] = giorni[o.data] || []).push({ alunno: a, o: o });
      });
    });
    return Object.keys(giorni).sort().reverse().map(function (d) {
      var voci = giorni[d].sort(function (x, y) { return x.o.tipo === y.o.tipo ? 0 : x.o.tipo === 'pos' ? -1 : 1; });
      return { data: d, voci: voci };
    });
  }

  App.UI.RiepilogoOsservazioni = {
    perGiorno: perGiorno,

    apri: function (classe) {
      var cfg = App.Config.osservazioni, quad = App.Osservazioni.quadrimestri(App.Calendario.annoAttivo());
      var periodi = [{ id: 'anno', nome: 'Anno', per: { primo: quad[0].primo, ultimo: quad[quad.length - 1].ultimo } }]
        .concat(quad.map(function (q) { return { id: q.id, nome: q.nome, per: q }; }));
      var tipi = [{ id: '', nome: 'Tutte' }].concat(cfg.tipi.map(function (t) { return { id: t.id, nome: t.icona + ' ' + t.nome }; }));
      var periodo = periodi[0], tipo = '';
      var filtri = el('div', { class: 'oss-filtri' }), zona = el('div', { class: 'oss-riepilogo' });

      function segmenti(etichetta, voci, scelto, sceglie) {
        return el('div', { class: 'segmenti', role: 'radiogroup', 'aria-label': etichetta }, voci.map(function (v) {
          var on = v === scelto;
          return el('button', { type: 'button', class: 'segmento' + (on ? ' attivo' : ''), 'aria-pressed': on ? 'true' : 'false', text: v.nome,
            onclick: function () { sceglie(v); disegna(); } });
        }));
      }

      function disegna() {
        App.U.svuota(filtri); App.U.svuota(zona);
        filtri.appendChild(segmenti('Periodo', periodi, periodo, function (v) { periodo = v; }));
        filtri.appendChild(segmenti('Tipo', tipi, tipi.filter(function (t) { return t.id === tipo; })[0], function (v) { tipo = v.id; }));
        var giorni = perGiorno(classe, periodo.per, tipo);
        var tot = { pos: 0, neg: 0 };
        giorni.forEach(function (g) { g.voci.forEach(function (v) { tot[v.o.tipo]++; }); });
        if (!giorni.length) {
          zona.appendChild(el('p', { class: 'piccolo', text: 'Nessuna osservazione in questo periodo. Si aggiungono da 🏫 Classi → "🗒️ Osservazioni".' }));
          return;
        }
        zona.appendChild(el('p', { class: 'oss-totale', text: giorni.length + (giorni.length === 1 ? ' giorno' : ' giorni') + ' · 👍 ' + tot.pos + ' · 👎 ' + tot.neg }));
        giorni.forEach(function (g) {
          var c = { pos: 0, neg: 0 };
          g.voci.forEach(function (v) { c[v.o.tipo]++; });
          zona.appendChild(el('section', { class: 'oss-giorno' },
            el('h4', {}, giornoSett(g.data) + ' ' + App.U.dataIT(g.data), el('span', { class: 'piccolo', text: '  👍 ' + c.pos + '  👎 ' + c.neg })),
            el('ul', { class: 'lista oss-lista' }, g.voci.map(function (v) {
              var t = App.Osservazioni.tipo(v.o.tipo);
              return el('li', { class: 'oss-riga oss-riga-riep oss-' + v.o.tipo },
                el('span', { class: 'oss-data', text: t.icona }),
                el('span', { class: 'oss-testo' }, el('b', { text: v.alunno.nome }), v.o.testo ? ' — ' + v.o.testo : el('span', { class: 'piccolo', text: ' (senza nota)' })));
            }))));
        });
      }
      disegna();

      App.Finestra.apri({
        titolo: 'Riepilogo osservazioni – ' + classe.nome, icona: '📋', larga: true,
        corpo: el('div', {}, filtri, zona),
        pulsanti: [{ testo: 'Chiudi', tipo: 'neutro' }]
      });
    }
  };
})(window.App = window.App || {});
