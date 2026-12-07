/* Exports the resume/CV page as a Word-compatible (.doc) single-file web page (MHTML).
   Word does not support flex, grid, or CSS masks, so the layout is rebuilt with tables. */
(function () {
  var VARS = { '--accent': '#b3261e', '--ink': '#111111', '--text': '#2b2b2b', '--muted': '#555555' };

  var WORD_CSS = [
    'div.WordSection1 { page: WordSection1; }',
    'body { font-family: Calibri, Arial, sans-serif; font-size: 10pt; color: #2b2b2b; }',
    'table { border-collapse: collapse; }',
    'td { vertical-align: top; padding: 0; }',
    'p { margin: 0 0 3pt 0; }',
    'a { color: #b3261e; }',
    '.name { font-size: 24pt; color: #b3261e; margin: 0; font-weight: normal; }',
    '.role { font-size: 11.5pt; color: #111111; margin: 2pt 0 4pt 0; }',
    '.contact { font-size: 9pt; color: #2b2b2b; }',
    '.rule { border-top: 2.25pt solid #2a2a2a; margin: 6pt 0 0 0; font-size: 1pt; line-height: 1pt; }',
    'h2 { font-size: 13pt; font-weight: normal; color: #b3261e; border-bottom: 1.5pt solid #b3261e; margin: 10pt 0 4pt 0; padding: 0 0 1pt 0; }',
    'h3 { font-size: 8.5pt; color: #b3261e; text-transform: uppercase; margin: 6pt 0 1pt 0; }',
    '.title { font-weight: bold; color: #111111; font-size: 10.5pt; }',
    '.sub { color: #555555; font-size: 9.5pt; }',
    '.title .sub { font-weight: normal; }',
    '.when { color: #555555; font-size: 9pt; white-space: nowrap; }',
    '.stack { color: #555555; font-size: 9.5pt; font-style: italic; margin: 0 0 2pt 0; }',
    'ul { margin-top: 2pt; margin-bottom: 2pt; margin-left: 16pt; }',
    'li { font-size: 9.5pt; margin: 0 0 1.5pt 0; }',
    '.project { margin-bottom: 8pt; }',
    '.item { margin-bottom: 4pt; }',
    '.link { font-size: 8.5pt; }',
    '.award { border-left: 3pt solid #b3261e; background: #faf3f2; padding: 4pt 8pt; margin: 0; }',
    '.skill-name { font-size: 9.5pt; color: #111111; margin: 0; }',
    '.bar { font-size: 8pt; margin: 0 0 4pt 0; letter-spacing: 1pt; }',
    '.bar-on { color: #b3261e; }',
    '.bar-off { color: #cfcfcf; }'
  ].join('\n');


  // Applied to one-page documents (the resume) so Word's looser spacing still fits a single A4 page.
  var COMPACT_CSS = [
    'body { font-size: 8pt; }',
    'p { margin: 0 0 1pt 0; }',
    '.name { font-size: 20pt; }',
    '.role { font-size: 9.5pt; margin: 1pt 0 3pt 0; }',
    '.contact { font-size: 7.5pt; }',
    '.rule { margin: 3pt 0 0 0; }',
    'h2 { font-size: 10.5pt; margin: 8pt 0 3pt 0; }',
    '.title { font-size: 8.8pt; }',
    '.sub { font-size: 8pt; }',
    '.when { font-size: 7.5pt; }',
    'ul { margin-top: 0; margin-bottom: 0; margin-left: 13pt; }',
    'li { font-size: 8pt; margin: 0 0 1.2pt 0; }',
    '.item { margin-bottom: 2.4pt; }',
    '.skill-name { font-size: 8pt; }',
    '.bar { font-size: 6pt; margin: 0 0 3pt 0; }',
    '.award { padding: 2pt 6pt; }',
    '.link { font-size: 7pt; }'
  ].join('\n');
  function resolveVars(s) {
    return s.replace(/var\((--[a-z]+)\)/g, function (m, name) { return VARS[name] || '#111111'; });
  }

  function mk(tag, attrs) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  function table(widthPct) {
    var t = mk('table', { width: widthPct || '100%', border: '0', cellpadding: '0', cellspacing: '0' });
    t.appendChild(mk('tbody'));
    return t;
  }

  function addRow(t, cells) {
    var tr = mk('tr');
    cells.forEach(function (c) { tr.appendChild(c); });
    t.firstChild.appendChild(tr);
    return tr;
  }

  function cell(attrs, nodes) {
    var td = mk('td', attrs);
    (nodes || []).forEach(function (n) { td.appendChild(n); });
    return td;
  }

  function convertRows(root, compact) {
    var pad = compact ? 'padding-top:2pt;' : '';
    root.querySelectorAll('.row').forEach(function (row) {
      var kids = Array.prototype.slice.call(row.children);
      var t = table();
      var left = cell({ align: 'left', style: pad }, kids[0] ? [kids[0]] : []);
      var cells = [left];
      if (kids[1]) cells.push(cell({ align: 'right', width: '1%', nowrap: 'nowrap', style: pad + 'padding-left:10pt' }, [kids[1]]));
      addRow(t, cells);
      row.replaceWith(t);
    });
  }

  function convertSkills(root) {
    root.querySelectorAll('.skills').forEach(function (grid) {
      var items = Array.prototype.slice.call(grid.children);
      var cols = 4;
      var t = table();
      for (var i = 0; i < items.length; i += cols) {
        var cells = [];
        for (var j = 0; j < cols; j++) {
          var item = items[i + j];
          var td = mk('td', { width: '25%', style: 'padding-right:10pt' });
          if (item) {
            var lvl = parseInt(item.querySelector('.bar').style.getPropertyValue('--lvl'), 10) || 0;
            var name = mk('p', { class: 'skill-name' });
            name.textContent = item.querySelector('span').textContent;
            var bar = mk('p', { class: 'bar' });
            bar.innerHTML = '<span class="bar-on">' + '&#9632; '.repeat(lvl) + '</span><span class="bar-off">' + '&#9632; '.repeat(5 - lvl) + '</span>';
            td.appendChild(name);
            td.appendChild(bar);
          }
          cells.push(td);
        }
        addRow(t, cells);
      }
      grid.replaceWith(t);
    });
  }

  function convertColumns(root, selector, widths) {
    root.querySelectorAll(selector).forEach(function (grid) {
      var kids = Array.prototype.slice.call(grid.children);
      var t = table();
      addRow(t, kids.map(function (k, i) {
        return cell({ width: widths[i], style: i < kids.length - 1 ? 'padding-right:16pt' : '' }, [k]);
      }));
      grid.replaceWith(t);
    });
  }

  function convertStackTable(root) {
    root.querySelectorAll('.stack-table').forEach(function (dl) {
      var t = table();
      var kids = Array.prototype.slice.call(dl.children);
      for (var i = 0; i < kids.length; i += 2) {
        var dt = kids[i], dd = kids[i + 1];
        var l = cell({ width: '95pt', style: 'padding:2pt 8pt 2pt 0' });
        l.innerHTML = '<b style="color:#111111">' + dt.innerHTML + '</b>';
        var r = cell({ style: 'padding:2pt 0' });
        r.innerHTML = '<span style="color:#555555">' + dd.innerHTML + '</span>';
        addRow(t, [l, r]);
      }
      dl.replaceWith(t);
    });
  }

  function convertContact(root) {
    var contact = root.querySelector('.contact');
    if (!contact) return;
    var items = Array.prototype.slice.call(contact.children);
    contact.innerHTML = '';
    items.forEach(function (n, i) {
      if (i) contact.appendChild(document.createTextNode('  |  '));
      contact.appendChild(n);
    });
  }

  function convertHeader(root, photoUrl, size) {
    var header = root.querySelector('.header');
    var info = header.querySelector('div');
    var img = header.querySelector('img');
    var t = table();
    var cells = [];
    if (img && photoUrl) {
      var pic = mk('img', { src: photoUrl, width: String(size), height: String(size), alt: img.getAttribute('alt') || '' });
      cells.push(cell({ width: String(size + 12), style: 'padding-right:12pt' }, [pic]));
    }
    cells.push(cell({ valign: 'middle' }, [info]));
    addRow(t, cells);
    header.replaceWith(t);
    t.insertAdjacentElement('afterend', mk('div', { class: 'rule' }));
  }

  function toBase64(buf) {
    var bytes = new Uint8Array(buf), s = '';
    for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  }

  function wrap76(s) { return s.replace(/.{1,76}/g, '$&\r\n'); }

  function loadPhoto(root) {
    var img = root.querySelector('.header img');
    if (!img || !img.src) return Promise.resolve(null);
    return fetch(img.src)
      .then(function (r) { if (!r.ok) throw new Error('photo'); return r.blob(); })
      .then(function (b) { return b.arrayBuffer().then(function (buf) { return { url: img.src, type: b.type || 'image/jpeg', data: toBase64(buf) }; }); })
      .catch(function () { return null; });
  }

  function build(title) {
    var page = document.querySelector('.page');
    var compact = page.getAttribute('data-doc-layout') === 'compact';
    var root = page.cloneNode(true);
    root.querySelectorAll('svg').forEach(function (s) { s.remove(); });

    return loadPhoto(page).then(function (photo) {
      convertHeader(root, photo && photo.url, compact ? 60 : 84);
      convertContact(root);
      convertRows(root, compact);
      convertSkills(root);
      convertColumns(root, '.cols', ['55%', '45%']);
      convertColumns(root, '.refs', ['50%', '50%']);
      convertStackTable(root);

      var body = resolveVars(root.innerHTML);
      var html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
        '<head><meta charset="utf-8"><title>' + title + '</title>' +
        '<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom></w:WordDocument></xml><![endif]-->' +
        '<style>@page WordSection1 { size: 21cm 29.7cm; margin: ' + (compact ? '0.8cm 1.3cm 0.6cm 1.3cm' : '1.5cm 1.6cm') + '; mso-page-orientation: portrait; }\n' + WORD_CSS + (compact ? '\n' + COMPACT_CSS : '') + '</style></head><body><div class="WordSection1">' + body + '</div></body></html>';

      var boundary = '----=_NextPart_' + Date.now().toString(16);
      var parts = [
        'MIME-Version: 1.0',
        'Content-Type: multipart/related; boundary="' + boundary + '"; type="text/html"',
        '',
        '--' + boundary,
        'Content-Type: text/html; charset="utf-8"',
        'Content-Transfer-Encoding: base64',
        'Content-Location: file:///document.htm',
        '',
        wrap76(btoa(unescape(encodeURIComponent(html))))
      ];
      if (photo) {
        parts.push('--' + boundary, 'Content-Type: ' + photo.type, 'Content-Transfer-Encoding: base64', 'Content-Location: ' + photo.url, '', wrap76(photo.data));
      }
      parts.push('--' + boundary + '--', '');
      return parts.join('\r\n');
    });
  }

  function download(fileName, title) {
    return build(title || document.title).then(function (mhtml) {
      var blob = new Blob([mhtml], { type: 'application/msword' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    });
  }

  window.DocExport = { build: build, download: download };
})();
