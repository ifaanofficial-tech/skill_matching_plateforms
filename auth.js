/* Mangaluru Workers: login, sign up and owner-only delete (localStorage demo).
   Add <script src="auth.js"></script> just before </body> on every page. */
(function () {
  'use strict';

  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const me = () => read('mw_session', null);
  const clean = s => (s || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const ROLES = { employee: 'Employee (Worker)', seeker: 'Employee Seeker (Hiring)', admin: 'Admin' };

  async function hash(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
  }

  /* ---------- Login / Sign up screen ---------- */
  function showAuth(mode) {
    document.getElementById('mw-auth')?.remove();
    const signup = mode === 'signup';
    const roles = Object.entries(ROLES).filter(([k]) => !signup || k !== 'admin');
    const box = document.createElement('div');
    box.id = 'mw-auth';
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#f5f5f5;display:flex;overflow:auto;padding:16px';
    const field = 'width:100%;box-sizing:border-box;padding:12px 14px;margin-bottom:14px;border:2px solid #e0e0e0;border-radius:8px;font:inherit;background:#fff';
    box.innerHTML = `
      <form style="margin:auto;width:100%;max-width:380px;background:#fff;padding:28px;border-radius:14px;box-shadow:0 4px 20px rgba(0,0,0,.1)">
        <h2 style="margin:0 0 18px;color:#e65100">${signup ? 'Sign Up' : 'Login'}</h2>
        <select name="role" style="${field}">${roles.map(([k, v]) => `<option value="${k}">${signup ? '' : 'Login as '}${v}</option>`).join('')}</select>
        ${signup ? `<input name="fullname" placeholder="Your name" required style="${field}">` : ''}
        <input name="phone" placeholder="10-digit phone" style="${field}">
        <input name="password" type="password" placeholder="Password (min 6 characters)" minlength="6" required style="${field}">
        <p data-msg style="color:#c62828;margin:0 0 12px"></p>
        <button style="width:100%;padding:13px;border:0;border-radius:8px;background:#e65100;color:#fff;font:inherit;font-weight:600;cursor:pointer">${signup ? 'Create Account' : 'Login'}</button>
        <p style="text-align:center;margin:16px 0 0">
          <a href="#" data-switch style="color:#1565c0">${signup ? 'Have an account? Login' : 'New here? Sign up'}</a><br>
          <a href="#" data-close style="color:#777">Continue as visitor</a>
        </p>
      </form>`;
    document.body.appendChild(box);

    const form = box.querySelector('form');
    const msg = box.querySelector('[data-msg]');
    const sync = () => {
      const admin = form.role.value === 'admin';
      form.phone.style.display = admin ? 'none' : '';
      msg.textContent = admin && !read('mw_admin', null) ? 'First admin login: the password you enter now becomes the admin password.' : '';
    };
    form.role.onchange = sync;
    box.querySelector('[data-switch]').onclick = e => { e.preventDefault(); showAuth(signup ? 'login' : 'signup'); };
    box.querySelector('[data-close]').onclick = e => { e.preventDefault(); box.remove(); };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const role = form.role.value;
      const phone = form.phone.value.trim();
      const pass = await hash(form.password.value);
      if (role === 'admin') {
        const saved = read('mw_admin', null);
        if (saved && saved !== pass) return void (msg.textContent = 'Wrong admin password.');
        write('mw_admin', pass);
        return login({ id: 'admin', name: 'Admin', role });
      }
      if (!/^\d{10}$/.test(phone)) return void (msg.textContent = 'Enter a 10-digit phone number.');
      const users = read('mw_users', []);
      const id = role + ':' + phone;
      let user = users.find(u => u.id === id);
      if (signup) {
        if (user) return void (msg.textContent = 'This account already exists. Please login.');
        user = { id, role, phone, name: form.fullname.value.trim(), pass };
        write('mw_users', users.concat(user));
      } else if (!user || user.pass !== pass) {
        return void (msg.textContent = 'Wrong phone, password or login type.');
      }
      login({ id: user.id, name: user.name, role: user.role });
    });
    sync();
  }

  function login(user) {
    write('mw_session', user);
    location.reload();
  }

  /* ---------- Login / Logout button in the top bar ---------- */
  function addNavButton() {
    const link = Array.from(document.querySelectorAll('a')).find(a => clean(a.textContent) === 'job board');
    if (!link) return;
    const item = link.closest('li') || link;
    const copy = item.cloneNode(true);
    const a = copy.matches('a') ? copy : copy.querySelector('a');
    a.classList.remove('active');
    a.removeAttribute('id');
    a.href = '#';
    const user = me();
    a.textContent = user ? `Logout (${user.name})` : 'Login';
    a.onclick = e => {
      e.preventDefault();
      if (!user) return showAuth('login');
      localStorage.removeItem('mw_session');
      location.reload();
    };
    item.after(copy);
  }

  /* ---------- Permissions ---------- */
  const headings = root => Array.from(root.querySelectorAll('h1,h2,h3,h4,h5'))
    .filter(h => !h.closest('#mw-auth')).map(h => clean(h.textContent));

  const isDelete = el => !!el && (!!el.querySelector('[class*="trash"]') ||
    /^(delete|remove)\b/.test(clean(el.textContent)));

  function canDelete(button) {
    const user = me();
    if (!user) return false;
    if (user.role === 'admin') return true;
    let node = button.parentElement;
    while (node && node !== document.body && !headings(node).length) node = node.parentElement;
    if (!node || node === document.body) return false;
    const owners = read('mw_owners', {});
    const type = user.role === 'seeker' ? 'job' : 'worker';
    return headings(node).some(t => owners[type + ':' + t] === user.id);
  }

  function allowed(type) {
    const user = me();
    if (!user) { showAuth('login'); return false; }
    const need = type === 'job' ? 'seeker' : 'employee';
    if (user.role === 'admin' || user.role === need) return true;
    alert(`Only ${ROLES[need]} or Admin can do this.`);
    return false;
  }

  const stop = e => { e.preventDefault(); e.stopImmediatePropagation(); };

  window.addEventListener('click', e => {
    const el = e.target.closest?.('button, a, [onclick]');
    if (!el || el.closest('#mw-auth')) return;
    if (isDelete(el)) {
      if (!canDelete(el)) { stop(e); alert('You can delete only your own post.'); }
    } else if (/^add worker$/.test(clean(el.textContent)) && !el.closest('form')) {
      if (!allowed('worker')) stop(e);
    }
  }, true);

  window.addEventListener('submit', e => {
    const form = e.target;
    if (form.closest('#mw-auth')) return;
    const label = clean(e.submitter?.textContent);
    const type = /post job/.test(label) ? 'job' : /worker/.test(label) ? 'worker' : null;
    if (!type) return;
    if (!allowed(type)) return stop(e);

    /* Remember the owner: the first text box is the job title or worker name. */
    const input = form.querySelector('input[type="text"], input:not([type])');
    const title = clean(input?.value);
    if (!title || headings(document).includes(title)) return;
    const user = me();
    setTimeout(() => {
      if (!headings(document).includes(title)) return; /* the post was not saved */
      write('mw_owners', Object.assign(read('mw_owners', {}), { [type + ':' + title]: user.id }));
      refresh();
    }, 500);
  }, true);

  /* Hide delete buttons the current user is not allowed to use. */
  function refresh() {
    document.querySelectorAll('button, a').forEach(el => {
      if (!isDelete(el)) return;
      const display = canDelete(el) ? '' : 'none';
      if (el.style.display !== display) el.style.display = display;
    });
  }

  addNavButton();
  new MutationObserver(refresh).observe(document.body, { childList: true, subtree: true });
  refresh();
})();
