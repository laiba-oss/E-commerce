// ✅ Menu toggle (mobile nav open/close)
let menu = document.querySelector('#menu-icon');
let navmenu = document.querySelector('.navmenu');

menu.onclick = () => {
  navmenu.classList.toggle('open');
  menu.classList.toggle('bx-x'); // icon change hoga
};

// ✅ Sticky header on scroll
window.addEventListener('scroll', () => {
  let header = document.querySelector('header');
  header.classList.toggle('sticky', window.scrollY > 80);
});

// ✅ Heart icon toggle (wishlist)
let hearts = document.querySelectorAll('.heart-icon i');

hearts.forEach((heart) => {
  heart.addEventListener('click', () => {
    heart.classList.toggle('bx-heart');     // normal heart
    heart.classList.toggle('bxs-heart');    // filled heart
    heart.style.color = heart.classList.contains('bxs-heart') ? "red" : "#2c2c2c";
  });
});

// ✅ Cart icon click
let cartIcon = document.querySelector('.bx-cart');
cartIcon.addEventListener('click', () => {
  alert("🛒 Your cart is empty right now!");
});

// ✅ Login button
let loginBtn = document.querySelector('.login-btn');
loginBtn.addEventListener('click', (e) => {
  e.preventDefault();
  alert("🔑 Login functionality coming soon!");
});

// ✅ Smooth scroll for down arrow
let downArrow = document.querySelector('.down');
downArrow.addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector('#trending').scrollIntoView({ behavior: 'smooth' });
});
