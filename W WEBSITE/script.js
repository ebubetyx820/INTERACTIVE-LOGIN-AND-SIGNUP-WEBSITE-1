(function() {
  // ----- get elements -----
  const loginTab = document.getElementById('loginTab');
  const signupTab = document.getElementById('signupTab');
  const loginFormDiv = document.getElementById('loginForm');
  const signupFormDiv = document.getElementById('signupForm');
  const messageArea = document.getElementById('messageArea');

  // switch link spans
  const switchToSignup = document.getElementById('switchToSignup');
  const switchToLogin = document.getElementById('switchToLogin');

  // inputs
  const loginEmail = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');

  const signupName = document.getElementById('signupName');
  const signupEmail = document.getElementById('signupEmail');
  const signupPassword = document.getElementById('signupPassword');
  const signupConfirm = document.getElementById('signupConfirm');

  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');

  // ----- helper: clear message -----
  function setMessage(msg, isSuccess = false) {
    messageArea.textContent = msg || '';
    if (isSuccess) {
      messageArea.classList.add('success-msg');
    } else {
      messageArea.classList.remove('success-msg');
    }
    // auto-clear after 3.5 sec for success messages (optional)
    if (isSuccess && msg) {
      setTimeout(() => {
        if (messageArea.textContent === msg) {
          messageArea.textContent = '';
          messageArea.classList.remove('success-msg');
        }
      }, 3200);
    }
  }

  // ----- toggle active tab & form visibility -----
  function showLogin() {
    loginFormDiv.style.display = 'block';
    signupFormDiv.style.display = 'none';
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    loginTab.setAttribute('aria-pressed', 'true');
    signupTab.setAttribute('aria-pressed', 'false');
    setMessage(''); // clear any old messages
  }

  function showSignup() {
    loginFormDiv.style.display = 'none';
    signupFormDiv.style.display = 'block';
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    signupTab.setAttribute('aria-pressed', 'true');
    loginTab.setAttribute('aria-pressed', 'false');
    setMessage('');
  }

  // ----- event listeners for tabs & links -----
  loginTab.addEventListener('click', showLogin);
  signupTab.addEventListener('click', showSignup);
  switchToSignup.addEventListener('click', showSignup);
  switchToLogin.addEventListener('click', showLogin);

  // ----- email validation helper (basic) -----
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ----- LOGIN handler -----
  function handleLogin(e) {
    e.preventDefault();   // avoid any form-like refresh

    const email = loginEmail.value.trim();
    const password = loginPassword.value;

    // simple validations
    if (!email || !password) {
      setMessage('⚠️ both email and password required');
      return;
    }
    if (!isValidEmail(email)) {
      setMessage('📧 please enter a valid email (e.g., name@domain.com)');
      return;
    }
    if (password.length < 3) {  // just a lightweight check, you can set any rule
      setMessage('🔐 password must be at least 3 characters');
      return;
    }

    // if all good – interactive welcome
    setMessage(`✅ welcome back, ${email.split('@')[0]}! (demo login)`, true);

    // optional: clear fields to simulate "logged in"
    // (we don't clear to keep demo friendly, but you could)
    // loginEmail.value = ''; loginPassword.value = '';   // (optional)
  }

  // ----- SIGNUP handler -----
  function handleSignup(e) {
    e.preventDefault();

    const name = signupName.value.trim();
    const email = signupEmail.value.trim();
    const pwd = signupPassword.value;
    const confirm = signupConfirm.value;

    // reset message
    setMessage('');

    // validations
    if (!name) {
      setMessage('👤 please enter your full name');
      return;
    }
    if (!email) {
      setMessage('📧 email address is required');
      return;
    }
    if (!isValidEmail(email)) {
      setMessage('📧 please use a valid email (e.g., name@domain.com)');
      return;
    }
    if (pwd.length < 6) {
      setMessage('🔒 password must be at least 6 characters');
      return;
    }
    if (pwd !== confirm) {
      setMessage('❌ passwords do not match');
      return;
    }

    // success
    setMessage(`🎉 welcome, ${name}! account created (demo)`, true);

    // optional auto-switch to login after a short delay (UX)
    setTimeout(() => {
      // if message still matches, switch to login
      if (messageArea.textContent.includes('welcome')) {
        showLogin();
        // optional: prefill login email for convenience
        loginEmail.value = email;
        loginPassword.value = '';   // but keep password empty for security
        setMessage('✨ try logging in with your email', true);
      }
    }, 1600);
  }

  // attach click listeners to buttons
  loginBtn.addEventListener('click', handleLogin);
  signupBtn.addEventListener('click', handleSignup);

  // also allow enter key on inputs (just basic – click triggers)
  function handleKeyPress(e) {
    if (e.key === 'Enter') {
      if (loginFormDiv.style.display !== 'none') {
        handleLogin(e);
      } else {
        handleSignup(e);
      }
    }
  }
  document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && (e.target.tagName !== 'BUTTON')) {
      e.preventDefault();  // avoid accidental form reload
      if (loginFormDiv.style.display !== 'none') {
        loginBtn.click();
      } else {
        signupBtn.click();
      }
    }
  });

  // small UX: clear message when user starts typing in any field
  const allInputs = [loginEmail, loginPassword, signupName, signupEmail, signupPassword, signupConfirm];
  allInputs.forEach(input => {
    input.addEventListener('input', () => {
      if (messageArea.textContent) setMessage('');
    });
  });

  // demo: add a simple mock "forgot password?" not needed, but we keep clean.

  // ensure the initial state (sometimes browser may restore values)
  showLogin();

  // extra: toggle aria-pressed on tabs via click (already done)
})();