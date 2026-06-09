function changePhoto(src, button) {
  const mainPhoto = document.getElementById("mainPhoto");
  if (!mainPhoto) return;

  mainPhoto.src = src;
  mainPhoto.parentElement.classList.remove("image-missing");

  document.querySelectorAll(".thumb").forEach((thumb) => {
    thumb.classList.remove("active");
  });

  if (button) {
    button.classList.add("active");
  }
}

function filterListings() {
  const input = document.getElementById("searchInput");
  const listingList = document.getElementById("listingList");
  const emptyMessage = document.getElementById("emptyMessage");

  if (!input || !listingList) return;

  const query = input.value.toLowerCase().trim();
  const cards = listingList.querySelectorAll(".listing-card");
  let visibleCount = 0;

  cards.forEach((card) => {
    const searchableText = (
      card.innerText + " " + (card.dataset.search || "")
    ).toLowerCase();

    const isVisible = searchableText.includes(query);
    card.style.display = isVisible ? "grid" : "none";

    if (isVisible) visibleCount += 1;
  });

  if (emptyMessage) {
    emptyMessage.style.display = visibleCount === 0 ? "block" : "none";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("searchInput");

  if (input) {
    input.addEventListener("input", filterListings);
  }
});
