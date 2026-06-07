function showNotification(elementId, message) {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  const div = element.querySelector("div");
  if (div && message) div.innerText = message;
  
  element.classList.remove("scale-0");
  element.classList.add("scale-100");
  
  setTimeout(() => closeNotification(elementId), 5000);
}

function closeNotification(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.classList.remove("scale-100");
    element.classList.add("scale-0");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  console.log("DOMContentLoaded — login.js aktiv ✅");

  const formElement = document.getElementById("auth-form");
  if (!formElement) return;
  
  const usernameField = document.getElementById("username-field");
  const passwordField = document.getElementById("password-field");
  const usernameError = document.getElementById("username-error");
  const passwordError = document.getElementById("password-error");

  formElement.addEventListener("submit", function (event) {
    event.preventDefault(); 
    event.stopPropagation();
    
    let isValid = true;
    const userInput = usernameField.value.trim().toLowerCase();
    const passwordInput = passwordField.value;

    // Boş sahə yoxlanışı
    if (!userInput) {
      usernameField.classList.add("border-red-500");
      usernameError?.classList.remove("hidden");
      isValid = false;
    } else {
      usernameField.classList.remove("border-red-500");
      usernameError?.classList.add("hidden");
    }

    if (!passwordInput) {
      passwordField.classList.add("border-red-500");
      passwordError?.classList.remove("hidden");
      isValid = false;
    } else {
      passwordField.classList.remove("border-red-500");
      passwordError?.classList.add("hidden");
    }

    if (!isValid) return;

    const submitButton = formElement.querySelector('button[type="submit"]');
    const originalBtnText = submitButton ? submitButton.textContent : 'Log In';
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Processing...';
    }

    // LocalStorage-dən qeydiyyatdan keçmiş istifadəçiləri çəkirik
    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    // Həm username-ə, həm də email-ə görə uyğun istifadəçini axtarırıq
    const matchedUser = users.find(user => 
      (user.username === userInput || user.email === userInput) && user.password === passwordInput
    );

    if (matchedUser) {
      // Giriş uğurlu olarsa sessiya məlumatlarını LocalStorage-ə yazırıq
      localStorage.setItem('loggedInUser', JSON.stringify({
        name: matchedUser.name,
        surname: matchedUser.surname,
        email: matchedUser.email,
        username: matchedUser.username
      }));
      // Fake bir token yaradırıq ki, digər səhifələrin yoxlanışında problem olmasın
      localStorage.setItem('authToken', 'mock-local-token-' + btoa(matchedUser.username));

      showNotification('success-alert', 'Uğurlu giriş! Yönləndirilir...');
      
      setTimeout(() => {
        window.location.href = '../HomePage/index.html';
      }, 1500);
    } else {
      // Giriş uğursuz olarsa
      showNotification('error-alert', 'İstifadəçi adı/Email və ya şifrə yanlışdır.');
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalBtnText;
      }
    }
  });

  // Canlı input yoxlanışları
  usernameField.addEventListener("input", function () {
    if (this.value.trim()) {
      this.classList.remove("border-red-500");
      usernameError?.classList.add("hidden");
    }
  });

  passwordField.addEventListener("input", function () {
    if (this.value) {
      this.classList.remove("border-red-500");
      passwordError?.classList.add("hidden");
    }
  });
});