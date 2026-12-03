document.addEventListener("DOMContentLoaded", () => {
  // 18 de diciembre de 2026 a las 00:00:00 (hora local del dispositivo)
  const targetDate = new Date(2026, 11, 18, 0, 0, 0).getTime();

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  function setValues(days, hours, minutes, seconds) {
    if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  function updateCountdown() {
    const diff = targetDate - Date.now();

    if (Number.isNaN(diff) || diff <= 0) {
      setValues(0, 0, 0, 0);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    setValues(days, hours, minutes, seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Filtros interactivos de películas y series
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#productions-grid .card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.type === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });
});