/* Google sign-in for the Gita app (proof of concept).
   Replaces the "coming soon" signIn() with real Sign in with Google through the native GAuth bridge,
   and adds an Account card to Settings. Without the bridge (e.g. in a desktop browser) nothing changes. */
(function () {
  var G = window.GAuth;
  if (!G) return;

  function e2(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function sheet(html) {
    closeSheet();
    var v = document.createElement('div');
    v.className = 'veil';
    v.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(v);
    return v;
  }
  function rerender() { try { go(tab); } catch (e) {} }

  function setupSheet(note) {
    var info = {};
    try { info = JSON.parse(G.info()); } catch (e) {}
    var v = sheet(
      '<h2>Set up Google sign-in</h2>' +
      (note ? '<p style="color:#9b1c1c">' + e2(note) + '</p>' : '') +
      '<p>This test build needs the <b>Web client ID</b> from your Google Cloud project.</p>' +
      '<p class="muted" style="font-size:.85rem;word-break:break-all">Package: <b>' + e2(info.pkg) + '</b><br>SHA-1: <b>' + e2(info.sha1) + '</b></p>' +
      '<label class="f" for="gcid">Web client ID</label>' +
      '<input id="gcid" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" ' +
      'style="width:100%;min-height:52px;font:inherit;font-size:.9rem;padding:8px 10px;border:1.5px solid var(--line);border-radius:10px" ' +
      'placeholder="1234-abc.apps.googleusercontent.com" value="' + e2(info.clientId) + '">' +
      '<p id="gerr" class="muted" style="color:#9b1c1c;margin:6px 0 0"></p>' +
      '<button class="btn" id="gsave">Save and sign in</button>' +
      '<button class="btn alt" onclick="closeSheet()">Cancel</button>');
    v.querySelector('#gsave').onclick = function () {
      var id = v.querySelector('#gcid').value.trim();
      if (!/\.apps\.googleusercontent\.com$/.test(id)) {
        v.querySelector('#gerr').textContent = 'That does not look like a client ID. It ends with .apps.googleusercontent.com';
        return;
      }
      G.setClientId(id);
      window.signIn();
    };
  }

  window.signIn = function () {
    if (!G.configured()) { setupSheet(); return; }
    sheet('<h2>Signing in…</h2><p>Choose your Google account.</p>');
    G.signIn();
  };

  window.onGoogleSignIn = function (json) {
    var u = JSON.parse(json);
    S.user = { id: u.email, email: u.email, name: u.name, photo: u.photo, since: Date.now() };
    persist();
    rerender();
    sheet('<h2>Signed in</h2><p>Namaste, ' + e2(u.name || u.email) + '. Your progress is now kept beyond ' + KEEP + ' days.</p>' +
      '<button class="btn" onclick="closeSheet()">OK</button>');
  };

  window.onGoogleSignInError = function (code, msg) {
    if (code === 'cancelled') { closeSheet(); return; }
    if (code === 'config') { setupSheet('Google rejected the sign-in. Check the client ID, package and SHA-1 in Google Cloud. (' + msg + ')'); return; }
    sheet('<h2>Could not sign in</h2><p>' + e2(msg) + '</p><button class="btn" onclick="closeSheet()">OK</button>');
  };

  window.signOut = function () {
    G.signOut();
    S.user = null;
    persist();
    closeSheet();
    rerender();
  };

  var baseSettings = vSettings;
  vSettings = function () {
    baseSettings();
    var m = document.querySelector('#sw') || document.querySelector('#m');
    if (!m) return;
    var u = S.user;
    var card = u
      ? '<section class="card"><label class="f">Account</label><p style="margin:0 0 4px"><b>' + e2(u.name || u.email) + '</b></p>' +
        '<p class="muted" style="margin:0">' + e2(u.email) + '</p><button class="btn alt" onclick="signOut()">Sign out</button></section>'
      : '<section class="card"><label class="f">Account</label><p class="muted" style="margin:0">Guest mode. Only your last ' + KEEP +
        ' days of progress are kept on this phone.</p><button class="btn" onclick="signIn()">Sign in with Google</button></section>';
    m.insertAdjacentHTML('afterbegin', card);
  };

  if (tab === 'set') rerender();
})();
