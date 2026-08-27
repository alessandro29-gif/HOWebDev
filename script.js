// === Quest 1 ===
// 1. Ambil logo (class="logo")
const logo = document.querySelector('.logo');

// 2. Klik logo -> alert
if (logo) {
  logo.addEventListener('click', () => {
    alert('Selamat datang!');
  });
}

// === Quest 2 ===
// 3. Ambil semua kartu (.card)
const cards = document.querySelectorAll('.card');

// 4. Klik kartu -> alert isi kartunya
cards.forEach((card) => {
  card.addEventListener('click', () => {
    const textContent = card.querySelector('p')?.textContent;
    if (textContent) {
      alert(textContent);
    }
  });
});