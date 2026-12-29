const menuButton = document.getElementById('mobileMenu');
const sidebar = document.querySelector('.sidebar');
menuButton.addEventListener('click', () => {
  const opened = sidebar.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.textContent = opened ? '×' : '☰';
});
document.querySelectorAll('.sidebar nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.sidebar nav a').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    sidebar.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});
const year = new Date().getFullYear();
document.getElementById('year').textContent = year;
document.getElementById('footerYear').textContent = year;
