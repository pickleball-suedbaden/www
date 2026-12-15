/* Pickleball Südbaden e.V. · starter site
   Two small jobs: dated content leaves after its deadline (data-until) or appears from a
   moment on (data-from; an iframe there loads its data-src only then), and the "I've played …" chips. Without JavaScript every answer shows. */
(function () {
  var now = Date.now();
  Array.prototype.forEach.call(document.querySelectorAll('[data-until]'), function (el) {
    if (now > Date.parse(el.getAttribute('data-until'))) el.parentNode.removeChild(el);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-from]'), function (el) {
    if (now < Date.parse(el.getAttribute('data-from'))) return;
    if (el.hasAttribute('data-src')) el.src = el.getAttribute('data-src');
    el.hidden = false;
  });
})();
(function () {
  var list = document.getElementById('playedList');
  if (!list) return;
  var chips = document.querySelectorAll('[data-played]');
  var hint = document.getElementById('playedHint');
  var hintText = hint ? hint.textContent : '';
  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      var on = chip.getAttribute('aria-pressed') !== 'true';
      Array.prototype.forEach.call(chips, function (c) { c.setAttribute('aria-pressed', String(on && c === chip)); });
      Array.prototype.forEach.call(list.children, function (item) {
        item.classList.toggle('is-on', on && item.getAttribute('data-played-a') === chip.getAttribute('data-played'));
      });
      list.classList.toggle('is-filtered', on);
      if (hint) hint.textContent = on ? hint.getAttribute('data-reset') : hintText;
    });
  });
})();
