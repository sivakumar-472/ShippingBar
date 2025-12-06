async function loadSettings() {
   const res = await fetch('/app/api/shipping-status')

  return await res.json();
}

function updateBar(settings, total) {
  const el = document.getElementById("free-shipping-bar");
  if (!el) return;

  if (!settings.active) {
    el.style.display = "none";
    return;
  }

  el.style.display = "block";

  const goal = Number(settings.goal);

  if (total === 0) {
    el.textContent = settings.initialMessage;
  } else if (total < goal) {
    el.textContent = `${settings.progressMessage} ₹${goal - total} left`;
  } else {
    el.textContent = settings.successMessage;
  }

  el.style.backgroundColor = settings.backgroundColor;
  el.style.color = settings.textColor;
}

document.addEventListener("DOMContentLoaded", async () => {
  const settings = await loadSettings();

  fetch('/cart.js')
    .then(r => r.json())
    .then(cart => updateBar(settings, cart.total_price / 100));
});
