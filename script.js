const filterButtons = document.querySelectorAll(".filter-button");
const menuCards = document.querySelectorAll(".menu-card");
const cartCount = document.querySelector(".cart-count");
const cartLink = document.querySelector(".cart-link");
const orderForm = document.querySelector("#order-form");
const formMessage = document.querySelector("#form-message");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

// Show only dishes that match the selected category.
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    menuCards.forEach((card) => {
      card.hidden = category !== "All" && card.dataset.category !== category;
    });
  });
});

// Keep a simple item count and confirm which dish was added.
let itemsInCart = 0;
document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    itemsInCart += 1;
    cartCount.textContent = String(itemsInCart);
    cartLink.setAttribute("aria-label", `Cart, ${itemsInCart} ${itemsInCart === 1 ? "item" : "items"}`);

    const dishName = button.dataset.name;
    button.innerHTML = `Added ${dishName} <span aria-hidden="true">✓</span>`;
    window.setTimeout(() => {
      button.innerHTML = 'Add to cart <span aria-hidden="true">+</span>';
    }, 1400);
  });
});

// The browser checks required fields, email format, and minimum lengths.
orderForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.classList.remove("error");

  if (!orderForm.checkValidity()) {
    orderForm.reportValidity();
    return;
  }

  const name = orderForm.elements.name.value.trim();
  formMessage.textContent = `Thanks, ${name}! Your note is ready. We'll be in touch soon.`;
  orderForm.reset();
});

// Collapse the navigation after choosing a section on smaller screens.
navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  });
});
