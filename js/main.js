document.addEventListener('DOMContentLoaded', () => {
  // 1. Вкладки категорій рослин (фільтрація карток у секції Featured)
  const tabButtons = document.querySelectorAll('.tab-btn');
  const productCards = document.querySelectorAll('.product-card');

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.category;

      // Оновлюємо активний стан вкладок
      tabButtons.forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-selected', 'false');
      });
      button.classList.add('is-active');
      button.setAttribute('aria-selected', 'true');

      // Показуємо лише картки обраної категорії або всі картки
      productCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow = selectedCategory === 'all' || cardCategory === selectedCategory;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });

  // 2. Кнопка «вгору», що з’являється під час прокручування
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('is-visible');
    } else {
      scrollTopBtn.classList.remove('is-visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });

  // 3. Мобільне бургер-меню для адаптивної навігації
  const burgerBtn = document.getElementById('burger-btn');
  const navList = document.getElementById('nav-list');

  if (burgerBtn && navList) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('is-open');
      burgerBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }
});