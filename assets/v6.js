/* My London Skin Clinic — v6 behaviours */
(function(){
  var R = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doc = document.documentElement;

  /* page transitions: browsers with cross-document view transitions use CSS only;
     others get a short fade-out before navigating to another page of the site */
  var hasVT = 'onpagereveal' in window;
  /* a page transition can be cancelled (fast taps, back button); that is harmless, so don't report it as an error */
  var quiet = function(e){ var t = e.viewTransition; if (t) { ['ready','finished','updateCallbackDone'].forEach(function(k){ if (t[k]) t[k].catch(function(){}); }); } };
  addEventListener('pagereveal', quiet); addEventListener('pageswap', quiet);
  if (!hasVT && !R) {
    doc.classList.add('v6-fade');
    document.addEventListener('click', function(e){
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      var h = a.getAttribute('href');
      if (!h || h.charAt(0) === '#' || a.target === '_blank' || a.hasAttribute('download')) return;
      if (/^(https?:|mailto:|tel:|javascript:)/i.test(h)) return;
      if (h.split('#')[0] === location.pathname.split('/').pop()) return;
      e.preventDefault();
      doc.classList.add('v6-leave');
      setTimeout(function(){ location.href = a.href; }, 260);
    });
    addEventListener('pageshow', function(){ doc.classList.remove('v6-leave'); });
  }

  /* mobile booking bar: appears after the first screen */
  var bar = document.querySelector('.mbar');
  if (bar) {
    var tick = function(){ bar.classList.toggle('show', scrollY > innerHeight * 0.6); };
    addEventListener('scroll', tick, {passive:true}); tick();
  }

  /* scroll-fill statement */
  var st = document.querySelector('.fillst p');
  if (st) {
    var words = [].slice.call(st.querySelectorAll('.w'));
    if (R) words.forEach(function(w){ w.classList.add('on'); });
    else {
      var fill = function(){
        var b = st.getBoundingClientRect(), vh = innerHeight;
        var p = (vh * 0.85 - b.top) / (b.height + vh * 0.45);
        p = Math.max(0, Math.min(1, p));
        var n = Math.round(p * words.length);
        words.forEach(function(w, i){ w.classList.toggle('on', i < n); });
      };
      addEventListener('scroll', fill, {passive:true}); addEventListener('resize', fill); fill();
    }
  }

  /* booking form: builds a WhatsApp message (nothing is stored on this website) */
  var f = document.getElementById('bookForm');
  if (f) {
    var d = f.querySelector('#bf-date');
    if (d) { var t = new Date(); d.min = t.toISOString().slice(0,10); }
    var msg = function(){
      var v = function(id){ var el = f.querySelector('#'+id); return el ? el.value.trim() : ''; };
      var lines = ['Hello My London Skin Clinic, I would like to book a consultation.',
        'Name: ' + v('bf-name'), 'Phone: ' + v('bf-phone')];
      if (v('bf-email')) lines.push('Email: ' + v('bf-email'));
      if (v('bf-treat')) lines.push('Treatment: ' + v('bf-treat'));
      if (v('bf-clinic')) lines.push('Clinic: ' + v('bf-clinic'));
      if (v('bf-date')) lines.push('Preferred date: ' + v('bf-date') + (v('bf-time') ? ' (' + v('bf-time') + ')' : ''));
      if (v('bf-msg')) lines.push('Message: ' + v('bf-msg'));
      return lines.join('\n');
    };
    f.addEventListener('submit', function(e){
      e.preventDefault();
      if (!f.checkValidity()) { f.classList.add('bad'); f.reportValidity(); return; }
      f.classList.remove('bad');
      window.open('https://wa.me/971525352091?text=' + encodeURIComponent(msg()), '_blank', 'noopener');
    });
    var em = f.querySelector('[data-email]');
    if (em) em.addEventListener('click', function(e){
      e.preventDefault();
      if (!f.checkValidity()) { f.classList.add('bad'); f.reportValidity(); return; }
      location.href = 'mailto:info@mylondonskinclinic.com?subject=' + encodeURIComponent('Consultation request') + '&body=' + encodeURIComponent(msg());
    });
  }
})();
