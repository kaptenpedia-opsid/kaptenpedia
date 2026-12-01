// DATA PRODUK LENGKAP ALA TAKAPEDIA
const gamesData = [
    {
        id: "wdp",
        title: "WDP Mobile Legends",
        publisher: "Moonton",
        category: "mlbb-spec",
        popular: true,
        image: "images/wdp.jpg",
        hasZoneId: true,
        items: [
            { name: "Weekly Diamond Pass (1x)", price: 27500 },
            { name: "Weekly Diamond Pass (2x)", price: 55000 },
            { name: "Weekly Diamond Pass (3x)", price: 82500 },
            { name: "Twilight Pass", price: 145000 }
        ]
    },
    {
        id: "mlbb",
        title: "Mobile Legends",
        publisher: "Moonton",
        category: "mlbb-spec",
        popular: true,
        image: "images/mlbb.jpg",
        hasZoneId: true,
        items: [
            { name: "86 Diamonds", price: 19500 },
            { name: "172 Diamonds", price: 39000 },
            { name: "257 Diamonds", price: 58000 },
            { name: "344 Diamonds", price: 77500 },
            { name: "514 Diamonds", price: 115000 },
            { name: "706 Diamonds", price: 156000 }
        ]
    },
    {
        id: "joki",
        title: "Joki Rank Mobile Legends",
        publisher: "Kaptenpedia",
        category: "mlbb-spec",
        popular: true,
        image: "images/joki.jpg",
        hasZoneId: true,
        isJoki: true,
        items: [
            { name: "Joki Epic / Bintang", price: 6000 },
            { name: "Joki Legend / Bintang", price: 8000 },
            { name: "Joki Mythic Grading (10 Match)", price: 130000 },
            { name: "Joki Mythic Honor / Bintang", price: 15000 }
        ]
    },
    {
        id: "mabar",
        title: "Jasa Mabar Push",
        publisher: "Kaptenpedia",
        category: "mlbb-spec",
        popular: true,
        image: "images/mabar.jpg",
        hasZoneId: true,
        items: [
            { name: "Mabar Push 1 Match (Win)", price: 12000 },
            { name: "Mabar Push 3 Match (Win)", price: 34000 },
            { name: "Mabar Push 5 Match (Win)", price: 55000 }
        ]
    },
    {
        id: "ff",
        title: "Free Fire",
        publisher: "Garena",
        category: "ff-spec",
        popular: true,
        image: "images/ff.jpg",
        hasZoneId: false,
        items: [
            { name: "70 Diamonds", price: 9500 },
            { name: "140 Diamonds", price: 19000 },
            { name: "355 Diamonds", price: 47500 },
            { name: "720 Diamonds", price: 95000 },
            { name: "Membership Mingguan", price: 28000 }
        ]
    },
    {
        id: "pubg",
        title: "PUBG Mobile",
        publisher: "Tencent Games",
        category: "pubgm-spec",
        popular: true,
        image: "images/pubg.jpg",
        hasZoneId: false,
        items: [
            { name: "60 UC", price: 14000 },
            { name: "325 UC", price: 70000 },
            { name: "660 UC", price: 140000 },
            { name: "1800 UC", price: 350000 }
        ]
    },
    {
        id: "hok",
        title: "Honor of Kings",
        publisher: "Tencent Games",
        category: "hok-spec",
        popular: true,
        image: "images/hok.jpg",
        hasZoneId: false,
        items: [
            { name: "80 Tokens", price: 15000 },
            { name: "240 Tokens", price: 45000 },
            { name: "400 Tokens", price: 75000 },
            { name: "800 Tokens", price: 148000 }
        ]
    },
    {
        id: "mcgg",
        title: "Magic Chess : Go Go",
        publisher: "Vizta Games",
        category: "mcgg-spec",
        popular: false,
        image: "images/mcgg.jpg",
        hasZoneId: true,
        items: [
            { name: "86 Diamonds", price: 19500 },
            { name: "172 Diamonds", price: 39000 },
            { name: "344 Diamonds", price: 77500 }
        ]
    },
    {
        id: "valorant",
        title: "Valorant",
        publisher: "Riot Games",
        category: "voucher",
        popular: false,
        image: "images/valorant.jpg",
        hasZoneId: false,
        items: [
            { name: "475 Points", price: 54000 },
            { name: "1000 Points", price: 108000 },
            { name: "2050 Points", price: 215000 }
        ]
    },
    {
        id: "genshin",
        title: "Genshin Impact",
        publisher: "HoYoverse",
        category: "voucher",
        popular: false,
        image: "images/genshin.jpg",
        hasZoneId: true,
        items: [
            { name: "60 Genesis Crystals", price: 14500 },
            { name: "300 Genesis Crystals", price: 72000 },
            { name: "Blessing of Welkin Moon", price: 72000 }
        ]
    },
    {
        id: "codm",
        title: "Call of Duty Mobile",
        publisher: "Tencent Games",
        category: "voucher",
        popular: false,
        image: "images/codm.jpg",
        hasZoneId: false,
        items: [
            { name: "62 CP", price: 9800 },
            { name: "127 CP", price: 19500 },
            { name: "320 CP", price: 48000 }
        ]
    },
    {
        id: "hsr",
        title: "Honkai Star Rail",
        publisher: "HoYoverse",
        category: "voucher",
        popular: false,
        image: "images/hsr.jpg",
        hasZoneId: true,
        items: [
            { name: "60 Oneiric Shard", price: 14500 },
            { name: "300 Oneiric Shard", price: 72000 },
            { name: "Express Supply Pass", price: 72000 }
        ]
    }
];

const paymentMethods = [
    { id: "qris", name: "QRIS (Semua E-Wallet & M-Banking)", logo: "images/qris.png", fee: 500 },
    { id: "dana", name: "DANA", logo: "images/dana.png", fee: 1000 },
    { id: "gopay", name: "GoPay", logo: "images/gopay.png", fee: 1000 },
    { id: "bca", name: "BCA Virtual Account", logo: "images/bca.png", fee: 2500 }
];

let currentGame = null;
let selectedNominal = null;
let selectedPayment = null;
let currentSlide = 0;
let showAllGames = false;

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

document.addEventListener("DOMContentLoaded", () => {
    renderPopularGames();
    renderGamesGrid(gamesData);
    setInterval(() => gantiSlide(1), 5000);
});

// SLIDER BANNER
function gantiSlide(arah) {
    const slides = document.querySelectorAll(".slide");
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + arah + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
}

// POPULER SEKARANG
function renderPopularGames() {
    const popularGrid = document.getElementById("popularGrid");
    const popularGames = gamesData.filter(g => g.popular);
    popularGrid.innerHTML = popularGames.map(game => `
        <div class="popular-card" onclick="bukaHalamanOrder('${game.id}')">
            <img src="${game.image}" alt="${game.title}" onerror="this.src='https://via.placeholder.com/100/252830/f59e0b?text=${game.id.toUpperCase()}'">
            <div>
                <h4>${game.title}</h4>
                <span>${game.publisher}</span>
            </div>
        </div>
    `).join("");
}

// KATALOG GAME + TAMPILKAN LAINNYA
function renderGamesGrid(data) {
    const gamesGrid = document.getElementById("gamesGrid");
    const btnLoadMore = document.getElementById("btnTampilkanLainnya");
    const listToShow = showAllGames ? data : data.slice(0, 8);

    btnLoadMore.style.display = data.length > 8 && !showAllGames ? "inline-block" : "none";

    gamesGrid.innerHTML = listToShow.map(game => `
        <div class="game-card" onclick="bukaHalamanOrder('${game.id}')">
            <img src="${game.image}" alt="${game.title}" onerror="this.src='https://via.placeholder.com/300/252830/f59e0b?text=${encodeURIComponent(game.title)}'">
            <div class="game-card-overlay">
                <h3>${game.title}</h3>
                <p>${game.publisher}</p>
            </div>
        </div>
    `).join("");
}

function tampilkanSemuaGame() {
    showAllGames = true;
    renderGamesGrid(gamesData);
}

function filterKategori(kategori, btn) {
    document.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    showAllGames = true;

    if (kategori === "all") {
        renderGamesGrid(gamesData);
    } else {
        renderGamesGrid(gamesData.filter(g => g.category === kategori));
    }
}

function cariGame() {
    const kw = document.getElementById("searchInput").value.toLowerCase();
    showAllGames = true;
    const filtered = gamesData.filter(g => 
        g.title.toLowerCase().includes(kw) || g.publisher.toLowerCase().includes(kw)
    );
    renderGamesGrid(filtered);
}

// HALAMAN ORDER
function bukaHalamanOrder(gameId) {
    currentGame = gamesData.find(g => g.id === gameId);
    selectedNominal = null;
    selectedPayment = null;

    document.getElementById("homePage").classList.add("hidden");
    document.getElementById("orderPage").classList.remove("hidden");
    window.scrollTo(0, 0);

    const imgEl = document.getElementById("detailGameImg");
    imgEl.src = currentGame.image;
    imgEl.onerror = function() {
        this.src = `https://via.placeholder.com/150/252830/f59e0b?text=${encodeURIComponent(currentGame.title)}`;
    };
    document.getElementById("detailGameTitle").innerText = currentGame.title;
    document.getElementById("detailGamePublisher").innerText = currentGame.publisher;

    // Sesuaikan label jika produk Joki
    if (currentGame.isJoki) {
        document.getElementById("labelInput1").innerText = "Email / No. HP Akun";
        document.getElementById("userIdInput").placeholder = "Masukkan Email / No HP Moonton";
        document.getElementById("labelInput2").innerText = "Password & Login Via";
        document.getElementById("zoneIdInput").placeholder = "Contoh: Pass123 (Moonton)";
    } else {
        document.getElementById("labelInput1").innerText = "User ID";
        document.getElementById("userIdInput").placeholder = "Masukkan User ID";
        document.getElementById("labelInput2").innerText = "Zone ID / Server";
        document.getElementById("zoneIdInput").placeholder = "Contoh: 1234";
    }

    document.getElementById("zoneIdContainer").classList.toggle("hidden", !currentGame.hasZoneId);
    document.getElementById("userIdInput").value = "";
    document.getElementById("zoneIdInput").value = "";
    document.getElementById("totalPriceDisplay").innerText = "Rp 0";

    document.getElementById("nominalGrid").innerHTML = currentGame.items.map((item, idx) => `
        <div class="nominal-item" onclick="pilihNominal(${idx}, this)">
            <h4>${item.name}</h4>
            <span>${formatRupiah(item.price)}</span>
        </div>
    `).join("");

    renderPayments();
}

function pilihNominal(index, el) {
    document.querySelectorAll(".nominal-item").forEach(i => i.classList.remove("selected"));
    el.classList.add("selected");
    selectedNominal = currentGame.items[index];
    renderPayments();
    updateTotalHarga();
}

function renderPayments() {
    const basePrice = selectedNominal ? selectedNominal.price : 0;
    document.getElementById("paymentList").innerHTML = paymentMethods.map((pay, idx) => {
        const total = basePrice > 0 ? basePrice + pay.fee : 0;
        const sel = selectedPayment && selectedPayment.id === pay.id ? "selected" : "";
        return `
            <div class="payment-item ${sel}" onclick="pilihPembayaran(${idx}, this)">
                <div class="payment-left">
                    <img src="${pay.logo}" alt="${pay.name}" onerror="this.src='https://via.placeholder.com/70x26/ffffff/000000?text=${pay.id.toUpperCase()}'">
                    <span>${pay.name}</span>
                </div>
                <span class="payment-price">${total > 0 ? formatRupiah(total) : "-"}</span>
            </div>
        `;
    }).join("");
}

function pilihPembayaran(index, el) {
    document.querySelectorAll(".payment-item").forEach(i => i.classList.remove("selected"));
    el.classList.add("selected");
    selectedPayment = paymentMethods[index];
    updateTotalHarga();
}

function updateTotalHarga() {
    const display = document.getElementById("totalPriceDisplay");
    if (selectedNominal && selectedPayment) {
        display.innerText = formatRupiah(selectedNominal.price + selectedPayment.fee);
    } else if (selectedNominal) {
        display.innerText = formatRupiah(selectedNominal.price);
    } else {
        display.innerText = "Rp 0";
    }
}

function prosesPesanan() {
    const uId = document.getElementById("userIdInput").value.trim();
    const zId = document.getElementById("zoneIdInput").value.trim();
    const wa = document.getElementById("waInput").value.trim();

    if (!uId || (currentGame.hasZoneId && !zId) || !selectedNominal || !selectedPayment || !wa) {
        alert("Mohon lengkapi semua data transaksi (Data Akun, Nominal, Pembayaran, dan WhatsApp)!");
        return;
    }

    const inv = "KPT-" + Math.floor(100000 + Math.random() * 900000);
    const total = selectedNominal.price + selectedPayment.fee;
    const akun = currentGame.hasZoneId ? `${uId} (${zId})` : uId;

    bukaModal(`
        <div style="text-align:center; margin-bottom:16px;">
            <i class="fas fa-check-circle" style="font-size:2.8rem; color:var(--success);"></i>
            <h2 style="margin-top:8px;">Pesanan Berhasil Dibuat!</h2>
            <p style="font-size:0.85rem; color:var(--text-muted);">Segera lakukan pembayaran sebelum waktu habis</p>
        </div>
        <div style="background:var(--bg-body); padding:14px; border-radius:10px;">
            <div class="invoice-row"><span>No. Invoice</span><b>${inv}</b></div>
            <div class="invoice-row"><span>Layanan</span><span>${currentGame.title}</span></div>
            <div class="invoice-row"><span>Data Akun</span><span>${akun}</span></div>
            <div class="invoice-row"><span>Item</span><span>${selectedNominal.name}</span></div>
            <div class="invoice-row"><span>Metode</span><span>${selectedPayment.name}</span></div>
            <div class="invoice-row"><span>Total Bayar</span><b style="color:var(--primary);">${formatRupiah(total)}</b></div>
        </div>
        <button class="btn-primary" style="width:100%; margin-top:16px; padding:12px;" onclick="tutupModal()">Tutup</button>
    `);
}

// FITUR TAMBAHAN ALA TAKAPEDIA (KALKULATOR, LEADERBOARD, CEK TRANSAKSI, AUTH)
function bukaModalKalkulator() {
    bukaModal(`
        <h3 style="margin-bottom:14px;"><i class="fas fa-calculator" style="color:var(--primary);"></i> Kalkulator Win Rate MLBB</h3>
        <div class="input-group" style="margin-bottom:10px;">
            <label>Total Pertandingan Anda</label>
            <input type="number" id="calcMatch" placeholder="Contoh: 500">
        </div>
        <div class="input-group" style="margin-bottom:10px;">
            <label>Total Win Rate Saat Ini (%)</label>
            <input type="number" id="calcWrNow" placeholder="Contoh: 52.5">
        </div>
        <div class="input-group" style="margin-bottom:14px;">
            <label>Win Rate yang Diinginkan (%)</label>
            <input type="number" id="calcWrTarget" placeholder="Contoh: 60">
        </div>
        <button class="btn-primary" style="width:100%; padding:11px;" onclick="hitungWinRate()">Hitung Sekarang</button>
        <p id="hasilWr" style="margin-top:14px; font-weight:700; color:var(--primary); text-align:center;"></p>
    `);
}

function hitungWinRate() {
    const tMatch = parseFloat(document.getElementById("calcMatch").value);
    const tWr = parseFloat(document.getElementById("calcWrNow").value);
    const target = parseFloat(document.getElementById("calcWrTarget").value);

    if (!tMatch || !tWr || !target || target >= 100 || target <= tWr) {
        document.getElementById("hasilWr").innerText = "Masukkan angka yang valid (Target WR harus lebih besar dari WR saat ini & < 100%).";
        return;
    }

    const totalWin = tMatch * (tWr / 100);
    const needWin = Math.ceil((target * tMatch - 100 * totalWin) / (100 - target));
    document.getElementById("hasilWr").innerText = `Kamu membutuhkan sekitar ${needWin} Win tanpa kalah untuk mencapai ${target}% WR!`;
}

function bukaModalLeaderboard() {
    bukaModal(`
        <h3 style="margin-bottom:14px;"><i class="fas fa-trophy" style="color:var(--primary);"></i> Top 5 Sultan Kaptenpedia</h3>
        <div style="background:var(--bg-body); padding:12px; border-radius:10px;">
            <div class="invoice-row"><span>🥇 1. Kapten_Sultan99</span><b>Rp 18.450.000</b></div>
            <div class="invoice-row"><span>🥈 2. RzkyGaming_ID</span><b>Rp 12.190.000</b></div>
            <div class="invoice-row"><span>🥉 3. Lord_Alucard</span><b>Rp 9.875.000</b></div>
            <div class="invoice-row"><span>4. NataStore_ML</span><b>Rp 7.420.000</b></div>
            <div class="invoice-row"><span>5. FajarProPlayer</span><b>Rp 5.910.000</b></div>
        </div>
    `);
}

function bukaModalCekTransaksi() {
    bukaModal(`
        <h3 style="margin-bottom:12px;"><i class="fas fa-search-dollar" style="color:var(--primary);"></i> Cek Status Transaksi</h3>
        <div class="input-group" style="margin-bottom:12px;">
            <label>Nomor Invoice</label>
            <input type="text" id="cekInvInput" placeholder="Contoh: KPT-482910">
        </div>
        <button class="btn-primary" style="width:100%; padding:11px;" onclick="cekStatusInv()">Cari Pesanan</button>
        <div id="hasilCekInv" style="margin-top:14px;"></div>
    `);
}

function cekStatusInv() {
    const val = document.getElementById("cekInvInput").value.trim();
    if (!val) return;
    document.getElementById("hasilCekInv").innerHTML = `
        <div style="background:var(--bg-body); padding:12px; border-radius:8px; font-size:0.85rem;">
            <p>Invoice: <b>${val}</b></p>
            <p>Status: <span style="color:var(--success); font-weight:700;">SUKSES / TERKIRIM</span></p>
        </div>
    `;
}

function bukaModalAuth(tipe) {
    bukaModal(`
        <h3 style="margin-bottom:14px;">${tipe} Akun Kaptenpedia</h3>
        <div class="input-group" style="margin-bottom:10px;">
            <label>Username / Email</label>
            <input type="text" placeholder="Masukkan username atau email">
        </div>
        <div class="input-group" style="margin-bottom:14px;">
            <label>Password</label>
            <input type="password" placeholder="Masukkan password">
        </div>
        <button class="btn-primary" style="width:100%; padding:11px;" onclick="alert('${tipe} berhasil!'); tutupModal();">${tipe}</button>
    `);
}

function bukaModal(htmlContent) {
    document.getElementById("modalBody").innerHTML = htmlContent;
    document.getElementById("universalModal").classList.remove("hidden");
}

function tutupModal() {
    document.getElementById("universalModal").classList.add("hidden");
}

function kembaliKeBeranda(el) {
    document.getElementById("orderPage").classList.add("hidden");
    document.getElementById("homePage").classList.remove("hidden");
    if (el) {
        document.querySelectorAll(".nav-menu").forEach(m => m.classList.remove("active"));
        el.classList.add("active");
    }
}

// LIVE CHAT BOT KAPTENPEDIA
function toggleChatWidget() {
    document.getElementById("chatBox").classList.toggle("hidden");
}

function kirimPesanBot() {
    const input = document.getElementById("chatInput");
    const teks = input.value.trim();
    if (!teks) return;

    const container = document.getElementById("chatMessages");
    container.innerHTML += `<div class="user-msg">${teks}</div>`;
    input.value = "";

    setTimeout(() => {
        container.innerHTML += `<div class="bot-msg">Terima kasih telah menghubungi CS Kaptenpedia! Untuk proses top up otomatis masuk 1-3 detik setelah pembayaran QRIS/E-Wallet berhasil. Ada lagi yang bisa dibantu?</div>`;
        container.scrollTop = container.scrollHeight;
    }, 600);
}