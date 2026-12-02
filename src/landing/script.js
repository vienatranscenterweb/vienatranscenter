        // 1. Mobile Navigation Menu Toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }

        let currentLangState = 'en';
        let currentActiveQualityTab = 'allservices';

        // 2. Quality Service Interactive Tabs Data & Logic (Bilingual: EN & ID)
        const qualityTabsData = {
            en: {
                allservices: [
                    { text: "Custom Brokerage & Insurance: Official export-import customs clearance handling and comprehensive cargo insurance protection." },
                    { text: "Warehousing & Packing: Secure cargo storage at our 1,500 m³ affiliate warehouse complete with export-grade packing services." },
                    { text: "Distribution / Trucking & Domestics Distribution: Overland trucking and domestic vessel network covering all Indonesian provinces." },
                    { text: "Consolidation & Direct Shipments (Air & Ocean): Flexible direct or consolidated air and sea freight options tailored to your schedule." },
                    { text: "Sea Air Shipments & Door to Door Services: Efficient multimodal solutions from factory door to final destination." },
                    { text: "Project Cargo: Specialized handling for heavy equipment, industrial machinery, and oversized project shipments." }
                ],
                tracking: [
                    { text: "Fully computerised operations, sales, administration, accounting, and communication systems for seamless coordination." },
                    { text: "Proactive Pre-Alert notifications and accurate shipment tracing updates for customers and global partner agents." },
                    { text: "Partner agents are linked directly to our computer system to monitor shipments right from the moment of pick-up." },
                    { text: "Real-time visibility of Customs Clearance and final delivery milestones through connected systems." },
                    { text: "Direct operations from Soekarno-Hatta International Airport cargo terminal and Tanjung Priok Seaport." },
                    { text: "Direct access to the Jakarta Ring Way ensuring smooth overland and port cargo traffic flow." }
                ],
                warehousing: [
                    { text: "1,500 m³ affiliate warehouse facility strategically located in the Tanjung Priok port area, Jakarta." },
                    { text: "Dedicated affiliate warehousing and branch operations in the Tanjung Perak port area, Surabaya." },
                    { text: "Integrated directly with our affiliate Trucking Company so customers do not need separate vendors." },
                    { text: "Air and sea warehouse consolidation services prior to domestic or international export shipments." },
                    { text: "Critical shipment re-forwarding from both main gateway ports to every corner of Indonesia." },
                    { text: "Managed by experienced warehouse coordinators and export-import staff in Jakarta and Surabaya." }
                ],
                guarantee: [
                    { text: "Flexible, reliable services tailored specifically to meet your delivery deadlines and budget requirements." },
                    { text: "Complete export-import documentation services backed by Quick Response Worldwide across every trade lane." },
                    { text: "Multi-lingual trade lane specialists providing expert guidance on trade and transportation regulations." },
                    { text: "We study your products, delivery schedule, and budget first to help keep your business competitive." },
                    { text: "Customised multimodal transportation programs offering the most cost-effective way from manufacturer to marketplace." },
                    { text: "Backed by our proven experience, communication network, carrier selection, and VIENA TRANS'S GUARANTEE." }
                ],
                cargo: [
                    { text: "Management and company founders with proven freight forwarding experience since 1995 in reputable global firms." },
                    { text: "Holding all official Freight Forwarder licenses and independently supervised directly by the Director." },
                    { text: "Combined Sea-Air Shipments balancing airfreight speed with ocean freight cost efficiency." },
                    { text: "Inter-island domestic forwarding via Domestic Vessels, overland trucking, and competitive airfreight rates." },
                    { text: "Backed by owned affiliate company PT. Dua Karsa Mandiri with complete import-export licenses." },
                    { text: "Active Surabaya Branch office accelerating logistics flows across Eastern Indonesia." }
                ]
            },
            id: {
                allservices: [
                    { text: "Custom Brokerage & Insurance: Pengurusan dokumen kepabeanan ekspor-impor resmi serta perlindungan asuransi kargo menyeluruh." },
                    { text: "Warehousing & Packing: Penyimpanan kargo aman di gudang afiliasi 1.500 m³ lengkap dengan layanan pengepakan standar ekspor." },
                    { text: "Distribution / Trucking & Domestics Distribution: Jaringan angkutan darat dan kapal domestik ke seluruh provinsi Indonesia." },
                    { text: "Consolidation & Direct Shipments (Air & Ocean): Pilihan pengiriman langsung maupun konsolidasi udara & laut sesuai kebutuhan jadwal." },
                    { text: "Sea Air Shipments & Door to Door Services: Solusi multimoda efisien dari pintu pabrik hingga ke lokasi tujuan akhir." },
                    { text: "Project Cargo: Penanganan khusus untuk pengiriman alat berat, mesin industri, dan muatan proyek berskala besar." }
                ],
                tracking: [
                    { text: "Sistem operasional, penjualan, administrasi, akuntansi, dan komunikasi yang telah terkomputerisasi penuh (Fully Computerised)." },
                    { text: "Layanan Pre-Alert dan pembaruan informasi pelacakan (Tracing) secara akurat kepada pelanggan dan agen global." },
                    { text: "Agen-agen mitra terhubung langsung dengan sistem komputer kami untuk memantau kiriman sejak proses pick-up." },
                    { text: "Pemantauan langsung proses Customs Clearance dan final delivery melalui sistem komputer terintegrasi." },
                    { text: "Beroperasi langsung dari terminal kargo Bandara Internasional Soekarno-Hatta dan Pelabuhan Tanjung Priok." },
                    { text: "Koneksi akses langsung ke Jakarta Ring Way untuk kelancaran arus lalu lintas kargo darat dan pelabuhan." }
                ],
                warehousing: [
                    { text: "Fasilitas gudang afiliasi berkapasitas 1.500 m³ yang berlokasi strategis di kawasan Tanjung Priok Jakarta." },
                    { text: "Dukungan fasilitas gudang dan cabang operasional di kawasan Pelabuhan Tanjung Perak Surabaya." },
                    { text: "Terintegrasi langsung dengan perusahaan Trucking internal sehingga pelanggan tidak perlu mencari vendor terpisah." },
                    { text: "Layanan konsolidasi kargo udara & laut (Warehouse Consolidation) sebelum pengapalan domestik maupun ekspor." },
                    { text: "Re-forwarding kiriman kritis dari dua pelabuhan/bandara utama ke seluruh penjuru Indonesia." },
                    { text: "Dikelola oleh koordinator gudang dan staf ekspor-impor berpengalaman di Jakarta maupun Surabaya." }
                ],
                guarantee: [
                    { text: "Layanan fleksibel yang dirancang khusus mengikuti tenggat waktu pengiriman dan anggaran biaya pelanggan." },
                    { text: "Kelengkapan dokumentasi ekspor-impor serta respons cepat (Quick Response Worldwide) di setiap jalur perdagangan." },
                    { text: "Tim spesialis jalur perdagangan multibahasa (Multi-lingual Trade Lane Specialists) untuk panduan regulasi transportasi." },
                    { text: "Mempelajari karakteristik produk, jadwal pengiriman, dan target efisiensi agar bisnis pelanggan semakin kompetitif." },
                    { text: "Program transportasi multimoda terkustomisasi paling hemat biaya dari produsen hingga ke pasar (Manufacturer to Marketplace)." },
                    { text: "Didukung penuh oleh jaringan komunikasi, seleksi carrier terbaik, dan jaminan kualitas VIENA TRANS'S GUARANTEE." }
                ],
                cargo: [
                    { text: "Pengalaman manajemen dan pendiri perusahaan sejak tahun 1995 di perusahaan freight forwarding internasional ternama." },
                    { text: "Memegang seluruh perizinan resmi Freight Forwarder dan diawasi langsung oleh Direksi secara independen." },
                    { text: "Kombinasi layanan Sea-Air Shipments untuk menyeimbangkan kecepatan pengiriman udara dan efisiensi biaya angkutan laut." },
                    { text: "Pengiriman antarprovinsi menggunakan kapal domestik (Domestics Vessel), truk darat, dan kargo udara bertarif kompetitif." },
                    { text: "Dukungan grup perusahaan berlisensi lengkap ekspor-impor: PT. Dua Karsa Mandiri (Hotel Security & Marine Generator/Accessories)." },
                    { text: "Kantor cabang aktif di Surabaya (Sby Branch) untuk mempercepat arus logistik wilayah Indonesia Timur." }
                ]
            }
        };

        function switchQualityTab(tabKey) {
            currentActiveQualityTab = tabKey;
            // Update button active styles
            document.querySelectorAll('.quality-tab-btn').forEach(btn => {
                btn.classList.remove('bg-[#2b579a]', 'text-white');
                btn.classList.add('bg-white', 'text-gray-700');
                const arrow = btn.querySelector('span');
                if (arrow) arrow.classList.add('text-navy');
            });

            const activeBtn = document.getElementById(`tab-btn-${tabKey}`);
            if (activeBtn) {
                activeBtn.classList.remove('bg-white', 'text-gray-700');
                activeBtn.classList.add('bg-[#2b579a]', 'text-white');
                const arrow = activeBtn.querySelector('span');
                if (arrow) arrow.classList.remove('text-navy');
            }

            // Render 3x2 checklist grid
            const langSet = qualityTabsData[currentLangState] || qualityTabsData.en;
            const items = langSet[tabKey] || langSet.allservices;
            const container = document.getElementById('quality-tab-content');
            if (container) {
                container.innerHTML = `
                    <div class="tab-panel grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
                        ${items.map(item => `
                            <div class="flex items-start space-x-3">
                                <span class="w-4 h-4 rounded-xs bg-gray-200 text-gray-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px]">
                                    <i class="fa-solid fa-check"></i>
                                </span>
                                <p class="text-gray-700 text-xs sm:text-[13px] leading-relaxed">
                                    ${item.text}
                                </p>
                            </div>
                        `).join('')}
                    </div>
                `;
            }
        }

        // Initialize default tab on page load
        switchQualityTab('allservices');

        // 3. Testimonial Carousel Switcher
        const testimonials = [
            {
                quote: "PT. Viena Trans Mandiri adalah mitra logistik kami selama bertahun-tahun. Layanan mereka luar biasa, selalu tepat waktu dan sangat profesional. Mereka sangat direkomendasikan.",
                author: "Bpk. Budi Santoso",
                role: "Direktur Utama, PT. Nusantara Global Tbk",
                avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80"
            },
            {
                quote: "Proses custom clearance dan pengiriman kontainer laut dari Jakarta ke Makassar selalu berjalan mulus tanpa kendala. Tim support sangat komunikatif memantau status kargo kami.",
                author: "Ibu Ratna Wijaya",
                role: "Supply Chain Manager, CV. Sumber Makmur",
                avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
            },
            {
                quote: "Fasilitas pergudangan yang bersih dan sistem distribusi darat PT. Viena Trans Mandiri sangat membantu ekspansi produk manufaktur kami ke seluruh pulau Jawa dan Sumatera.",
                author: "Bpk. Hendra Kusuma",
                role: "Head of Operations, PT. Indo Teknik Jaya",
                avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80"
            }
        ];

        function setTestimonial(index) {
            const data = testimonials[index];
            document.getElementById('testimonial-quote').textContent = `"${data.quote}"`;
            document.getElementById('testimonial-author').textContent = data.author;
            document.getElementById('testimonial-role').textContent = data.role;
            document.getElementById('testimonial-avatar').src = data.avatar;

            document.querySelectorAll('.testi-dot').forEach((dot, i) => {
                if (i === index) {
                    dot.classList.remove('bg-gray-300');
                    dot.classList.add('bg-navy');
                } else {
                    dot.classList.remove('bg-navy');
                    dot.classList.add('bg-gray-300');
                }
            });
        }

        // 5. Shipment Tracking Modal Logic
        function openTrackingModal() {
            document.getElementById('trackingModal').classList.remove('hidden');
            document.getElementById('trackingNumberInput').focus();
        }
        function closeTrackingModal() {
            document.getElementById('trackingModal').classList.add('hidden');
        }

        const quoteFormEl = document.getElementById('quoteForm');
        if (quoteFormEl) {
            quoteFormEl.addEventListener('submit', function(e) {
                e.preventDefault();
                const name = document.getElementById('quoteName').value.trim();
                const subject = document.getElementById('quoteSubject').value;
                const feedback = document.getElementById('quoteFeedback');
                feedback.innerHTML = `<i class="fa-solid fa-circle-check text-green-600 mr-1.5"></i> Terima kasih <strong>${name}</strong>! Permintaan penawaran untuk layanan <strong>${subject}</strong> telah diterima oleh tim PT. Viena Trans Mandiri. Kami akan segera menghubungi Anda.`;
                feedback.classList.remove('hidden');
                quoteFormEl.reset();
            });
        }

        document.getElementById('trackingForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const code = document.getElementById('trackingNumberInput').value.trim().toUpperCase();
            const resBox = document.getElementById('trackingResult');
            resBox.innerHTML = `
                <p class="font-bold text-navy flex items-center justify-between">
                    <span>No. Resi: ${code}</span>
                    <span class="bg-green-600 text-white text-[10px] px-2 py-0.5 rounded">IN TRANSIT</span>
                </p>
                <p class="text-gray-700"><strong>Rute:</strong> Jakarta Hub (JKT) &rarr; Surabaya Hub (SUB)</p>
                <p class="text-gray-600"><strong>Status Terkini:</strong> Kargo telah selesai proses manifest & sedang dalam perjalanan menuju tujuan.</p>
            `;
            resBox.classList.remove('hidden');
        });

        // 6. Gallery Lightbox Logic
        function openLightbox(imgUrl, caption) {
            document.getElementById('lightboxImg').src = imgUrl;
            document.getElementById('lightboxCaption').textContent = caption;
            document.getElementById('lightboxModal').classList.remove('hidden');
        }
        function closeLightbox() {
            document.getElementById('lightboxModal').classList.add('hidden');
        }

        // 7. News Detail Modal Logic
        function showNewsDetail(title, date, body) {
            document.getElementById('newsModalTitle').textContent = title;
            document.getElementById('newsModalDate').textContent = date;
            document.getElementById('newsModalBody').textContent = body;
            document.getElementById('newsModal').classList.remove('hidden');
        }
        function closeNewsModal() {
            document.getElementById('newsModal').classList.add('hidden');
        }

        // 8. Bank Modal & Copy Account Helper
        function openBankModal() {
            document.getElementById('bankModal').classList.remove('hidden');
        }
        function closeBankModal() {
            document.getElementById('bankModal').classList.add('hidden');
        }
        function copyAccount(text, btnEl) {
            const tempInput = document.createElement('input');
            tempInput.value = text;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);
            const originalHTML = btnEl.innerHTML;
            btnEl.innerHTML = '<i class="fa-solid fa-check text-green-600"></i> Tersalin';
            setTimeout(() => { btnEl.innerHTML = originalHTML; }, 1800);
        }

        // 9. Language Switcher Dropdown (English & Bahasa Indonesia)
        const flagSVGs = {
            en: `<svg class="w-5 h-3.5 rounded-[1px]" viewBox="0 0 60 36" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="36" fill="#012169"/>
                    <path d="M0,0 L60,36 M60,0 L0,36" stroke="#ffffff" stroke-width="6"/>
                    <path d="M0,0 L60,36 M60,0 L0,36" stroke="#C8102E" stroke-width="3.5"/>
                    <path d="M30,0 V36 M0,18 H60" stroke="#ffffff" stroke-width="10"/>
                    <path d="M30,0 V36 M0,18 H60" stroke="#C8102E" stroke-width="6"/>
                </svg>`,
            id: `<svg class="w-5 h-3.5 rounded-[1px] border border-gray-200" viewBox="0 0 60 36" xmlns="http://www.w3.org/2000/svg">
                    <rect width="60" height="18" y="0" fill="#CE1126"/>
                    <rect width="60" height="18" y="18" fill="#FFFFFF"/>
                </svg>`
        };

        const i18nStrings = {
            en: {
                langLabel: "ENGLISH",
                call_us: "Call us:",
                nav_home: "HOME",
                nav_service: "SERVICE",
                nav_about: "ABOUT US",
                nav_contact: "CONTACT",
                hero_title: "PT. VIENA TRANS MANDIRI - <br class='hidden sm:inline'>YOUR LOGISTICS SOLUTION",
                hero_subtitle: "International & Domestic Freight Forwarder &mdash; Air, Sea, Ground",
                hero_desc: "Established on March 2nd, 2007 in East Jakarta, providing licensed custom brokerage, 1,500 m&sup3; warehousing, and cargo distribution across all Indonesian provinces and worldwide.",
                btn_quote: "Request a Quote",
                btn_track: "Track Shipment",
                card1_title: "AIR & SEA FREIGHT",
                card1_desc: "Fast, reliable <strong class='text-gray-700'>Direct, Consolidation, and Sea-Air</strong> shipments from Soekarno-Hatta International Airport and Tanjung Priok Seaport with competitive rates and guaranteed schedules.",
                card2_title: "CUSTOM BROKERAGE & LOGISTIC",
                card2_desc: "Licensed <strong class='text-gray-700'>Custom Brokerage</strong>, cargo insurance, export packing, <strong class='text-gray-700'>Project Cargo</strong> handling, and seamless <strong class='text-gray-700'>Door to Door Services</strong> tailored to your budget.",
                card3_title: "WAREHOUSING & TRUCKING",
                card3_desc: "<strong class='text-gray-700'>1,500 m&sup3; Affiliate Warehouse &amp; Trucking Fleet</strong> in Tanjung Priok Jakarta and Tanjung Perak Surabaya for overland and domestic vessel distribution across Indonesia.",
                quality_title: "QUALITY SERVICE & FULL RANGE OF SERVICES",
                quality_subtitle: "11 Integrated International & Domestic Freight Forwarding Services by PT. Viena Trans Mandiri",
                quality_badge: "Fully Computerised Operations & Pre-Alert Tracing",
                tab_all: "ALL 11 SERVICES",
                tab_tracking: "COMPUTERISED TRACING",
                tab_warehouse: "WAREHOUSING 1,500 M&sup3;",
                tab_guarantee: "VIENA TRANS'S GUARANTEE",
                tab_cargo: "AIR, OCEAN & PROJECT CARGO",
                team_title: "VTM Jakarta Team",
                team_subtitle: "Jakarta Head Office & Surabaya Branch Operational Key-Persons",
                welcome_badge: "Established March 2nd, 2007 &bull; East Jakarta",
                welcome_title: "Welcome to PT. VIENA TRANS MANDIRI - Your Trusted Forwarding Partner",
                welcome_desc: "Founded and registered on <strong>March 2nd, 2007</strong> in East Jakarta with direct connections to the <em>Jakarta Ring Way</em>, Soekarno-Hatta International Airport, and Tanjung Priok Seaport. Led by Directors and managers with proven experience since <strong>1995</strong> in reputable global logistics companies.",
                welcome_aff_title: "<i class='fa-solid fa-shield-halved mr-1'></i> Full Export-Import License Backing:",
                welcome_aff_desc: "Backed by our owned affiliate company holding complete import-export licenses: <strong>PT. Dua Karsa Mandiri</strong> (<em>Hotel Security supplier &amp; Marine Generator/Accessories supplier</em>) along with affiliate warehousing &amp; trucking in Tanjung Priok and Tanjung Perak Surabaya.",
                quote_title: "REQUEST A QUICK QUOTE",
                quote_submit: "SEND QUOTE",
                footer_desc: "Licensed International &amp; Domestic Freight Forwarder since March 2nd, 2007 providing air, sea, overland, custom brokerage, and warehousing solutions across Indonesia."
            },
            id: {
                langLabel: "BAHASA INDONESIA",
                call_us: "Hubungi kami:",
                nav_home: "BERANDA",
                nav_service: "LAYANAN",
                nav_about: "TENTANG KAMI",
                nav_contact: "KONTAK",
                hero_title: "PT. VIENA TRANS MANDIRI - <br class='hidden sm:inline'>SOLUSI LOGISTIK ANDA",
                hero_subtitle: "International & Domestic Freight Forwarder &mdash; Udara, Laut, Darat",
                hero_desc: "Berdiri sejak 2 Maret 2007 di Jakarta Timur, melayani kepabeanan resmi, pergudangan 1.500 m&sup3;, dan distribusi kargo ke seluruh provinsi di Indonesia maupun mancanegara.",
                btn_quote: "Minta Penawaran",
                btn_track: "Lacak Kiriman",
                card1_title: "KARGO UDARA & LAUT",
                card1_desc: "Layanan pengiriman <strong class='text-gray-700'>Direct, Consolidation, maupun Sea-Air</strong> dari Bandara Internasional Soekarno-Hatta dan Pelabuhan Tanjung Priok dengan tarif kompetitif dan jadwal terjamin.",
                card2_title: "CUSTOM BROKERAGE & LOGISTIK",
                card2_desc: "Pengurusan kepabeanan resmi (<strong class='text-gray-700'>Custom Brokerage</strong>), asuransi kargo, pengepakan, <strong class='text-gray-700'>Project Cargo</strong>, hingga <strong class='text-gray-700'>Door to Door Services</strong> berlisensi lengkap.",
                card3_title: "PERGUDANGAN & TRUCKING",
                card3_desc: "<strong class='text-gray-700'>Gudang Afiliasi 1.500 m&sup3; &amp; Armada Trucking</strong> di kawasan Tanjung Priok Jakarta dan Tanjung Perak Surabaya untuk distribusi darat dan kapal domestik ke seluruh provinsi Indonesia.",
                quality_title: "LAYANAN BERKUALITAS & 11 LINGKUP JASA UTAMA",
                quality_subtitle: "11 Layanan Terpadu International & Domestic Freight Forwarding PT. Viena Trans Mandiri",
                quality_badge: "Operasional Terkomputerisasi Penuh & Pre-Alert Tracing",
                tab_all: "11 LAYANAN UTAMA",
                tab_tracking: "PELACAKAN TERKOMPUTERISASI",
                tab_warehouse: "GUDANG 1.500 M&sup3;",
                tab_guarantee: "JAMINAN VIENA TRANS",
                tab_cargo: "UDARA, LAUT & PROJECT CARGO",
                team_title: "Tim VTM Jakarta & Surabaya",
                team_subtitle: "Tim Operasional Kantor Pusat Jakarta & Kantor Cabang Surabaya",
                welcome_badge: "Berdiri Sejak 2 Maret 2007 &bull; Jakarta Timur",
                welcome_title: "Selamat Datang di PT. VIENA TRANS MANDIRI - Mitra Forwarding Terpercaya Anda",
                welcome_desc: "Didirikan dan terdaftar resmi sejak <strong>2 Maret 2007</strong> di Jakarta Timur dengan akses langsung ke <em>Jakarta Ring Way</em>, Bandara Internasional Soekarno-Hatta, dan Pelabuhan Tanjung Priok. Dipimpin oleh Direksi dan jajaran manajer berpengalaman sejak <strong>1995</strong> di berbagai perusahaan logistik global bereputasi.",
                welcome_aff_title: "<i class='fa-solid fa-shield-halved mr-1'></i> Dukungan Lisensi Ekspor-Impor Penuh:",
                welcome_aff_desc: "Didukung oleh perusahaan grup afiliasi berlisensi lengkap ekspor-impor: <strong>PT. Dua Karsa Mandiri</strong> (<em>Hotel Security supplier &amp; Marine Generator/Accessories supplier</em>) serta fasilitas gudang &amp; armada di Tanjung Priok dan Cabang Tanjung Perak Surabaya.",
                quote_title: "MINTA PENAWARAN CEPAT (QUICK QUOTE)",
                quote_submit: "KIRIM PENAWARAN",
                footer_desc: "International &amp; Domestic Freight Forwarder berlisensi lengkap sejak 2 Maret 2007 untuk layanan udara, laut, darat, kepabeanan, dan pergudangan di seluruh Indonesia."
            }
        };

        function toggleLangDropdown(event) {
            event.stopPropagation();
            const menu = document.getElementById('langDropdownMenu');
            const btn = document.getElementById('langDropdownBtn');
            const isHidden = menu.classList.contains('hidden');
            menu.classList.toggle('hidden');
            btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
        }

        function setLanguage(lang) {
            const dict = i18nStrings[lang] || i18nStrings.en;
            currentLangState = lang;
            document.getElementById('currentLangFlag').innerHTML = flagSVGs[lang];
            document.getElementById('currentLangLabel').textContent = dict.langLabel;
            const mFlag = document.getElementById('mobileLangFlag');
            const mCode = document.getElementById('mobileLangCode');
            if (mFlag) mFlag.innerHTML = flagSVGs[lang];
            if (mCode) mCode.textContent = lang.toUpperCase();

            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (dict[key]) {
                    el.innerHTML = dict[key];
                }
            });

            // Re-render active Quality Service tab in the selected language
            switchQualityTab(currentActiveQualityTab);

            document.getElementById('langDropdownMenu').classList.add('hidden');
            document.getElementById('langDropdownBtn').setAttribute('aria-expanded', 'false');
        }

        function toggleMobileLang() {
            setLanguage(currentLangState === 'en' ? 'id' : 'en');
        }

        // Close language dropdown when clicking outside
        document.addEventListener('click', (e) => {
            const wrapper = document.getElementById('langDropdownWrapper');
            if (wrapper && !wrapper.contains(e.target)) {
                document.getElementById('langDropdownMenu').classList.add('hidden');
                document.getElementById('langDropdownBtn').setAttribute('aria-expanded', 'false');
            }
        });
