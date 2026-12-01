// ==========================================
// KONFIGURASI DATABASE ONLINE SUPABASE
// ==========================================
const SUPABASE_URL = "https://dlbhzdxjiqoyhikmrbqv.supabase.co";
const SUPABASE_KEY = "sb_publishable_XORSh5eY6dyEkDsv1BcdVw_HDLJJQsg";

const supabaseHeaders = {
    "apikey": SUPABASE_KEY,
    "Authorization": `Bearer ${SUPABASE_KEY}`,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
};

const gamesData = [
    {
        id: "wdp", title: "WDP Mobile Legends", publisher: "Moonton", category: "mlbb-spec", popular: true, image: "images/wdp.jpg", hasZoneId: true,
        items: [
            { name: "Weekly Diamond Pass (1x)", price: 27500 },
            { name: "Weekly Diamond Pass (2x)", price: 55000 },
            { name: "Weekly Diamond Pass (3x)", price: 82500 }
        ]
    },
    {
        id: "mlbb", title: "Mobile Legends", publisher: "Moonton", category: "mlbb-spec", popular: true, image: "images/mlbb.jpg", hasZoneId: true,
        items: [
            { name: "86 Diamonds", price: 19500 },
            { name: "172 Diamonds", price: 39000 },
            { name: "257 Diamonds", price: 58000 },
            { name: "344 Diamonds", price: 77500 },
            { name: "514 Diamonds", price: 115000 }
        ]
    },
    {
        id: "joki", title: "Joki Rank Mobile Legends", publisher: "Kaptenpedia", category: "mlbb-spec", popular: true, image: "images/joki.jpg", hasZoneId: true, isJoki: true,
        items: [
            { name: "Joki Epic / Bintang", price: 6000 },
            { name: "Joki Legend / Bintang", price: 8000 },
            { name: "Joki Mythic Grading (10 Match)", price: 130000 }
        ]
    },
    {
        id: "mabar", title: "Jasa Mabar Push", publisher: "Kaptenpedia", category: "mlbb-spec", popular: true, image: "images/mabar.jpg", hasZoneId: true,
        items: [
            { name: "Mabar Push 1 Match (Win)", price: 12000 },
            { name: "Mabar Push 3 Match (Win)", price: 34000 }
        ]
    },
    {
        id: "ff", title: "Free Fire", publisher: "Garena", category: "ff-spec", popular: true, image: "images/ff.jpg", hasZoneId: false,
        items: [
            { name: "70 Diamonds", price: 9500 },
            { name: "140 Diamonds", price: 19000 },
            { name: "355 Diamonds", price: 47500 },
            { name: "720 Diamonds", price: 95000 }
        ]
    },
    {
        id: "pubg", title: "PUBG Mobile", publisher: "Tencent Games", category: "pubgm-spec", popular: true, image: "images/pubg.jpg", hasZoneId: false,
        items: [
            { name: "60 UC", price: 14000 },
            { name: "325 UC", price: 70000 },
            { name: "660 UC", price: 140000 }
        ]
    },
    {
        id: "hok", title: "Honor of Kings", publisher: "Tencent Games", category: "hok-spec", popular: true, image: "images/hok.jpg", hasZoneId: false,
        items: [
            { name: "80 Tokens", price: 15000 },
            { name: "240 Tokens", price: 45000 },
            { name: "400 Tokens", price: 75000 }
        ]
    },
    {
        id: "valorant", title: "Valorant", publisher: "Riot Games", category: "voucher", popular: false, image: "images/valorant.jpg", hasZoneId: false,
        items: [
            { name: "475 Points", price: 54000 },
            { name: "1000 Points", price: 108000 }
        ]
    },
    {
        id: "genshin", title: "Genshin Impact", publisher: "HoYoverse", category: "voucher", popular: false, image: "images/genshin.jpg", hasZoneId: true,
        items: [
            { name: "60 Genesis Crystals", price: 14500 },
            { name: "Blessing of Welkin Moon", price: 72000 }
        ]
    }
];

const paymentMethods = [
    { id: "qris", name: "QRIS (Semua E-Wallet & Bank)", logo: "images/qris.png", fee: 500 },
    { id: "dana", name: "DANA", logo: "images/dana.png", fee: 1000 },
    { id: "gopay", name: "GoPay", logo: "images/gopay.png", fee: 1000 },
    { id: "bca", name: "BCA Virtual Account", logo: "images/bca.png", fee: 2500 }
];

function formatRupiah(num) {
    return "Rp " + Number(num).toLocaleString("id-ID");
}

// INISIALISASI OTOMATIS SESUAI HALAMAN AKTIF
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("popularGrid")) {
        renderBeranda();
        setInterval(() => gantiSlide(1), 5000);
    }
    if (document.getElementById("nominalGrid")) {
        initOrderPage();
    }
    if (document.getElementById("adminOrderTable")) {
        loadAdminOrders();
    }
    if (document.getElementById("daftarPesananSayaBox")) {
        muatHalamanPesananSaya();
    }

    // CEK STATUS LOGIN DI NAVBAR
    const activeUser = JSON.parse(localStorage.getItem("kapten_active_user") || "null");
    const navActions = document.querySelector(".nav-right-actions");

    if (activeUser && navActions) {
        navActions.innerHTML = `
            <a href="pesanan-saya.html" class="btn-outline" style="border-color:var(--primary); color:var(--primary);">
                <i class="fas fa-receipt"></i> Pesanan Saya
            </a>
            <a href="admin.html" class="btn-outline"><i class="fas fa-user-shield"></i> Admin</a>
            <span style="background:var(--bg-surface); border:1px solid var(--border); padding:7px 12px; border-radius:8px; font-size:0.84rem; font-weight:700; color:var(--primary);">
                <i class="fas fa-user-circle"></i> ${activeUser.username}
            </span>
            <button onclick="logoutMember()" class="btn-outline" style="border-color:#ef4444; color:#ef4444;">
                <i class="fas fa-sign-out-alt"></i> Keluar
            </button>
        `;
    }

    // Isi otomatis nomor WhatsApp di halaman order jika sudah login
    const waField = document.getElementById("waInput");
    if (activeUser && waField && activeUser.whatsapp) {
        waField.value = activeUser.whatsapp;
    }
});

function logoutMember() {
    if (confirm("Yakin ingin keluar dari akun?")) {
        localStorage.removeItem("kapten_active_user");
        window.location.reload();
    }
}

// --- LOGIKA BERANDA ---
let currentSlide = 0;
function gantiSlide(dir) {
    const slides = document.querySelectorAll(".slide");
    if (!slides.length) return;
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + dir + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
}

function renderBeranda() {
    const popEl = document.getElementById("popularGrid");
    popEl.innerHTML = gamesData.filter(g => g.popular).map(g => `
        <a href="order.html?game=${g.id}" class="popular-card popular-full-img">
            <img src="${g.image}" alt="${g.title}" onerror="this.src='https://via.placeholder.com/600x200/252830/f59e0b?text=${encodeURIComponent(g.title)}'">
        </a>
    `).join("");
    renderGamesGrid(gamesData);
}

function renderGamesGrid(list) {
    document.getElementById("gamesGrid").innerHTML = list.map(g => `
        <a href="order.html?game=${g.id}" class="game-card">
            <img src="${g.image}" alt="${g.title}" onerror="this.src='https://via.placeholder.com/300/252830/f59e0b?text=${encodeURIComponent(g.title)}'">
            <div class="game-card-overlay"><h3>${g.title}</h3><p>${g.publisher}</p></div>
        </a>
    `).join("");
}

function filterKategori(cat, btn) {
    document.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGamesGrid(cat === "all" ? gamesData : gamesData.filter(g => g.category === cat));
}

function cariGame() {
    const kw = document.getElementById("searchInput").value.toLowerCase();
    renderGamesGrid(gamesData.filter(g => g.title.toLowerCase().includes(kw)));
}

// --- LOGIKA HALAMAN ORDER ---
let activeGame = null, selectedNominal = null, selectedPayment = null;

function initOrderPage() {
    const params = new URLSearchParams(window.location.search);
    const gameId = params.get("game") || "mlbb";
    activeGame = gamesData.find(g => g.id === gameId) || gamesData[0];

    document.getElementById("detailGameImg").src = activeGame.image;
    document.getElementById("detailGameImg").onerror = function() {
        this.src = `https://via.placeholder.com/150/252830/f59e0b?text=${encodeURIComponent(activeGame.title)}`;
    };
    document.getElementById("detailGameTitle").innerText = activeGame.title;
    document.getElementById("detailGamePublisher").innerText = activeGame.publisher;
    document.getElementById("zoneIdContainer").classList.toggle("hidden", !activeGame.hasZoneId);

    if (activeGame.isJoki) {
        document.getElementById("labelInput1").innerText = "Email / No. HP Akun";
        document.getElementById("labelInput2").innerText = "Password & Login Via";
    }

    document.getElementById("nominalGrid").innerHTML = activeGame.items.map((it, idx) => `
        <div class="nominal-item" onclick="pilihNominal(${idx}, this)">
            <h4>${it.name}</h4><span>${formatRupiah(it.price)}</span>
        </div>
    `).join("");
    renderPayments();
}

function pilihNominal(idx, el) {
    document.querySelectorAll(".nominal-item").forEach(i => i.classList.remove("selected"));
    el.classList.add("selected");
    selectedNominal = activeGame.items[idx];
    renderPayments();
    updateTotal();
}

function renderPayments() {
    const base = selectedNominal ? selectedNominal.price : 0;
    document.getElementById("paymentList").innerHTML = paymentMethods.map((p, idx) => {
        const tot = base > 0 ? base + p.fee : 0;
        const sel = selectedPayment && selectedPayment.id === p.id ? "selected" : "";
        return `
            <div class="payment-item ${sel}" onclick="pilihPembayaran(${idx}, this)">
                <div class="payment-left">
                    <img src="${p.logo}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/70x26/ffffff/000000?text=${p.id.toUpperCase()}'">
                    <span>${p.name}</span>
                </div>
                <span class="payment-price">${tot > 0 ? formatRupiah(tot) : "-"}</span>
            </div>
        `;
    }).join("");
}

function pilihPembayaran(idx, el) {
    document.querySelectorAll(".payment-item").forEach(i => i.classList.remove("selected"));
    el.classList.add("selected");
    selectedPayment = paymentMethods[idx];
    updateTotal();
}

function updateTotal() {
    const el = document.getElementById("totalPriceDisplay");
    if (selectedNominal && selectedPayment) el.innerText = formatRupiah(selectedNominal.price + selectedPayment.fee);
    else if (selectedNominal) el.innerText = formatRupiah(selectedNominal.price);
}

// SIMPAN PESANAN BARU KE SUPABASE & ARAHKAN KE PESANAN PRIBADI
async function prosesPesanan() {
    const userId = document.getElementById("userIdInput").value.trim();
    const zoneId = document.getElementById("zoneIdInput").value.trim();
    const wa = document.getElementById("waInput").value.trim();

    if (!userId || (activeGame.hasZoneId && !zoneId) || !selectedNominal || !selectedPayment || !wa) {
        alert("Harap lengkapi semua data transaksi!");
        return;
    }

    const total = selectedNominal.price + selectedPayment.fee;
    const invoiceCode = "KPT-" + Math.floor(100000 + Math.random() * 900000);

    const payload = {
        invoice: invoiceCode,
        game_title: activeGame.title,
        user_id_game: userId,
        zone_id_game: activeGame.hasZoneId ? zoneId : "-",
        item_name: selectedNominal.name,
        payment_method: selectedPayment.name,
        total_price: total,
        whatsapp: wa,
        status: "PENDING"
    };

    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
            method: "POST",
            headers: supabaseHeaders,
            body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error("Gagal mengirim ke Supabase");
    } catch (err) {
        alert("Gagal menyimpan pesanan ke database Supabase. Pastikan tabel 'orders' sudah dibuat di SQL Editor Supabase Anda.");
        return;
    }

    // Simpan daftar invoice milik pengguna ini ke perangkat agar riwayat pribadinya selalu muncul
    const myInvoices = JSON.parse(localStorage.getItem("kapten_my_invoices") || "[]");
    if (!myInvoices.includes(invoiceCode)) {
        myInvoices.unshift(invoiceCode);
        localStorage.setItem("kapten_my_invoices", JSON.stringify(myInvoices));
    }

    // Arahkan tombol "Cek Status Pesanan" langsung ke halaman pesanan akun sendiri dengan membawa kode invoice
    document.getElementById("invoiceBody").innerHTML = `
        <h2 style="text-align:center; color:var(--success); margin-bottom:12px;">Pesanan Berhasil Dibuat!</h2>
        <div class="invoice-row"><span>No. Invoice</span><b>${invoiceCode}</b></div>
        <div class="invoice-row"><span>Game</span><span>${payload.game_title}</span></div>
        <div class="invoice-row"><span>Item</span><span>${payload.item_name}</span></div>
        <div class="invoice-row"><span>Pembayaran</span><span>${payload.payment_method}</span></div>
        <div class="invoice-row"><span>Total Bayar</span><b style="color:var(--primary);">${formatRupiah(total)}</b></div>
        <a href="pesanan-saya.html?invoice=${encodeURIComponent(invoiceCode)}" class="btn-primary" style="display:block; text-align:center; margin-top:16px; padding:12px;">
            Cek Status Pesanan Saya
        </a>
    `;
    document.getElementById("invoiceModal").classList.remove("hidden");
}

// --- HALAMAN PESANAN SAYA (KHUSUS AKUN & INVOICE PENGGUNA SENDIRI) ---
async function muatHalamanPesananSaya() {
    const params = new URLSearchParams(window.location.search);
    const invParam = params.get("invoice");
    const activeUser = JSON.parse(localStorage.getItem("kapten_active_user") || "null");
    const myInvoices = JSON.parse(localStorage.getItem("kapten_my_invoices") || "[]");

    const detailBox = document.getElementById("detailPesananAktifBox");
    const isiDetail = document.getElementById("isiDetailPesananAktif");
    const listBox = document.getElementById("daftarPesananSayaBox");
    const subJudul = document.getElementById("subJudulAkun");

    if (activeUser) {
        subJudul.innerHTML = `Akun: <b style="color:#fff;">${activeUser.username}</b> (${activeUser.whatsapp || "-"})`;
    }

    // 1. Jika ada parameter ?invoice=KPT-XXXX di URL, langsung tampilkan detail pesanan itu di bagian paling atas
    const targetInvoice = invParam || (myInvoices.length > 0 ? myInvoices[0] : null);
    if (targetInvoice) {
        detailBox.classList.remove("hidden");
        isiDetail.innerHTML = `<p style="color:var(--text-muted);">Mengambil status terbaru untuk <b>${targetInvoice}</b>...</p>`;
        try {
            const res = await fetch(`${SUPABASE_URL}/rest/v1/orders?invoice=eq.${encodeURIComponent(targetInvoice)}&select=*`, {
                headers: supabaseHeaders
            });
            const rows = await res.json();
            if (rows.length > 0) {
                isiDetail.innerHTML = renderDetailInvoice(rows[0]);
            } else {
                isiDetail.innerHTML = `<p style="color:#ef4444;">Data invoice <b>${targetInvoice}</b> tidak ditemukan di server.</p>`;
            }
        } catch (e) {
            isiDetail.innerHTML = `<p style="color:#ef4444;">Gagal memuat detail pesanan.</p>`;
        }
    }

    // 2. Muat semua riwayat pesanan milik akun ini saja (berdasarkan nomor WA akun login atau invoice milik perangkat ini)
    try {
        let queryUrl = "";
        if (activeUser && activeUser.whatsapp) {
            queryUrl = `${SUPABASE_URL}/rest/v1/orders?whatsapp=eq.${encodeURIComponent(activeUser.whatsapp)}&select=*&order=id.desc`;
        } else if (myInvoices.length > 0) {
            const listStr = myInvoices.map(i => `"${i}"`).join(",");
            queryUrl = `${SUPABASE_URL}/rest/v1/orders?invoice=in.(${encodeURIComponent(listStr)})&select=*&order=id.desc`;
        } else {
            listBox.innerHTML = `
                <p style="color:var(--text-muted); margin-bottom:12px;">Kamu belum memiliki riwayat pesanan di akun ini.</p>
                <a href="index.html" class="btn-primary" style="display:inline-block; padding:10px 16px;">Mulai Top Up Sekarang</a>
            `;
            return;
        }

        const resList = await fetch(queryUrl, { headers: supabaseHeaders });
        const orders = await resList.json();

        if (!orders || orders.length === 0) {
            listBox.innerHTML = `
                <p style="color:var(--text-muted); margin-bottom:12px;">Belum ada riwayat pesanan untuk akun ini.</p>
                <a href="index.html" class="btn-primary" style="display:inline-block; padding:10px 16px;">Mulai Top Up Sekarang</a>
            `;
            return;
        }

        listBox.innerHTML = orders.map(o => {
            let badgeColor = "#f59e0b";
            if (o.status === "SUKSES") badgeColor = "#10b981";
            else if (o.status === "BATAL") badgeColor = "#ef4444";
            else if (o.status === "PROSES") badgeColor = "#3b82f6";

            return `
                <a href="pesanan-saya.html?invoice=${encodeURIComponent(o.invoice)}" style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-body); border:1px solid var(--border); padding:14px; border-radius:10px; margin-bottom:10px; transition:0.2s;">
                    <div>
                        <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:3px;">${o.invoice} • ${o.game_title}</div>
                        <div style="font-weight:700; font-size:0.95rem; color:#fff;">${o.item_name}</div>
                        <div style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">ID: ${o.user_id_game} (${o.zone_id_game})</div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-weight:800; color:var(--primary); font-size:0.95rem; margin-bottom:5px;">${formatRupiah(o.total_price)}</div>
                        <span style="background:${badgeColor}22; color:${badgeColor}; border:1px solid ${badgeColor}; padding:3px 9px; border-radius:999px; font-size:0.74rem; font-weight:700;">
                            ${o.status}
                        </span>
                    </div>
                </a>
            `;
        }).join("");
    } catch (e) {
        listBox.innerHTML = `<p style="color:#ef4444;">Gagal memuat riwayat pesanan.</p>`;
    }
}

// --- LOGIKA CEK TRANSAKSI MANUAL ---
async function cariTransaksi() {
    const inv = document.getElementById("inputInvoiceCari").value.trim();
    const box = document.getElementById("hasilTransaksiBox");
    if (!inv) return;

    box.innerHTML = `<p style="color:var(--text-muted);">Mencari pesanan...</p>`;

    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/orders?invoice=eq.${encodeURIComponent(inv)}&select=*`, {
            headers: supabaseHeaders
        });
        const data = await res.json();

        if (data.length > 0) {
            box.innerHTML = renderDetailInvoice(data[0]);
        } else {
            box.innerHTML = `<p style="color:#ef4444;">Nomor Invoice <b>${inv}</b> tidak ditemukan.</p>`;
        }
    } catch (err) {
        box.innerHTML = `<p style="color:#ef4444;">Gagal mengambil data dari database.</p>`;
    }
}

function renderDetailInvoice(d) {
    let statusColor = "var(--primary)";
    if (d.status === "SUKSES") statusColor = "#10b981";
    else if (d.status === "BATAL") statusColor = "#ef4444";

    return `
        <div style="background:var(--bg-body); padding:16px; border-radius:10px; border:1px solid var(--border);">
            <div class="invoice-row"><span>No. Invoice</span><b>${d.invoice}</b></div>
            <div class="invoice-row"><span>Game</span><span>${d.game_title}</span></div>
            <div class="invoice-row"><span>ID Akun</span><span>${d.user_id_game} (${d.zone_id_game})</span></div>
            <div class="invoice-row"><span>Item</span><span>${d.item_name}</span></div>
            <div class="invoice-row"><span>Pembayaran</span><span>${d.payment_method || "-"}</span></div>
            <div class="invoice-row"><span>Total</span><b>${formatRupiah(d.total_price)}</b></div>
            <div class="invoice-row"><span>Status</span><b style="color:${statusColor};">${d.status}</b></div>
        </div>
    `;
}

// --- LOGIKA KALKULATOR MLBB ---
function hitungWR() {
    const m = parseFloat(document.getElementById("wrMatch").value);
    const w = parseFloat(document.getElementById("wrNow").value);
    const t = parseFloat(document.getElementById("wrTarget").value);
    if (!m || !w || !t || t >= 100 || t <= w) {
        document.getElementById("outWR").innerText = "Input tidak valid (Target WR harus > WR saat ini & < 100).";
        return;
    }
    const winNow = m * (w / 100);
    const need = Math.ceil((t * m - 100 * winNow) / (100 - t));
    document.getElementById("outWR").innerText = `Butuh sekitar ${need} Win tanpa kalah untuk mencapai ${t}% WR.`;
}

function hitungZodiac() {
    const val = parseInt(document.getElementById("zodiacRange").value);
    document.getElementById("zodiacVal").innerText = val;
    const dm = val < 90 ? Math.ceil(((2000 - val * 20) * 850) / 1000) : (100 - val) * 20;
    document.getElementById("outZodiac").innerText = dm.toLocaleString("id-ID") + " Diamonds";
}

function hitungMagicWheel() {
    const val = parseInt(document.getElementById("mwRange").value);
    document.getElementById("mwVal").innerText = val;
    const sisa = 200 - val;
    const dm = Math.ceil(sisa / 5) * 270;
    document.getElementById("outMW").innerText = dm.toLocaleString("id-ID") + " Diamonds";
}

// --- LOGIKA ADMIN PANEL DARI SUPABASE ---
async function loadAdminOrders() {
    const tbody = document.getElementById("adminOrderTable");
    tbody.innerHTML = `<tr><td colspan="7" style="padding:14px;">Memuat data dari Supabase...</td></tr>`;

    try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/orders?select=*&order=id.desc`, {
            headers: supabaseHeaders
        });
        const orders = await res.json();

        if (!orders.length) {
            tbody.innerHTML = `<tr><td colspan="7" style="padding:14px; color:var(--text-muted);">Belum ada pesanan masuk.</td></tr>`;
            return;
        }

        tbody.innerHTML = orders.map(o => `
            <tr style="border-bottom:1px solid var(--border);">
                <td style="padding:10px;"><b>${o.invoice}</b></td>
                <td style="padding:10px;">${o.game_title}</td>
                <td style="padding:10px;">${o.user_id_game} (${o.zone_id_game})</td>
                <td style="padding:10px;">${o.item_name}</td>
                <td style="padding:10px; color:var(--primary); font-weight:700;">${formatRupiah(o.total_price)}</td>
                <td style="padding:10px;"><b>${o.status}</b></td>
                <td style="padding:10px;">
                    <select onchange="ubahStatusOrder(${o.id}, '${o.invoice}', this.value)" style="background:var(--bg-body); color:#fff; border:1px solid var(--border); padding:5px; border-radius:6px;">
                        <option value="PENDING" ${o.status==='PENDING'?'selected':''}>PENDING</option>
                        <option value="PROSES" ${o.status==='PROSES'?'selected':''}>PROSES</option>
                        <option value="SUKSES" ${o.status==='SUKSES'?'selected':''}>SUKSES</option>
                        <option value="BATAL" ${o.status==='BATAL'?'selected':''}>BATAL</option>
                    </select>
                </td>
            </tr>
        `).join("");
    } catch (err) {
        tbody.innerHTML = `<tr><td colspan="7" style="padding:14px; color:#ef4444;">Gagal memuat data dari Supabase.</td></tr>`;
    }
}

async function ubahStatusOrder(id, invoice, statusBaru) {
    try {
        await fetch(`${SUPABASE_URL}/rest/v1/orders?id=eq.${id}`, {
            method: "PATCH",
            headers: supabaseHeaders,
            body: JSON.stringify({ status: statusBaru })
        });
        alert(`Status invoice ${invoice} berhasil diubah menjadi ${statusBaru}!`);
    } catch (err) {
        alert("Gagal mengubah status pesanan.");
    }
}
