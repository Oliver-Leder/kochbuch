/* Einfacher Zugangsschutz für die statische Seite (GitHub Pages).
   Hält Zufallsbesucher fern, ist aber kein echter Schutz: das Repo ist öffentlich.
   Gespeichert wird nur der SHA-256-Hash von "benutzer:passwort".
   Neues Passwort: printf '%s' 'benutzer:passwort' | shasum -a 256  -> Wert unten eintragen. */
(function () {
  var HASH = '6b067f230720389891dc462611e4cfc87a3d1b7f4ad9892993be665aab4d5f7a';
  var KEY = 'kochbuch-auth';
  var root = document.documentElement;

  function ok() { try { return localStorage.getItem(KEY) === HASH; } catch (e) { return false; } }

  window.kochbuchLogout = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  };

  if (ok()) return;

  var hide = document.createElement('style');
  hide.id = 'login-hide';
  hide.textContent = 'body>*:not(#login-gate){display:none!important}';
  document.head.appendChild(hide);

  function sha256(s) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) {
      return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
    });
  }

  function show() {
    var g = document.createElement('div');
    g.id = 'login-gate';
    g.innerHTML =
      '<style>#login-gate{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:var(--bg,#fbf7f1);z-index:9999;padding:20px}' +
      '#login-gate form{background:var(--card,#fff);color:var(--ink,#2a2320);border:1px solid var(--line,#e8ddd0);border-radius:14px;padding:28px;width:100%;max-width:340px;box-shadow:0 8px 24px rgba(60,40,20,.08);font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}' +
      '#login-gate h2{font-family:Georgia,serif;margin:0 0 16px;font-size:26px}' +
      '#login-gate label{display:block;font-size:13px;color:var(--ink2,#6d6058);margin:10px 0 4px}' +
      '#login-gate input{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid var(--line,#e8ddd0);border-radius:8px;font:inherit;background:var(--bg2,#fffdfa);color:inherit}' +
      '#login-gate button{margin-top:18px;width:100%;padding:11px;border:0;border-radius:8px;background:var(--accent,#c1440e);color:#fff;font:inherit;font-weight:600;cursor:pointer}' +
      '#login-gate .err{color:#b3261e;font-size:14px;min-height:1.4em;margin:10px 0 0}</style>' +
      '<form autocomplete="on"><h2>Kochbuch</h2>' +
      '<label for="lg-u">Benutzer</label><input id="lg-u" name="username" autocomplete="username" required>' +
      '<label for="lg-p">Passwort</label><input id="lg-p" name="password" type="password" autocomplete="current-password" required>' +
      '<button type="submit">Anmelden</button><p class="err" aria-live="polite"></p></form>';
    document.body.appendChild(g);
    var f = g.querySelector('form');
    g.querySelector('#lg-u').focus();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var u = f.username.value.trim().toLowerCase(), p = f.password.value;
      sha256(u + ':' + p).then(function (h) {
        if (h === HASH) {
          try { localStorage.setItem(KEY, h); } catch (e) {}
          g.remove(); hide.remove();
        } else {
          g.querySelector('.err').textContent = 'Benutzer oder Passwort falsch.';
        }
      });
    });
  }

  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
