document.addEventListener('DOMContentLoaded', () => {
    /* 1. Sticky Header Elevation on Scroll */
    const header = document.getElementById('mainHeader');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 12) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    /* 2. Hero Carousel Autoplay & Controls (Homepage) */
    const slides = Array.from(document.querySelectorAll('.hero-slide'));
    const indicators = Array.from(document.querySelectorAll('.indicator'));
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    const pauseBtn = document.getElementById('heroPauseBtn');
    let currentSlide = 0;
    let isPlaying = true;
    let slideInterval = null;

    if (slides.length > 0) {
        function goToSlide(index) {
            currentSlide = (index + slides.length) % slides.length;
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === currentSlide);
            });
            indicators.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentSlide);
            });
        }

        function startAutoplay() {
            stopAutoplay();
            slideInterval = setInterval(() => {
                goToSlide(currentSlide + 1);
            }, 5500);
        }

        function stopAutoplay() {
            if (slideInterval) clearInterval(slideInterval);
        }

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                goToSlide(currentSlide - 1);
                if (isPlaying) startAutoplay();
            });
            nextBtn.addEventListener('click', () => {
                goToSlide(currentSlide + 1);
                if (isPlaying) startAutoplay();
            });
        }

        indicators.forEach((dot) => {
            dot.addEventListener('click', () => {
                const idx = parseInt(dot.dataset.slide, 10);
                goToSlide(idx);
                if (isPlaying) startAutoplay();
            });
        });

        if (pauseBtn) {
            pauseBtn.addEventListener('click', () => {
                isPlaying = !isPlaying;
                if (isPlaying) {
                    pauseBtn.innerHTML = '&#10074;&#10074;';
                    startAutoplay();
                } else {
                    pauseBtn.innerHTML = '&#9654;';
                    stopAutoplay();
                }
            });
        }

        startAutoplay();
    }

    /* 3. Mega-Menu Hover Preview with Dedicated Page Routing */
    const megaData = {
        mobile: {
            title: 'Mobile / Handhelds',
            pageUrl: 'mobile.html',
            links: [
                { label: 'ROG Ally Gaming Handheld', url: 'mobile.html#handheld' },
                { label: 'ROG Phone Series', url: 'mobile.html#rog-phone' },
                { label: 'Zenfone Series', url: 'mobile.html#zenfone' },
                { label: 'Lihat Semua Mobile / Handhelds →', url: 'mobile.html' }
            ],
            cards: [
                { title: 'ROG Ally & Gaming', desc: 'Gaming PC portabel bertenaga tinggi di genggaman Anda', img: 'img/ROG Ally (RC71L) Z1 Extreme.jpg', url: 'mobile.html' },
                { title: 'Ekosistem Monitor & Mobile', desc: 'Lengkapi setup gaming mobile dan desktop Anda', img: 'img/monitor_360hz.webp', url: 'display.html' }
            ]
        },
        laptop: {
            title: 'Kategori Laptop ASUS',
            pageUrl: 'laptop.html',
            links: [
                { label: 'Untuk Kreator (Zenbook OLED)', url: 'laptop.html#zenbook' },
                { label: 'Untuk Rumah & Gaya Hidup (Vivobook)', url: 'laptop.html#vivobook' },
                { label: 'Untuk Kerja & Bisnis (ExpertBook)', url: 'laptop.html#expertbook' },
                { label: 'Untuk Pelajar & Pendidikan', url: 'laptop.html#education' },
                { label: 'Lihat Semua Seri Laptop →', url: 'laptop.html' }
            ],
            cards: [
                { title: 'ASUS Zenbook 14 OLED', desc: 'Performa dan Elegan, Dirancang Ulang', img: 'img/content-img6.jpg', url: 'laptop.html#zenbook' },
                { title: 'ASUS ExpertBook B5 OLED', desc: 'Laptop bisnis 16” paling ringan di dunia', img: 'img/content-img.jpg', url: 'laptop.html#expertbook' }
            ]
        },
        display: {
            title: 'Monitor / Desktop',
            pageUrl: 'display.html',
            links: [
                { label: 'Monitor Gaming ROG Swift', url: 'display.html#rog-monitor' },
                { label: 'Monitor ProArt Display', url: 'display.html#proart' },
                { label: 'Monitor Eye Care', url: 'display.html#eyecare' },
                { label: 'All-in-One & Mini PC', url: 'display.html#desktop' },
                { label: 'Lihat Semua Monitor / Desktop →', url: 'display.html' }
            ],
            cards: [
                { title: 'ROG Swift 360Hz', desc: 'Merek Monitor Gaming No. 1 di Dunia', img: 'img/monitor_360hz.webp', url: 'display.html' },
                { title: 'ASUS Education Solutions', desc: 'Perangkat tangguh untuk ruang kelas modern', img: 'img/asus_education.webp', url: 'business.html#education' }
            ]
        },
        components: {
            title: 'Motherboard / Komponen',
            pageUrl: 'components.html',
            links: [
                { label: 'Motherboard Intel Z790 Series', url: 'components.html#motherboard' },
                { label: 'Pendingin Cair AIO (TUF / ROG)', url: 'components.html#cooling' },
                { label: 'Kartu Grafis ROG & TUF', url: 'components.html#gpu' },
                { label: 'Power Supply & Casing', url: 'components.html#psu' },
                { label: 'Lihat Semua Komponen →', url: 'components.html' }
            ],
            cards: [
                { title: 'NEW ASUS Z790 Series', desc: 'DDR5 Ultimate Performance & WiFi 7', img: 'img/main_hero_img.jpg', url: 'components.html#motherboard' },
                { title: 'TUF Gaming LC II 360 ARGB', desc: 'Steadfast Cooling dengan garansi 6 tahun', img: 'img/content-img3.jpg', url: 'components.html#cooling' }
            ]
        },
        networking: {
            title: 'Jaringan / IoT / Server',
            pageUrl: 'networking.html',
            links: [
                { label: 'Extendable Router (AiMesh)', url: 'networking.html#aimesh' },
                { label: 'Router WiFi 7 & Gaming ROG', url: 'networking.html#wifi7' },
                { label: 'Whole Home ZenWiFi Mesh', url: 'networking.html#zenwifi' },
                { label: 'Solusi Jaringan Bisnis & AIoT', url: 'networking.html#business-net' },
                { label: 'Lihat Semua Jaringan / IoT →', url: 'networking.html' }
            ],
            cards: [
                { title: 'ASUS Extendable Router', desc: 'Worry-Free WiFi dengan teknologi AiMesh', img: 'img/content-img4.jpg', url: 'networking.html' },
                { title: 'ASUS Business Solutions', desc: 'Infrastruktur andal untuk UKM & Enterprise', img: 'img/asus_business.webp', url: 'business.html' }
            ]
        },
        accessories: {
            title: 'Aksesoris Resmi ASUS',
            pageUrl: 'accessories.html',
            links: [
                { label: 'Bundel Edisi Terbatas BAPE', url: 'accessories.html#bape' },
                { label: 'Keyboard & Mouse Gaming', url: 'accessories.html#peripherals' },
                { label: 'Tas & Pelindung Laptop', url: 'accessories.html#bags' },
                { label: 'Adaptor GaN & USB-C Dock', url: 'accessories.html#power' },
                { label: 'Lihat Semua Aksesoris →', url: 'accessories.html' }
            ],
            cards: [
                { title: 'Vivobook S 15 BAPE Bundle', desc: 'Termasuk tas, mouse, dan figur eksklusif Baby Milo', img: 'img/content-img5.jpg', url: 'accessories.html' },
                { title: 'ASUS ExpertBook B9 OLED', desc: 'Aksesori profesional untuk mobilitas bisnis', img: 'img/content-img2.jpg', url: 'laptop.html#expertbook' }
            ]
        }
    };

    const navItems = document.querySelectorAll('.nav-item[data-menu]');
    const megaMenu = document.getElementById('megaMenu');
    const megaMenuContent = document.getElementById('megaMenuContent');
    let megaCloseTimer = null;

    if (megaMenu && megaMenuContent) {
        function openMegaMenu(key) {
            const data = megaData[key];
            if (!data) return;
            clearTimeout(megaCloseTimer);
            megaMenuContent.innerHTML = `
                <div class="mega-cats">
                    <h4>${data.title}</h4>
                    <ul>
                        ${data.links.map((item) => `<li><a href="${item.url}">${item.label}</a></li>`).join('')}
                    </ul>
                </div>
                <div class="mega-featured">
                    ${data.cards.map((c) => `
                        <a href="${c.url}" class="mega-card">
                            <img src="${c.img}" alt="${c.title}" />
                            <div>
                                <h5>${c.title}</h5>
                                <p>${c.desc}</p>
                                <span>Pelajari lebih lanjut &rsaquo;</span>
                            </div>
                        </a>
                    `).join('')}
                </div>
            `;
            megaMenu.classList.add('open');
        }

        function scheduleCloseMega() {
            megaCloseTimer = setTimeout(() => {
                megaMenu.classList.remove('open');
                navItems.forEach((n) => n.classList.remove('active'));
            }, 180);
        }

        navItems.forEach((item) => {
            item.addEventListener('mouseenter', () => {
                navItems.forEach((n) => n.classList.remove('active'));
                item.classList.add('active');
                openMegaMenu(item.dataset.menu);
            });
            item.addEventListener('mouseleave', scheduleCloseMega);
        });

        megaMenu.addEventListener('mouseenter', () => clearTimeout(megaCloseTimer));
        megaMenu.addEventListener('mouseleave', scheduleCloseMega);
    }

    /* 4. Live Search Drawer Across All Pages */
    const catalog = [
        { name: 'ASUS Zenbook 14 OLED', cat: 'Laptop • OLED Ultraportable', img: 'img/content-img6.jpg', url: 'laptop.html#zenbook' },
        { name: 'ASUS Vivobook S 15 OLED BAPE Edition', cat: 'Laptop • Edisi Terbatas', img: 'img/content-img5.jpg', url: 'laptop.html#vivobook' },
        { name: 'ASUS ExpertBook B5 OLED', cat: 'Laptop Bisnis 16”', img: 'img/content-img.jpg', url: 'laptop.html#expertbook' },
        { name: 'ASUS ExpertBook B9 OLED', cat: 'Laptop Bisnis Ultralight', img: 'img/content-img2.jpg', url: 'laptop.html#expertbook' },
        { name: 'ROG Ally & Handheld Gaming', cat: 'Mobile / Handhelds', img: 'img/game.jpg', url: 'mobile.html' },
        { name: 'ROG Swift 360Hz Gaming Monitor', cat: 'Monitor / Desktop', img: 'img/monitor_360hz.webp', url: 'display.html' },
        { name: 'NEW ASUS Z790 Motherboard', cat: 'Motherboard / Komponen', img: 'img/main_hero_img.jpg', url: 'components.html#motherboard' },
        { name: 'TUF Gaming LC II 360 ARGB', cat: 'Komponen • AIO Cooler', img: 'img/TUF Gaming LC II 360 ARGB.png', url: 'components.html#cooling' },
        { name: 'ASUS Extendable Router AiMesh', cat: 'Jaringan / IoT / Server', img: 'img/content-img4.jpg', url: 'networking.html' },
        { name: 'ASUS Business & Education Solutions', cat: 'Bisnis & Pendidikan', img: 'img/asus_business.webp', url: 'business.html' }
    ];

    const searchToggleBtn = document.getElementById('searchToggleBtn');
    const searchDrawer = document.getElementById('searchDrawer');
    const searchCloseBtn = document.getElementById('searchCloseBtn');
    const searchInput = document.getElementById('asusSearchInput');
    const searchResults = document.getElementById('searchResults');
    const searchChips = document.querySelectorAll('.search-chip');
    const accountToggleBtn = document.getElementById('accountToggleBtn');
    const accountDropdown = document.getElementById('accountDropdown');

    function renderSearch(query) {
        if (!searchResults) return;
        const q = query.trim().toLowerCase();
        if (!q) {
            searchResults.innerHTML = '';
            return;
        }
        const matched = catalog.filter(
            (item) => item.name.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q)
        );
        if (matched.length === 0) {
            searchResults.innerHTML = '<p style="font-size:13px;color:#666;">Tidak ada produk yang cocok ditemukan.</p>';
            return;
        }
        searchResults.innerHTML = matched
            .map(
                (item) => `
                <a href="${item.url}" class="search-result-item">
                    <img src="${item.img}" alt="${item.name}" />
                    <div>
                        <strong>${item.name}</strong>
                        <span>${item.cat}</span>
                    </div>
                </a>
            `
            )
            .join('');
    }

    if (searchToggleBtn && searchDrawer) {
        searchToggleBtn.addEventListener('click', () => {
            searchDrawer.classList.toggle('open');
            if (accountDropdown) accountDropdown.classList.remove('open');
            if (searchDrawer.classList.contains('open') && searchInput) {
                searchInput.focus();
            }
        });
    }

    if (searchCloseBtn && searchDrawer) {
        searchCloseBtn.addEventListener('click', () => searchDrawer.classList.remove('open'));
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => renderSearch(e.target.value));
    }

    searchChips.forEach((chip) => {
        chip.addEventListener('click', () => {
            if (searchInput) {
                searchInput.value = chip.dataset.query;
                renderSearch(chip.dataset.query);
            }
        });
    });

    /* 5. Account Popover & Mobile Drawer */
    if (accountToggleBtn && accountDropdown) {
        accountToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            accountDropdown.classList.toggle('open');
            if (searchDrawer) searchDrawer.classList.remove('open');
        });

        document.addEventListener('click', (e) => {
            if (!accountDropdown.contains(e.target) && e.target !== accountToggleBtn) {
                accountDropdown.classList.remove('open');
            }
        });
    }

    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileBackdrop = document.getElementById('mobileBackdrop');
    const mobileCloseBtn = document.getElementById('mobileCloseBtn');

    function closeMobileDrawer() {
        if (mobileDrawer) mobileDrawer.classList.remove('open');
        if (mobileBackdrop) mobileBackdrop.classList.remove('open');
    }

    if (mobileMenuBtn && mobileDrawer && mobileBackdrop) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileDrawer.classList.add('open');
            mobileBackdrop.classList.add('open');
        });
        if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileDrawer);
        mobileBackdrop.addEventListener('click', closeMobileDrawer);
        mobileDrawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMobileDrawer));
    }

    /* 6. Interactive Quick-View Modal */
    const modalBackdrop = document.getElementById('asusModalBackdrop');
    const modalClose = document.getElementById('asusModalClose');
    const modalDoneBtn = document.getElementById('modalDoneBtn');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalImg = document.getElementById('modalImg');

    function closeModal() {
        if (modalBackdrop) modalBackdrop.classList.remove('open');
    }

    document.querySelectorAll('[data-modal-title]').forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            if (!modalBackdrop) return;
            modalTitle.textContent = trigger.dataset.modalTitle;
            modalDesc.textContent = trigger.dataset.modalDesc;
            if (trigger.dataset.modalImg && modalImg) {
                modalImg.src = trigger.dataset.modalImg;
            }
            modalBackdrop.classList.add('open');
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
    }

    /* 7. Subpage Category Filter Pills */
    const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
    const catalogCards = document.querySelectorAll('.catalog-card[data-category]');

    if (filterButtons.length > 0 && catalogCards.length > 0) {
        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                filterButtons.forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                const selected = btn.dataset.filter;
                catalogCards.forEach((card) => {
                    const cats = (card.dataset.category || '').split(' ');
                    if (selected === 'all' || cats.includes(selected)) {
                        card.classList.remove('hidden-item');
                    } else {
                        card.classList.add('hidden-item');
                    }
                });
            });
        });
    }

    /* 8. Networking Page: AiMesh Coverage Calculator */
    const aimeshCalcBtn = document.getElementById('aimeshCalcBtn');
    if (aimeshCalcBtn) {
        aimeshCalcBtn.addEventListener('click', () => {
            const area = parseInt(document.getElementById('homeAreaInput').value || '120', 10);
            const floors = parseInt(document.getElementById('homeFloorsSelect').value || '1', 10);
            const resultBox = document.getElementById('aimeshResultBox');
            let recommendation = '';
            if (area <= 120 && floors === 1) {
                recommendation = '<strong>Rekomendasi: 1× ASUS RT-AX86U Pro (Single Extendable Router)</strong><br>Cakupan optimal hingga 150 m² untuk rumah 1 lantai dengan kecepatan WiFi 6 dual-band dan keamanan AiProtection Pro gratis seumur hidup.';
            } else if (area <= 280 || floors === 2) {
                recommendation = '<strong>Rekomendasi: 2-Pack ASUS ZenWiFi XT9 / Dual AiMesh Node</strong><br>Ideal untuk rumah 2 lantai atau luas 150–300 m². Roaming mulus satu nama WiFi (SSID) tanpa putus saat berpindah lantai.';
            } else {
                recommendation = '<strong>Rekomendasi: 3-Pack ASUS ZenWiFi BQ16 Pro (WiFi 7 Tri-Band Mesh)</strong><br>Dirancang untuk hunian bertingkat luas (>300 m²) dengan backhaul ultra-cepat hingga 30.000 Mbps dan dukungan puluhan perangkat smart home.';
            }
            resultBox.innerHTML = recommendation;
            resultBox.style.display = 'block';
        });
    }

    /* 9. Support Page: RMA Repair Status Simulator & City Filter */
    const rmaCheckBtn = document.getElementById('rmaCheckBtn');
    if (rmaCheckBtn) {
        rmaCheckBtn.addEventListener('click', () => {
            const code = (document.getElementById('rmaCodeInput').value || '').trim().toUpperCase();
            const rmaResult = document.getElementById('rmaResultBox');
            if (!code) {
                rmaResult.innerHTML = '<span style="color:#c62828;">Silakan masukkan nomor RMA atau nomor seri perangkat Anda (contoh: <strong>IDB2609184</strong>).</span>';
                rmaResult.style.display = 'block';
                return;
            }
            rmaResult.innerHTML = `
                <strong>Nomor Tiket RMA: ${code}</strong><br>
                Status Saat Ini: <span style="color:#006ce1;font-weight:700;">Selesai Diperbaiki & Siap Diambil (Quality Check Lulus)</span><br>
                Lokasi: ASUS Service Center Jakarta — Mangga Dua Square<br>
                Estimasi Garansi: Tercover ASUS Perfect Warranty Indonesia.
            `;
            rmaResult.style.display = 'block';
        });
    }

    const citySelect = document.getElementById('serviceCityFilter');
    const serviceCards = document.querySelectorAll('.service-center-card[data-city]');
    if (citySelect && serviceCards.length > 0) {
        citySelect.addEventListener('change', () => {
            const val = citySelect.value;
            serviceCards.forEach((card) => {
                if (val === 'all' || card.dataset.city === val) {
                    card.classList.remove('hidden-item');
                } else {
                    card.classList.add('hidden-item');
                }
            });
        });
    }

    /* 10. Business Page: B2B Consultation Request Form */
    const b2bForm = document.getElementById('b2bInquiryForm');
    if (b2bForm) {
        b2bForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const company = document.getElementById('b2bCompany').value.trim();
            const qty = document.getElementById('b2bQty').value;
            const b2bFeedback = document.getElementById('b2bFeedback');
            b2bFeedback.innerHTML = `Terima kasih, <strong>${company || 'Mitra Bisnis'}</strong>! Permintaan penawaran untuk kebutuhan <strong>${qty}</strong> telah diterima tim ASUS Business Indonesia. Account Manager kami akan menghubungi Anda dalam 1×24 jam kerja.`;
            b2bFeedback.style.display = 'block';
            b2bForm.reset();
        });
    }

    /* 11. Online Store Page: Interactive Shopping Cart */
    const cartDrawer = document.getElementById('cartDrawer');
    const openCartBtn = document.getElementById('openCartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartCountBadge = document.getElementById('cartCountBadge');
    const cartTotalText = document.getElementById('cartTotalText');
    const checkoutCartBtn = document.getElementById('checkoutCartBtn');

    let cart = JSON.parse(localStorage.getItem('asus_id_cart') || '[]');

    function formatIDR(num) {
        return 'Rp ' + num.toLocaleString('id-ID');
    }

    function saveAndRenderCart() {
        localStorage.setItem('asus_id_cart', JSON.stringify(cart));
        const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
        const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

        if (cartCountBadge) cartCountBadge.textContent = totalQty;
        if (cartTotalText) cartTotalText.textContent = formatIDR(totalPrice);

        if (cartItemsContainer) {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="color:#666;font-size:14px;">Keranjang belanja Anda masih kosong. Pilih produk resmi ASUS untuk ditambahkan.</p>';
            } else {
                cartItemsContainer.innerHTML = cart
                    .map(
                        (item, idx) => `
                        <div class="cart-item-row">
                            <div>
                                <strong>${item.name}</strong><br>
                                <span style="color:#666;">${formatIDR(item.price)} × ${item.qty}</span>
                            </div>
                            <button type="button" class="btn-outline-sm remove-cart-btn" data-idx="${idx}" style="padding:4px 10px;">Hapus</button>
                        </div>
                    `
                    )
                    .join('');

                cartItemsContainer.querySelectorAll('.remove-cart-btn').forEach((btn) => {
                    btn.addEventListener('click', () => {
                        const i = parseInt(btn.dataset.idx, 10);
                        cart.splice(i, 1);
                        saveAndRenderCart();
                    });
                });
            }
        }
    }

    document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const name = btn.dataset.productName;
            const price = parseInt(btn.dataset.productPrice, 10);
            const existing = cart.find((item) => item.name === name);
            if (existing) {
                existing.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }
            saveAndRenderCart();
            if (cartDrawer) cartDrawer.classList.add('open');
        });
    });

    if (openCartBtn && cartDrawer) {
        openCartBtn.addEventListener('click', () => cartDrawer.classList.add('open'));
    }
    if (closeCartBtn && cartDrawer) {
        closeCartBtn.addEventListener('click', () => cartDrawer.classList.remove('open'));
    }
    if (checkoutCartBtn) {
        checkoutCartBtn.addEventListener('click', () => {
            if (cart.length === 0) return;
            alert('Pesanan Anda di ASUS Online Store Indonesia berhasil dibuat! Tim kami akan memproses pengiriman gratis bergaransi resmi.');
            cart = [];
            saveAndRenderCart();
            if (cartDrawer) cartDrawer.classList.remove('open');
        });
    }

    saveAndRenderCart();

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            if (searchDrawer) searchDrawer.classList.remove('open');
            if (cartDrawer) cartDrawer.classList.remove('open');
            closeMobileDrawer();
        }
    });
});
