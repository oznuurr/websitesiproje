
document.addEventListener("DOMContentLoaded", function () {

    // MENÜ ARAMA
    const searchToggle = document.getElementById("searchToggle");
    const menuSearch = document.getElementById("menuSearch");
    const categorySelect = document.getElementById("categorySelect");
    const noResults = document.getElementById("noResults");

    if (searchToggle && menuSearch) {
        searchToggle.addEventListener("click", function () {
            if (menuSearch.style.display === "none") {
                menuSearch.style.display = "block";
                menuSearch.focus();
            } else {
                menuSearch.style.display = "none";
                menuSearch.value = "";
                filterProducts();
            }
        });
    }

    function filterProducts() {
        const searchText = menuSearch
            ? menuSearch.value.toLocaleLowerCase("tr-TR").trim()
            : "";

        const selectedCategory = categorySelect
            ? categorySelect.value
            : "all";

        const products = document.querySelectorAll(".product-card");
        let visibleCount = 0;

        products.forEach(function (product) {
            const productText = product.textContent.toLocaleLowerCase("tr-TR");
            const productCategory = product.dataset.category;

            const matchesText = productText.includes(searchText);
            const matchesCategory =
                selectedCategory === "all" ||
                productCategory === selectedCategory;

            if (matchesText && matchesCategory) {
                product.style.display = "";
                visibleCount++;
            } else {
                product.style.display = "none";
            }
        });

        if (noResults) {
            noResults.style.display =
                visibleCount === 0 ? "block" : "none";
        }

        // Menü kategori başlıklarını gizle veya göster
        document.querySelectorAll(".menu-section > h2").forEach(function (heading) {
            const nextGroup = heading.nextElementSibling;

            if (nextGroup && nextGroup.classList.contains("menu-products")) {
                const visibleProducts = nextGroup.querySelectorAll(
                    ".product-card:not([style*='display: none'])"
                );

                heading.style.display =
                    visibleProducts.length > 0 ? "" : "none";
            }
        });
    }

    if (menuSearch) {
        menuSearch.addEventListener("input", filterProducts);
    }

    if (categorySelect) {
        categorySelect.addEventListener("change", filterProducts);
    }


    // İLETİŞİM FORMU
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !message) {
                formMessage.textContent = "Lütfen bütün alanları doldurun.";
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                formMessage.textContent = "Lütfen geçerli bir e-posta adresi girin.";
                return;
            }

            formMessage.textContent =
                "Teşekkürler " + name + "! Mesajınız başarıyla hazırlandı.";

            contactForm.reset();
        });
    }


    // YUKARI ÇIK BUTONU
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", function () {
            backToTop.style.display =
                window.scrollY > 300 ? "block" : "none";
        });

        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // GALERİ FOTOĞRAFLARINI BÜYÜTME
    const galleryImages = document.querySelectorAll(".gallery-grid img");

    galleryImages.forEach(function (img) {
        img.addEventListener("click", function () {
            const lightbox = document.createElement("div");
            lightbox.className = "lightbox";

            const largeImage = document.createElement("img");
            largeImage.src = img.src;
            largeImage.alt = img.alt;

            const closeButton = document.createElement("button");
            closeButton.className = "lightbox-close";
            closeButton.innerHTML = "&times;";
            closeButton.setAttribute("aria-label", "Fotoğrafı kapat");

            lightbox.appendChild(largeImage);
            lightbox.appendChild(closeButton);
            document.body.appendChild(lightbox);

            function closeLightbox() {
                lightbox.remove();
                document.removeEventListener("keydown", handleKey);
            }

            function handleKey(event) {
                if (event.key === "Escape") {
                    closeLightbox();
                }
            }

            closeButton.addEventListener("click", closeLightbox);

            lightbox.addEventListener("click", function (event) {
                if (event.target === lightbox) {
                    closeLightbox();
                }
            });

            document.addEventListener("keydown", handleKey);
        });
    });

});
