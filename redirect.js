(function () {
  var msg = document.getElementById('msg'), mode = document.body.getAttribute('data-mode');
  var p = new URLSearchParams(location.search), target;
  if (mode === 'kode') {
    // domain.com/UAS-INS-2026  ->  domain.com/?ujian=UAS-INS-2026 (halaman versi kamera)
    var seg = location.pathname.replace(/^\/+|\/+$/g, '').split('/').pop();
    if (seg && /^[A-Za-z0-9_-]{1,40}$/.test(seg)) p.set('ujian', seg);
    target = '/' + (p.toString() ? '?' + p.toString() : '');
  } else {
    var url = window.EXEC_URL || '';
    if (!/^https:\/\/script\.google\.com\/(a\/macros\/[^/]+|macros)\/s\/[^/]+\/exec$/.test(url) || url.indexOf('GANTI_') > -1) {
      msg.innerHTML = 'Alamat aplikasi belum diatur. Isi <code>config.js</code> dengan URL /exec Apps Script.';
      return;
    }
    p.set('page', 'admin');
    target = url + '?' + p.toString();
  }
  document.getElementById('lanjut').href = target;
  location.replace(target);
})();
