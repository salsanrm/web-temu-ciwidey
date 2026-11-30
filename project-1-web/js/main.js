/**
 * Logika Antarmuka Utama TemuCiwidey
 * - Katalog Halaman Utama + Filter Kategori & Pencarian
 * - Halaman Detail Layanan Dinamis via ?id=...
 * - Statistik, tabel inventaris, dan CRUD dashboard
 */

(function () {
  const SERVICES_KEY = 'temuciwidey_services';
  const FALLBACK_IMAGE = 'assets/images/trp-kawah-putih.jpg';
  const defaultServices = Array.isArray(window.TEMUCIWIDEY_SERVICES)
    ? window.TEMUCIWIDEY_SERVICES
    : [];

  function loadInitialServices() {
    try {
      const stored = localStorage.getItem(SERVICES_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (error) {
      console.warn('Data localStorage rusak, menggunakan data bawaan:', error);
      localStorage.removeItem(SERVICES_KEY);
    }
    return JSON.parse(JSON.stringify(defaultServices));
  }

  const services = loadInitialServices();

  function sanitizeImagePath(path) {
    const raw = typeof path === 'string' ? path.trim() : '';
    if (!raw) return FALLBACK_IMAGE;
    if (/^(assets\/|https?:\/\/)/i.test(raw)) return raw;
    return FALLBACK_IMAGE;
  }

  function formatRupiah(nominal) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(nominal);
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function getKategoriMeta(kategori) {
    const map = {
      paket_wisata: { label: 'Paket Wisata', className: 'badge-cat-paket' },
      jasa_dokumentasi: { label: 'Jasa Dokumentasi', className: 'badge-cat-dok' },
      tiket_wisata: { label: 'Tiket Wisata', className: 'badge-cat-tiket' }
    };
    return map[kategori] || { label: kategori, className: 'bg-secondary text-white' };
  }

  function getStatusMeta(status) {
    const map = {
      tersedia: { label: 'Tersedia', className: 'badge-status-tersedia' },
      kuota_terbatas: { label: 'Kuota Terbatas', className: 'badge-status-terbatas' },
      habis: { label: 'Habis', className: 'badge-status-habis' }
    };
    return map[status] || { label: status, className: 'bg-secondary text-white' };
  }

  // 1. Halaman Utama: Katalog Kartu Layanan + Filter Kategori
  function initLandingCatalog() {
    const grid = document.getElementById('serviceCatalogGrid');
    if (!grid) return;

    const emptyState = document.getElementById('catalogEmptyState');
    const searchInput = document.getElementById('catalogSearchInput');
    const filterButtons = document.querySelectorAll('#categoryFilterGroup .filter-btn');
    const resetBtn = document.getElementById('resetCatalogFilterBtn');

    let activeCategory = 'semua';
    let searchQuery = '';

    function renderCards() {
      const filtered = services.filter((item) => {
        const matchCategory =
          activeCategory === 'semua' || item.kategori === activeCategory;
        const q = searchQuery.toLowerCase();
        const matchSearch =
          q === '' ||
          item.nama_layanan.toLowerCase().includes(q) ||
          item.kode_layanan.toLowerCase().includes(q) ||
          item.lokasi.toLowerCase().includes(q);
        return matchCategory && matchSearch;
      });

      if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('d-none');
        return;
      }

      emptyState.classList.add('d-none');
      grid.innerHTML = filtered
        .map((item) => {
          const catMeta = getKategoriMeta(item.kategori);
          const statusMeta = getStatusMeta(item.status);
          const safeImg = sanitizeImagePath(item.gambar);
          return `
            <div class="col">
              <article class="card service-card h-100">
                <div class="service-card-img-wrap">
                  <img src="${escapeHtml(safeImg)}" alt="${escapeHtml(item.nama_layanan)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                  <span class="service-code-chip">${escapeHtml(item.kode_layanan)}</span>
                </div>
                <div class="card-body d-flex flex-column p-4">
                  <div class="d-flex justify-content-between align-items-center gap-2 mb-2">
                    <span class="badge rounded-pill ${catMeta.className} px-3 py-1">${catMeta.label}</span>
                    <span class="badge rounded-pill ${statusMeta.className} px-2 py-1">${statusMeta.label}</span>
                  </div>
                  <h5 class="card-title fw-bold text-deep-pine mb-2">${escapeHtml(item.nama_layanan)}</h5>
                  <p class="small text-muted mb-3">
                    <i class="bi bi-geo-alt-fill text-terracotta me-1"></i>${escapeHtml(item.lokasi)}
                  </p>
                  <div class="mt-auto pt-3 border-top">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                      <div>
                        <small class="text-muted d-block">Mulai dari</small>
                        <span class="fw-bold text-terracotta mb-0" style="font-size: 1.08rem;">${formatRupiah(item.harga)}</span>
                      </div>
                      <div class="text-end">
                        <small class="text-muted d-block"><i class="bi bi-clock me-1"></i>Durasi / Berlaku</small>
                        <span class="small fw-semibold text-charcoal">${escapeHtml(item.durasi_atau_berlaku)}</span>
                      </div>
                    </div>
                    <div class="d-grid">
                      <a href="detail.html?id=${item.id}" class="btn btn-pine">
                        <i class="bi bi-info-circle me-1"></i>Lihat Detail
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          `;
        })
        .join('');
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', function () {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-category') || 'semua';
        renderCards();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value.trim();
        renderCards();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        activeCategory = 'semua';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        filterButtons.forEach((b) => {
          b.classList.toggle('active', b.getAttribute('data-category') === 'semua');
        });
        renderCards();
      });
    }

    renderCards();
  }

  // 2. Halaman Detail Informasi Layanan Dinamis
  function renderCategorySpecificContent(item) {
    const d = item.detail_khusus || {};

    if (item.kategori === 'paket_wisata') {
      const rundownList = Array.isArray(d.rundown_singkat) ? d.rundown_singkat : [];
      const excludeList = Array.isArray(d.fasilitas_exclude) ? d.fasilitas_exclude : [];
      const rundownHtml = rundownList.length
        ? rundownList
            .map((step) => `<div class="timeline-item small text-charcoal">${escapeHtml(step)}</div>`)
            .join('')
        : '<div class="small text-muted">Rundown lengkap akan disesuaikan saat konfirmasi jadwal dengan koordinator trip.</div>';
      const excludeHtml = excludeList.length
        ? excludeList.map((ex) => `<li>${escapeHtml(ex)}</li>`).join('')
        : '<li>Keperluan pribadi di luar fasilitas tercantum</li>';

      return `
        <h5 class="fw-bold text-deep-pine mb-3">
          <i class="bi bi-signpost-2-fill text-terracotta me-2"></i>Informasi Paket Wisata Ciwidey
        </h5>
        <div class="mb-3">
          <div class="small fw-bold text-muted text-uppercase mb-1">Rute Destinasi</div>
          <p class="mb-0 text-charcoal">${escapeHtml(d.rute_destinasi || item.lokasi)}</p>
        </div>
        <div class="mb-3">
          <div class="small fw-bold text-muted text-uppercase mb-2">Rundown Singkat</div>
          ${rundownHtml}
        </div>
        <div class="row g-3">
          <div class="col-md-6">
            <div class="p-3 rounded-3 bg-tea-mist h-100">
              <div class="small fw-bold text-deep-pine mb-1"><i class="bi bi-geo-fill me-1"></i>Titik Kumpul Ciwidey</div>
              <div class="small text-charcoal">${escapeHtml(d.titik_kumpul || 'Area Wisata Ciwidey (sesuai kesepakatan)')}</div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="p-3 rounded-3 border h-100">
              <div class="small fw-bold text-terracotta mb-1"><i class="bi bi-x-circle me-1"></i>Tidak Termasuk (Exclude)</div>
              <ul class="small text-muted ps-3 mb-0">${excludeHtml}</ul>
            </div>
          </div>
        </div>
      `;
    }

    if (item.kategori === 'jasa_dokumentasi') {
      return `
        <h5 class="fw-bold text-deep-pine mb-3">
          <i class="bi bi-camera-reels-fill text-terracotta me-2"></i>Spesifikasi Jasa Dokumentasi
        </h5>
        <div class="row g-3">
          <div class="col-md-6">
            <div class="p-3 rounded-3 bg-tea-mist h-100">
              <div class="small fw-bold text-deep-pine mb-1">Durasi Sesi Liputan</div>
              <div class="small text-charcoal">${escapeHtml(d.durasi_sesi || item.durasi_atau_berlaku)}</div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="p-3 rounded-3 bg-tea-mist h-100">
              <div class="small fw-bold text-deep-pine mb-1">Jumlah File Foto / Video Edited</div>
              <div class="small text-charcoal">${escapeHtml(d.jumlah_output || '-')}</div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="p-3 rounded-3 border h-100">
              <div class="small fw-bold text-terracotta mb-1">Perangkat yang Digunakan</div>
              <div class="small text-charcoal">${escapeHtml(d.perangkat || '-')}</div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="p-3 rounded-3 border h-100">
              <div class="small fw-bold text-terracotta mb-1">Area Liputan Ciwidey</div>
              <div class="small text-charcoal">${escapeHtml(d.area_liputan || item.lokasi)}</div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <h5 class="fw-bold text-deep-pine mb-3">
        <i class="bi bi-ticket-detailed-fill text-terracotta me-2"></i>Ketentuan E-Ticket &amp; Destinasi
      </h5>
      <div class="row g-3">
        <div class="col-md-6">
          <div class="p-3 rounded-3 bg-tea-mist h-100">
            <div class="small fw-bold text-deep-pine mb-1">Lokasi Destinasi / Wahana</div>
            <div class="small text-charcoal">${escapeHtml(d.lokasi_wahana || item.lokasi)}</div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="p-3 rounded-3 bg-tea-mist h-100">
            <div class="small fw-bold text-deep-pine mb-1">Jam Operasional</div>
            <div class="small text-charcoal">${escapeHtml(d.jam_operasional || '-')}</div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="p-3 rounded-3 border h-100">
            <div class="small fw-bold text-terracotta mb-1">Ketentuan Penukaran E-Ticket</div>
            <div class="small text-charcoal">${escapeHtml(d.ketentuan_eticket || '-')}</div>
          </div>
        </div>
        <div class="col-md-6">
          <div class="p-3 rounded-3 border h-100">
            <div class="small fw-bold text-terracotta mb-1">Masa Berlaku Tiket</div>
            <div class="small text-charcoal">${escapeHtml(d.masa_berlaku || item.durasi_atau_berlaku)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function initDetailPage() {
    const contentWrapper = document.getElementById('detailContentWrapper');
    const notFoundBox = document.getElementById('detailNotFound');
    if (!contentWrapper || !notFoundBox) return;

    const params = new URLSearchParams(window.location.search);
    const idParam = parseInt(params.get('id') || '', 10);
    const item = services.find((svc) => svc.id === idParam);

    if (!item) {
      notFoundBox.classList.remove('d-none');
      return;
    }

    contentWrapper.classList.remove('d-none');

    const catMeta = getKategoriMeta(item.kategori);
    const statusMeta = getStatusMeta(item.status);

    document.title = `${item.nama_layanan} — TemuCiwidey`;
    document.getElementById('detailBreadcrumbName').textContent = item.kode_layanan;

    const imgEl = document.getElementById('detailImage');
    imgEl.src = sanitizeImagePath(item.gambar);
    imgEl.alt = item.nama_layanan;
    imgEl.onerror = function () {
      imgEl.onerror = null;
      imgEl.src = FALLBACK_IMAGE;
    };

    document.getElementById('detailKode').textContent = item.kode_layanan;
    document.getElementById('detailKodeSide').textContent = item.kode_layanan;

    const catBadge = document.getElementById('detailKategoriBadge');
    catBadge.textContent = catMeta.label;
    catBadge.className = `badge px-3 py-2 ${catMeta.className}`;

    const statusBadge = document.getElementById('detailStatusBadge');
    statusBadge.textContent = statusMeta.label;
    statusBadge.className = `badge px-3 py-2 ${statusMeta.className}`;

    document.getElementById('detailNama').textContent = item.nama_layanan;
    document.getElementById('detailLokasi').textContent = item.lokasi;
    document.getElementById('detailDeskripsi').textContent = item.deskripsi;
    document.getElementById('detailHarga').textContent = formatRupiah(item.harga);
    document.getElementById('detailHargaUnit').textContent = item.harga_satuan || '';
    document.getElementById('detailDurasi').textContent = item.durasi_atau_berlaku;
    document.getElementById('detailKuota').textContent = item.kapasitas_atau_kuota;

    const fasilitasBox = document.getElementById('detailFasilitasList');
    fasilitasBox.innerHTML = item.fasilitas_include
      .map(
        (f) => `
          <div class="col-sm-6">
            <div class="d-flex align-items-center gap-2 p-2 rounded-3 bg-light border small">
              <i class="bi bi-check-circle-fill text-tea-leaf"></i>
              <span>${escapeHtml(f)}</span>
            </div>
          </div>
        `
      )
      .join('');

    document.getElementById('detailCategorySpecificBox').innerHTML =
      renderCategorySpecificContent(item);

    // Modal simulasi pemesanan
    const bookingBtn = document.getElementById('openBookingSimBtn');
    if (bookingBtn && item.status === 'habis') {
      bookingBtn.disabled = true;
      bookingBtn.innerHTML = '<i class="bi bi-x-circle me-2"></i>Kuota Layanan Habis';
    }

    const simTanggalInput = document.getElementById('simTanggal');
    if (simTanggalInput) {
      simTanggalInput.min = new Date().toISOString().split('T')[0];
    }

    document.getElementById('modalServiceTitle').textContent = `${item.kode_layanan} — ${item.nama_layanan}`;
    document.getElementById('modalServicePrice').textContent = `${formatRupiah(item.harga)} ${item.harga_satuan || ''}`;

    const simForm = document.getElementById('bookingSimulationForm');
    const simResult = document.getElementById('simResultBox');
    if (simForm && simResult) {
      simForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const nama = document.getElementById('simNamaPemesan').value.trim();
        const tanggal = document.getElementById('simTanggal').value;
        const jumlah = Math.max(1, parseInt(document.getElementById('simJumlah').value || '1', 10));
        const total = jumlah * item.harga;

        simResult.classList.remove('d-none');
        simResult.innerHTML = `
          <strong>Ringkasan Simulasi Pemesanan:</strong><br>
          Pemesan: ${escapeHtml(nama)}<br>
          Tanggal: ${escapeHtml(tanggal)}<br>
          Jumlah: ${jumlah} unit/pax<br>
          Estimasi Total: <strong>${formatRupiah(total)}</strong>
        `;
      });
    }
  }

  // 3. Halaman Dashboard (Menu Utama): Statistik & Tabel Inventaris
  function initDashboardInventory() {
    const tbody = document.getElementById('dashboardTableBody');
    if (!tbody) return;

    const totalEl = document.getElementById('statTotalLayanan');
    const paketEl = document.getElementById('statPaketWisata');
    const dokEl = document.getElementById('statJasaDokumentasi');
    const tiketEl = document.getElementById('statTiketWisata');
    const filterSelect = document.getElementById('dashboardFilterKategori');
    const createButton = document.getElementById('createServiceBtn');
    const resetDemoButton = document.getElementById('resetDemoServicesBtn');
    const serviceForm = document.getElementById('serviceForm');
    const modalElement = document.getElementById('serviceFormModal');
    const modal = modalElement && window.bootstrap
      ? window.bootstrap.Modal.getOrCreateInstance(modalElement)
      : null;
    const isAdmin = window.TEMUCIWIDEY_SESSION?.role === 'admin';
    let editingId = null;

    function renderStats() {
      if (totalEl) totalEl.textContent = String(services.length);
      if (paketEl) {
        paketEl.textContent = String(services.filter((s) => s.kategori === 'paket_wisata').length);
      }
      if (dokEl) {
        dokEl.textContent = String(services.filter((s) => s.kategori === 'jasa_dokumentasi').length);
      }
      if (tiketEl) {
        tiketEl.textContent = String(services.filter((s) => s.kategori === 'tiket_wisata').length);
      }
    }

    function renderTable(kategoriFilter) {
      const rows =
        kategoriFilter === 'semua'
          ? services
          : services.filter((s) => s.kategori === kategoriFilter);

      tbody.innerHTML = rows
        .map((item) => {
          const catMeta = getKategoriMeta(item.kategori);
          const statusMeta = getStatusMeta(item.status);
          return `
            <tr>
              <td class="ps-4 fw-bold text-deep-pine">${escapeHtml(item.kode_layanan)}</td>
              <td>
                <div class="fw-semibold text-charcoal">${escapeHtml(item.nama_layanan)}</div>
                <small class="text-muted">${escapeHtml(item.lokasi)}</small>
              </td>
              <td><span class="badge rounded-pill ${catMeta.className}">${catMeta.label}</span></td>
              <td class="fw-bold text-terracotta text-nowrap">${formatRupiah(item.harga)}</td>
              <td class="small">${escapeHtml(item.durasi_atau_berlaku)}</td>
              <td class="small">${escapeHtml(item.kapasitas_atau_kuota)}</td>
              <td><span class="badge rounded-pill ${statusMeta.className}">${statusMeta.label}</span></td>
              <td class="pe-4 text-end text-nowrap">
                <a href="detail.html?id=${item.id}" class="btn btn-outline-pine btn-sm">
                  <i class="bi bi-box-arrow-up-right"></i> Detail
                </a>
                ${isAdmin ? `
                  <button type="button" class="btn btn-outline-primary btn-sm ms-1" data-edit-service="${item.id}">
                    <i class="bi bi-pencil-square"></i> Edit
                  </button>
                  <button type="button" class="btn btn-outline-danger btn-sm ms-1" data-delete-service="${item.id}">
                    <i class="bi bi-trash"></i> Hapus
                  </button>
                ` : ''}
              </td>
            </tr>
          `;
        })
        .join('');
    }

    if (filterSelect) {
      filterSelect.addEventListener('change', function () {
        renderTable(filterSelect.value);
      });
    }

    function persistServices(nextServices) {
      try {
        localStorage.setItem(SERVICES_KEY, JSON.stringify(nextServices));
      } catch (error) {
        console.error('Gagal menyimpan data layanan di browser.', error);
        window.alert('Data gagal disimpan. Periksa ruang penyimpanan atau pengaturan browser.');
        return false;
      }
      services.splice(0, services.length, ...nextServices);
      renderStats();
      renderTable(filterSelect ? filterSelect.value : 'semua');
      return true;
    }

    function setFormValues(item) {
      document.getElementById('serviceCode').value = item ? item.kode_layanan : '';
      document.getElementById('serviceName').value = item ? item.nama_layanan : '';
      document.getElementById('serviceCategory').value = item ? item.kategori : 'paket_wisata';
      document.getElementById('serviceStatus').value = item ? item.status : 'tersedia';
      document.getElementById('serviceLocation').value = item ? item.lokasi : '';
      document.getElementById('servicePrice').value = item ? item.harga : '';
      document.getElementById('serviceDuration').value = item ? item.durasi_atau_berlaku : '';
      document.getElementById('serviceCapacity').value = item ? item.kapasitas_atau_kuota : '';
      document.getElementById('serviceFacilities').value = item
        ? (item.fasilitas_include || []).join('\n')
        : '';
      document.getElementById('serviceDescription').value = item ? item.deskripsi : '';
      document.getElementById('serviceImage').value = item ? item.gambar : '';
    }

    if (isAdmin && createButton && serviceForm && modal) {
      createButton.classList.remove('d-none');
      if (resetDemoButton) {
        resetDemoButton.classList.remove('d-none');
        resetDemoButton.addEventListener('click', function () {
          if (!window.confirm('Kembalikan daftar layanan ke 6 data awal bawaan?')) return;
          localStorage.removeItem(SERVICES_KEY);
          const fresh = JSON.parse(JSON.stringify(defaultServices));
          services.splice(0, services.length, ...fresh);
          renderStats();
          renderTable(filterSelect ? filterSelect.value : 'semua');
        });
      }
      createButton.addEventListener('click', function () {
        editingId = null;
        serviceForm.reset();
        setFormValues(null);
        document.getElementById('serviceFormModalTitle').textContent = 'Tambah Layanan';
      });

      tbody.addEventListener('click', function (event) {
        const editButton = event.target.closest('[data-edit-service]');
        const deleteButton = event.target.closest('[data-delete-service]');

        if (editButton) {
          editingId = Number(editButton.getAttribute('data-edit-service'));
          const item = services.find((service) => service.id === editingId);
          if (!item) return;
          serviceForm.reset();
          setFormValues(item);
          document.getElementById('serviceFormModalTitle').textContent = 'Edit Layanan';
          modal.show();
        }

        if (deleteButton) {
          const id = Number(deleteButton.getAttribute('data-delete-service'));
          const item = services.find((service) => service.id === id);
          if (!item || !window.confirm(`Hapus layanan ${item.kode_layanan}?`)) return;
          persistServices(services.filter((service) => service.id !== id));
        }
      });

      serviceForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!serviceForm.reportValidity()) return;

        const code = document.getElementById('serviceCode').value.trim();
        const duplicateCode = services.some(
          (service) =>
            service.kode_layanan.toLowerCase() === code.toLowerCase() &&
            service.id !== editingId
        );
        if (duplicateCode) {
          window.alert('Kode layanan sudah digunakan. Gunakan kode yang berbeda.');
          return;
        }

        const existing = services.find((service) => service.id === editingId);
        const item = {
          ...(existing || {}),
          id: existing ? existing.id : Math.max(0, ...services.map((service) => service.id)) + 1,
          kode_layanan: code,
          nama_layanan: document.getElementById('serviceName').value.trim(),
          kategori: document.getElementById('serviceCategory').value,
          lokasi: document.getElementById('serviceLocation').value.trim(),
          harga: Number(document.getElementById('servicePrice').value),
          harga_satuan: existing ? existing.harga_satuan : '/ layanan',
          durasi_atau_berlaku: document.getElementById('serviceDuration').value.trim(),
          kapasitas_atau_kuota: document.getElementById('serviceCapacity').value.trim(),
          status: document.getElementById('serviceStatus').value,
          fasilitas_include: document.getElementById('serviceFacilities').value
            .split('\n')
            .map((facility) => facility.trim())
            .filter(Boolean),
          deskripsi: document.getElementById('serviceDescription').value.trim(),
          gambar: document.getElementById('serviceImage').value.trim(),
          detail_khusus: existing ? existing.detail_khusus : {}
        };
        const nextServices = existing
          ? services.map((service) => service.id === editingId ? item : service)
          : [...services, item];

        if (persistServices(nextServices)) modal.hide();
      });
    }

    renderStats();
    renderTable('semua');
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLandingCatalog();
    initDetailPage();
    initDashboardInventory();
  });
})();
