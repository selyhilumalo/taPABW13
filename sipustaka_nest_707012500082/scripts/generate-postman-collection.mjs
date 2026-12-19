import { writeFile } from 'node:fs/promises';

const collectionPath = new URL('../SiPustaka_NestJS_API.postman_collection.json', import.meta.url);
const baseUrl = 'http://127.0.0.1:8000/api';
const json = (value) => ({ mode: 'raw', raw: JSON.stringify(value, null, 2), options: { raw: { language: 'json' } } });

function request(name, method, path, options = {}) {
  const headers = [{ key: 'Accept', value: options.binary ? '*/*' : 'application/json' }];
  if (options.body && options.body.mode === 'raw') headers.push({ key: 'Content-Type', value: 'application/json' });
  const request = {
    method,
    header: headers,
    url: { raw: `{{baseUrl}}${path}`, host: ['{{baseUrl}}'], path: path.split('?')[0].split('/').filter(Boolean), ...(path.includes('?') ? { query: [{ key: 'q', value: path.split('?q=')[1] }] } : {}) },
  };
  if (options.auth) request.auth = { type: 'bearer', bearer: [{ key: 'token', value: `{{${options.auth}}}`, type: 'string' }] };
  else request.auth = { type: 'noauth' };
  if (options.body) request.body = options.body;
  const tests = [
    `pm.test(${JSON.stringify(`${name}: HTTP ${options.status}`)}, function () { pm.response.to.have.status(${options.status}); });`,
  ];
  if (options.json !== false) {
    tests.push('let body = {}; try { body = pm.response.json(); } catch (_) {}');
    if (options.message) tests.push(`pm.test(${JSON.stringify(`${name}: message`)}, function () { pm.expect(body.message).to.eql(${JSON.stringify(options.message)}); });`);
    if (options.hasToken) tests.push('pm.test("response contains token and no password", function () { pm.expect(body.token).to.be.a("string"); pm.expect(body.user.password).to.be.undefined; });');
    if (options.capture) tests.push(`if (body.${options.capture}) pm.collectionVariables.set(${JSON.stringify(options.variable)}, body.${options.capture});`);
    if (options.variableFrom) tests.push(`if (body.${options.variableFrom}) pm.collectionVariables.set(${JSON.stringify(options.variable)}, body.${options.variableFrom});`);
    if (options.expectErrors) tests.push('pm.test("validation response has Laravel-compatible shape", function () { pm.expect(body.message).to.eql("Data yang diberikan tidak valid."); pm.expect(body.errors).to.be.an("object"); });');
    if (options.coverUrl) tests.push('pm.test("cover URL present and private path hidden", function () { pm.expect(body.data.cover_url).to.include("/api/books/"); pm.expect(body.data.cover).to.be.undefined; });');
  } else {
    tests.push('pm.test("image content type", function () { pm.expect(pm.response.headers.get("Content-Type")).to.match(/^image\\//); });');
  }
  const event = [{ listen: 'test', script: { type: 'text/javascript', exec: tests } }];
  return { name, request, event };
}

function form(fields) {
  return {
    mode: 'formdata',
    formdata: fields.map(([key, value, type = 'text', src]) => ({
      key, type, ...(type === 'file' ? { src } : { value }),
    })),
  };
}

const items = [
  {
    name: '1. Auth',
    item: [
      request('Register', 'POST', '/register', { status: 201, body: json({ name: 'API Test', email: '{{registerEmail}}', password: 'password123' }), hasToken: true, capture: 'token', variable: 'registerToken' }),
      request('Register duplicate email (422)', 'POST', '/register', { status: 422, body: json({ name: 'API Test', email: '{{registerEmail}}', password: 'password123' }), expectErrors: true }),
      request('Login user1', 'POST', '/login', { status: 200, body: json({ email: 'user1@sipustaka.test', password: 'password123' }), hasToken: true, capture: 'token', variable: 'token1' }),
      request('Login wrong password (401)', 'POST', '/login', { status: 401, body: json({ email: 'user1@sipustaka.test', password: 'wrong-password' }), message: 'Email atau password salah.' }),
      request('GET me without token (401)', 'GET', '/user', { status: 401, message: 'Unauthenticated.' }),
      request('GET me with token', 'GET', '/user', { status: 200, auth: 'token1' }),
      request('GET auth/me alias', 'GET', '/auth/me', { status: 200, auth: 'token1' }),
      request('Logout user1 token', 'POST', '/logout', { status: 200, auth: 'token1' }),
      request('GET me with logged-out token (401)', 'GET', '/user', { status: 401, auth: 'token1', message: 'Unauthenticated.' }),
      request('Login user1 again', 'POST', '/login', { status: 200, body: json({ email: 'user1@sipustaka.test', password: 'password123' }), hasToken: true, capture: 'token', variable: 'token1' }),
      request('Login user2', 'POST', '/login', { status: 200, body: json({ email: 'user2@sipustaka.test', password: 'password123' }), hasToken: true, capture: 'token', variable: 'token2' }),
    ],
  },
  {
    name: '2. Books',
    item: [
      request('List books public', 'GET', '/books', { status: 200 }),
      request('Search books', 'GET', '/books?q=laravel', { status: 200 }),
      request('Book detail', 'GET', '/books/1', { status: 200 }),
      request('Book detail missing (404)', 'GET', '/books/999999', { status: 404, message: 'Data tidak ditemukan.' }),
      request('GET cover for book without cover (404)', 'GET', '/books/1/cover', { status: 404, message: 'Sampul tidak ditemukan.' }),
      request('Create book without auth (401)', 'POST', '/books', { status: 401, body: json({ judul: 'Unauthorized', penulis: 'Test', penerbit: 'Test', tahun_terbit: 2020, stok: 1 }), message: 'Unauthenticated.' }),
      request('Create book without cover', 'POST', '/books', { status: 201, auth: 'token1', body: json({ judul: 'Newman Book {{runTag}}', penulis: 'Tester', penerbit: 'Informatika', tahun_terbit: 2024, stok: 4 }), capture: 'data.id', variable: 'bookId' }),
      request('Create book invalid DTO (422)', 'POST', '/books', { status: 422, auth: 'token1', body: json({ judul: '', penulis: '', penerbit: '', tahun_terbit: 'nope', stok: -2 }), expectErrors: true }),
      request('Upload valid cover', 'POST', '/books', { status: 201, auth: 'token1', body: form([['judul', 'Postman Cover {{runTag}}'], ['penulis', 'Tester'], ['penerbit', 'Informatika'], ['tahun_terbit', '2024'], ['stok', '2'], ['cover', null, 'file', 'test/fixtures/cover.png']]), capture: 'data.id', variable: 'coverBookId', coverUrl: true }),
      request('Replace cover via frontend POST PATCH override', 'POST', '/books/{{coverBookId}}', { status: 200, auth: 'token1', body: form([['_method', 'PATCH'], ['cover', null, 'file', 'test/fixtures/cover.png']]), coverUrl: true }),
      request('GET uploaded cover binary', 'GET', '/books/{{coverBookId}}/cover', { status: 200, binary: true, json: false }),
      request('Delete uploaded cover book', 'DELETE', '/books/{{coverBookId}}', { status: 200, auth: 'token1', message: 'Buku berhasil dihapus.' }),
      request('GET cover for deleted book (404)', 'GET', '/books/{{coverBookId}}/cover', { status: 404, message: 'Data tidak ditemukan.' }),
      request('Upload oversized cover (422)', 'POST', '/books', { status: 422, auth: 'token1', body: form([['judul', 'Oversized'], ['penulis', 'Tester'], ['penerbit', 'Informatika'], ['tahun_terbit', '2024'], ['stok', '1'], ['cover', null, 'file', 'test/fixtures/oversized.png']]), expectErrors: true }),
      request('Upload unsupported cover format (422)', 'POST', '/books', { status: 422, auth: 'token1', body: form([['judul', 'Invalid Format'], ['penulis', 'Tester'], ['penerbit', 'Informatika'], ['tahun_terbit', '2024'], ['stok', '1'], ['cover', null, 'file', 'test/fixtures/invalid.txt']]), expectErrors: true }),
      request('Update book via POST method override', 'POST', '/books/{{bookId}}', { status: 200, auth: 'token1', body: form([['_method', 'PUT'], ['judul', 'Updated Newman Book'], ['stok', '5']]) }),
      request('Update book via frontend POST PATCH override', 'POST', '/books/{{bookId}}', { status: 200, auth: 'token1', body: form([['_method', 'PATCH'], ['stok', '6']]) }),
      request('Update book with PUT', 'PUT', '/books/{{bookId}}', { status: 200, auth: 'token1', body: json({ stok: 6 }) }),
      request('Update book with PATCH', 'PATCH', '/books/{{bookId}}', { status: 200, auth: 'token1', body: json({ stok: 7 }) }),
      request('Delete unborrowed book', 'DELETE', '/books/{{bookId}}', { status: 200, auth: 'token1', message: 'Buku berhasil dihapus.' }),
      request('Delete missing book (404)', 'DELETE', '/books/999999', { status: 404, auth: 'token1', message: 'Data tidak ditemukan.' }),
    ],
  },
  {
    name: '3. Loans',
    item: [
      request('List loans without token (401)', 'GET', '/loans', { status: 401, message: 'Unauthenticated.' }),
      request('Create loan without token (401)', 'POST', '/loans', { status: 401, body: json({ book_id: 1, tanggal_pinjam: '2026-12-18' }), message: 'Unauthenticated.' }),
      request('Create conflict-test book', 'POST', '/books', { status: 201, auth: 'token1', body: json({ judul: 'Newman Loan Conflict {{runTag}}', penulis: 'Tester', penerbit: 'Informatika', tahun_terbit: 2024, stok: 2 }), capture: 'data.id', variable: 'conflictBookId' }),
      request('Create loan', 'POST', '/loans', { status: 201, auth: 'token1', body: json({ book_id: '{{conflictBookId}}', tanggal_pinjam: '2026-12-18', status: 'Dipinjam' }), capture: 'data.id', variable: 'loanId' }),
      request('Delete book with active loan (409)', 'DELETE', '/books/{{conflictBookId}}', { status: 409, auth: 'token1', message: 'Data tidak dapat dihapus karena masih memiliki peminjaman.' }),
      request('Create loan invalid DTO (422)', 'POST', '/loans', { status: 422, auth: 'token1', body: json({ book_id: 999999, tanggal_pinjam: 'not-a-date' }), expectErrors: true }),
      request('List own loans', 'GET', '/loans', { status: 200, auth: 'token1' }),
      request('Get own loan detail', 'GET', '/loans/{{loanId}}', { status: 200, auth: 'token1' }),
      request('Get another user loan (403)', 'GET', '/loans/{{loanId}}', { status: 403, auth: 'token2', message: 'Anda hanya boleh melihat peminjaman milik sendiri.' }),
      request('Update another user loan (403)', 'PATCH', '/loans/{{loanId}}', { status: 403, auth: 'token2', body: json({ status: 'Dikembalikan' }), message: 'Anda hanya boleh mengubah peminjaman milik sendiri.' }),
      request('Delete another user loan (403)', 'DELETE', '/loans/{{loanId}}', { status: 403, auth: 'token2', message: 'Anda hanya boleh menghapus peminjaman milik sendiri.' }),
      request('Get missing loan (404)', 'GET', '/loans/999999', { status: 404, auth: 'token1', message: 'Data tidak ditemukan.' }),
      request('Update own loan status with PATCH', 'PATCH', '/loans/{{loanId}}', { status: 200, auth: 'token1', body: json({ status: 'Dikembalikan', tanggal_kembali: '2026-12-18' }) }),
      request('Update own loan with PUT', 'PUT', '/loans/{{loanId}}', { status: 200, auth: 'token1', body: json({ status: 'Dipinjam' }) }),
      request('Delete own loan', 'DELETE', '/loans/{{loanId}}', { status: 200, auth: 'token1', message: 'Peminjaman berhasil dihapus.' }),
      request('Confirm deleted loan returns 404', 'GET', '/loans/{{loanId}}', { status: 404, auth: 'token1', message: 'Data tidak ditemukan.' }),
      request('Delete released conflict-test book', 'DELETE', '/books/{{conflictBookId}}', { status: 200, auth: 'token1', message: 'Buku berhasil dihapus.' }),
    ],
  },
];

const collection = {
  info: {
    name: 'SiPustaka NestJS API',
    description: 'End-to-end regression suite for the NestJS implementation. Run with Newman from this directory.',
    schema: 'https://schema.getpostman.com/json/collection/v2.1.0/collection.json',
  },
  variable: [
    { key: 'baseUrl', value: baseUrl },
    { key: 'registerEmail', value: '' },
    { key: 'runTag', value: '' },
    { key: 'token1', value: '' },
    { key: 'token2', value: '' },
    { key: 'registerToken', value: '' },
    { key: 'bookId', value: '' },
    { key: 'coverBookId', value: '' },
    { key: 'loanId', value: '' },
  ],
  event: [{
    listen: 'prerequest',
    script: {
      type: 'text/javascript',
      exec: [
        'if (!pm.collectionVariables.get("runTag")) {',
        '  const runTag = Date.now().toString();',
        '  pm.collectionVariables.set("runTag", runTag);',
        '  pm.collectionVariables.set("registerEmail", `newman-${runTag}@sipustaka.test`);',
        '}',
      ],
    },
  }],
  item: items,
};

await writeFile(collectionPath, `${JSON.stringify(collection, null, 2)}\n`, 'utf8');
console.log(`Generated ${collection.info.name} at ${collectionPath.pathname}`);
