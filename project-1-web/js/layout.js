/**
 * Shared static header and footer for the HTML pages.
 */

(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  let session = null;
  try {
    session = JSON.parse(localStorage.getItem('temuciwidey_active_session') || 'null');
  } catch (e) {
    session = null;
  }
  const header = document.getElementById('siteHeader');
  const footer = document.getElementById('siteFooter');

  if (header) {
    header.innerHTML = `
      <nav class="navbar navbar-expand-lg navbar-dark navbar-temuciwidey sticky-top shadow-sm">
        <div class="container">
          <a class="navbar-brand" href="index.html">
            <span>Temu<span class="text-terracotta">Ciwidey</span></span>
          </a>
          <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="mainNavbar">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
              <li class="nav-item"><a class="nav-link ${currentPage === 'index.html' ? 'active' : ''}" href="index.html">Beranda</a></li>
              <li class="nav-item"><a class="nav-link" href="index.html#katalog">Katalog Layanan</a></li>
              <li class="nav-item"><a class="nav-link" href="index.html#tentang">Profil Perusahaan</a></li>
              <li class="nav-item ${session ? '' : 'd-none'}" id="navDashboardItem"><a class="nav-link ${currentPage === 'dashboard.html' ? 'active' : ''}" href="dashboard.html">Menu Utama</a></li>
            </ul>
            <div class="${session ? 'd-none' : 'd-flex'} align-items-center gap-2" id="navGuestActions">
              <a href="register.html" class="btn btn-outline-light btn-sm px-3 ${currentPage === 'register.html' ? 'active' : ''}">Daftar</a>
              <a href="login.html" class="btn btn-terracotta btn-sm px-3">Masuk</a>
            </div>
            <div class="${session ? 'd-flex' : 'd-none'} flex-wrap align-items-center gap-2" id="navAuthActions">
              <span class="text-white-50 small me-1" id="navUserBadge"></span>
              <a href="dashboard.html" class="btn btn-outline-light btn-sm px-3">Dashboard</a>
              <button type="button" class="btn btn-terracotta btn-sm px-3" id="navLogoutBtn">Keluar</button>
            </div>
          </div>
        </div>
      </nav>`;
  }

  if (footer) {
    footer.innerHTML = `
      <footer class="footer-temuciwidey pt-5">
        <div class="container pb-4">
          <div class="row g-4">
            <div class="col-lg-5">
              <div class="d-flex align-items-center gap-2 mb-3">
                <span class="d-inline-flex align-items-center justify-content-center rounded-3 bg-terracotta text-white" style="width:34px;height:34px;"><i class="bi bi-compass-fill"></i></span>
                <span class="h5 mb-0 fw-bold text-white">Temu<span class="text-terracotta">Ciwidey</span></span>
              </div>
              <p class="small text-white-50 mb-3">Portal informasi &amp; layanan terpadu ekosistem wisata Ciwidey: Paket Wisata Alam, Jasa Dokumentasi Lapangan (Foto &amp; Drone), serta Pemesanan E-Ticket Destinasi dalam satu katalog terstruktur.</p>
              <div class="d-flex flex-wrap gap-2 small">
                <span class="badge bg-deep-pine border border-secondary-subtle px-2 py-1">Paket Wisata</span>
                <span class="badge bg-tea-leaf px-2 py-1">Jasa Dokumentasi</span>
                <span class="badge bg-terracotta px-2 py-1">Tiket Wisata</span>
              </div>
            </div>
            <div class="col-6 col-lg-3">
              <h6 class="text-white fw-bold mb-3">Navigasi Portal</h6>
              <ul class="list-unstyled small d-grid gap-2 mb-0">
                <li><a href="index.html" class="text-white-50 text-decoration-none">Halaman Utama</a></li>
                <li><a href="index.html#katalog" class="text-white-50 text-decoration-none">Katalog Layanan</a></li>
                <li><a href="register.html" class="text-white-50 text-decoration-none">Registrasi Akun</a></li>
                <li><a href="login.html" class="text-white-50 text-decoration-none">Login Pengelola</a></li>
                <li><a href="dashboard.html" class="text-white-50 text-decoration-none">Menu Utama (Dashboard)</a></li>
              </ul>
            </div>
            <div class="col-6 col-lg-4">
              <h6 class="text-white fw-bold mb-3">Informasi Operasional</h6>
              <ul class="list-unstyled small text-white-50 d-grid gap-2 mb-0">
                <li><i class="bi bi-geo-alt-fill text-terracotta me-2"></i>Jl. Raya Ciwidey - Patengan KM 12, Kab. Bandung</li>
                <li><i class="bi bi-clock-fill text-terracotta me-2"></i>Setiap Hari, 07.00 - 18.00 WIB</li>
                <li><i class="bi bi-whatsapp text-terracotta me-2"></i>+62 812-2420-11015 (Admin TemuCiwidey)</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="footer-copyright-bar py-3"><div class="container text-center"><span>@Copyright by 242011015_Salsa Nur Maulani_TIF RP 24 F</span></div></div>
      </footer>`;
  }

  const userBadge = document.getElementById('navUserBadge');
  if (session && userBadge) userBadge.textContent = `Halo, ${session.nama}`;

  const logoutButton = document.getElementById('navLogoutBtn');
  if (logoutButton) {
    logoutButton.addEventListener('click', function () {
      localStorage.removeItem('temuciwidey_active_session');
      window.location.href = 'login.html';
    });
  }
})();
