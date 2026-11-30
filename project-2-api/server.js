const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const seedServices = require('../project-1-web/js/data.js');

const PORT = Number(process.env.PORT) || 8000;
const DATA_FILE = path.join(__dirname, 'data', 'services.json');
const ALLOWED_CATEGORIES = ['paket_wisata', 'jasa_dokumentasi', 'tiket_wisata'];
const ALLOWED_STATUSES = ['tersedia', 'kuota_terbatas', 'habis'];
const REQUIRED_TEXT_FIELDS = ['kode_layanan', 'nama_layanan', 'kategori', 'status'];
const OPTIONAL_TEXT_FIELDS = ['lokasi', 'durasi_atau_berlaku', 'kapasitas_atau_kuota', 'deskripsi'];

function toApiService(service) {
  return {
    id: Number(service.id),
    kode_layanan: service.kode_layanan,
    nama_layanan: service.nama_layanan,
    kategori: service.kategori,
    lokasi: service.lokasi,
    harga: Number(service.harga),
    durasi_atau_berlaku: service.durasi_atau_berlaku,
    kapasitas_atau_kuota: service.kapasitas_atau_kuota,
    fasilitas_include: Array.isArray(service.fasilitas_include) ? service.fasilitas_include : [],
    status: service.status,
    deskripsi: service.deskripsi
  };
}

function ensureDataFile() {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    const initialData = seedServices.map(toApiService);
    fs.writeFileSync(DATA_FILE, `${JSON.stringify(initialData, null, 2)}\n`, 'utf8');
  }
}

function readServices() {
  ensureDataFile();
  const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  if (!Array.isArray(parsed)) {
    throw new Error('File data layanan harus berisi array JSON.');
  }
  return parsed.map(toApiService);
}

function writeServices(services) {
  fs.writeFileSync(DATA_FILE, `${JSON.stringify(services, null, 2)}\n`, 'utf8');
}

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept'
  });
  response.end(JSON.stringify(payload, null, 2));
}

function validateService(input, services, excludedId) {
  const errors = {};
  const payload = {};

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {
      payload,
      errors: { body: 'Request body harus berupa object JSON.' }
    };
  }

  for (const field of REQUIRED_TEXT_FIELDS) {
    const value = input[field];
    if (typeof value !== 'string' || value.trim() === '') {
      errors[field] = `Field '${field}' wajib diisi sebagai teks.`;
    } else {
      payload[field] = value.trim();
    }
  }

  for (const field of OPTIONAL_TEXT_FIELDS) {
    const value = input[field];
    if (value === undefined || value === null) {
      payload[field] = '';
    } else if (typeof value !== 'string') {
      errors[field] = `Field '${field}' harus berupa teks.`;
    } else {
      payload[field] = value.trim();
    }
  }

  const hasPrice =
    typeof input.harga === 'number' ||
    (typeof input.harga === 'string' && input.harga.trim() !== '');
  const price = hasPrice ? Number(input.harga) : NaN;
  if (!Number.isSafeInteger(price) || price < 0) {
    errors.harga = "Field 'harga' wajib berupa bilangan bulat >= 0.";
  } else {
    payload.harga = price;
  }

  if (!ALLOWED_CATEGORIES.includes(payload.kategori)) {
    errors.kategori = `Kategori harus salah satu dari: ${ALLOWED_CATEGORIES.join(', ')}.`;
  }
  if (!ALLOWED_STATUSES.includes(payload.status)) {
    errors.status = `Status harus salah satu dari: ${ALLOWED_STATUSES.join(', ')}.`;
  }

  const facilities = input.fasilitas_include === undefined ? [] : input.fasilitas_include;
  if (!Array.isArray(facilities) || facilities.some((value) => typeof value !== 'string')) {
    errors.fasilitas_include = "Field 'fasilitas_include' harus berupa array teks.";
  } else {
    payload.fasilitas_include = facilities.map((value) => value.trim()).filter(Boolean);
  }

  if (payload.kode_layanan && services.some(
    (service) =>
      service.kode_layanan.toLowerCase() === payload.kode_layanan.toLowerCase() &&
      service.id !== excludedId
  )) {
    errors.kode_layanan = `Kode layanan '${payload.kode_layanan}' sudah terdaftar.`;
  }

  return { payload, errors };
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = '';
    request.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1024 * 1024) {
        reject(new Error('Ukuran request body melebihi 1 MB.'));
        request.destroy();
      }
    });
    request.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          reject(new Error('Request body harus berupa object JSON.'));
          return;
        }
        resolve(parsed);
      } catch {
        reject(new Error('Request body harus berupa JSON yang valid.'));
      }
    });
    request.on('error', reject);
  });
}

async function handleRequest(request, response) {
  if (request.method === 'OPTIONS') {
    response.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Accept'
    });
    response.end();
    return;
  }

  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
  const pathName = url.pathname.replace(/\/+$/, '') || '/';
  if (pathName === '/' || pathName === '/api') {
    sendJson(response, 200, {
      success: true,
      service: 'TemuCiwidey RESTful CRUD API',
      version: '1.0.0',
      endpoints: [
        'GET /api/services',
        'GET /api/services/{id}',
        'POST /api/services',
        'PUT /api/services/{id}',
        'DELETE /api/services/{id}'
      ]
    });
    return;
  }

  const collectionPath = pathName === '/api/services';
  const itemMatch = pathName.match(/^\/api\/services\/([^/]+)$/);
  if (!collectionPath && !itemMatch) {
    sendJson(response, 404, { success: false, message: 'Endpoint tidak ditemukan.' });
    return;
  }

  let services = readServices();
  if (collectionPath && request.method === 'GET') {
    const category = url.searchParams.get('kategori');
    const status = url.searchParams.get('status');
    if (category && !ALLOWED_CATEGORIES.includes(category)) {
      sendJson(response, 400, {
        success: false,
        message: 'Parameter kategori tidak valid.',
        allowed: ALLOWED_CATEGORIES
      });
      return;
    }
    if (status && !ALLOWED_STATUSES.includes(status)) {
      sendJson(response, 400, {
        success: false,
        message: 'Parameter status tidak valid.',
        allowed: ALLOWED_STATUSES
      });
      return;
    }
    const filtered = services.filter(
      (service) => (!category || service.kategori === category) && (!status || service.status === status)
    );
    sendJson(response, 200, {
      success: true,
      message: 'Daftar layanan TemuCiwidey berhasil diambil.',
      total: filtered.length,
      data: filtered
    });
    return;
  }

  if (collectionPath && request.method === 'POST') {
    let input;
    try {
      input = await readJsonBody(request);
    } catch (error) {
      sendJson(response, 400, { success: false, message: error.message });
      return;
    }
    const { payload, errors } = validateService(input, services);
    if (Object.keys(errors).length) {
      sendJson(response, 400, {
        success: false,
        message: 'Validasi payload gagal.',
        errors
      });
      return;
    }
    const created = toApiService({
      id: Math.max(0, ...services.map((service) => service.id)) + 1,
      ...payload
    });
    services.push(created);
    writeServices(services);
    sendJson(response, 201, {
      success: true,
      message: 'Item layanan baru berhasil ditambahkan.',
      data: created
    });
    return;
  }

  if (collectionPath) {
    sendJson(response, 405, {
      success: false,
      message: `Method ${request.method} tidak diizinkan pada /api/services.`
    });
    return;
  }

  const rawId = itemMatch[1];
  if (!/^[1-9]\d*$/.test(rawId)) {
    sendJson(response, 400, {
      success: false,
      message: 'Parameter ID harus berupa bilangan bulat positif.'
    });
    return;
  }
  const id = Number(rawId);
  if (!Number.isSafeInteger(id)) {
    sendJson(response, 400, { success: false, message: 'Parameter ID di luar batas yang didukung.' });
    return;
  }
  if (!['GET', 'PUT', 'DELETE'].includes(request.method)) {
    sendJson(response, 405, {
      success: false,
      message: `Method ${request.method} tidak diizinkan pada /api/services/${id}.`
    });
    return;
  }
  const index = services.findIndex((service) => service.id === id);
  if (index < 0) {
    sendJson(response, 404, {
      success: false,
      message: `Layanan dengan ID ${id} tidak ditemukan.`
    });
    return;
  }

  if (request.method === 'GET') {
    sendJson(response, 200, {
      success: true,
      message: 'Detail layanan berhasil diambil.',
      data: services[index]
    });
    return;
  }

  if (request.method === 'PUT') {
    let input;
    try {
      input = await readJsonBody(request);
    } catch (error) {
      sendJson(response, 400, { success: false, message: error.message });
      return;
    }
    const { payload, errors } = validateService(input, services, id);
    if (Object.keys(errors).length) {
      sendJson(response, 400, {
        success: false,
        message: 'Validasi payload pembaruan gagal.',
        errors
      });
      return;
    }
    services[index] = toApiService({ id, ...payload });
    writeServices(services);
    sendJson(response, 200, {
      success: true,
      message: `Layanan dengan ID ${id} berhasil diperbarui.`,
      data: services[index]
    });
    return;
  }

  if (request.method === 'DELETE') {
    const [deleted] = services.splice(index, 1);
    writeServices(services);
    sendJson(response, 200, {
      success: true,
      message: `Layanan dengan ID ${id} berhasil dihapus.`,
      deleted_id: id,
      data: deleted
    });
    return;
  }

  sendJson(response, 405, {
    success: false,
    message: `Method ${request.method} tidak diizinkan pada /api/services/${id}.`
  });
}

const server = http.createServer((request, response) => {
  handleRequest(request, response).catch((error) => {
    console.error('API request failed:', error);
    if (!response.headersSent) {
      sendJson(response, 500, {
        success: false,
        message: 'Terjadi kesalahan internal server.'
      });
    } else {
      response.destroy(error);
    }
  });
});

ensureDataFile();

server.listen(PORT, () => {
  console.log(`TemuCiwidey API berjalan di http://localhost:${PORT}`);
});
