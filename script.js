// Countdown to 12 September 2026, 5:00 PM (Alexandria, UTC+3 in September).
const target = new Date('2026-09-12T17:00:00+03:00').getTime();

const pad = (n) => String(n).padStart(2, '0');
let timer;
const els = {
  d: document.getElementById('d'),
  h: document.getElementById('h'),
  m: document.getElementById('m'),
  s: document.getElementById('s'),
};

function tick() {
  const diff = target - Date.now();
  if (diff <= 0) {
    els.d.textContent = els.h.textContent = els.m.textContent = els.s.textContent = '00';
    clearInterval(timer);
    return;
  }
  const sec = Math.floor(diff / 1000);
  els.d.textContent = pad(Math.floor(sec / 86400));
  els.h.textContent = pad(Math.floor((sec % 86400) / 3600));
  els.m.textContent = pad(Math.floor((sec % 3600) / 60));
  els.s.textContent = pad(sec % 60);
}

tick();
timer = setInterval(tick, 1000);
