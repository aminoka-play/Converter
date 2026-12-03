const API_URL = 'https://open.er-api.com/v6/latest/';

const fromEl = document.getElementById('from');
const toEl = document.getElementById('to');
const amountEl = document.getElementById('amount');
const convertBtn = document.getElementById('convertBtn');
const convertedEl = document.getElementById('converted');
const rateEl = document.getElementById('rate');
const statusEl = document.getElementById('status');
const modal = document.getElementById('historyModal');
const historyList = document.getElementById('historyList');

const FALLBACK = ['USD', 'EUR', 'CNY', 'KGS', 'RUB', 'KZT', 'GBP', 'JPY', 'TRY'];
let names;
try { names = new Intl.DisplayNames(['en'], { type: 'currency' }); } catch (e) { names = null; }

const label = code => `${code} - ${names ? names.of(code) : code}`;

function fillSelect(select, codes, selected) {
  select.innerHTML = codes
    .map(c => `<option value="${c}">${label(c)}</option>`)
    .join('');
  select.value = selected;
}

function setStatus(text, isError = false) {
  statusEl.textContent = text;
  statusEl.classList.toggle('error', isError);
}

// ---------- Load currency list from API ----------
async function loadCurrencies() {
  let codes = FALLBACK;
  try {
    const res = await fetch(API_URL + 'USD');
    const data = await res.json();
    if (data.result === 'success') codes = Object.keys(data.rates).sort();
  } catch (e) {
    setStatus('Could not load all currencies. Using a short list.', true);
  }
  fillSelect(fromEl, codes, 'CNY');
  fillSelect(toEl, codes, 'USD');
}

// ---------- Convert ----------
async function convert() {
  const amount = parseFloat(amountEl.value);
  if (isNaN(amount) || amount <= 0) {
    setStatus('Please enter a valid amount greater than 0.', true);
    amountEl.focus();
    return;
  }

  const from = fromEl.value;
  const to = toEl.value;
  setStatus('Loading...');
  convertBtn.disabled = true;

  try {
    const res = await fetch(API_URL + from);
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();
    if (data.result !== 'success') throw new Error('API error');

    const rate = data.rates[to];

    if (rate === undefined) {
       throw new Error('Currency rate not found');
    }

    const result = amount * rate;

    convertedEl.textContent = `Converted: ${amount} ${from} = ${result.toLocaleString('en-US', { maximumFractionDigits: 2 })} ${to}`;
    rateEl.textContent = `Rate: 1 ${from} = ${rate.toFixed(4)} ${to}`;
    setStatus('Updated: ' + new Date(data.time_last_update_utc).toLocaleString('en-GB', { hour12: true }).toUpperCase());

    saveHistory(`${amount} ${from} → ${result.toFixed(2)} ${to}`);
  } catch (e) {
    setStatus('Failed to get exchange rate. Check your internet and try again.', true);
  } finally {
    convertBtn.disabled = false;
  }
}

// ---------- Swap ----------
function swap() {
  [fromEl.value, toEl.value] = [toEl.value, fromEl.value];
  if (amountEl.value) convert();
}

// ---------- History (localStorage) ----------
function getHistory() {
  try { return JSON.parse(localStorage.getItem('history')) || []; } catch (e) { return []; }
}

function saveHistory(text) {
  const list = getHistory();
  list.unshift({ text, date: new Date().toLocaleString() });
  localStorage.setItem('history', JSON.stringify(list.slice(0, 20)));
}

function renderHistory() {
  const list = getHistory();
  historyList.innerHTML = list.length
    ? list.map(i => `<li>${i.text}<small>${i.date}</small></li>`).join('')
    : '<li>No conversions yet.</li>';
}

// ---------- Dark mode ----------
const themeBtn = document.getElementById('themeBtn');
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeBtn.textContent = dark ? 'Light mode' : 'Dark mode';
  localStorage.setItem('dark', dark);
}

// ---------- Events ----------
convertBtn.addEventListener('click', convert);
amountEl.addEventListener('keydown', e => { if (e.key === 'Enter') convert(); });
document.getElementById('swapBtn').addEventListener('click', swap);
themeBtn.addEventListener('click', () => applyTheme(!document.body.classList.contains('dark')));

document.getElementById('historyBtn').addEventListener('click', () => {
  renderHistory();
  modal.classList.add('open');
});
document.getElementById('closeBtn').addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
document.getElementById('clearBtn').addEventListener('click', () => {
  localStorage.removeItem('history');
  renderHistory();
});

// ---------- Init ----------
applyTheme(localStorage.getItem('dark') === 'true');
loadCurrencies();