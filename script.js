window.addEventListener('scroll', function () {
  document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 40);
});

document.querySelectorAll('.faq-item').forEach(function (item) {
  item.addEventListener('click', function () {
    var wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); });
    if (!wasOpen) item.classList.add('open');
  });
});

var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
