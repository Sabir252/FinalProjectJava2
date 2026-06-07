document.addEventListener("DOMContentLoaded", function () {
  const currentPath = window.location.pathname;
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  
  // Login/Signup düyməsinin dizaynı
  let authButton = "";
  if (currentPath.includes("login.html")) {
    authButton = `<a href="signup.html" class="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">Sign Up</a>`;
  } else {
    authButton = `<a href="../Login/index.html" class="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">Login</a>`;
  }

  const navbar = `
    <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div class="container mx-auto px-6">
        <div class="flex justify-between items-center h-20">
          <a href="../HomePage/index.html" class="text-2xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
            <span class="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg shadow-slate-200">
              <i class="fas fa-shopping-bag text-white text-sm"></i>
            </span>
            <span>Premium<span class="text-red-600">Shop</span></span>
          </a>
          
          <div class="hidden md:flex items-center gap-8">
            <div class="flex items-center gap-6">
              <a href="../HomePage/index.html" class="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors relative group">Home<span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span></a>
              <a href="../Contact/index.html" class="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors relative group">Contact<span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span></a>
              <a href="../Shop/shop.html" class="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors relative group">Shop<span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span></a>
              <a href="../create-product.html" class="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors relative group">
                <i class="fas fa-plus-circle text-red-600 mr-1"></i> Create
                <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span>
              </a>
              <a href="../About/index.html" class="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors relative group">About<span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all group-hover:w-full"></span></a>
            </div>

            <div class="h-6 w-px bg-slate-200 mx-2"></div>

            <div class="flex items-center gap-4">
              <div id="user-section" class="flex items-center gap-3">
                ${authButton}
              </div>
            </div>
          </div>

          <button id="mobile-menu-button" class="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors">
            <i class="fas fa-bars text-xl text-slate-700"></i>
          </button>
        </div>

        <div id="mobile-menu" class="hidden md:hidden pb-6 border-t border-slate-50 mt-2">
          <div class="flex flex-col gap-2 pt-4">
            <a href="../HomePage/index.html" class="text-base font-medium text-slate-600 p-3 rounded-xl hover:bg-slate-50">Home</a>
            <a href="../Shop/shop.html" class="text-base font-medium text-slate-600 p-3 rounded-xl hover:bg-slate-50">Shop</a>
            <a href="../create-product.html" class="text-base font-medium text-red-600 p-3 rounded-xl hover:bg-red-50">Create Product</a>
            <a href="../About/index.html" class="text-base font-medium text-slate-600 p-3 rounded-xl hover:bg-slate-50">About</a>
            <div id="mobile-user-section" class="pt-4 mt-2 border-t border-slate-100">
               </div>
          </div>
        </div>
      </div>
    </nav>
  `;

  document.getElementById("navbar-placeholder").innerHTML = navbar;

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("mobile-menu-button");
  const menu = document.getElementById("mobile-menu");
  if(menuBtn) {
    menuBtn.addEventListener("click", () => menu.classList.toggle("hidden"));
  }

  // User Session Management
  if (user) {
    const userHTML = `
      <div class="flex items-center gap-2">
        <a href="../cart.html" class="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100 text-slate-700 hover:bg-red-500 hover:text-white transition-all">
          <i class="fas fa-shopping-cart"></i>
        </a>
        <div class="group relative">
          <button class="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
            <div class="w-7 h-7 bg-red-600 rounded-lg flex items-center justify-center text-white text-[10px]">
               ${user.username.charAt(0).toUpperCase()}
            </div>
            <span class="text-sm font-bold text-slate-700">${user.username}</span>
          </button>
        </div>
        <button id="logout" class="w-10 h-10 flex items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all" title="Sign Out">
          <i class="fas fa-sign-out-alt"></i>
        </button>
      </div>
    `;

    document.getElementById("user-section").innerHTML = userHTML;
    
    // Logout Event
    document.getElementById("logout").addEventListener("click", function () {
      localStorage.removeItem("loggedInUser");
      window.location.href = "../Login/login.html";
    });
  }
});