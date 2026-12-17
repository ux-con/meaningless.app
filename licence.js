// The licence pages (/thanks/ and /redeem/): one form each, posted to the licence server on the owner's Mac
// (license.meaningless.software, through a Cloudflare Tunnel; licensing/PLAN.md). Nothing is stored in the
// browser, and nothing is sent anywhere else. The server answers only this site's origin (Service.withCORS).
(function () {
  var API = 'https://license.meaningless.software';
  var NAMES = { bundle: 'Nowhere (every app)', vibecheck: 'Vibe Check', mixr: 'MiXR' };
  function name(p) { return NAMES[p] || (p.charAt(0).toUpperCase() + p.slice(1)); }

  function show(out, msg) { out.textContent = ''; var p = document.createElement('p'); p.textContent = msg; out.appendChild(p); out.focus(); }

  function showKeys(out, email, keys) {
    out.textContent = '';
    var lead = document.createElement('p');
    lead.textContent = 'In the app, open Settings › License, type ' + email + ' and paste the key.';
    var ul = document.createElement('ul'); ul.className = 'keys';
    keys.forEach(function (k) {
      var li = document.createElement('li');
      var b = document.createElement('strong'); b.textContent = name(k.product);
      var code = document.createElement('code'); code.className = 'key'; code.textContent = k.key;
      var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'copy'; btn.textContent = 'Copy key';
      btn.setAttribute('aria-label', 'Copy the key for ' + name(k.product));
      btn.addEventListener('click', function () {
        if (navigator.clipboard) navigator.clipboard.writeText(k.key).then(function () { btn.textContent = 'Copied'; });
      });
      li.append(b, code, btn); ul.appendChild(li);
    });
    out.append(lead, ul); out.focus();
  }

  function wire(form, path, body, onKeys) {
    var out = document.getElementById('result'), btn = form.querySelector('button');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var label = btn.textContent; btn.disabled = true; btn.textContent = 'Checking…';
      fetch(API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body()) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (r) { r.ok ? onKeys(out, r.j) : show(out, r.j.message || 'That didn’t work. Try again in a minute.'); })
        .catch(function () { show(out, 'The licence server can’t be reached right now. Try again in a few minutes; your purchase is safe, and Paddle’s receipt email has your order.'); })
        .then(function () { btn.disabled = false; btn.textContent = label; });
    });
  }

  var thanks = document.getElementById('thanks-form');
  if (thanks) {
    var q = new URLSearchParams(location.search), txn = thanks.elements.transaction;
    txn.value = q.get('txn') || q.get('transaction_id') || q.get('_ptxn') || '';
    wire(thanks, '/order',
      function () { return { transaction: txn.value.trim(), email: thanks.elements.email.value.trim() }; },
      function (out, j) { showKeys(out, thanks.elements.email.value.trim(), j.keys || []); });
  }
  var redeem = document.getElementById('redeem-form');
  if (redeem) {
    wire(redeem, '/claim',
      function () { return { code: redeem.elements.code.value.trim(), email: redeem.elements.email.value.trim(), app: redeem.elements.app.value }; },
      function (out, j) { showKeys(out, redeem.elements.email.value.trim(), [{ product: j.product || redeem.elements.app.value, key: j.key }]); });
  }
})();
