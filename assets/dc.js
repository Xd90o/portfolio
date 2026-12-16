/* Mini-runtime du book de Romain : relie le HTML ({{trous}}) à la logique de chaque page. */
(function () {
  'use strict';
  var EVT = { onclick: 'click', oninput: 'input', onchange: 'change', onmouseenter: 'mouseenter', onmouseleave: 'mouseleave',
    onmousedown: 'mousedown', onmouseup: 'mouseup', onmousemove: 'mousemove', onpointerdown: 'pointerdown', onpointerup: 'pointerup',
    onpointermove: 'pointermove', onkeydown: 'keydown', onkeyup: 'keyup', onfocus: 'focus', onblur: 'blur', onsubmit: 'submit',
    onscroll: 'scroll', onwheel: 'wheel', ontouchstart: 'touchstart', ontouchend: 'touchend', ondblclick: 'dblclick' };
  var HOLE = /\{\{\s*([\w$.]+)\s*\}\}/g;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (o, cb) {
    if (typeof o === 'function') o = o(this.state, this.props);
    if (o) this.state = Object.assign({}, this.state, o);
    if (cb) (this.__cbs || (this.__cbs = [])).push(cb);
    if (this.__dc) this.__dc.schedule();
  };
  DCLogic.prototype.forceUpdate = function () { if (this.__dc) this.__dc.schedule(); };
  window.DCLogic = DCLogic;

  function get(obj, path) {
    var p = path.split('.'), v = obj;
    for (var i = 0; i < p.length; i++) { if (v == null) return undefined; v = v[p[i]]; }
    return v;
  }
  function parse(str) { // -> [texte, chemin, texte, chemin, ...]
    var out = [], last = 0, m; HOLE.lastIndex = 0;
    while ((m = HOLE.exec(str))) { out.push(str.slice(last, m.index), m[1]); last = m.index + m[0].length; }
    out.push(str.slice(last));
    return out;
  }
  function build(parts, vals) {
    if (parts.length === 3 && parts[0] === '' && parts[2] === '') return get(vals, parts[1]); // trou seul : valeur brute
    var s = '';
    for (var i = 0; i < parts.length; i++) {
      if (i % 2 === 0) s += parts[i];
      else { var v = get(vals, parts[i]); if (v != null && v !== false) s += v; }
    }
    return s;
  }
  function splitStyle(s) {
    var out = {}, depth = 0, start = 0;
    s = String(s);
    for (var i = 0; i <= s.length; i++) {
      var c = s.charAt(i);
      if (c === '(') depth++; else if (c === ')') depth--;
      else if ((c === ';' && depth === 0) || i === s.length) {
        var d = s.slice(start, i), k = d.indexOf(':');
        if (k > 0) {
          var name = d.slice(0, k).trim(), val = d.slice(k + 1).trim(), imp = '';
          if (/!important$/i.test(val)) { imp = 'important'; val = val.replace(/\s*!important$/i, ''); }
          if (name) out[name.indexOf('--') === 0 ? name : name.toLowerCase()] = [val, imp];
        }
        start = i + 1;
      }
    }
    return out;
  }

  function Mount(root, Comp) {
    var self = this;
    this.inst = new Comp({});
    if (!this.inst.state) this.inst.state = {};
    this.inst.__dc = this;
    this.attrs = []; this.texts = []; this.events = []; this.refs = [];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = walker.nextNode())) list.push(n);
    list.forEach(function (node) {
      if (node.nodeType === 3) {
        if (node.data.indexOf('{{') >= 0) { var p = parse(node.data); node.data = ''; self.texts.push({ node: node, parts: p }); }
        return;
      }
      var names = [];
      for (var i = 0; i < node.attributes.length; i++) if (node.attributes[i].name.indexOf('data-dc-') === 0) names.push(node.attributes[i].name);
      names.forEach(function (full) {
        var raw = node.getAttribute(full), name = full.slice(8), parts = parse(raw);
        node.removeAttribute(full);
        if (name === 'ref') { self.refs.push({ el: node, path: parts[1] }); return; }
        if (EVT[name]) {
          var evt = EVT[name], b = { el: node, path: parts[1], fn: null };
          node.addEventListener(evt, function (e) { if (typeof b.fn === 'function') return b.fn(e); });
          self.events.push(b); return;
        }
        self.attrs.push({ el: node, name: name, parts: parts, last: undefined, lastStyle: {} });
      });
    });
    this.pending = false;
    this.render();
    if (typeof this.inst.componentDidMount === 'function') this.inst.componentDidMount();
    window.addEventListener('pagehide', function () { if (typeof self.inst.componentWillUnmount === 'function') try { self.inst.componentWillUnmount(); } catch (e) {} });
  }
  Mount.prototype.schedule = function () {
    var self = this;
    if (this.pending) return;
    this.pending = true;
    (window.queueMicrotask || function (f) { Promise.resolve().then(f); })(function () { self.pending = false; self.render(); });
  };
  Mount.prototype.render = function () {
    var vals;
    try { vals = this.inst.renderVals() || {}; } catch (e) { console.error(e); return; }
    var i, b, v;
    for (i = 0; i < this.texts.length; i++) {
      b = this.texts[i]; v = build(b.parts, vals);
      v = (v == null || v === false) ? '' : String(v);
      if (b.node.data !== v) b.node.data = v;
    }
    for (i = 0; i < this.attrs.length; i++) this.setAttr(this.attrs[i], build(this.attrs[i].parts, vals));
    for (i = 0; i < this.events.length; i++) { b = this.events[i]; b.fn = get(vals, b.path); }
    for (i = 0; i < this.refs.length; i++) { b = this.refs[i]; v = get(vals, b.path); if (typeof v === 'function') try { v(b.el); } catch (e) { console.error(e); } }
    var cbs = this.inst.__cbs; this.inst.__cbs = null;
    if (cbs) cbs.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
  };
  Mount.prototype.setAttr = function (b, v) {
    var el = b.el, name = b.name;
    if (name === 'style') {
      var next = (v == null || v === false) ? {} : splitStyle(v), prev = b.lastStyle, k;
      for (k in prev) if (!(k in next)) el.style.removeProperty(k);
      for (k in next) if (!prev[k] || prev[k][0] !== next[k][0] || prev[k][1] !== next[k][1]) el.style.setProperty(k, next[k][0], next[k][1]);
      b.lastStyle = next; return;
    }
    if (v === b.last) return;
    b.last = v;
    if (name === 'value') { var s = v == null ? '' : String(v); if (el.value !== s) el.value = s; return; }
    if (name === 'checked' || name === 'disabled') { el[name] = !!v && v !== 'false'; return; }
    if (v == null || v === false) el.removeAttribute(name);
    else el.setAttribute(name, v === true ? '' : String(v));
  };

  function boot() {
    var root = document.querySelector('x-dc');
    if (!root || !window.__DC) return;
    window.__dcMount = new Mount(root, window.__DC);
    zoomInit();
    root.removeAttribute('data-dc-boot');
    // perf : on met en pause les vidéos en boucle hors de l'écran
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var v = e.target;
          if (e.isIntersecting) { if (v.paused && v.autoplay) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
          else if (!v.paused && v.loop) v.pause();
        });
      }, { rootMargin: '200px' });
      document.querySelectorAll('video[autoplay][loop]').forEach(function (v) { io.observe(v); });
    }
  }
  window.__dcBoot = boot;
  // ---- Zoom du site (contrôle « ZOOM − 100 % + » de l'en-tête) ----
  // La page est dessinée en 1440px puis adaptée à la fenêtre (initZoom de chaque page).
  // Le visiteur peut la réduire par paliers ; le choix est gardé pour toutes les pages.
  var ZK = 'rl_zoom', PALIERS = [1, 0.9, 0.8, 0.7, 0.6];
  var TOUCH = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || /iP(hone|ad|od)|Android/.test(navigator.userAgent || '');
  function zoomGet() {
    var f = 1;
    try { f = parseFloat(localStorage.getItem(ZK)) || 1; } catch (e) {}
    return PALIERS.indexOf(f) >= 0 ? f : 1;
  }
  function zoomSet(f) {
    try { if (f === 1) localStorage.removeItem(ZK); else localStorage.setItem(ZK, String(f)); } catch (e) {}
    zoomShow();
    window.dispatchEvent(new Event('resize')); // chaque page ré-adapte son zoom (initZoom)
  }
  function zoomShow() {
    var f = zoomGet();
    document.querySelectorAll('.rlz').forEach(function (z) {
      var v = z.querySelector('.rlz-val'), m = z.querySelector('.rlz-moins'), p = z.querySelector('.rlz-plus');
      if (v) v.textContent = Math.round(f * 100) + '\u00a0%';
      if (m) m.disabled = f <= PALIERS[PALIERS.length - 1];
      if (p) p.disabled = f >= 1;
    });
  }
  function zoomStep(d) {
    var i = PALIERS.indexOf(zoomGet()) + d;
    zoomSet(PALIERS[Math.max(0, Math.min(PALIERS.length - 1, i))]);
  }
  function zoomInit() {
    if (TOUCH) document.documentElement.classList.add('rl-touch');
    if (!document.getElementById('rlz-css')) {
      // Style du contrôle (les pages ne chargent pas encore da.css) : valeurs de la DA uniquement.
      var css = document.createElement('style');
      css.id = 'rlz-css';
      css.textContent =
        '.rlz{display:flex;align-items:center;justify-content:flex-end;gap:7px;font-family:\'Space Mono\',monospace;font-size:11px;letter-spacing:.12em;line-height:1;color:#A9A49B;white-space:nowrap}' +
        '.rl-touch .rlz{display:none !important}' +
        '.rlz button{appearance:none;-webkit-appearance:none;margin:0;font:inherit;letter-spacing:0;color:inherit;background:none;border:0;padding:0}' +
        '.rlz .rlz-val{letter-spacing:.12em;min-width:5ch;text-align:center;transition:color .2s}' +
        '.rlz .rlz-val:hover{color:#F2EEE6}' +
        '.rlz .rlz-b{position:relative;width:18px;height:18px;box-sizing:border-box;border:1.5px solid #F2EEE6;color:#F2EEE6;font-weight:700;font-size:12px;line-height:15px;text-align:center;' +
          'clip-path:polygon(0 0,calc(100% - 5px) 0,100% 5px,100% 100%,0 100%);transition:transform .2s cubic-bezier(.3,1.6,.5,1),background .2s,color .2s}' +
        '.rlz .rlz-b::after{content:"";position:absolute;right:-0.5px;top:1.75px;width:8px;height:1.5px;background:#F2EEE6;transform:rotate(45deg)}' +
        '.rlz .rlz-moins{transform:rotate(-2deg)}.rlz .rlz-plus{transform:rotate(1.5deg)}' +
        '.rlz .rlz-b:hover:not(:disabled){transform:rotate(0deg) scale(1.12);background:#F2EEE6;color:#121214}' +
        '.rlz .rlz-b:active:not(:disabled){transform:scale(.94)}' +
        '.rlz .rlz-b:disabled{opacity:.3}' +
        '.rlz.rlz-encre{color:#5E5A53}.rlz.rlz-encre .rlz-val:hover{color:#121214}' +
        '.rlz.rlz-encre .rlz-b{border-color:#121214;color:#121214}.rlz.rlz-encre .rlz-b::after{background:#121214}' +
        '.rlz.rlz-encre .rlz-b:hover:not(:disabled){background:#121214;color:#F2EEE6}';
      document.head.appendChild(css);
    }
    document.querySelectorAll('.rlz').forEach(function (z) {
      if (z.__rlz) return; z.__rlz = 1;
      z.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('button');
        if (!b || b.disabled) return;
        if (b.classList.contains('rlz-moins')) zoomStep(1);
        else if (b.classList.contains('rlz-plus')) zoomStep(-1);
        else if (b.classList.contains('rlz-val')) zoomSet(1);
      });
    });
    zoomShow();
  }
  window.__rlZoomInit = zoomInit;
  // Ctrl + molette et Ctrl − / + / 0 : font la même chose que les boutons du contrôle
  // (au lieu du zoom du navigateur, qui ne marche pas avec une page dessinée en 1440px).
  if (!TOUCH) {
    var lastWheel = 0;
    window.addEventListener('wheel', function (e) {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      var now = Date.now();
      if (now - lastWheel < 200 || !e.deltaY) return; // pavé tactile : un cran toutes les 0,2 s
      lastWheel = now;
      zoomStep(e.deltaY > 0 ? 1 : -1);
    }, { passive: false });
    window.addEventListener('keydown', function (e) {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      var k = e.key, c = e.code;
      if (k === '-' || k === '_' || c === 'Minus' || c === 'NumpadSubtract') { e.preventDefault(); zoomStep(1); }
      else if (k === '+' || k === '=' || c === 'Equal' || c === 'NumpadAdd') { e.preventDefault(); zoomStep(-1); }
      else if (k === '0' || c === 'Digit0' || c === 'Numpad0') { e.preventDefault(); zoomSet(1); }
    });
  }
  // Largeur utilisée pour adapter la page à l'écran : la largeur de la fenêtre × le zoom choisi.
  // Plus petit que 100 % : la page rapetisse et se centre. Téléphones / tablettes : toujours 100 %.
  window.__rlFitW = function () {
    var iw = window.innerWidth || document.documentElement.clientWidth || 1440;
    return TOUCH ? iw : iw * zoomGet();
  };
})();
