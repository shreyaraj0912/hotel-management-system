"use strict";

const DEFAULT_ADMIN_NAME = "Sumit Sir";
// This name will be replaced with the logged-in user’s name after backend JWT authentication is connected.

const demoFormTemplates = {
  "Room creation": {
    title: "Add room",
    fields: `
      <label>Room number<input name="roomNumber" type="number" min="1" required></label>
      <label>Room type<select name="roomType" required><option value="">Choose a type</option><option>Single</option><option>Double</option><option>Deluxe</option><option>Suite</option></select></label>
      <label>Nightly rate (₹)<input name="rate" type="number" min="1" step="1" required></label>`
  },
  "Customer creation": {
    title: "Add customer",
    fields: `
      <label>Full name<input name="name" type="text" autocomplete="name" required></label>
      <label>Email address<input name="email" type="email" autocomplete="email" required></label>
      <label>Phone number<input name="phone" type="tel" placeholder="+91 98765 43210" required></label>`
  },
  "Booking creation": {
    title: "Create booking",
    fields: `
      <label>Guest name<input name="guest" type="text" required></label>
      <label>Room<select name="room" required><option value="">Choose a room</option><option>101 · Single</option><option>102 · Double</option><option>103 · Deluxe</option><option>201 · Double</option><option>202 · Suite</option></select></label>
      <div class="demo-form-grid"><label>Check-in<input name="checkIn" type="date" required></label><label>Check-out<input name="checkOut" type="date" required></label></div>`
  },
  "Invoice creation": {
    title: "Create invoice",
    fields: `
      <label>Guest name<input name="guest" type="text" required></label>
      <label>Booking reference<input name="booking" type="text" placeholder="e.g. BK-261210" required></label>
      <label>Base amount (₹)<input name="baseAmount" type="number" min="1" step="0.01" required></label>
      <p class="demo-form-hint" data-invoice-preview>GST at 12% will be added to the final amount.</p>`
  },
  "Profile editing": {
    title: "Edit profile",
    fields: `
      <label>Full name<input name="name" type="text" value="Sumit Sir" required></label>
      <label>Email address<input name="email" type="email" value="sumit@himawariinns.com" required></label>
      <label>Phone number<input name="phone" type="tel" value="+91 98765 43210" required></label>
      <label>Address<input name="address" type="text" value="Kosi, Uttar Pradesh, India" required></label>`
  },
  "Password change": {
    title: "Change password",
    fields: `
      <label>Current password<input name="currentPassword" type="password" autocomplete="current-password" required></label>
      <label>New password<input name="newPassword" type="password" autocomplete="new-password" minlength="8" required></label>
      <label>Confirm new password<input name="confirmPassword" type="password" autocomplete="new-password" minlength="8" required></label>`
  }
};

function showToast(message, type) {
  const toast = document.querySelector(".toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove("toast--success", "toast--error");
  if (type === "success") toast.classList.add("toast--success");
  if (type === "error") toast.classList.add("toast--error");
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("visible", "toast--success", "toast--error");
  }, 3600);
}

function setLoading(button, label) {
  if (!button) return;
  button.disabled = true;
  button.classList.add("is-loading");
  button.setAttribute("aria-busy", "true");
  button.textContent = label;
}

function handleLogin(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.checkValidity()) {
    form.reportValidity();
    showToast("Enter a valid email address and a password to continue.", "error");
    return;
  }

  setLoading(form.querySelector("[data-login-submit]"), "Signing in");
  showToast("Demo sign-in successful. Opening the dashboard.", "success");
  window.setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 750);
}

function setupNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const sidebar = document.querySelector(".sidebar");
  if (!menuButton || !sidebar) return;

  const closeMenu = () => {
    sidebar.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    menuButton.setAttribute("aria-expanded", "false");
  };

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".side-nav .nav-link").forEach((link) => {
    const linkPage = new URL(link.getAttribute("href"), window.location.href).pathname.split("/").pop();
    const isCurrentPage = linkPage === currentPage;
    link.classList.toggle("active", isCurrentPage);
    if (isCurrentPage) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
    link.addEventListener("click", closeMenu);
  });

  menuButton.addEventListener("click", () => {
    const isOpen = sidebar.classList.toggle("is-open");
    document.body.classList.toggle("nav-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("click", (event) => {
    if (!sidebar.classList.contains("is-open")) return;
    if (sidebar.contains(event.target) || menuButton.contains(event.target)) return;
    closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}

function setupAdminGreeting() {
  const adminName = document.querySelector("[data-admin-name]");
  if (adminName) adminName.textContent = DEFAULT_ADMIN_NAME;
}

function validateDemoForm(form) {
  const checkIn = form.elements.checkIn;
  const checkOut = form.elements.checkOut;
  if (checkIn && checkOut) {
    checkOut.setCustomValidity(
      checkIn.value && checkOut.value && checkOut.value <= checkIn.value
        ? "Check-out must be after check-in."
        : ""
    );
  }

  const newPassword = form.elements.newPassword;
  const confirmPassword = form.elements.confirmPassword;
  if (newPassword && confirmPassword) {
    confirmPassword.setCustomValidity(
      newPassword.value !== confirmPassword.value ? "Passwords do not match." : ""
    );
  }

  if (!form.checkValidity()) {
    form.reportValidity();
    showToast("Review the form fields and correct any highlighted errors.", "error");
    return false;
  }
  return true;
}

function openDemoForm(action) {
  const template = demoFormTemplates[action];
  if (!template) return false;

  const dialog = document.createElement("dialog");
  dialog.className = "demo-dialog";
  dialog.setAttribute("aria-labelledby", "demo-dialog-title");
  dialog.innerHTML = `
    <div class="demo-dialog-heading">
      <div><span class="eyebrow">FRONTEND DEMO</span><h2 id="demo-dialog-title"></h2></div>
      <button class="dialog-close" type="button" aria-label="Close form">×</button>
    </div>
    <form class="demo-form" novalidate>
      ${template.fields}
      <p class="demo-form-disclaimer">Demo only. No data will be sent to a server or saved.</p>
      <div class="demo-dialog-actions">
        <button class="button button-outline" type="button" data-close-dialog>Cancel</button>
        <button class="button button-primary" type="submit">Continue</button>
      </div>
    </form>`;
  document.body.appendChild(dialog);
  dialog.querySelector("#demo-dialog-title").textContent = template.title;

  const form = dialog.querySelector(".demo-form");
  const submitButton = form.querySelector('[type="submit"]');
  const closeDialog = () => dialog.close();

  dialog.querySelector(".dialog-close").addEventListener("click", closeDialog);
  dialog.querySelector("[data-close-dialog]").addEventListener("click", closeDialog);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeDialog();
  });
  dialog.addEventListener("close", () => dialog.remove(), { once: true });

  const amountInput = form.elements.baseAmount;
  if (amountInput) {
    amountInput.addEventListener("input", () => {
      const preview = form.querySelector("[data-invoice-preview]");
      const amount = Number(amountInput.value);
      preview.textContent = amount > 0
        ? `Final amount with 12% GST: ${new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 2
        }).format(amount * 1.12)}`
        : "GST at 12% will be added to the final amount.";
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateDemoForm(form)) return;

    setLoading(submitButton, "Submitting");
    showToast("Submitting demo form...", "info");
    window.setTimeout(() => {
      if (!dialog.open) return;
      dialog.close();
      showToast(`${template.title} completed in demo mode. No server data was changed.`, "success");
    }, 650);
  });

  dialog.showModal();
  const firstInput = form.querySelector("input, select");
  if (firstInput) firstInput.focus();
  return true;
}

function setupPlaceholderActions() {
  document.querySelectorAll("[data-placeholder-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.placeholderAction;
      if (openDemoForm(action)) return;
      showToast(`${action} is a frontend demo action; no backend request was sent.`, "info");
    });
  });

  document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast("Password recovery is a demo placeholder and is not connected.", "info");
    });
  });
}

function setupInvoicePrinting() {
  document.querySelectorAll("[data-print-invoice]").forEach((button) => {
    button.addEventListener("click", () => {
      const row = button.closest("tr");
      if (!row) {
        showToast("Could not find the invoice to print.", "error");
        return;
      }

      row.classList.add("invoice-print-target");
      document.body.classList.add("printing-invoice");
      const finishPrint = () => {
        row.classList.remove("invoice-print-target");
        document.body.classList.remove("printing-invoice");
      };
      window.addEventListener("afterprint", finishPrint, { once: true });
      window.print();
    });
  });
}

function setupProfileLogout() {
  const logoutButton = document.querySelector("[data-profile-logout]");
  if (!logoutButton) return;

  logoutButton.addEventListener("click", () => {
    setLoading(logoutButton, "Signing out");
    showToast("Returning to the demo sign-in page.", "info");
    window.setTimeout(() => {
      window.location.href = "login.html";
    }, 500);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupAdminGreeting();

  const loginForm = document.querySelector("[data-login-form]");
  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin);
    loginForm.addEventListener("invalid", () => {
      showToast("Enter a valid email address and a password to continue.", "error");
    }, true);
  }

  setupNavigation();
  setupPlaceholderActions();
  setupInvoicePrinting();
  setupProfileLogout();
});
