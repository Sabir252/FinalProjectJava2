function showToast(message, type = "error") {
  let container = document.getElementById("toast-container");
  
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "fixed top-5 right-5 z-50 flex flex-col gap-2";
    document.body.appendChild(container);
  }

  const bgClass = type === "success" ? "bg-green-500" : "bg-red-500";
  const toast = document.createElement("div");
  
  toast.className = `${bgClass} text-white px-6 py-4 rounded-lg shadow-2xl min-w-[300px] transform transition-all duration-300 scale-0 opacity-0`;
  toast.textContent = message;
  
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove("scale-0", "opacity-0");
    toast.classList.add("scale-100", "opacity-100");
  }, 10);

  setTimeout(() => {
    toast.classList.remove("scale-100", "opacity-100");
    toast.classList.add("scale-0", "opacity-0");
    setTimeout(() => toast.remove(), 300);
  }, 5000);
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("register-form");
  const statusEl = document.getElementById('script-status');
  if (statusEl) statusEl.innerText = 'Sistem aktiv ✅';

  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById("fullname"),
      error: document.getElementById("name-error"),
      validate: v => v.trim().length >= 2,
    },
    surname: {
      input: document.getElementById("lastname"),
      error: document.getElementById("surname-error"),
      validate: v => v.trim().length >= 2,
    },
    email: {
      input: document.getElementById("email-address"),
      error: document.getElementById("email-error"),
      validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    },
    username: {
      input: document.getElementById("user-id"),
      error: document.getElementById("username-error"),
      validate: v => v.trim().length >= 3,
    },
    password: {
      input: document.getElementById("user-password"),
      error: document.getElementById("password-error"),
      validate: v => v.length >= 6,
    },
  };

  // Canlı validasiya
  Object.values(fields).forEach(({ input, error, validate }) => {
    if (!input || !error) return;
    input.addEventListener("input", () => {
      if (validate(input.value)) {
        input.classList.remove("border-red-500");
        error.classList.add("hidden");
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;

    // Sahələri yoxla
    Object.values(fields).forEach(({ input, error, validate }) => {
      if (!input || !error) return;
      if (!validate(input.value)) {
        input.classList.add("border-red-500");
        error.classList.remove("hidden");
        isValid = false;
      }
    });

    if (!isValid) {
      showToast("Zəhmət olmasa formanı düzgün doldurun", "error");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = "Gözləyin...";

    // Məlumatları toplamaq
    const userData = {
      name: fields.name.input.value.trim(),
      surname: fields.surname.input.value.trim(),
      email: fields.email.input.value.trim().toLowerCase(),
      username: fields.username.input.value.trim().toLowerCase(),
      password: fields.password.input.value
    };

    // LocalStorage-dən mövcud istifadəçiləri götürmək
    let users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    // İstifadəçi adı və ya Email-in unikal olub olmadığını yoxlamaq
    const userExists = users.some(user => user.username === userData.username || user.email === userData.email);

    if (userExists) {
      showToast("Bu istifadəçi adı və ya email artıq qeydiyyatdan keçib!", "error");
      submitBtn.disabled = false;
      submitBtn.textContent = "Register";
      return;
    }

    // Yeni istifadəçini massivə əlavə edib LocalStorage-ə yazırıq
    users.push(userData);
    localStorage.setItem("registeredUsers", JSON.stringify(users));

    showToast("Qeydiyyat uğurla tamamlandı! Giriş səhifəsinə yönləndirilirsiniz...", "success");

    // 2 saniyə sonra Giriş səhifəsinə yönləndirmə
    setTimeout(() => {
      window.location.href = "../LogIn/index.html";
    }, 2000);
  });
});