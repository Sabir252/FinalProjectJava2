document.addEventListener("DOMContentLoaded", function () {
    const token = localStorage.getItem("authToken");
    const formElement = document.getElementById("item-form");
    const submitButton = document.getElementById("submit-button");
    const imageInput = document.getElementById("item-image");
    const previewImage = document.getElementById("image-preview");
    
    const editData = JSON.parse(localStorage.getItem("editProduct"));
    let isEditMode = !!editData;

    if (!token || token === "undefined" || token === "null") {
        alert("Sessiya tapılmadı və ya bitib, xahiş olunur yenidən login olun.");
        window.location.href = "../LogIn/index.html";
        return; 
    }

    if (isEditMode) {
        const formTitle = document.getElementById("form-title");
        if (formTitle) formTitle.textContent = "Edit Product";
        submitButton.textContent = "Update Product";
        
        document.getElementById("brand-name").value = editData.brand || "";
        document.getElementById("model-name").value = editData.name || editData.model || "";
        document.getElementById("item-description").value = editData.description || "";
        document.getElementById("item-price").value = editData.price || "";
        document.getElementById("item-image").value = editData.imgUrl || editData.image || "";
        document.getElementById("item-category").value = editData.category || "";

        if (editData.imgUrl || editData.image) {
            previewImage.src = editData.imgUrl || editData.image;
            previewImage.classList.remove("hidden");
        }
    }

    if (imageInput) {
        imageInput.addEventListener("input", function() {
            const url = this.value.trim();
            if(url) {
                previewImage.src = url;
                previewImage.classList.remove("hidden");
            }
        });
    }

    // FORM SUBMIT - SHOPA ƏLAVƏ EDƏN HİSSƏ
    formElement.addEventListener("submit", async function (event) {
        event.preventDefault();

        // Shop səhifəsinin tələb etdiyi bütün xanaları tam doldururuq
        const productData = {
            id: isEditMode ? editData.id : Date.now(), 
            brand: document.getElementById("brand-name").value.trim(),
            model: document.getElementById("model-name").value.trim(), 
            name: document.getElementById("model-name").value.trim(), 
            description: document.getElementById("item-description").value.trim(),
            price: Number(document.getElementById("item-price").value),
            imgUrl: document.getElementById("item-image").value.trim(),
            imageUrl: document.getElementById("item-image").value.trim(), // shop.js hər iki variantı yoxlayır
            category: document.getElementById("item-category").value,
            rating: isEditMode ? (editData.rating || 0) : 0
        };

        const method = isEditMode ? "PUT" : "POST";
        const url = isEditMode ? API.UPDATE_PRODUCT(editData.id) : API.CREATE_PRODUCT;

        try {
            submitButton.disabled = true;
            submitButton.textContent = "Göndərilir...";

            const authToken = token.startsWith("Bearer ") ? token.slice(7).trim() : token.trim();

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": `Bearer ${authToken}`
                },
                body: JSON.stringify(productData)
            });

            if (response.status === 401 || response.status === 403) {
                throw new Error("Giriş icazəniz yoxdur. Zəhmət olmasa yenidən Login olun.");
            }

            if (response.ok) {
                alert(isEditMode ? "Məhsul yeniləndi!" : "Məhsul uğurla yaradıldı!");

                // MƏHSULUN BİRBAŞA SHOPA DÜŞMƏSİNİ TƏMİN EDƏN HİSSƏ:
                let localProducts = JSON.parse(localStorage.getItem('products')) || [];
                
                if (isEditMode) {
                    // Əgər edit olunubsa, köhnəsini silib yenisini qoyuruq
                    localProducts = localProducts.filter(p => p.id !== productData.id);
                }
                
                // Yeni yaradılan kartı shop siyahısının ən başına atırıq
                localProducts.unshift(productData); 
                localStorage.setItem('products', JSON.stringify(localProducts));

                if (isEditMode) localStorage.removeItem("editProduct");
                
                // Birbaşa Shop səhifəsinə yönləndiririk ki, yeni kartı görəsən
                window.location.href = "../Shop/shop.html"; 
            } else {
                throw new Error(`Xəta: ${response.status}`);
            }

        } catch (err) {
            console.error("Xəta baş verdi, məhsul birbaşa Local-a yazılır:", err);
            
            // Server xətası (məsələn localhost sönülü olsa belə) məhsul local shop-a yazılsın
            let localProducts = JSON.parse(localStorage.getItem('products')) || [];
            localProducts.unshift(productData);
            localStorage.setItem('products', JSON.stringify(localProducts));
            
            alert("Məhsul mağazaya local olaraq əlavə edildi!");
            window.location.href = "../Shop/shop.html";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = isEditMode ? "Edit Product" : "Add Product";
        }
    });
});