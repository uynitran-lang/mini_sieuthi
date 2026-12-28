const $ = id => document.getElementById(id);
const random = list => list[Math.floor(Math.random() * list.length)];
const name = p => `${p.art} ${p.noun}`;

let score = Number(load('sm_score')) || 0;
let combo = 0;
let order = [];      // hàng khách muốn mua
let basket = [];     // hàng mình đã lấy
let tab = 'obst';
let served = false;  // đã tính tiền đúng chưa
let quiz;

// Lưu điểm (nếu trình duyệt chặn thì vẫn chơi được)
function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
function addScore(n) {
  score += n;
  try { localStorage.setItem('sm_score', score); } catch (e) {}
  $('score').textContent = score;
  $('combo').textContent = combo;
}

// Đọc tiếng Đức
function speak(text) {
  if (!window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'de-DE';
  u.rate = 0.85;
  speechSynthesis.cancel();
  speechSynthesis.speak(u);
}

/* ---------- BÁN HÀNG ---------- */
function sentence() {
  const items = order.map(p => p.phrase);
  const last = items.pop();
  const text = items.length ? `${items.join(', ')} und ${last}` : last;
  return `Guten Tag! Ich möchte ${text}, bitte.`;
}

function newCustomer() {
  const count = 1 + Math.floor(Math.random() * 3);   // mua 1–3 món
  order = [...PRODUCTS].sort(() => Math.random() - 0.5).slice(0, count);
  basket = [];
  served = false;
  const [face, who] = random(CUSTOMERS);
  $('customer').textContent = `${face} ${who}`;
  $('speech').textContent = sentence();
  $('speechVi').textContent = 'Tôi muốn mua: ' + order.map(p => p.vi).join(', ');
  $('total').value = '';
  $('result').textContent = '';
  $('btnNext').hidden = true;
  $('btnPay').hidden = false;
  renderBasket();
}

function renderBasket() {
  $('basket').innerHTML = basket.length
    ? basket.map((p, i) => `<button data-remove="${i}">${p.icon} ${name(p)}</button>`).join('')
    : '<span class="vi">Chưa có gì</span>';
}

function renderShelf() {
  $('tabs').innerHTML = Object.entries(CATS)
    .map(([id, label]) => `<button data-tab="${id}" class="${id === tab ? 'active' : ''}">${label}</button>`).join('');
  $('shelf').innerHTML = PRODUCTS.filter(p => p.cat === tab)
    .map(p => `<button data-add="${p.noun}"><span class="icon">${p.icon}</span><b>${name(p)}</b>
      <span class="vi">${p.vi}</span><span>${p.price} €</span></button>`).join('');
}

function pay() {
  const wanted = order.map(p => p.noun).sort().join();
  const got = basket.map(p => p.noun).sort().join();
  const sum = order.reduce((s, p) => s + p.price, 0);

  if (wanted !== got) {
    combo = 0;
    $('result').textContent = '❌ Giỏ hàng chưa đúng. Nghe lại rồi thử tiếp nhé.';
  } else if (Number($('total').value) !== sum) {
    combo = 0;
    $('result').textContent = '❌ Hàng đúng rồi, nhưng tổng tiền chưa đúng. Cộng lại nhé.';
  } else {
    combo++;
    served = true;
    $('result').textContent = `✅ Richtig! „Das macht ${sum} Euro.“`;
    $('speech').hidden = false;
    $('btnPay').hidden = true;
    $('btnNext').hidden = false;
    speak(`Das macht ${sum} Euro. Danke schön!`);
    addScore(10);
    return;
  }
  addScore(0);
}

/* ---------- HỌC TỪ ---------- */
function newQuiz() {
  quiz = random(PRODUCTS.filter(p => p !== quiz));
  $('quizWord').textContent = `${quiz.icon} ___ ${quiz.noun}`;
}

function answer(art) {
  const right = art === quiz.art;
  $('quizResult').textContent = `${right ? '✅ Đúng' : '❌ Sai'}: ${name(quiz)} = ${quiz.vi}`;
  speak(name(quiz));
  combo = right ? combo + 1 : 0;
  addScore(right ? 2 : 0);
  newQuiz();
}

function renderWords() {
  $('words').innerHTML = Object.entries(CATS).map(([id, label]) =>
    `<div class="card"><b>${label}</b>` +
    PRODUCTS.filter(p => p.cat === id).map(p =>
      `<div class="row"><span>${p.icon} <b>${name(p)}</b> <span class="vi">${p.vi}</span></span>
       <button data-say="${name(p)}">🔊</button></div>`).join('') +
    '</div>').join('');
}

/* ---------- NÚT BẤM ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;

  if (d.mode) {
    $('shop').hidden = d.mode !== 'shop';
    $('learn').hidden = d.mode !== 'learn';
  }
  if (d.tab) { tab = d.tab; renderShelf(); }
  if (d.add && !served) {
    const p = PRODUCTS.find(x => x.noun === d.add);
    if (!basket.includes(p)) basket.push(p);
    speak(name(p));
    renderBasket();
  }
  if (d.remove && !served) { basket.splice(Number(d.remove), 1); renderBasket(); }
  if (d.say) speak(d.say);
  if (d.art) answer(d.art);
});

$('btnSay').onclick = () => speak(sentence());
$('btnText').onclick = () => { $('speech').hidden = !$('speech').hidden; };
$('btnPay').onclick = pay;
$('btnNext').onclick = newCustomer;
$('btnVi').onclick = () => {
  const off = document.body.classList.toggle('no-vi');
  $('btnVi').textContent = off ? 'Hiện tiếng Việt' : 'Ẩn tiếng Việt';
};

addScore(0);
renderShelf();
renderWords();
newCustomer();
newQuiz();
