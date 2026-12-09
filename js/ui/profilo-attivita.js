/* profilo-attivita.js
 * Cosa fa: "🕸️ Attività per tag" nella 👤 scheda dell'alunno: grafico a ragnatela con un asse per ogni
 *          tag delle attività (💪 Forza, ⚡ Velocità, 🫀 Resistenza, 🤸 Coordinazione, ⚽ Sport) e la media
 *          dei voti dell'alunno nelle attività con quel tag (un'attività con più tag conta in ognuno).
 *          Sotto, per ogni tag la media e le attività che la formano. Grafico separato da quello dei test.
 * Dipende da: App.U, App.Config (tagAttivita, voti), App.Attivita, App.Voti, App.UI.ProfiloAlunno (ragnatela)
 * Usato da: ui/scheda-alunno.js
 */
(function (App) {
  'use strict';

  App.UI = App.UI || {};
  var el = function () { return App.U.el.apply(null, arguments); };

  // Per ogni tag: { tag, voti: [{ att, voto }], media|null }
  function perTag(classe, a) {
    var l = App.Attivita.tutte(classe);
    return App.Config.tagAttivita.map(function (t) {
      var voti = [];
      l.forEach(function (att) {
        var v = (att.voti || {})[a.id];
        if ((att.tag || []).indexOf(t.id) >= 0 && v && v.voto !== null && v.voto !== undefined) voti.push({ att: att, voto: v.voto });
      });
      var media = voti.length ? Math.round(voti.reduce(function (s, x) { return s + x.voto; }, 0) / voti.length * 100) / 100 : null;
      return { tag: t, voti: voti, media: media };
    });
  }

  App.UI.ProfiloAttivita = {
    perTag: perTag,

    disegna: function (classe, a) {
      var dati = perTag(classe, a);
      if (!dati.some(function (x) { return x.media !== null; })) {
        return el('p', { class: 'piccolo', text: 'Nessuna attività valutata con un tag per ' + a.nome +
          '. Il grafico mette su ogni asse la media dei voti delle attività con quel tag: scegli i tag nella finestra dell\'attività (⛹️ Attività).' });
      }
      var assi = dati.map(function (x) { return { nome: x.tag.icona + ' ' + x.tag.nome, testo: x.media !== null ? App.Voti.testo(x.media) : '–' }; });
      var serie = [{ valori: dati.map(function (x) { return x.media; }), classe: 'serie-ora' }];
      return el('div', { class: 'profilo-alunno profilo-attivita' },
        el('figure', { class: 'grafico-ragnatela' },
          App.UI.ProfiloAlunno.ragnatela(assi, serie, 'Attività di ' + a.nome + ' per tag'),
          el('figcaption', { class: 'legenda-ragnatela' },
            el('span', {}, el('i', { class: 'seg serie-ora' }), ' media voti attività'),
            el('span', {}, el('i', { class: 'seg sufficienza' }), ' sufficienza (' + App.Config.voti.sufficienza + ')'))),
        el('ul', { class: 'profilo-voti' }, dati.map(function (x) {
          return el('li', {}, el('b', { text: x.tag.icona + ' ' + x.tag.nome + ': ' + (x.media !== null ? App.Voti.testo(x.media) : '–') }),
            el('span', { class: 'piccolo', text: x.voti.length ? ' · ' + x.voti.map(function (v) { return v.att.titolo + ' ' + App.Voti.testo(v.voto); }).join(' · ')
              : ' · nessuna attività valutata' }));
        })),
        el('p', { class: 'piccolo', text: 'Ogni punto è la media dei voti delle attività con quel tag (tutto l\'anno); un\'attività con più tag conta in ognuno. Le attività senza tag non entrano nel grafico. Il centro del grafico è il 2.' }));
    }
  };
})(window.App = window.App || {});
