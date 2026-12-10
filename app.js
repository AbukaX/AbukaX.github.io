import { SITE } from './config.js';

// Подставляем значения из config.js
for (const el of document.querySelectorAll('[data-version]')) el.textContent = SITE.version;
for (const el of document.querySelectorAll('[data-price]')) el.textContent = `${SITE.price} · навсегда`;
for (const el of document.querySelectorAll('[data-price-num]')) el.textContent = SITE.price;
const supportLink = document.getElementById('support-link');
if (SITE.supportUrl) { supportLink.href = SITE.supportUrl; supportLink.textContent = SITE.supportLabel; supportLink.hidden = false; }

// Переключатель скриншотов в Hero
const shotImg = document.getElementById('shot-img');
const shotLabel = document.getElementById('shot-label');
const shotTabs = document.getElementById('shot-tabs');
shotTabs.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-shot]');
  if (!b) return;
  for (const x of shotTabs.querySelectorAll('button')) x.classList.toggle('on', x === b);
  shotImg.style.opacity = '0.25';
  shotImg.onload = () => { shotImg.style.opacity = '1'; };
  shotImg.src = `assets/screens/${b.dataset.shot}.png`;
  shotLabel.textContent = b.dataset.title;
});

// Иконки эффектов (те же векторные иконки, что внутри игры)
const K = '#26231e', W = '#f7efdd';
const c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const e = (x, y, rx, ry, f) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"/>`;
const r = (x, y, w, h, f, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const p = (d, f) => `<path d="${d}" fill="${f}"/>`;
const l = (d, s = K, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const svg = (inner) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${inner}</svg>`)}`;

const FX = [
  { id: 'deep', name: 'Громила', note: 'Низкий басовый голос', free: true, art: c(24, 26, 18, '#4a4346') + e(24, 33, 13, 9, '#8d8288') + p('M10 20 C14 14 34 14 38 20 L34 24 H14Z', '#2f2a2c') + c(18, 23, 2.4, W) + c(30, 23, 2.4, W) + c(20, 31, 1.6, K) + c(28, 31, 1.6, K) + l('M15 37 q9 4 18 0', K, 2.4) },
  { id: 'high', name: 'Бурундук', note: 'Писклявый высокий тон', free: true, art: c(12, 12, 6, '#9c5f2c') + c(36, 12, 6, '#9c5f2c') + c(24, 25, 17, '#c9843f') + e(24, 31, 11, 8, '#f3dcb5') + p('M22 8 h4 l1 12 h-6z', '#5b3414') + c(17, 22, 2.6, K) + c(31, 22, 2.6, K) + e(24, 28, 2.6, 2, K) + r(21, 33, 3, 5, '#fff') + r(24.5, 33, 3, 5, '#fff') },
  { id: 'robot', name: 'Робот', note: 'Металлический синтез', free: true, art: l('M24 4 v8', '#cfd4d8', 2.5) + c(24, 5, 3, '#f0a202') + r(9, 12, 30, 28, '#cfd4d8', 5) + r(13, 18, 22, 9, K, 4) + c(19, 22.5, 2.4, '#3fd9c2') + c(29, 22.5, 2.4, '#3fd9c2') + r(16, 32, 16, 3.5, K) },
  { id: 'vhs', name: 'Видик 90-х', note: 'Гнусавый перевод и лента', free: false, art: r(5, 12, 38, 25, K, 3) + r(9, 15, 30, 9, W, 1) + r(9, 15, 30, 2.5, '#e8573f') + c(16, 30, 4, W) + c(32, 30, 4, W) + l('M8 42 h32', '#e8573f', 2) },
  { id: 'phone', name: 'Телефон', note: 'Узкая трубка со звонком', free: false, art: p('M10 8 C6 20 26 42 40 38 L41 31 L33 27 L29 31 C24 29 19 24 17 19 L21 15 L17 7Z', '#3fa796') + l('M28 8 a12 12 0 0 1 12 12 M28 14 a6 6 0 0 1 6 6', '#f0a202', 2.6) },
  { id: 'megaphone', name: 'Мегафон', note: 'Громкоговоритель с хрипом', free: false, art: p('M6 20 L30 9 V37 L6 28Z', '#e8573f') + r(4, 19, 6, 10, W, 2) + p('M12 30 l7 2 2 9 h-6z', W) + l('M36 16 l6 -4 M37 23 h8 M36 30 l6 4', '#f0a202', 3) },
  { id: 'cave', name: 'Пещера', note: 'Глубокое затухающее эхо', free: false, art: p('M2 44 C6 10 16 4 24 4 C34 4 42 12 46 44Z', '#7a6f64') + p('M12 44 C13 24 18 17 24 17 C30 17 35 24 36 44Z', K) + c(21, 31, 2, '#f0a202') + c(27, 31, 2, '#f0a202') + p('M17 6 l3 9 3 -10z M28 5 l2 8 3 -7z', '#5d5349') },
];

const fxGrid = document.getElementById('fx-grid');
for (const f of FX) {
  const card = document.createElement('div');
  card.className = `fx-card ${f.free ? '' : 'pro'}`;
  card.innerHTML = `<img src="${svg(f.art)}" alt=""><b>${f.name}</b><span>${f.note}</span><div class="fx-pill">${f.free ? 'Бесплатно' : 'Полная версия'}</div>`;
  fxGrid.append(card);
}

// 20 3D-персонажей
const CHARS = ['Рокер', 'Повар', 'Космонавт', 'Пират', 'Волшебник', 'Ниндзя', 'Викинг', 'Ковбой', 'Бабушка', 'Робот', 'Кот', 'Медведь', 'Лягушка', 'Панда', 'Пингвин', 'Кактус', 'Пришелец', 'Привидение', 'Вампир', 'Дракончик'];
const rail = document.getElementById('chars-rail');
CHARS.forEach((name, i) => {
  const tile = document.createElement('div');
  tile.className = 'char-tile';
  tile.innerHTML = `<img src="assets/chars/body-${String(i).padStart(2, '0')}.png" alt="${name}"><span>${name}</span>`;
  rail.append(tile);
});

// Модалка для кнопок «Скачать», «Купить ключ» и показа выданного ключа
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
document.getElementById('modal-close').onclick = () => modal.close();
modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

function openModal(title, html) {
  modalTitle.textContent = title;
  modalBody.innerHTML = html;
  modal.showModal();
}

function showKeyModal(key) {
  openModal('Ключ готов!', `
    <p>Спасибо за покупку! Вот твой ключ активации полной версии <b>Dubble Trouble</b>:</p>
    <div class="keybox"><code id="issued-key">${key}</code></div>
    <button class="btn primary big fullw" id="copy-key">Скопировать ключ</button>
    <p class="small">Сохрани этот ключ. В игре нажми <b>«Полная версия»</b> в правом верхнем углу и вставь ключ — все ограничения снимутся сразу.</p>
  `);
  const copyBtn = document.getElementById('copy-key');
  copyBtn.onclick = async () => {
    try { await navigator.clipboard.writeText(key); copyBtn.textContent = 'Скопировано ✓'; } catch { copyBtn.textContent = 'Выдели и скопируй вручную'; }
  };
}

function openBuyModal() {
  const savedKey = localStorage.getItem('dubble_last_key') || '';
  const sup = SITE.supportUrl ? `<a class="small-link" href="${SITE.supportUrl}" target="_blank" rel="noopener">${SITE.supportLabel}</a>` : '';
  openModal('Полная версия Dubble Trouble', `
    <p>Стоимость: <b>${SITE.price}</b> — разовая покупка навсегда, на 1 ПК. Друзья заходят в твоё лобби бесплатно.</p>
    <label class="mfield">
      <span>Почта (для чека, необязательно)</span>
      <input id="buy-email" type="email" placeholder="you@example.com" autocomplete="email">
    </label>
    <div id="buy-err" class="merr" hidden></div>
    <button class="btn primary big fullw" id="buy-go">Оплатить ${SITE.price}</button>
    <p class="small">После оплаты ты вернёшься на эту страницу и сразу получишь ключ вида <code>DBLT-XXXX-…</code>. Нажимая «Оплатить», ты соглашаешься с <a class="inline-link" href="offer.html" target="_blank">публичной офертой</a>.</p>
    ${savedKey ? `<button class="btn ghost fullw" id="show-saved">Показать мой ранее купленный ключ</button>` : ''}
    ${sup}
  `);
  if (savedKey) document.getElementById('show-saved').onclick = () => showKeyModal(savedKey);
  const btn = document.getElementById('buy-go');
  const err = document.getElementById('buy-err');
  const emailIn = document.getElementById('buy-email');
  const go = async () => {
    err.hidden = true;
    btn.disabled = true;
    btn.textContent = 'Переходим к оплате…';
    try {
      const r = await fetch(`${SITE.apiUrl}?op=buy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailIn.value.trim() }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok || !j.url) throw new Error(j.error || 'Не удалось создать платёж.');
      window.location.href = j.url;
    } catch (e) {
      err.textContent = e.message || 'Нет связи с сервером оплаты.';
      err.hidden = false;
      btn.disabled = false;
      btn.textContent = `Оплатить ${SITE.price}`;
    }
  };
  btn.onclick = go;
  emailIn.onkeydown = (e) => { if (e.key === 'Enter') go(); };
}

for (const btn of document.querySelectorAll('[data-action=download]')) {
  btn.addEventListener('click', () => {
    if (SITE.downloadUrl) { window.open(SITE.downloadUrl, '_blank', 'noopener'); return; }
    openModal('Скачать Dubble Trouble', `
      <p><b>DubbleTrouble-${SITE.version}.exe</b> (${SITE.fileSize}) — портативная версия для Windows 10/11, установка не нужна.</p>
      <p>Чтобы заработала прямая загрузка, укажи ссылку на файл в <code>site/config.js</code> (поле <code>downloadUrl</code> — например, GitHub Releases).</p>
    `);
  });
}

for (const btn of document.querySelectorAll('[data-action=buy]')) {
  btn.addEventListener('click', () => {
    if (SITE.buyUrl) { window.open(SITE.buyUrl, '_blank', 'noopener'); return; }
    if (SITE.apiUrl) { openBuyModal(); return; }
    openModal('Купить полную версию', `<p>Оплата скоро подключится.</p>`);
  });
}

// Возврат из ЮKassa: проверяем заказ и показываем выданный ключ
async function checkReturnedOrder() {
  const sp = new URLSearchParams(window.location.search);
  const id = sp.get('order'), t = sp.get('t');
  if (!id || !t || !SITE.apiUrl) return;
  openModal('Проверяем оплату…', `<p>Секунду — уточняем статус платежа в ЮKassa и готовим твой ключ.</p>`);
  for (let i = 0; i < 8; i++) {
    try {
      const r = await fetch(`${SITE.apiUrl}?op=order&id=${encodeURIComponent(id)}&t=${encodeURIComponent(t)}`);
      const j = await r.json().catch(() => ({}));
      if (j.ok && j.status === 'paid' && j.key) {
        localStorage.setItem('dubble_last_key', j.key);
        history.replaceState(null, '', window.location.pathname);
        return showKeyModal(j.key);
      }
      if (j.ok && j.status === 'canceled') {
        history.replaceState(null, '', window.location.pathname);
        return openModal('Оплата отменена', `<p>Платёж не прошёл или был отменён. Деньги не списаны.</p><button class="btn primary fullw" id="retry-buy">Попробовать снова</button>`);
      }
      if (!r.ok && r.status === 404) return openModal('Заказ не найден', `<p>Ссылка устарела или повреждена.</p>`);
    } catch { /* повторим через пару секунд */ }
    await new Promise((res) => setTimeout(res, 2000));
  }
  openModal('Оплата ещё обрабатывается', `<p>Банк ещё подтверждает платёж. Подожди немного и обнови эту страницу — ключ появится сразу после подтверждения.</p><button class="btn primary fullw" onclick="location.reload()">Проверить снова</button>`);
}
modalBody.addEventListener('click', (e) => { if (e.target.id === 'retry-buy') openBuyModal(); });
checkReturnedOrder();
