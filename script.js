// =========================
// D-SPACE INTERACTIVE JS
// =========================

document.addEventListener("DOMContentLoaded", () => {
    // 1. Highlight Menu Navigasi Aktif Otomatis
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("nav a").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

    // 2. Halaman PROFIL: Fitur Modal Detail & Tutup dengan Klik Luar / ESC
    const detailModals = document.querySelectorAll(".detail-profil");
    if (detailModals.length > 0) {
        // Buat overlay gelap di belakang modal
        const overlay = document.createElement("div");
        overlay.className = "modal-overlay";
        document.body.appendChild(overlay);

        function closeAllModals() {
            detailModals.forEach(m => m.classList.remove("show"));
            overlay.classList.remove("show");
            if (window.location.hash) {
                history.replaceState(null, null, " ");
            }
        }

        // Klik tombol "Detail" pada kartu profil
        document.querySelectorAll(".kartu-profil a").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                const targetId = btn.getAttribute("href").replace("#", "");
                const targetModal = document.getElementById(targetId);
                if (targetModal) {
                    closeAllModals();
                    targetModal.classList.add("show");
                    overlay.classList.add("show");
                }
            });
        });

        // Klik tombol "X" untuk tutup
        document.querySelectorAll(".detail-profil .tutup").forEach(closeBtn => {
            closeBtn.addEventListener("click", (e) => {
                e.preventDefault();
                closeAllModals();
            });
        });

        // Klik area luar (overlay) atau tekan tombol ESC
        overlay.addEventListener("click", closeAllModals);
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeAllModals();
        });

        // Tambahkan Fitur Pencarian Anggota (Live Search)
        const daftarProfil = document.querySelector(".daftar-profil");
        if (daftarProfil) {
            const searchWrapper = document.createElement("div");
            searchWrapper.className = "search-wrapper";
            searchWrapper.innerHTML = `<input type="text" id="cariAnggota" placeholder="Cari nama anggota...">`;
            daftarProfil.parentNode.insertBefore(searchWrapper, daftarProfil);

            const searchInput = document.getElementById("cariAnggota");
            const cards = document.querySelectorAll(".kartu-profil");

            searchInput.addEventListener("input", () => {
                const keyword = searchInput.value.toLowerCase().trim();
                cards.forEach(card => {
                    const nama = card.querySelector("h3")?.textContent.toLowerCase() || "";
                    card.style.display = nama.includes(keyword) ? "" : "none";
                });
            });
        }
    }

    // 3. Halaman GALERI: Lightbox (Perbesar Foto Polaroid saat diklik)
    const polaroids = document.querySelectorAll(".polaroid img");
    if (polaroids.length > 0) {
        const lightbox = document.createElement("div");
        lightbox.className = "lightbox";
        lightbox.innerHTML = `
            <span class="lightbox-close">&times;</span>
            <img class="lightbox-img" src="" alt="Preview Foto">
        `;
        document.body.appendChild(lightbox);

        const lbImg = lightbox.querySelector(".lightbox-img");
        const lbClose = lightbox.querySelector(".lightbox-close");

        polaroids.forEach(img => {
            img.style.cursor = "pointer";
            img.addEventListener("click", () => {
                lbImg.src = img.src;
                lightbox.classList.add("show");
            });
        });

        lbClose.addEventListener("click", () => lightbox.classList.remove("show"));
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) lightbox.classList.remove("show");
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") lightbox.classList.remove("show");
        });
    }

    // 4. Halaman TENTANG KAMI: Carousel Interaktif + Auto-Slide + Navigasi Keyboard
    const slides = document.querySelectorAll(".carousel .slide");
    if (slides.length > 0) {
        let currentIndex = 0;

        function showSlide(index) {
            currentIndex = (index + slides.length) % slides.length;
            slides.forEach((slide, i) => {
                slide.classList.toggle("active-slide", i === currentIndex);
            });
        }

        showSlide(0);

        document.querySelectorAll(".panah.kiri").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                showSlide(currentIndex - 1);
            });
        });

        document.querySelectorAll(".panah.kanan").forEach(btn => {
            btn.addEventListener("click", (e) => {
                e.preventDefault();
                showSlide(currentIndex + 1);
            });
        });

        // Navigasi pakai tombol panah keyboard (Kiri/Kanan)
        document.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
            if (e.key === "ArrowRight") showSlide(currentIndex + 1);
        });
    }
});
