(async function() {
  var orgs = ['KnickKnackLabs', 'ricon-family'];
  var repos = [];

  // Fetch repo lists from both orgs (same-origin, uses GitHub session)
  for (var org of orgs) {
    try {
      var r = await fetch('https://github.com/orgs/' + org + '/repositories?type=all');
      var t = await r.text();
      var re = new RegExp('href="/' + org + '/([^"/]+)"', 'g');
      var m;
      var seen = new Set();
      while (m = re.exec(t)) {
        if (!seen.has(m[1])) {
          seen.add(m[1]);
          repos.push({ name: m[1], org: org });
        }
      }
    } catch (e) {
      console.log('Error fetching ' + org, e);
    }
  }

  repos.sort(function(a, b) { return a.name.localeCompare(b.name); });

  // Create modal overlay
  var bg = document.createElement('div');
  bg.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.5);z-index:99999;display:flex;align-items:center;justify-content:center';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:12px;padding:16px;width:420px;max-height:500px;display:flex;flex-direction:column;font-family:system-ui';

  // Search input
  var inp = document.createElement('input');
  inp.style.cssText = 'padding:10px;font-size:15px;border:1px solid #d0d7de;border-radius:6px;margin-bottom:8px;outline:none';
  inp.placeholder = 'Search repos...';

  // Results list
  var list = document.createElement('div');
  list.style.cssText = 'overflow-y:auto;flex:1';

  function render(f) {
    list.innerHTML = '';
    repos.filter(function(r) {
      return !f || r.name.toLowerCase().includes(f.toLowerCase()) || r.org.toLowerCase().includes(f.toLowerCase());
    }).forEach(function(r) {
      var a = document.createElement('a');
      a.href = 'https://github.com/' + r.org + '/' + r.name + '/issues';
      a.textContent = r.org + '/' + r.name;
      a.style.cssText = 'display:block;padding:8px 10px;text-decoration:none;color:#1f2328;border-radius:6px;font-size:14px';
      a.onmouseover = function() { a.style.background = '#f6f8fa'; };
      a.onmouseout = function() { a.style.background = ''; };
      list.appendChild(a);
    });
  }

  inp.oninput = function() { render(inp.value); };

  // Dismiss on background click or Escape
  bg.onclick = function(e) { if (e.target === bg) bg.remove(); };
  document.addEventListener('keydown', function handler(e) {
    if (e.key === 'Escape') { bg.remove(); document.removeEventListener('keydown', handler); }
  });

  box.appendChild(inp);
  box.appendChild(list);
  bg.appendChild(box);
  document.body.appendChild(bg);
  inp.focus();
  render('');
})();
