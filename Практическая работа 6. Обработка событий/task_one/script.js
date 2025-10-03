const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const modalDesc = document.getElementById("modal-desc");
const closeBtn = document.getElementById("close");
const filter = document.getElementById("filter");
const reviewInput = document.getElementById("review-input");
const reviewForm = document.getElementById("review-form");
const backToTop = document.getElementById("back-to-top");
const clickCounters = {};

gallery.addEventListener("mouseover", e => {
  if (e.target.classList.contains("title")) e.target.classList.add("highlight");
});
gallery.addEventListener("mouseout", e => {
  if (e.target.classList.contains("title")) e.target.classList.remove("highlight");
});

gallery.addEventListener("click", e => {
  const btn = e.target.closest(".details-btn");
  if (btn) {
    const card = btn.closest(".card");
    modalTitle.textContent = card.querySelector(".title").textContent;
    modalImage.src = card.querySelector("img").src;
    modalDesc.textContent = card.querySelector("p").textContent;
    modal.classList.remove("hidden");
    const id = card.dataset.id;
    clickCounters[id] = (clickCounters[id] || 0) + 1;
    console.log("Кликов по карточке", id, ":", clickCounters[id]);
  }
});

closeBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", e => {
  if (e.target === modal) modal.classList.add("hidden");
});

filter.addEventListener("change", e => {
  const value = e.target.value;
  document.querySelectorAll(".card").forEach(card => {
    card.style.display = (value === "all" || card.dataset.category === value) ? "" : "none";
  });
});

gallery.addEventListener("dblclick", e => {
  if (e.target.tagName === "IMG") e.target.classList.toggle("zoomed");
});

gallery.addEventListener("contextmenu", e => {
  if (e.target.tagName === "IMG") {
    e.preventDefault();
    alert("Контекстное меню отключено на изображениях");
  }
});

reviewInput.addEventListener("focus", () => reviewInput.classList.add("highlight"));
reviewInput.addEventListener("blur", () => reviewInput.classList.remove("highlight"));

window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 200 ? "block" : "none";
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

reviewForm.addEventListener("submit", e => {
  if (reviewInput.value.trim() === "") {
    e.preventDefault();
    alert("Поле отзыва не может быть пустым");
  }
});
