/* Naam Jaap history and quick mala entry.
   Uses the counts the app already stores: S.jaap.days[day][mantraKey] = chants.
   Adds to the Jaap screen: an "Add 1 mala" button and a "See full history" button.
   The history screen lists every day with jaap, newest first, with totals and the jaap streak. */
(function () {
  var css = document.createElement('style');
  css.textContent =
    '.hsum{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0}' +
    '.hsum div{background:var(--soft);border-radius:12px;padding:10px 12px}' +
    '.hsum b{display:block;font-size:1.35rem;color:var(--deep);line-height:1.2;font-variant-numeric:tabular-nums}' +
    '.hsum span{font-size:.8rem;color:var(--quiet);line-height:1.3;display:block}' +
    '.hsum em{font-style:normal;font-size:.86rem;color:var(--deep);display:block;line-height:1.3}' +
    '.hmon{font-weight:700;color:var(--brand);margin:18px 0 8px;font-size:.95rem}' +
    '.hday{display:flex;gap:12px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 14px;margin-bottom:8px}' +
    '.hday .hd{flex:none;width:64px;text-align:center;line-height:1.2}' +
    '.hday .hd b{display:block;font-size:1.35rem;color:var(--deep)}.hday .hd i{font-style:normal;font-size:.78rem;color:var(--quiet)}' +
    '.hday .hm{flex:1;min-width:0}' +
    '.hday .hm strong{display:block;font-size:1.05rem}' +
    '.hday .hm span{display:block;font-size:.86rem;color:var(--quiet);line-height:1.4}' +
    '.hday.today{border:2px solid var(--brand)}' +
    '.mdone button{border:0;background:none;color:var(--deep);font:inherit;font-weight:700;text-decoration:underline;padding:4px 8px;min-height:44px}';
  document.head.appendChild(css);

  function malaText(c) {
    var m = Math.floor(c / MALA), r = c % MALA;
    if (!m) return c + (c === 1 ? ' chant' : ' chants');
    return m + (m === 1 ? ' mala' : ' malas') + (r ? ' + ' + r + (r === 1 ? ' chant' : ' chants') : '');
  }
  // Summary tile: malas on the big line, leftover chants on a small line, then the label.
  function tile(c, label) {
    var m = Math.floor(c / MALA), r = c % MALA;
    var big = m ? m + (m === 1 ? ' mala' : ' malas') : c + (c === 1 ? ' chant' : ' chants');
    var small = m && r ? '+ ' + r + (r === 1 ? ' chant' : ' chants') : '';
    return '<div><b>' + big + '</b>' + (small ? '<em>' + small + '</em>' : '') + '<span>' + label + '</span></div>';
  }
  function mantraName(k) {
    var m = MANTRAS.find(function (x) { return x[0] === k; });
    return m ? (S.lang === 'en' ? m[1] : m[2]) : k;
  }
  function jaapDays() {
    var d = J().days;
    return Object.keys(d).map(Number).filter(function (k) { return dayTotal(k) > 0; }).sort(function (a, b) { return b - a; });
  }
  function sumRange(from, to) {
    var s = 0;
    for (var d = from; d <= to; d++) s += dayTotal(d);
    return s;
  }
  function jaapStreak() {
    var d = epochDay(), n = 0;
    if (!dayTotal(d)) d--; // today not started yet: the streak still counts up to yesterday
    while (dayTotal(d) > 0) { n++; d--; }
    return n;
  }
  function monthStart(day) {
    var dt = new Date(day * 864e5);
    return Math.floor(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth(), 1) / 864e5);
  }

  function vHistory() {
    try { N.jaapMode(false, false); } catch (e) {}
    head('Jaap history', true);
    navbar(true);
    var t0 = epochDay(), days = jaapDays();
    var all = days.reduce(function (a, d) { return a + dayTotal(d); }, 0);
    var best = days.reduce(function (b, d) { return dayTotal(d) > dayTotal(b) ? d : b; }, days[0]);
    var st = jaapStreak();
    var html =
      (S.user ? '' : '<div class="guest"><span>Guest mode. Only your last ' + KEEP + ' days are kept on this phone.</span><button onclick="signIn()">Sign in</button></div>') +
      '<section class="card"><div class="hsum">' +
      tile(dayTotal(t0), 'Today') +
      '<div><b>' + st + (st === 1 ? ' day' : ' days') + '</b><span>Jaap streak</span></div>' +
      tile(sumRange(t0 - 6, t0), 'Last 7 days') +
      tile(sumRange(monthStart(t0), t0), 'This month') +
      tile(all, S.user ? 'All time' : 'All kept days') +
      tile(best !== undefined ? dayTotal(best) : 0, 'Best day' + (best !== undefined ? ', ' + dname(best) : '')) +
      '</div></section>';
    if (!days.length) {
      html += '<p class="muted">No jaap yet. Your counts will appear here, day by day.</p>';
    } else {
      var lastMonth = '';
      days.forEach(function (d) {
        var mon = dname(d, { month: 'long', year: 'numeric' });
        if (mon !== lastMonth) { html += '<p class="hmon">' + esc(mon) + '</p>'; lastMonth = mon; }
        var o = J().days[d] || {}, c = dayTotal(d);
        var parts = Object.keys(o).filter(function (k) { return o[k] > 0; }).map(function (k) {
          return esc(mantraName(k)) + ': ' + malaText(o[k]);
        });
        html += '<div class="hday' + (d === t0 ? ' today' : '') + '"><div class="hd"><b>' + Math.floor(c / MALA) + '</b><i>' + (Math.floor(c / MALA) === 1 ? 'mala' : 'malas') + '</i></div>' +
          '<div class="hm"><strong>' + (d === t0 ? 'Today' : d === t0 - 1 ? 'Yesterday' : esc(dname(d, { weekday: 'short', day: 'numeric', month: 'short' }))) + '</strong>' +
          '<span>' + c + ' chants</span><span>' + parts.join('<br>') + '</span></div></div>';
      });
    }
    show(html);
  }
  window.openJaapHistory = function () { push(vHistory); };

  window.jaapAddMala = function () {
    if (tab !== 'jaap' || $('.veil')) return;
    var j = J(), d = epochDay();
    j.days[d] = j.days[d] || {};
    j.days[d][j.m] = (j.days[d][j.m] || 0) + MALA;
    prune(); persist();
    try { if (j.vib) N.vibrate(600); } catch (e) {}
    drawRing();
    drawWeek();
    var md = $('#md');
    if (md) md.innerHTML = '1 mala added. <button onclick="jaapRemoveMala()">Undo</button>';
  };
  window.jaapRemoveMala = function () {
    var j = J(), o = j.days[epochDay()];
    if (!o || !o[j.m]) return;
    o[j.m] = Math.max(0, o[j.m] - MALA);
    persist(); drawRing(''); drawWeek();
  };

  // Volume-key and tap counting only on the counter itself, never on the history screen.
  var baseTap = window.jaapTap;
  window.jaapTap = function () { if (!$('#ring')) return; baseTap(); };

  var baseJaap = vJaap;
  vJaap = function () {
    baseJaap();
    var undo = document.querySelector('#sw .row');
    if (undo) undo.insertAdjacentHTML('beforeend', '<button class="btn alt" onclick="jaapAddMala()">Add 1 mala</button>');
    var wk = $('#wk');
    var card = wk && wk.closest('section');
    if (card) card.insertAdjacentHTML('beforeend', '<button class="btn alt" onclick="openJaapHistory()">See full history</button>');
  };

  if (tab === 'jaap') { try { go('jaap'); } catch (e) {} }
})();
