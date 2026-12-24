document.querySelectorAll('.brief').forEach(function (box) {
  var form = box.querySelector('form'), bubble = box.querySelector('.bubble');
  var wa = box.querySelector('.wa'), mail = box.querySelector('.mail'), copy = box.querySelector('.copy');
  function write() {
    var d = new FormData(form), who = (d.get('who') || '').trim(), needs = d.getAll('need');
    var t = 'Hi Salam, ' + (who ? 'this is ' + who + '. ' : '') + "I'd like a website.\n\nBusiness: " + d.get('type');
    if (needs.length) t += '\n\nIt should:\n' + needs.map(function (n) { return '- ' + n; }).join('\n');
    t += '\n\nWhen: ' + d.get('when') + '\n\nCan we talk about it?';
    bubble.textContent = t;
    var q = encodeURIComponent(t);
    if (wa) wa.href = 'https://wa.me/' + box.dataset.phone + '?text=' + q;
    mail.href = 'mailto:' + box.dataset.mail + '?subject=' + encodeURIComponent('Website for ' + (who || 'my business')) + '&body=' + q.replace(/%0A/g, '%0D%0A');
    copy.textContent = 'Copy message';
  }
  form.addEventListener('input', write);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  copy.addEventListener('click', function () {
    var done = function () { copy.textContent = 'Copied'; };
    var select = function () {
      var r = document.createRange(); r.selectNodeContents(bubble);
      var s = getSelection(); s.removeAllRanges(); s.addRange(r);
      copy.textContent = 'Selected, now copy it';
    };
    if (navigator.clipboard) navigator.clipboard.writeText(bubble.textContent).then(done, select); else select();
  });
  write();
});
