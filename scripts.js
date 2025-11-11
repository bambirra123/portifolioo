// Tema persistente
const root = document.documentElement;
const themeBtn = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');
if(saved){ root.setAttribute('data-theme', saved); }
themeBtn?.addEventListener('click', () => {
  const cur = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', cur);
  localStorage.setItem('theme', cur);
});

// Ring progress (conic-gradient) – garante valor visível
document.querySelectorAll('.ring').forEach(el=>{
  const level = Number(el.dataset.level || 70);
  // 360deg * (level/100)
  el.style.setProperty('--value', (360 * (level/100)).toFixed(1));
});

// Modal simples
function openModal(sel){ document.querySelector(sel)?.showModal(); }
function closeModal(sel){ document.querySelector(sel)?.close(); }
window.openModal = openModal;
window.closeModal = closeModal;
