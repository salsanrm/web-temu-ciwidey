/**
 * Modul Autentikasi & Validasi Client-Side TemuCiwidey
 * - Validasi form registrasi dan login di sisi browser
 * - Proteksi tampilan dashboard dan logout
 */

(function () {
  const USERS_KEY = 'temuciwidey_registered_users';
  const SESSION_KEY = 'temuciwidey_active_session';

  // Akun default demo untuk keperluan pengujian UTS
  const DEFAULT_ACCOUNTS = [
    {
      nama: 'Salsa Nur Maulani',
      username: 'admin',
      whatsapp: '0812242011015',
      password: 'ciwidey2026',
      role: 'admin'
    },
    {
      nama: 'Salsa Nur Maulani',
      username: 'salsa@temuciwidey.id',
      whatsapp: '0812242011015',
      password: '242011015',
      role: 'user'
    }
  ];

  function getRegisteredUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveRegisteredUser(user) {
    const users = getRegisteredUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      const session = raw ? JSON.parse(raw) : null;
      if (!session || typeof session !== 'object') return null;
      return {
        ...session,
        role: session.role === 'admin' ||
          (typeof session.username === 'string' && session.username.toLowerCase() === 'admin')
          ? 'admin'
          : 'user'
      };
    } catch (e) {
      return null;
    }
  }

  function setSession(user) {
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        nama: user.nama,
        username: user.username,
        role: user.role === 'admin' ? 'admin' : 'user',
        loginAt: new Date().toISOString()
      })
    );
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function showAlert(el, type, htmlMessage) {
    if (!el) return;
    el.className = `alert alert-${type}`;
    el.innerHTML = htmlMessage;
    el.classList.remove('d-none');
  }

  // Sinkronisasi tampilan Navbar berdasarkan status login
  function syncNavbarAuth() {
    const session = getSession();
    const navGuest = document.getElementById('navGuestActions');
    const navAuth = document.getElementById('navAuthActions');
    const navDashItem = document.getElementById('navDashboardItem');
    const navUserBadge = document.getElementById('navUserBadge');
    const navLogoutBtn = document.getElementById('navLogoutBtn');

    if (session) {
      if (navGuest) navGuest.classList.add('d-none');
      if (navAuth) {
        navAuth.classList.remove('d-none');
        navAuth.classList.add('d-flex');
      }
      if (navDashItem) navDashItem.classList.remove('d-none');
      if (navUserBadge) {
        const role = session.role === 'admin' ? 'Admin' : 'User';
        navUserBadge.textContent = `Halo, ${session.nama} (${role})`;
      }
    } else {
      if (navGuest) navGuest.classList.remove('d-none');
      if (navAuth) {
        navAuth.classList.add('d-none');
        navAuth.classList.remove('d-flex');
      }
      if (navDashItem) navDashItem.classList.add('d-none');
    }

    if (navLogoutBtn) {
      navLogoutBtn.addEventListener('click', function () {
        clearSession();
        window.location.href = 'login.html';
      });
    }
  }

  // Halaman Registrasi: Validasi kelengkapan input & kesesuaian konfirmasi kata sandi
  function initRegisterForm() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    const alertBox = document.getElementById('registerAlert');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const nama = document.getElementById('regNama').value.trim();
      const username = document.getElementById('regUsername').value.trim();
      const whatsapp = document.getElementById('regWhatsapp').value.trim();
      const password = document.getElementById('regPassword').value;
      const confirmPassword = document.getElementById('regConfirmPassword').value;

      if (!nama || !username || !whatsapp || !password || !confirmPassword) {
        showAlert(
          alertBox,
          'danger',
          '<i class="bi bi-exclamation-circle-fill me-2"></i>Seluruh kolom formulir pendaftaran wajib diisi.'
        );
        return;
      }

      if (username.length < 3 || /\s/.test(username)) {
        showAlert(
          alertBox,
          'danger',
          '<i class="bi bi-exclamation-circle-fill me-2"></i>Email / Username minimal 3 karakter dan tidak boleh mengandung spasi.'
        );
        return;
      }

      if (!/^[0-9+\-\s]{9,16}$/.test(whatsapp)) {
        showAlert(
          alertBox,
          'danger',
          '<i class="bi bi-exclamation-circle-fill me-2"></i>Nomor WhatsApp tidak valid (gunakan 9-16 digit angka).'
        );
        return;
      }

      if (password.length < 6) {
        showAlert(
          alertBox,
          'danger',
          '<i class="bi bi-exclamation-circle-fill me-2"></i>Kata sandi minimal terdiri dari 6 karakter.'
        );
        return;
      }

      if (password !== confirmPassword) {
        showAlert(
          alertBox,
          'danger',
          '<i class="bi bi-exclamation-circle-fill me-2"></i>Konfirmasi kata sandi tidak cocok dengan kata sandi.'
        );
        return;
      }

      const allAccounts = DEFAULT_ACCOUNTS.concat(getRegisteredUsers());
      const alreadyExists = allAccounts.some(
        (acc) => acc.username.toLowerCase() === username.toLowerCase()
      );

      if (alreadyExists) {
        showAlert(
          alertBox,
          'warning',
          '<i class="bi bi-info-circle-fill me-2"></i>Email / Username tersebut sudah terdaftar. Silakan gunakan yang lain atau langsung masuk.'
        );
        return;
      }

      saveRegisteredUser({ nama, username, whatsapp, password, role: 'user' });
      showAlert(
        alertBox,
        'success',
        '<i class="bi bi-check-circle-fill me-2"></i>Pendaftaran berhasil! Mengarahkan ke halaman Login...'
      );
      form.reset();

      setTimeout(function () {
        window.location.href = 'login.html';
      }, 1200);
    });
  }

  // Halaman Login: Validasi kredensial menggunakan struktur percabangan if / else JavaScript
  function initLoginForm() {
    const form = document.getElementById('loginForm');
    if (!form) return;

    const alertBox = document.getElementById('loginAlert');
    const toggleBtn = document.getElementById('toggleLoginPassword');
    const passInput = document.getElementById('loginPassword');

    if (toggleBtn && passInput) {
      toggleBtn.addEventListener('click', function () {
        const isPassword = passInput.type === 'password';
        passInput.type = isPassword ? 'text' : 'password';
        toggleBtn.innerHTML = isPassword
          ? '<i class="bi bi-eye-slash"></i>'
          : '<i class="bi bi-eye"></i>';
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const usernameInput = document.getElementById('loginUsername').value.trim();
      const passwordInput = document.getElementById('loginPassword').value;

      // Struktur percabangan if / else sesuai ketentuan soal UTS & PRD
      if (usernameInput === '' || passwordInput === '') {
        showAlert(
          alertBox,
          'danger',
          '<i class="bi bi-exclamation-triangle-fill me-2"></i>Username/Email dan Password tidak boleh kosong!'
        );
      } else {
        const allAccounts = DEFAULT_ACCOUNTS.concat(getRegisteredUsers());
        const matchedAccount = allAccounts.find(
          (acc) =>
            acc.username.toLowerCase() === usernameInput.toLowerCase() &&
            acc.password === passwordInput
        );

        if (matchedAccount) {
          setSession(matchedAccount);
          showAlert(
            alertBox,
            'success',
            '<i class="bi bi-check-circle-fill me-2"></i>Login berhasil! Mengarahkan ke Halaman Menu Utama...'
          );
          window.location.href = 'dashboard.html';
        } else {
          showAlert(
            alertBox,
            'danger',
            '<i class="bi bi-shield-x me-2"></i>Username/Email atau Password salah! Silakan periksa kembali kredensial Anda.'
          );
        }
      }
    });
  }

  // Halaman Dashboard: Proteksi Akses & Tombol Logout
  function initDashboardGuard() {
    const dashboardTable = document.getElementById('dashboardTableBody');
    if (!dashboardTable) return;

    const session = getSession();
    if (!session) {
      window.location.href = 'login.html';
      return;
    }

    const nameEl = document.getElementById('dashboardUserName');
    const handleEl = document.getElementById('dashboardUserHandle');
    const roleEl = document.getElementById('dashboardUserRole');
    const logoutBtn = document.getElementById('dashboardLogoutBtn');

    window.TEMUCIWIDEY_SESSION = session;
    if (nameEl) nameEl.textContent = session.nama;
    if (handleEl) handleEl.textContent = session.username;
    if (roleEl) {
      const isAdmin = session.role === 'admin';
      roleEl.innerHTML = isAdmin
        ? '<i class="bi bi-shield-lock-fill me-1"></i>Role: Admin Pengelola'
        : '<i class="bi bi-person-check-fill me-1"></i>Role: User Terdaftar';
      roleEl.classList.toggle('bg-terracotta', isAdmin);
      roleEl.classList.toggle('text-white', isAdmin);
      roleEl.classList.toggle('bg-tea-mist', !isAdmin);
      roleEl.classList.toggle('text-deep-pine', !isAdmin);
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', function () {
        clearSession();
        window.location.href = 'login.html';
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncNavbarAuth();
    initRegisterForm();
    initLoginForm();
    initDashboardGuard();
  });
})();
