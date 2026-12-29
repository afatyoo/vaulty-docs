// Memotret fitur setelah Oktober 2026 (rekening, kripto, dokumen, aturan, tag,
// pecahan, insight, kalender tagihan, passkey, dan bagian baru di Pengaturan).
// Memakai akun demo dari capture-screens.mjs, jadi jalankan skrip itu dulu.
// Data tambahan hanya masuk ke database LOKAL dan dibuat sekali per akun.
//
// Pakai: VAULTY_REPO=~/claude-project/vaulty node scripts/capture-new-features.mjs [id|en|all] [nama,nama]
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const APP = process.env.APP_URL || 'http://localhost:3030';
if (!/^http:\/\/localhost(:|\/|$)/.test(APP)) throw new Error('Hanya untuk aplikasi lokal');
const REPO = (process.env.VAULTY_REPO || join(homedir(), 'claude-project/vaulty')).replace(/^~/, homedir());
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PASSWORD = 'Rahasia-Demo-12345';
const which = process.argv[2] || 'all';
const only = process.argv[3]?.split(',');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sql = (q) => execFileSync('docker', ['compose', '-f', join(REPO, 'docker-compose.yml'), 'exec', '-T', 'mysql', 'sh', '-c',
  'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" mysql --default-character-set=utf8mb4 -uroot -N "$MYSQL_DATABASE"'], { input: q }).toString().trim();
const accounts = JSON.parse(readFileSync(join(process.cwd(), 'scripts/.demo-accounts.json'), 'utf8'));

const pad = (n) => String(n).padStart(2, '0');
const now = new Date();
const day = (offset) => { const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const startOfRange = (() => { const d = new Date(now.getFullYear(), now.getMonth() - 4, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-01`; })();

const L = {
  id: {
    cash: 'Tunai', card: 'Kartu Kredit BCA', fund: 'Tabungan Darurat', food: 'Makanan', transport: 'Transportasi', fun: 'Hiburan', shop: 'Belanja', salary: 'Gaji PT Maju Bersama',
    tags: ['Liburan Bali', 'Rumah', 'Kantor'], groceries: 'Belanja bulanan Superindo', transfer: 'Isi saldo GoPay', emergency: 'Dana Darurat',
    docs: [['Polis asuransi jiwa', 'insurance', 21], ['STNK motor', 'vehicle', 140], ['Garansi kulkas', 'warranty', 300], ['Sertifikat rumah', 'property', 0]],
    rules: ['Ojek kantor', 'Top up GoPay jadi transfer', 'Belanja besar'], music: 'Spotify Family', ride: 'Grab ke kantor', topup: 'Top up GoPay', pledge: 'Setoran bulan depan',
    t: { transfer: 'Transfer', addAsset: 'Tambah aset', upload: 'Unggah dokumen', rule: 'Aturan baru', split: 'Pecah', sim: 'Simulasi cicilan', smart: 'Insight untuk kamu', merchants: 'Merchant', scan: 'Cek transaksi', bills: 'Tagihan yang kami temukan', advanced: 'Aturan lanjutan', addPasskey: 'Tambah passkey', calendar: 'Kalender tagihan', passkey: 'Passkey', history: 'Riwayat login', push: 'Notifikasi di perangkat ini', statements: 'Mutasi', set: 'Sisihkan rutin', reconcile: 'Cocokkan saldo' },
  },
  en: {
    cash: 'Cash', card: 'BCA Credit Card', fund: 'Emergency Fund', food: 'Food', transport: 'Transport', fun: 'Entertainment', shop: 'Shopping', salary: 'Salary from Maju Bersama Ltd',
    tags: ['Bali trip', 'Home', 'Office'], groceries: 'Monthly groceries at Superindo', transfer: 'GoPay top up', emergency: 'Emergency fund',
    docs: [['Life insurance policy', 'insurance', 21], ['Scooter registration', 'vehicle', 140], ['Fridge warranty', 'warranty', 300], ['House certificate', 'property', 0]],
    rules: ['Office rides', 'GoPay top up becomes a transfer', 'Large purchases'], music: 'Music subscription', ride: 'Ride to the office', topup: 'GoPay top up', pledge: 'Next month',
    t: { transfer: 'Transfer', addAsset: 'Add asset', upload: 'Upload document', rule: 'New rule', split: 'Split', sim: 'Loan simulator', smart: 'Insights for you', merchants: 'Most frequent merchants', bills: 'Bills we found', advanced: 'Advanced rules', addPasskey: 'Add passkey', calendar: 'Bill calendar', passkey: 'Passkey', history: 'Login history', push: 'Notifications on this device', statements: 'Statements', set: 'Regular set aside', reconcile: 'Match balance' },
  },
};

async function api(page, method, path, body) {
  const r = await page.evaluate(async (method, path, body) => {
    const csrf = document.cookie.split('; ').find((c) => c.startsWith('wallet_csrf='))?.split('=')[1];
    const res = await fetch('/api' + path, { method, headers: { 'content-type': 'application/json', 'x-csrf-token': decodeURIComponent(csrf || '') }, body: body ? JSON.stringify(body) : undefined });
    return { status: res.status, data: await res.json().catch(() => null) };
  }, method, path, body);
  if (r.status >= 400) console.log(`  ! ${method} ${path} ${r.status} ${JSON.stringify(r.data)}`);
  return r.data;
}
const upload = (page, path, fields, filename) => page.evaluate(async (path, fields, filename) => {
  const csrf = document.cookie.split('; ').find((c) => c.startsWith('wallet_csrf='))?.split('=')[1];
  const pdf = '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 300 300]>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF\n' + ' '.repeat(180000);
  const f = new FormData(); for (const [k, v] of Object.entries(fields)) if (v) f.append(k, v);
  f.append('file', new File([pdf], filename, { type: 'application/pdf' }));
  const r = await fetch('/api' + path, { method: 'POST', headers: { 'x-csrf-token': decodeURIComponent(csrf || '') }, body: f });
  return r.status >= 400 ? `${r.status} ${await r.text()}` : null;
}, path, fields, filename).then((e) => e && console.log(`  ! ${path} ${e}`));

async function login(browser, lang, acct) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  page.on('dialog', (d) => d.accept());
  await page.evaluateOnNewDocument((lang) => { try { localStorage.setItem('finance-language', JSON.stringify({ state: { language: lang }, version: 0 })); localStorage.setItem('vaulty.whatsNewSeen', 'page-layouts'); } catch { /* abaikan */ } }, lang);
  sql('DELETE FROM auth_rate_limits;');
  await page.goto(`${APP}/login`, { waitUntil: 'networkidle0' });
  const inputs = await page.$$('input');
  await inputs[0].type(acct.email); await inputs[1].type(PASSWORD);
  await page.click('button[type=submit]'); await sleep(3000);
  await page.evaluate((u) => { sessionStorage.setItem('vaulty:onboarding-skipped', '1'); localStorage.setItem(`vaulty:tour:${u}`, 'done'); }, acct.uid);
  return page;
}

async function seed(page, lang, acct) {
  const d = L[lang];
  // Metode lama disamakan dengan nama rekening supaya riwayatnya ikut terhitung.
  for (const table of ['expenses', 'incomes']) sql(`UPDATE ${table} SET metode = CASE metode WHEN 'Debit' THEN 'BCA' WHEN 'Transfer' THEN 'BCA' WHEN 'E-wallet' THEN 'GoPay' WHEN 'Cash' THEN '${d.cash}' WHEN 'Credit' THEN '${d.card}' ELSE metode END WHERE organization_id='${acct.org}';`);
  const make = async (name, type, openingBalance) => (await api(page, 'POST', '/accounts', { name, type, openingBalance, openingDate: startOfRange }))?.id;
  const bca = await make('BCA', 'bank', 8500000);
  const gopay = await make('GoPay', 'ewallet', 3900000);
  await make(d.cash, 'cash', 2600000);
  const card = await make(d.card, 'credit_card', 0);
  const fund = await make(d.fund, 'bank', 7500000);
  await api(page, 'PUT', `/credit-cards/${card}`, { creditLimit: 15000000, statementDay: 20, dueDay: Number(day(4).slice(8)) });
  for (const [a, b, amount, off, note] of [[bca, gopay, 500000, -3, d.transfer], [bca, fund, 1500000, -17, d.emergency], [bca, card, 2500000, -16, d.card], [bca, gopay, 500000, -24, d.transfer]])
    await api(page, 'POST', '/transfers', { fromAccountId: a, toAccountId: b, amount, fee: b === gopay ? 1000 : 0, tanggal: day(off), catatan: note });
  const month = (n) => { const x = new Date(now.getFullYear(), now.getMonth() - n, 1); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}`; };
  for (const n of [1, 2, 4]) await upload(page, '/account-statements', { accountId: bca, month: month(n) }, `BCA-${month(n)}.pdf`);

  const tags = []; for (const [i, name] of d.tags.entries()) tags.push((await api(page, 'POST', '/tags', { name, color: ['blue', 'green', 'amber'][i] }))?.id);
  const ids = (where, n) => sql(`SELECT id FROM expenses WHERE organization_id='${acct.org}' AND ${where} ORDER BY tanggal DESC LIMIT ${n};`).split('\n').filter(Boolean);
  for (const [i, where, n] of [[0, `kategori='${d.shop}'`, 5], [1, `nama='${d.groceries}'`, 3], [2, `nama='${d.ride}'`, 6]])
    for (const id of ids(where, n)) await api(page, 'PUT', `/transaction-tags/expense/${id}`, { tagIds: [tags[i]] });

  for (const [symbol, amount, buyPrice] of [['BTC', 0.0065, 1450000000], ['ETH', 0.12, 48000000], ['SOL', 3.5, 2300000]]) await api(page, 'POST', '/crypto-holdings', { symbol, amount, buyPrice });
  for (const [title, docType, off] of d.docs) await upload(page, '/family-documents', { title, docType, expiresOn: off ? day(off) : '' }, `${title}.pdf`);

  await api(page, 'POST', '/automation-rules', { name: d.rules[0], transactionType: 'expense', conditions: [{ field: 'name', op: 'contains', value: 'Grab' }, { field: 'amount', op: 'lte', value: 75000 }], actions: { category: d.transport, tags: [d.tags[2]] }, priority: 3, active: true });
  await api(page, 'POST', '/automation-rules', { name: d.rules[1], transactionType: 'expense', conditions: [{ field: 'name', op: 'contains', value: d.topup }], actions: { transferTo: gopay }, priority: 2, active: true });
  await api(page, 'POST', '/automation-rules', { name: d.rules[2], transactionType: 'expense', conditions: [{ field: 'amount', op: 'gte', value: 2000000 }], actions: { email: true }, priority: 1, active: true });

  const target = sql(`SELECT id FROM savings_targets WHERE organization_id='${acct.org}' AND nama_target='${d.emergency}' LIMIT 1;`);
  const partner = sql(`SELECT user_id FROM organization_members WHERE organization_id='${acct.org}' AND user_id<>'${acct.uid}' LIMIT 1;`);
  await api(page, 'PUT', `/shared-goals/${target}/account`, { accountId: fund });
  await api(page, 'POST', '/goal-pledges', { targetId: target, amount: 1000000, dueDate: day(10), note: d.pledge });
  await api(page, 'POST', '/goal-pledges', { targetId: target, memberUserId: partner, amount: 500000, dueDate: day(10), note: d.pledge });
  await api(page, 'POST', '/goal-allocations', { targetId: target, amount: 1500000, fromAccountId: bca, schedule: 'monthly', dayOfMonth: 25, mode: 'remind' });
  // Langganan yang tanggalnya tetap, supaya muncul sebagai tagihan yang ditemukan.
  sql(`UPDATE expenses SET tanggal=CONCAT(bulan,'-08') WHERE organization_id='${acct.org}' AND nama='${d.music}';`);
  await api(page, 'POST', '/bill-suggestions/detect', {});
  await api(page, 'POST', '/smart-insights/refresh', {});
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
async function run(lang) {
  const acct = accounts[lang]; const d = L[lang]; const t = d.t;
  const page = await login(browser, lang, acct);
  if (sql(`SELECT COUNT(*) FROM accounts WHERE organization_id='${acct.org}';`) === '0') await seed(page, lang, acct);
  // Isi bulan berjalan dari pola bulan lalu, dan beri contoh bayar QRIS dari
  // rekening bank, supaya halaman bulanan tidak kosong. Sekali per bulan.
  const ym = (n) => { const x = new Date(now.getFullYear(), now.getMonth() - n, 1); return `${x.getFullYear()}-${pad(x.getMonth() + 1)}`; };
  if (sql(`SELECT COUNT(*) FROM incomes WHERE organization_id='${acct.org}' AND bulan='${ym(0)}';`) === '0') {
    for (const [table, name, from] of [['incomes', 'sumber', 1], ['expenses', 'nama', 23]]) {
      const cols = `kategori,metode,jumlah,catatan,organization_id,account_id`;
      sql(`INSERT INTO ${table} (id,user_id,tanggal,bulan,${name},${cols}) SELECT UUID(),user_id,CONCAT('${ym(0)}',SUBSTRING(tanggal,8)),'${ym(0)}',${name},${cols} FROM ${table} WHERE organization_id='${acct.org}' AND bulan='${ym(1)}' AND saving_id IS NULL AND CAST(RIGHT(tanggal,2) AS UNSIGNED) BETWEEN ${from} AND ${now.getDate()};`);
    }
    sql(`UPDATE expenses SET metode='QRIS', account_id=(SELECT id FROM accounts WHERE organization_id='${acct.org}' AND name='BCA' LIMIT 1) WHERE organization_id='${acct.org}' AND bulan='${ym(0)}' AND metode='BCA' AND kategori IN ('${d.food}','${d.transport}','${d.shop}');`);
  }
  // Panel transaksi ganda menutupi daftar hariannya, jadi ditandai bukan ganda.
  for (const type of ['income', 'expense']) for (const x of (await api(page, 'GET', `/duplicates?type=${type}`)) ?? []) await api(page, 'POST', '/duplicates/dismiss', { type, a: x.first.id, b: x.second.id });
  const out = (name) => join(process.cwd(), 'src/assets/screens', lang, `${name}.webp`);
  const save = async (buf, name) => { if (await page.evaluate(() => /Terlalu banyak permintaan|Too many requests/i.test(document.body.innerText))) throw new Error('kena batas permintaan'); await sharp(buf).webp({ quality: 82 }).toFile(out(name)); console.log(`  ✓ ${lang}/${name}`); };
  // Tombol bantuan melayang disembunyikan supaya tidak menutupi isi.
  const visit = async (path, wait = 1500) => { await page.goto(`${APP}${path}`, { waitUntil: 'networkidle2' }); await sleep(wait); await page.addStyleTag({ content: '.fixed.bottom-28.right-4{display:none!important}' }); };
  // Klik tombol yang teksnya, labelnya, atau judulnya cocok.
  const click = async (label, scope = 'main,[role=dialog],body') => {
    const ok = await page.evaluate((label, scope) => {
      for (const s of scope.split(',')) for (const root of document.querySelectorAll(s)) {
        const b = [...root.querySelectorAll('button')].find((x) => !x.disabled && [x.innerText.trim(), x.title, x.getAttribute('aria-label')].some((v) => v && v.startsWith(label)));
        if (b) { b.click(); return true; }
      } return false;
    }, label, scope);
    if (!ok) console.log(`  ! ${lang}: tombol "${label}" tidak ada`);
    await sleep(900);
  };
  // Potong bagian yang judulnya diawali teks ini.
  const section = async (text, name, { has = null, up = 'section,article,.rounded-card,.rounded-lg.border,.rounded-xl.border,.glass-card', padBy = 16, maxH = 1100 } = {}) => {
    const box = await page.evaluate((text, up, has) => {
      const w = document.createTreeWalker(document.querySelector('main') ?? document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode; if (n.textContent.trim().startsWith(text) && n.parentElement.offsetParent) { let e = n.parentElement.closest(up) ?? n.parentElement; if (has) { e = n.parentElement; while (e.parentElement && !e.innerText.includes(has)) e = e.parentElement; } const r = e.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; } }
      return null;
    }, text, up, has);
    if (!box || box.height < 20) { console.log(`  ! ${lang}/${name}: "${text}" tidak ada`); return; }
    const clip = { x: Math.max(0, box.x - padBy), y: Math.max(0, box.y - padBy), width: box.width + padBy * 2, height: Math.min(maxH, box.height + padBy * 2) };
    await save(await page.screenshot({ type: 'png', clip, captureBeyondViewport: true }), name);
  };
  const shots = {
    dashboard: async () => { await visit('/dashboard', 2500); await save(await page.screenshot({ type: 'png' }), 'dashboard'); },
    accounts: async () => { await visit('/accounts', 2200); await save(await page.screenshot({ type: 'png' }), 'accounts'); },
    'accounts-form': async () => { await visit('/accounts'); await page.click('[data-tour="page-add"]'); await sleep(700); await page.type('#acc-name', lang === 'id' ? 'Bank Mandiri' : 'Mandiri'); await save(await page.screenshot({ type: 'png' }), 'accounts-form'); },
    'accounts-transfer': async () => { await visit('/accounts'); await click(t.transfer, 'main'); await page.type('#tf-amount', '500000'); await page.type('#tf-fee', '1000'); await page.type('#tf-note', d.transfer); await save(await page.screenshot({ type: 'png' }), 'accounts-transfer'); },
    'accounts-reconcile': async () => { await visit('/accounts'); await click(t.reconcile, 'main'); await page.type('#acc-actual', '20000000'); await save(await page.screenshot({ type: 'png' }), 'accounts-reconcile'); },
    'accounts-statements': async () => { await visit('/accounts'); await click(t.statements, 'main'); await sleep(700); await save(await page.screenshot({ type: 'png' }), 'accounts-statements'); },
    crypto: async () => { await visit('/crypto', 5000); await save(await page.screenshot({ type: 'png' }), 'crypto'); },
    'crypto-holdings': async () => { await visit('/crypto', 4000); await click(t.addAsset, 'main'); await sleep(600); await save(await page.screenshot({ type: 'png' }), 'crypto-form'); },
    documents: async () => { await visit('/documents'); await save(await page.screenshot({ type: 'png' }), 'documents'); },
    'documents-form': async () => { await visit('/documents'); await click(t.upload, 'main'); await page.type('#doc-title', d.docs[0][0]); await save(await page.screenshot({ type: 'png' }), 'documents-form'); },
    rules: async () => { await visit('/planning'); const tabs = await page.$$('[role=tab]'); await tabs[2].click(); await sleep(1000); await section(t.advanced, 'rules-advanced', { up: 'section', maxH: 900 });
      await click(t.rule, 'main'); await section(t.advanced, 'rules-form', { up: 'section', maxH: 900 }); },
    tags: async () => { await visit('/tags'); await save(await page.screenshot({ type: 'png' }), 'tags'); },
    split: async () => { await visit('/expense', 2000); 
      // Contoh yang mewakili: satu struk belanja dipecah ke dua kategori.
      await page.evaluate((name, label) => [...document.querySelectorAll('main button')].find((x) => x.getAttribute('aria-label') === `${label}: ${name}`)?.click(), d.groceries, t.split); await sleep(900);
      const parts = await page.$$('[role=dialog] input');
      const total = Number(sql(`SELECT ROUND(jumlah) FROM expenses WHERE organization_id='${acct.org}' AND nama='${d.groceries}' ORDER BY tanggal DESC LIMIT 1;`));
      for (const [i, v] of [total - 250000, 250000].entries()) { await parts[i].evaluate((e) => { e.focus(); e.select(); }); await page.keyboard.type(String(v)); }
      const picks = await page.$$('[role=dialog] [role=combobox]'); await picks[1].focus(); await page.keyboard.press('Enter'); await sleep(400);
      await page.keyboard.type(d.shop.slice(0, 4)); await page.keyboard.press('Enter'); await sleep(500);
      await save(await page.screenshot({ type: 'png' }), 'expense-split'); },
    insight: async () => { await api(page, 'POST', '/smart-insights/refresh', {}); await visit('/insights', 2500); await section(t.smart, 'insights-smart', { up: '.glass-card' }); },
    bills: async () => { await api(page, 'POST', '/bill-suggestions/detect', {}); await visit('/bills', 2000); await section(t.bills, 'bills-suggestions', { up: 'section' }); await section(t.calendar, 'bills-calendar'); },
    targets: async () => { await visit('/targets', 2500); await click(d.emergency, 'main'); await section(d.emergency, 'targets-shared', { has: t.set, maxH: 1200 }); await section(t.set, 'targets-allocation'); },
    loan: async () => { await visit('/planning'); const tabs = await page.$$('[role=tab]'); await tabs[1].click(); await sleep(900); await click(t.sim, 'main'); const f = await page.$$('[role=dialog] input'); for (const [i, v] of ['20000000', '12', '24'].entries()) if (f[i]) { await f[i].evaluate((e) => { e.focus(); e.select(); }); await page.keyboard.type(v); } await sleep(600); await save(await page.screenshot({ type: 'png' }), 'planning-loan'); },
    worth: async () => { await visit('/planning', 3000); await save(await page.screenshot({ type: 'png' }), 'planning-worth'); },
    merchants: async () => { await visit('/reports', 2000); await section(t.merchants, 'reports-merchants', { up: 'section' }); },
    settings: async () => {
      await visit('/settings'); await save(await page.screenshot({ type: 'png' }), 'settings');
      for (const [id, name] of [['tfa', 'settings-security'], ['sessions', 'settings-sessions'], ['install', 'settings-device'], ['agent', 'settings-mcp'], ['notifications', 'settings-notifications'], ['backup', 'settings-backup'], ['support', 'settings-support']]) {
        const el = await page.$(`main #${id}`);
        if (!el) { console.log(`  ! ${lang}/${name}: bagian ${id} tidak ada`); continue; }
        // Pembaca docs memakai alamat produksi, bukan alamat lokal.
        await el.evaluate((e) => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); while (w.nextNode()) w.currentNode.textContent = w.currentNode.textContent.replaceAll('http://localhost:3030', 'https://apps.vaulty.id'); });
        const box = await el.evaluate((e) => { const r = e.getBoundingClientRect(); return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; });
        await save(await page.screenshot({ type: 'png', clip: { ...box, height: Math.min(box.height, name === 'settings-notifications' ? 470 : 1100) }, captureBeyondViewport: true }), name);
      }
    },
    // Hanya bila diminta lewat nama: gambar ini biasanya dari capture-screens.mjs.
    subscription: async () => { if (!only) return; await visit('/subscription'); await page.evaluate(() => [...document.querySelectorAll('div,p')].filter((n) => /simulasi pembayaran|simulation mode/i.test(n.innerText) && n.innerText.length < 120).forEach((n) => { n.style.display = 'none'; })); await save(await page.screenshot({ type: 'png', fullPage: true }), 'subscription'); },
    passkey: async () => { await visit('/settings', 1000); await page.evaluate(() => document.querySelector('main #tfa')?.scrollIntoView()); await sleep(600); await click(t.addPasskey, 'main'); await save(await page.screenshot({ type: 'png' }), 'settings-passkey'); },
  };
  for (const [name, fn] of Object.entries(shots)) if (!only || only.includes(name)) try { await fn(); } catch (e) { console.log(`  ! ${lang}/${name}: ${e.message}`); }
}
try { await Promise.all((which === 'all' ? ['id', 'en'] : [which]).map(run)); } finally { await browser.close(); }
