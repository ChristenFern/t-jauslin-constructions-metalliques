document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () { nav.classList.toggle('is-open'); });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('is-open'); }); });
  }

  // Services : liste-vitrine (survol → image)
  var scItems = document.querySelectorAll('.sc-item');
  var scImg = document.getElementById('scImg');
  var scCap = document.getElementById('scCap');
  scItems.forEach(function (it) {
    function activate() {
      scItems.forEach(function (x) { x.classList.remove('active'); });
      it.classList.add('active');
      var src = it.getAttribute('data-img');
      if (scImg && src && scImg.getAttribute('src') !== src) {
        scImg.style.opacity = '0';
        var pre = new Image();
        pre.onload = function () { scImg.src = src; scImg.style.opacity = '1'; };
        pre.src = src;
      }
      if (scCap) scCap.textContent = it.getAttribute('data-cap') || '';
    }
    it.addEventListener('mouseenter', activate);
    it.addEventListener('focus', activate);
  });

  var btn = document.getElementById('backToTop');
  if (btn) {
    var t = function () { if (window.scrollY > 500) btn.classList.add('is-visible'); else btn.classList.remove('is-visible'); };
    window.addEventListener('scroll', t, { passive: true }); t();
    btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }
});
