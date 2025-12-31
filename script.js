// Bottom tab active animation
function switchTab(btn) {
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

// Open Hidden → show lock only
function openHidden() {
  const lock = document.getElementById("lockScreen");
  const input = document.getElementById("pinInput");
  const error = document.getElementById("lockError");

  lock.classList.remove("hidden");
  input.value = "";
  error.classList.add("hidden");
  input.focus();
}

// Handle PIN (no gallery change)
function handlePasscode() {
  const input = document.getElementById("pinInput");
  const error = document.getElementById("lockError");
  const lock = document.getElementById("lockScreen");

  const pin = input.value;
  const savedPin = localStorage.getItem("hiddenPin");

  if (pin.length !== 4) return;

  // First time → save PIN
  if (!savedPin) {
    localStorage.setItem("hiddenPin", pin);
    lock.classList.add("hidden");
    return;
  }

  // Verify PIN
  if (pin === savedPin) {
    lock.classList.add("hidden");
  } else {
    error.classList.remove("hidden");
  }
}
