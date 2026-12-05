/* Front-end only demo auth (localStorage). OTP shown on screen as a toast. */
const $ = (id) => document.getElementById(id);
WatchScene($('scene'), 'login');

// 3D tilt on login card
const card = $('card');
document.addEventListener('mousemove', (e) => {
  const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
  card.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
});

const getUsers = () => JSON.parse(localStorage.getItem('tl_users') || '{}');
const saveUsers = (u) => localStorage.setItem('tl_users', JSON.stringify(u));
async function hash(s) {
  try {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
  } catch { return btoa(s); }
}

let mode = 'login', pending = null, otpCode = null, otpExpiry = 0;

const views = {
  login:    { title: 'Welcome Back',    show: ['fEmail', 'fPass'], btn: 'Login',
              links: '<a data-go="register">Create account</a><a data-go="forgot">Forgot password?</a>' },
  register: { title: 'Create Account',  show: ['fName', 'fEmail', 'fPass'], btn: 'Send OTP',
              links: '<a data-go="login">Already have account? Login</a>' },
  verify:   { title: 'Verify Email',    show: ['fOtp'], btn: 'Verify & Create Account',
              links: '<a data-act="resend">Resend OTP</a><a data-go="login">Back</a>' },
  forgot:   { title: 'Forgot Password', show: ['fEmail'], btn: 'Send OTP',
              links: '<a data-go="login">Back to login</a>' },
  reset:    { title: 'Reset Password',  show: ['fOtp', 'fPass'], btn: 'Change Password',
              links: '<a data-act="resend">Resend OTP</a><a data-go="login">Back</a>' }
};

function setMode(m, text = '', ok = false) {
  mode = m; const v = views[m];
  $('mTitle').textContent = v.title;
  ['fName', 'fEmail', 'fPass', 'fOtp'].forEach((id) => ($(id).style.display = v.show.includes(id) ? 'block' : 'none'));
  $('eye').style.display = v.show.includes('fPass') ? 'block' : 'none';
  $('fPass').placeholder = m === 'reset' ? 'New Password' : 'Password';
  $('mSubmit').textContent = v.btn; $('mLinks').innerHTML = v.links;
  msg(text, ok);
}
const msg = (t, ok) => { $('mMsg').textContent = t || ''; $('mMsg').className = 'msg' + (ok ? ' ok' : ''); };

function sendOtp(email) {
  otpCode = String(Math.floor(100000 + Math.random() * 900000)); otpExpiry = Date.now() + 10 * 60000;
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML = `📧 Demo email to ${email}<br>Your OTP is:<b>${otpCode}</b><small style="opacity:.5">(Real Gmail OTP-ku backend venum)</small>`;
  document.body.appendChild(t); setTimeout(() => t.remove(), 20000);
}
function checkOtp(v) {
  if (!otpCode) return 'OTP illa. Resend pannunga.';
  if (Date.now() > otpExpiry) return 'OTP expire aayiduchu.';
  if (v !== otpCode) return 'OTP thappu.';
  otpCode = null; return null;
}

$('eye').onclick = () => ($('fPass').type = $('fPass').type === 'password' ? 'text' : 'password');

$('mSubmit').onclick = async () => {
  const email = $('fEmail').value.trim().toLowerCase(), pass = $('fPass').value, otp = $('fOtp').value.trim(), name = $('fName').value.trim();
  const users = getUsers();
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (mode === 'login') {
    const u = users[email];
    if (!u || u.pass !== (await hash(pass))) return msg('Email illa password thappu.');
    localStorage.setItem('tl_session', JSON.stringify({ name: u.name, email })); location.href = 'index.html';
  }
  else if (mode === 'register') {
    if (!name || !okEmail || pass.length < 6) return msg('Name, valid email, password (min 6) venum.');
    if (users[email]) return msg('Intha email already register aagiduchu.');
    pending = { name, email, pass: await hash(pass) }; sendOtp(email);
    setMode('verify', 'OTP anuppiyaachu (screen top-right paarunga).', true);
  }
  else if (mode === 'verify') {
    const e = checkOtp(otp); if (e) return msg(e);
    users[pending.email] = { name: pending.name, pass: pending.pass }; saveUsers(users);
    localStorage.setItem('tl_session', JSON.stringify({ name: pending.name, email: pending.email })); location.href = 'index.html';
  }
  else if (mode === 'forgot') {
    if (!users[email]) return msg('Intha email-la account illa.');
    pending = { email }; sendOtp(email);
    setMode('reset', 'OTP anuppiyaachu (screen top-right paarunga).', true);
  }
  else if (mode === 'reset') {
    const e = checkOtp(otp); if (e) return msg(e);
    if (pass.length < 6) return msg('Password min 6 characters.');
    users[pending.email].pass = await hash(pass); saveUsers(users);
    $('fPass').value = ''; $('fOtp').value = ''; setMode('login', 'Password maathiyaachu. Ippo login pannunga.', true);
  }
};

$('mLinks').onclick = (e) => {
  if (e.target.dataset.go) setMode(e.target.dataset.go);
  if (e.target.dataset.act === 'resend' && pending) { sendOtp(pending.email); msg('Pudhu OTP anuppiyaachu.', true); }
};

setMode('login');