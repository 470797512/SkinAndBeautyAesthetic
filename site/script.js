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
let testimonialIndex = 0;

function renderTestimonial() {
  const testimonial = testimonials[testimonialIndex];
  quote.textContent = `“${testimonial.quote}”`;
  author.textContent = testimonial.author;
  current.textContent = String(testimonialIndex + 1);
  total.textContent = String(testimonials.length);
}

document.querySelector("[data-prev]").addEventListener("click", () => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonial();
});

document.querySelector("[data-next]").addEventListener("click", () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
});

renderTestimonial();

const backToTop = document.querySelector("[data-back-top]");

function syncBackToTop() {
  backToTop.classList.toggle("visible", window.scrollY > 700);
}

window.addEventListener("scroll", syncBackToTop, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
syncBackToTop();

const searchDialog = document.querySelector("[data-search-dialog]");
document.querySelector("[data-search-open]").addEventListener("click", () => searchDialog.showModal());

searchDialog.addEventListener("click", (event) => {
  if (event.target === searchDialog) searchDialog.close();
});
