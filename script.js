/* ===== Configuração de rastreamento =====
   Cole aqui o ID do Pixel da Meta quando tiver (ex.: "123456789012345").
   Deixando vazio, a página funciona normalmente, só sem o pixel. */
var META_PIXEL_ID = "488958037095675";

(function () {
  /* ---- Meta Pixel (opcional) ---- */
  if (META_PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', META_PIXEL_ID);
    fbq('track', 'PageView');
  }

  /* ---- Clique nos botões = Lead ---- */
  document.querySelectorAll('[data-cta]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.fbq) fbq('track', 'Lead', { content_name: 'Grupo VIP Kel Monalisa 20 anos', cta: a.dataset.cta });
      if (window.gtag) gtag('event', 'generate_lead', { cta: a.dataset.cta });
    });
  });

  /* ---- Contagem de dias para a venda geral (08/12/2026) ---- */
  var box = document.getElementById('countdown');
  var daysEl = document.getElementById('days');
  if (box && daysEl) {
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var target = new Date(2026, 11, 8);
    var diff = Math.round((target - today) / 86400000);
    if (diff > 1) { daysEl.textContent = 'faltam ' + diff + ' dias'; box.hidden = false; }
    else if (diff === 1) { daysEl.textContent = 'é amanhã!'; box.hidden = false; }
    else if (diff === 0) { daysEl.textContent = 'é hoje!'; box.hidden = false; }
  }

  /* ---- Barra fixa: aparece quando o botão principal sai da tela ---- */
  var sticky = document.getElementById('sticky');
  var main = document.getElementById('cta-main');
  if (sticky && main && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      var on = !visible; // aparece sempre que o botão principal não está na tela
      sticky.classList.toggle('is-on', on);
      sticky.setAttribute('aria-hidden', on ? 'false' : 'true');
      sticky.querySelector('a').tabIndex = on ? 0 : -1;
    }).observe(main);
  }
})();
