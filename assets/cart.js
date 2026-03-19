document.addEventListener('DOMContentLoaded', () => {
  const drawer = document.getElementById('CartDrawer');
  if (!drawer) return;

  document.querySelectorAll('[data-cart-open]').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault(); 
      drawer.classList.add('active');
    });
  });

  drawer.querySelector('.cart-drawer__close')?.addEventListener('click', () => {
    drawer.classList.remove('active');
  });

  drawer.querySelector('.cart-drawer__overlay')?.addEventListener('click', () => {
    drawer.classList.remove('active');
  });
});
