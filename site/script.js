const testimonials = [
  {
    quote:
      "This salon is a gem! The service is impeccable, and they make sure every detail is perfect. I felt rejuvenated after my treatment. Can’t wait for my next appointment!",
    author: "Sarah Miller",
  },
  {
    quote:
      "I’m so happy with my experience here. The salon is beautifully designed, and the treatments are luxurious. I left feeling refreshed and more confident than ever!",
    author: "Layla Ahmad",
  },
  {
    quote:
      "What an incredible salon! The staff went above and beyond to make me comfortable, and the results were stunning. I felt truly valued as a client. Thank you so much!",
    author: "Noor El-Hassan",
  },
  {
    quote:
      "Still very professional but a much more relaxed atmosphere. This makes for a more comfortable experience which is helpful in dealing with medical issues.",
    author: "Julia Roberts",
  },
  {
    quote:
      "Absolutely loved my visit! The staff is incredibly professional and friendly. They truly understand what you need and deliver amazing results every time. I’ll definitely be back!",
    author: "Amanda White",
  },
];

const quote = document.querySelector("[data-quote]");
const author = document.querySelector("[data-author]");
const current = document.querySelector("[data-current]");
const total = document.querySelector("[data-total]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let testimonialIndex = 0;
let quoteTransitionId = 0;
let quoteAnimations = [];

function renderTestimonial() {
  const testimonial = testimonials[testimonialIndex];
  quote.textContent = `“${testimonial.quote}”`;
  author.textContent = testimonial.author;
  current.textContent = String(testimonialIndex + 1);
  total.textContent = String(testimonials.length);
}

async function changeTestimonial(nextIndex, animate = true) {
  testimonialIndex = nextIndex;
  const transitionId = ++quoteTransitionId;
  quoteAnimations.forEach((animation) => animation.cancel());

  if (!animate || reduceMotion.matches) {
    renderTestimonial();
    return;
  }

  quoteAnimations = [quote, author].map((element) =>
    element.animate(
      [
        { opacity: 1, filter: "blur(0)", transform: "translateY(0)" },
        { opacity: 0, filter: "blur(2px)", transform: "translateY(-4px)" },
      ],
      {
        duration: 130,
        easing: "cubic-bezier(0.77, 0, 0.175, 1)",
        fill: "forwards",
      },
    ),
  );

  try {
    await Promise.all(quoteAnimations.map((animation) => animation.finished));
  } catch {
    return;
  }
  if (transitionId !== quoteTransitionId) return;

  renderTestimonial();
  quoteAnimations = [quote, author].map((element) =>
    element.animate(
      [
        { opacity: 0, filter: "blur(2px)", transform: "translateY(6px)" },
        { opacity: 1, filter: "blur(0)", transform: "translateY(0)" },
      ],
      {
        duration: 240,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
        fill: "both",
      },
    ),
  );
}

document.querySelector("[data-prev]").addEventListener("click", (event) => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  changeTestimonial(testimonialIndex, event.detail !== 0);
});

document.querySelector("[data-next]").addEventListener("click", (event) => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  changeTestimonial(testimonialIndex, event.detail !== 0);
});

renderTestimonial();

const backToTop = document.querySelector("[data-back-top]");

function syncBackToTop() {
  backToTop.classList.toggle("visible", window.scrollY > 700);
}

window.addEventListener("scroll", syncBackToTop, { passive: true });
backToTop.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" }),
);
syncBackToTop();

const searchDialog = document.querySelector("[data-search-dialog]");
const searchOpen = document.querySelector("[data-search-open]");
const searchClose = searchDialog.querySelector(".dialog-close");
let searchCloseTimer;

function openSearch() {
  window.clearTimeout(searchCloseTimer);
  searchDialog.classList.remove("is-closing");
  searchDialog.showModal();
  requestAnimationFrame(() => searchDialog.classList.add("is-visible"));
}

function closeSearch() {
  if (!searchDialog.open) return;
  searchDialog.classList.remove("is-visible");
  searchDialog.classList.add("is-closing");
  if (reduceMotion.matches) {
    searchDialog.close();
    return;
  }
  searchCloseTimer = window.setTimeout(() => searchDialog.close(), 170);
}

searchOpen.addEventListener("click", openSearch);
searchClose.addEventListener("click", (event) => {
  event.preventDefault();
  closeSearch();
});

searchDialog.addEventListener("click", (event) => {
  if (event.target === searchDialog) closeSearch();
});

searchDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeSearch();
});

searchDialog.addEventListener("close", () => {
  searchDialog.classList.remove("is-visible", "is-closing");
  searchOpen.focus({ preventScroll: true });
});

function setupRevealMotion() {
  const revealGroups = [
    [...document.querySelectorAll(".feature-card")],
    [document.querySelector(".about-visual"), ...document.querySelectorAll(".about-copy > *")],
    [...document.querySelectorAll(".services-intro > *, .service-card")],
    [...document.querySelectorAll(".testimonials .testimonial-grid > *")],
    [document.querySelector(".map-section")],
    [...document.querySelectorAll(".footer-grid > *")],
  ];

  const revealItems = [];
  revealGroups.forEach((group) => {
    group.filter(Boolean).forEach((item, index) => {
      item.classList.add("reveal");
      item.style.setProperty("--reveal-delay", `${Math.min(index * 55, 220)}ms`);
      revealItems.push(item);
    });
  });
  document.querySelector(".about-visual")?.classList.add("reveal-image");
  document.querySelector(".map-section")?.classList.add("reveal-image");

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-revealed"));
    return;
  }

  document.body.classList.add("motion-ready");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const item = entry.target;
        const delay = Number.parseInt(item.style.getPropertyValue("--reveal-delay"), 10) || 0;
        item.classList.add("is-revealed");
        observer.unobserve(item);
        window.setTimeout(() => {
          item.classList.remove("reveal", "is-revealed");
          item.style.removeProperty("--reveal-delay");
        }, delay + 900);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  revealItems.forEach((item) => observer.observe(item));
}

setupRevealMotion();
