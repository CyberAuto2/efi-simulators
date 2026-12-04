/* EFI System Pro header for simulators.efisystempro.com (published to the repository root as /efi-header.js).

   Every simulator folder's index.html is a small wrapper: this header on top, the simulator (app.html) in a frame below.
   - https://simulators.efisystempro.com/<folder>/          always shows the header.
   - https://simulators.efisystempro.com/<folder>/?embed=1  hides it, but ONLY when the page is framed by one of SITES
     (the website's blog posts). Framed anywhere else, or opened on its own, the header stays.
   - app.html opened directly, or framed by anything except its own wrapper, loads the wrapper instead (publish.py adds
     that check to every app.html).

   The header is written below (HTML + CSS). LIVE_URL can later point at a header fragment served by the website; when
   set and reachable, that replaces the built-in copy, so the two can't drift apart. The website must then send
   "Access-Control-Allow-Origin: https://simulators.efisystempro.com" for that URL. If it fails, the built-in copy stays.
*/
(function () {
  'use strict';
  var SITES = ['https://www.efisystempro.com', 'https://efisystempro.com'];  // pages allowed to embed without the header
  var EMBED = 'embed';                                                        // ?embed=1
  var LIVE_URL = '';                                                          // later: e.g. https://www.efisystempro.com/media/simulator-header.html
  var W = 'https://www.efisystempro.com';

  /* sizes measured from www.efisystempro.com at 1920 px wide (header 48 + 77 px, category bar 55 px, 1440 px content) */
  var BOX = 'padding:0 max(16px,calc(50% - 680px))';
  var CSS = '' +
    '#efi-hdr{font:400 14px/1.2 Barlow,"Helvetica Neue",Helvetica,Arial,sans-serif;color:#fff;background:#323232;flex:none;position:relative;z-index:10;text-align:left}' +
    '#efi-hdr *{box-sizing:border-box;margin:0}' +
    '#efi-hdr a{color:#fff;text-decoration:none;font-size:14px;font-weight:400}#efi-hdr a:hover{text-decoration:underline}' +
    '#efi-hdr .t{background:#232323;height:48px;display:flex;justify-content:flex-end;align-items:center;gap:24px;' + BOX + '}' +
    '#efi-hdr .t>a,#efi-hdr .hp button{display:flex;align-items:center;gap:6px;font-size:14px}' +
    '#efi-hdr .t svg{width:20px;height:20px}#efi-hdr .t svg.dn{width:14px;height:14px}' +
    '#efi-hdr .m{height:78px;display:flex;align-items:center;' + BOX + ';border-bottom:1px solid #464646}' +
    '#efi-hdr .logo{flex:none}#efi-hdr .logo img{height:67px;width:auto;display:block}' +
    '#efi-hdr form{flex:0 1 735px;margin-left:82px;align-self:flex-start;margin-top:14px;display:flex;align-items:center;background:#fff;border:1px solid #323232;border-radius:3px;height:40px;padding:0 10px 0 13px;gap:13px;min-width:0}' +
    '#efi-hdr form svg{width:22px;height:22px;flex:none;color:#555}' +
    '#efi-hdr form input{border:0;outline:0;flex:1;font:400 14px Barlow,Arial,sans-serif;color:#232323;background:none;min-width:0;padding:0}' +
    '#efi-hdr .ic{display:flex;gap:24px;margin-left:auto;padding-left:24px}' +
    '#efi-hdr .ic a{display:flex;flex-direction:column;align-items:center;gap:5px;font-size:12px}' +
    '#efi-hdr .ic svg{width:25px;height:25px}' +
    '#efi-hdr svg{fill:none;stroke:currentColor;stroke-width:1.5}' +
    '#efi-hdr .n{background:#232323;min-height:55px;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;' + BOX + '}' +
    '#efi-hdr .n a{font-size:14px;font-weight:600;text-transform:uppercase;letter-spacing:-.4px;white-space:nowrap;padding:0 10px;line-height:55px}' +
    '#efi-hdr .hp{position:relative;height:100%;display:flex;align-items:center}#efi-hdr .hp button{all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;font:400 14px Barlow,Arial,sans-serif;color:#fff}' +
    '#efi-hdr .dd{display:none;position:absolute;top:100%;left:-10px;background:#2b2b2b;border:1px solid #464646;border-radius:4px;padding:6px;min-width:260px;box-shadow:0 6px 18px rgba(0,0,0,.45)}' +
    '#efi-hdr .hp:hover .dd,#efi-hdr .hp:focus-within .dd,#efi-hdr .hp.open .dd{display:block}' +
    '#efi-hdr .dd a{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:3px}#efi-hdr .dd a:hover{background:#3a3a3a;text-decoration:none}' +
    '#efi-hdr .dd b{font-size:15px;font-weight:600}#efi-hdr .dd span{color:#bbb;font-size:13px}' +
    '@media(max-width:820px){#efi-hdr .n,#efi-hdr form{display:none}#efi-hdr .t{gap:16px;justify-content:center}#efi-hdr .logo img{height:52px}}';

  var I = {
    help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.3 2.4c-.5.2-.8.6-.8 1.1V14M12 17h.01"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></svg>',
    down: '<svg class="dn" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
    cart: '<svg viewBox="0 0 24 24"><path d="M3 4h2.5l2 11h10.5l2-8H6.5"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg>'
  };

  /* links as on www.efisystempro.com (December 2026) */
  var HELP = [['Free Call in USA', '800-880-0960', 'tel:800-880-0960'], ['International Call', '321-725-3159', 'tel:321-725-3159'],
              ['Email Support', 'Through our "Contact Us" page', W + '/contact']];
  var TOP = [['EFI Pro Hangout Blog', W + '/efi-pro-hangout'], ['About Us', W + '/about-us']];
  var NAV = [['Throttle Body EFI', W + '/tbi-efi-systems'], ['Multi-Point EFI', W + '/mpfi-efi-systems'],
             ['Ignition / Timing', W + '/ignition-components'], ['Fuel System', W + '/fuel-system'],
             ['Displays / Add-Ons', W + '/tools-accessories/displays'], ['Hardware / Etc', W + '/related-hardware'],
             ['Special Categories', W + '/clearance-sale'], ['Shop By Brand', W + '/brands']];
  var LOGO = W + '/static/frontend/TorqueDigital/efisystempro/en_US/images/logo.svg';
  var ICONS = [['Favorites', W + '/wishlist/', I.heart], ['Account', W + '/customer/account/', I.user], ['Cart', W + '/checkout/cart/', I.cart]];

  function a(l) { return '<a href="' + l[1] + '" target="_top">' + (l[2] || '') + l[0] + '</a>'; }
  function builtIn() {
    return '<div class="t"><div class="hp"><button type="button" aria-haspopup="true">' + I.help + 'Expert Help ' + I.down + '</button>' +
      '<div class="dd">' + HELP.map(function (l) { return '<a href="' + l[2] + '" target="_top"><b>' + l[0] + '</b><span>' + l[1] + '</span></a>'; }).join('') +
      '</div></div>' + TOP.map(a).join('') + '</div>' +
      '<div class="m"><a class="logo" href="' + W + '/" target="_top"><img src="' + LOGO + '" alt="EFI System Pro"></a>' +
      '<form action="' + W + '/catalogsearch/result/" method="get" target="_top">' + I.search +
      '<input name="q" type="search" placeholder="Search" aria-label="Search EFI System Pro"></form>' +
      '<div class="ic">' + ICONS.map(function (l) { return '<a href="' + l[1] + '" target="_top">' + l[2] + '<span>' + l[0] + '</span></a>'; }).join('') + '</div></div>' +
      '<nav class="n">' + NAV.map(function (l) { return a(l); }).join('') + '</nav>';
  }

  function framedBy() {  // the origin of the page framing this one ('' if not framed or unknown)
    if (window.top === window) return '';
    try { if (location.ancestorOrigins && location.ancestorOrigins.length) return location.ancestorOrigins[0]; } catch (e) {}
    try { return document.referrer ? new URL(document.referrer).origin : ''; } catch (e) { return ''; }
  }

  function header() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var f = document.createElement('link'); f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;600&display=swap'; document.head.appendChild(f);
    var h = document.createElement('header'); h.id = 'efi-hdr'; h.innerHTML = builtIn();
    h.addEventListener('click', function (e) {  // touch screens: tap Expert Help to open its list
      var hp = h.querySelector('.hp'); if (hp && e.target.closest && e.target.closest('.hp button')) hp.classList.toggle('open');
    });
    function shut(e) { var hp = h.querySelector('.hp.open'); if (hp && !(e && e.target && e.target.closest && e.target.closest('.hp'))) hp.classList.remove('open'); }
    document.addEventListener('click', shut);
    window.addEventListener('blur', function () { shut(); });  // a tap inside the simulator frame
    document.body.insertBefore(h, document.body.firstChild);
    if (LIVE_URL && window.fetch) {
      fetch(LIVE_URL, { credentials: 'omit' }).then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) { if (t && t.indexOf('<') >= 0) h.innerHTML = t; }).catch(function () {});
    }
  }

  window.EFI = {
    /* wrapper pages: header unless embedded by the website, then load the simulator below it */
    page: function (src) {
      var q = new URLSearchParams(location.search);
      var embedded = q.has(EMBED) && SITES.indexOf(framedBy()) >= 0;
      var sim = document.getElementById('sim');
      if (!embedded) {
        header();
        /* the header scrolls away first: while any of it is still showing, the mouse wheel over the simulator scrolls
           the page (not the simulator) until the simulator reaches the top of the window */
        sim.addEventListener('load', function () {
          try {
            sim.contentWindow.addEventListener('wheel', function (e) {
              if (e.ctrlKey || e.deltaY <= 0) return;
              var top = sim.getBoundingClientRect().top;
              if (top < 1) return;
              e.preventDefault();
              var px = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1);
              window.scrollBy(0, Math.min(top, px));
            }, { passive: false });
          } catch (er) {}
        });
      }
      sim.src = src + location.hash;
    },
    /* plain pages (list page, help page): always the header */
    header: header
  };
})();
