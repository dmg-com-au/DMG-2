(function () {
  var ACTION = 'https://89a5489f.sibforms.com/serve/MUIFACEmpQdM7Naj5Nib6Dg4_4fnsopZAFoXD3--2sTLXAXbIhx1BDgBwxwSsIEBg2aM801IH-MQblR1wHG6mujv033Ml1_SZDsJe0vxe5vhHBJ5oxFY0rU1Z8OexeG3eUJ43-AH8pPhJmoTeQ07BTl3BdtthWRI8NLJbnaGh0XeII0f85spZ0LMpPbAIuvr1kfsk01Enebt_pel7Q==';

  var css = document.createElement('style');
  css.textContent =
    '.bsub{position:relative;width:100%}' +
    '.bsub .bsub-email{display:block;width:100%;height:60px;margin:0;padding:0 70px 0 20px;background:transparent!important;border:1px solid #ddd!important;border-radius:30px!important;color:#fff!important;font:inherit;outline:none;box-sizing:border-box}' +
    '.bsub .bsub-btn{position:absolute;top:12px;right:-13px;width:62px;height:62px;padding:0;border:0;border-radius:50%;background:#fff!important;color:#000!important;display:flex;align-items:center;justify-content:center;cursor:pointer}' +
    '.bsub .bsub-trap{position:absolute;left:-9999px}' +
    '.bsub .bsub-msg{margin:18px 0 0;color:#fff}';
  document.head.appendChild(css);

  var html =
    '<input class="bsub-email" type="email" name="EMAIL" placeholder="Enter your email to Subscribe" autocomplete="email" required>' +
    '<button class="bsub-btn" type="submit" aria-label="Subscribe"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"><path d="M22 2 2 10l8 4 4 8 8-20zM10 14 22 2"/></svg></button>' +
    '<input class="bsub-trap" type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off">' +
    '<input type="hidden" name="locale" value="en">' +
    '<p class="bsub-msg" role="status"></p>';

  document.querySelectorAll('.mc4wp-form').forEach(function (old) {
    var form = document.createElement('form');
    form.className = 'bsub';
    form.innerHTML = html;
    old.replaceWith(form);

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var msg = form.querySelector('.bsub-msg');
      msg.textContent = 'Please wait...';
      try {
        var res = await fetch(ACTION + '?isAjax=1', { method: 'POST', body: new FormData(form) });
        var out = await res.json();
        if (!res.ok || !out.success) throw new Error();
                fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: new FormData(form).get('EMAIL'), page: location.pathname })
        }).catch(function () {});
        msg.textContent = 'Thanks for subscribing!';
        form.reset();
      } catch (err) {
        msg.textContent = 'Could not subscribe. Please try again.';
      }
    });
  });
})();
