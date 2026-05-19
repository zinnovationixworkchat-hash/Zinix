function clearChat() {
    if (confirm("Apakah Anda yakin ingin menghapus semua percakapan?")) {
        const chatContainer = document.getElementById("chat-container");
        
        // 1. Hapus memori lama dari browser agar tidak bentrok
        localStorage.removeItem("user_name"); 
        localStorage.removeItem("zinix_chat");
        localStorage.removeItem("zinix_visited"); 
        
        // 2. Reset variabel global di dalam script
        ZINIX_USER_NAME = ""; 
        HAS_SHOWN_WELCOME = false; 

        // 3. Bersihkan layar
        if (chatContainer) {
            chatContainer.innerHTML = ""; 
        }
        
        // 4. Picu ulang sapaan awal
        setTimeout(() => {
            tampilkanSapaanAwal();
            console.log("Chat dibersihkan total dan sistem otomatis disinkronkan!");
        }, 300);
    }
}
    
    
     function informationFeedback() {
         if(confirm("Yakin mau Feedback? Dukung Developer ya!\n\nZinix nanti bakal tanya nama lagi lhoh! Dan riwayat akan chat kamu akan bersih ke awal lagi. Tapi Zinix kasih alamat untuk feedbacknya.\n\nKonfirmasi dengan klik Oke/Baik di bawah ini agar Info feedback disalin otomatis ke keyboard anda di papan klip.\n\nTerimakasih dukunganya!")) {
           ZINIX_USER_NAME = null;
           chatMemory = [];
           HAS_SHOWN_WELCOME = false;
           LAST_TOPIC = "";
           
           const infoFeedback = "+6281239910572 | zinnovationix.work.chat@gmail.com";
    
    navigator.clipboard.writeText(infoFeedback).then(() => {
        // Notifikasi kecil agar user tahu kalau sudah tersalin
        alert("Info feedback berhasil disalin ke papan klip! 😊");
    }).catch(err => {
        console.error('Gagal menyalin: ', err);
    });
}
          
document.getElementById('chat-container').innerHTML = `<div class="message ai-message">${formatPesan("Ini adalah alamat Developer Z-innovationix:\n\nNomor Telepon:\nhttps://wa.me/6281239910572\n\nEmail:\nzinnovationix.work.chat@gmail.com\n\nDukung Developer Jainul!.")}</div> <div class="message ai-message">Boleh tahu lagi, siapa namamu? </div>`;
 }
   
   
        function sapa() {
    alert("Terimasih telah mengunjungi Z-innovationix!\n\nNama lengkap: Z-innovationix\n\nNama panggilan: Zinix\n\nAlasan kami buat Zinix ini adalah untuk mengembangkan proyek kami. Kami sangat senang apabila anda produk kami (AI).\n\nAplikasi kami Z-innovationix sekarang rilis di web!\nAplikasi ini belum sempurna, jadi kami meminta dukungan anda dengan cara feedback ke akun kami dan memberitahu kami apa yang seharusnya kami ada/perbaiki/tambahi. Kami sangat menghargai masukan anda. Dukung ya!");
}
   
        function openSettings() {
    alert("Jangan khawatir. Kami sedang membangunkan ruangan pengaturan kok! Sekarang kami lagi tahap uji. Selagi kami kembangkan anda mau feedback ke kami?.\n\nDi tunggu ruang pengaturanya, ya!")
}

function riwayat() {
    alert("Jangan sedih ya! Karena fitur riwayat sekarang lagi tahap uji. Gunakan Zinix selagi kami bangun ruangannya!\n\nTapi Zinix sekarang bisa otomatis riwayat percakapan anda kok, Jadi Zinix nggak perlu tanya nama lagi ke anda, dan anda tidak lagi memberi nama anda lagi.\n\nTerima kasih.")
}

    function handleKeyPress(event) { if (event.key === "Enter") { sendMessage(); } } 
    
    
    // --- LOGIKA PENGATURAN & TEMA ---

function openSettings() {
    // Sembunyiin Chat dan Input
    document.getElementById('chat-container').style.display = 'none';
    document.getElementById('mini-logo').style.display = 'none';
    document.querySelector('.input-area').style.display = 'none';
    
    // Tampilin Halaman Setting
    document.getElementById('settings-container').style.display = 'flex';
    toggleMenu(); // Tutup sidebar
}

function closeSettings() {
    // Balikin tampilan ke Chat
    document.getElementById('chat-container').style.display = 'flex';
    document.getElementById('mini-logo').style.display = 'block';
    document.querySelector('.input-area').style.display = 'flex';
    
    document.getElementById('settings-container').style.display = 'none';
}

function changeTheme(mode) {
    if (mode === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('zinix_theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('zinix_theme', 'light');
    }
}

// Tambahkan ini di dalam window.onload lu biar pas refresh tema nggak ilang
const currentTheme = localStorage.getItem('zinix_theme');
if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
}

function pengaturanLainya() {
    alert("Jangan khawatir ya! kami lagi berusaha membangun pengaturan lainya kok, supaya nanti anda bisa menggunakan pengaturan. Selagi kami mengembangkan pengaturan ini anda bisa mencoba menu tema.\n\nTerimakasih karena menggunakan Zinix.")
}

//tentnag ingatan+nambahOtak
// 1. Ini adalah "Otak" yang punya ingatan (Context)
let memoriPercakapan = [
    { peran: "sistem", pesan: "Kamu adalah AI yang ramah. Ingat semua detail dari user!" }
];

function prosesLogikaAI(inputUser) {
    // 2. AI "mencatat" apa yang kamu bicarakan
    memoriPercakapan.push({ peran: "user", pesan: inputUser });

    // 3. AI mengecek semua catatan (memori) sebelum menjawab
    let jawaban;
    
    if (inputUser.includes("namaku")) {
        // Contoh logika sederhana: AI belajar menyimpan nama
        let nama = inputUser.split("adalah")[1] || "Teman";
        jawaban = `Oh, halo ${nama}! Aku akan ingat namamu. Ada lagi yang ingin kamu ceritakan?`;
    } else if (inputUser.includes("siapa namaku")) {
        // AI menjawab berdasarkan apa yang sudah "dipelajari" sebelumnya
        jawaban = "Tentu aku ingat, namamu adalah yang kamu sebutkan tadi!";
    } else {
        jawaban = "Wah menarik, ceritakan lebih lanjut dong!";
    }

    // 4. Simpan juga jawaban AI ke memori agar dia tidak lupa apa yang dia katakan sendiri
    memoriPercakapan.push({ peran: "ai", pesan: jawaban });

    return jawaban;
}
//Sampai sini

//ada lagi
function formatPesan(teks) {
    // Pola Regex untuk mendeteksi URL
    const urlPattern = /(\b(https?|ftp|file):\/\/[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|])/ig;
    
    // Mengubah teks URL menjadi tag <a>
    return teks.replace(urlPattern, function(url) {
        return `<a href="${url}" target="_blank" class="bot-link">${url}</a>`;
    });
}

// Contoh saat bot mengirim pesan
const pesanDariBot = "Silakan cek di https://google.com ya!";

// Gunakan fungsi formatPesan sebelum dimasukkan ke elemen chat
const bubbleChat = document.createElement("div");
bubbleChat.className = "pesan-bot";
bubbleChat.innerHTML = formatPesan(pesanDariBot); // <-- Penting pake innerHTML

//document.getElementById("chat-container").appendChild(bubbleChat);
//sini

// ========================================================
// 1. DATABASE UTAMA ZINIX (Disimpan di LocalStorage agar Permanen)
// ========================================================
let databaseZinix = JSON.parse(localStorage.getItem('db_zinix')) || {
    "kamus_konsep": {
        "makan": ["sarapan", "kuliner", "ngunyah", "lapar", "nyemil", "makan siang"],
        "senang": ["bahagia", "gembira", "mantap", "gacor", "wkwk", "senyum", "seru"],
        "sedih": ["galau", "menangis", "kecewa", "pusing", "stres", "badmood"]
    },
    "jawaban_konsep": {
        "makan": "Wah, lagi bahas makanan ya? ZINIX jadi ikut lapar nih. Kamu makan apa?",
        "senang": "Melihat kamu senang, ZINIX juga ikut bahagia! Cerita dong ada hal seru apa?",
        "sedih": "ZINIX di sini buat kamu. Jangan sedih ya, kalau mau cerita, tumpahkan saja semuanya."
    },
    "memori_belajar": {} 
};

const kataSampah = ["tuh", "sih", "dong", "lah", "kok", "yang", "di", "ke", "dari", "ini", "itu", "lagi", "banget", "gua", "saya", "aku", "kamu", "dia", "dan", "atau", "tapi", "ya", "ia", "oke"];

window.modeBelajarZinix = false;
window.kataBaruZinix = null;

function simpanMemori() {
    localStorage.setItem('db_zinix', JSON.stringify(databaseZinix));
}

// ========================================================
// 2. BACKGROUND WORKER: VALIDASI INTERNET (WIKIPEDIA)
// ========================================================
async function verifikasiKeInternet(kataKunci, deskripsiUser) {
    if (!navigator.onLine) return false;
    try {
        let url = `https://id.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(kataKunci)}&format=json&origin=*`;
        let response = await fetch(url);
        let data = await response.json();
        
        if (data.query && data.query.search.length > 0) {
            let teksInternet = data.query.search[0].snippet.toLowerCase();
            let kataKunciUser = deskripsiUser.toLowerCase().split(" ");
            let cocok = 0;
            
            for (let kata of kataKunciUser) {
                if (kata.length > 3 && teksInternet.includes(kata)) {
                    cocok++;
                }
            }
            return cocok >= 1;
        }
        return false;
    } catch (e) {
        return false;
    }
}

async function sinkronisasiMemoriZinix() {
    if (!navigator.onLine) return;
    let adaPerubahan = false;
    for (let kata in databaseZinix.memori_belajar) {
        let data = databaseZinix.memori_belajar[kata];
        if (data.status === "belum_terverifikasi") {
            let hasilCek = await verifikasiKeInternet(kata, data.jawaban);
            databaseZinix.memori_belajar[kata].status = hasilCek ? "terverifikasi_internet" : "hoax_atau_tidak_ditemukan";
            adaPerubahan = true;
        }
    }
    if (adaPerubahan) simpanMemori();
}
window.addEventListener('online', sinkronisasiMemoriZinix);
setInterval(sinkronisasiMemoriZinix, 60000);

// ========================================================
// 3. SATU-SATUNYA FUNGSI PROSES OTAK UTAMA ZINIX (ANTI TABRAKAN)
// ========================================================
function prosesZinix(pesanUser) {
    let kueri = pesanUser.toLowerCase().trim();
    let databaseBawaan = getKB(); 
    let databaseLokal = getLocalMemory(); 

    // 1. JIKA AI SEDANG DALAM MODE BELAJAR (Menunggu penjelasan dari user)
    if (IS_LEARNING_MODE) {
        let jawabanUser = pesanUser;
        let isOnline = navigator.onLine;

        if (isOnline) {
            saveToLocalMemory(UNKNOWN_QUESTION, jawabanUser, true);
            IS_LEARNING_MODE = false;
            let respon = `**[Otak Zinix Diperbarui! 🧠]**\n\nMakasih penjelasannya ${ZINIX_USER_NAME || "Cok"}. Data terkait **"${UNKNOWN_QUESTION}"** sudah gua simpan secara permanen di otak dan langsung **Terverifikasi** karena kita lagi online! 🔥`;
            UNKNOWN_QUESTION = "";
            return respon; 
        } else {
            saveToLocalMemory(UNKNOWN_QUESTION, jawabanUser, false);
            IS_LEARNING_MODE = false;
            let respon = `**[Otak Zinix Diperbarui! 🧠]**\n\nZinix simpan dulu penjelasan lu tentang **"${UNKNOWN_QUESTION}"**. Tapi karena lu lagi **OFFLINE**, status datanya gua tandai **Belum Terverifikasi** sampai kita terhubung ke internet lagi ya! ⚠️`;
            UNKNOWN_QUESTION = "";
            return respon;
        }
    }

    // 2. CEK APAKAH ADA DI DATABASE BAWAAN (getKB)
    if (databaseBawaan[kueri]) {
        return databaseBawaan[kueri];
    }

    // 3. CEK APAKAH ADA DI DATABASE LOKAL (Hasil Belajar)
    if (databaseLokal[kueri]) {
        let infoData = databaseLokal[kueri];
        let statusKirim = infoData.terverifikasi ? "✅ Terverifikasi Internet" : "⚠️ Belum Terverifikasi (Disimpan saat Offline)";
        return `${infoData.jawaban}\n\n_*Status Otak: ${statusKirim}_`;
    }

    // 4. JIKA KATA ASING / TIDAK DIKENALI -> AKTIFKAN MODE BELAJAR
    IS_LEARNING_MODE = true;
    UNKNOWN_QUESTION = pesanUser; 

    if (navigator.onLine) {
        browsingOtomatis(pesanUser); 
    }

    return `Aduh ${ZINIX_USER_NAME || "Cok"}, Zinix belum paham atau belum punya data soal **"${pesanUser}"** di otak gua. 🥺\n\nMaksud dari **"${pesanUser}"** itu apa sih? Coba jelasin ke gua dong, nanti langsung gua catat permanen di fungsi otak gua! ✨`;
}


// ========================================================
// 4. INTERFACES DAN FORMATTING (KODE PEMBANTU LAINNYA)
// ========================================================
function formatPesan(teks) {
    const urlPattern = /(\b(https?|ftp|file):\/\/[-A-Z0-9+&@#\/%=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|])/ig;
    return teks.replace(urlPattern, function(url) {
        return `<a href="${url}" target="_blank" class="bot-link">${url}</a>`;
    });
}

function sendMessage() {
    const inputElement = document.getElementById("userInput");
    if (!inputElement) return;

    const pesanUser = inputElement.value.trim();
    if (pesanUser === "") return;

    tampilkanChatLayar(pesanUser, "user-message");
    inputElement.value = ""; 

    let jawabanBot = prosesZinix(pesanUser);

    setTimeout(() => {
        tampilkanChatLayar(jawabanBot, "ai-message");
    }, 400);
}

function handleKeyPress(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
}

function tampilkanChatLayar(teks, tipeKelas) {
    const chatContainer = document.getElementById("chat-container");
    if (!chatContainer) return;

    const bubble = document.createElement("div");
    bubble.className = `message ${tipeKelas}`;
    bubble.innerHTML = teks.replace(/\n/g, "<br>").replace(/\*(.*?)\*/g, "<i>$1</i>");
    
    chatContainer.appendChild(bubble);
    chatContainer.scrollTop = chatContainer.scrollHeight;
        saveChat(); // <--- SISIPI INI DI BARIS PALING BAWAH SEBELUM } FUNGSI TAMPILKANCHATLAYAR
}

// Mengubah data offline menjadi terverifikasi secara otomatis saat internet tersambung
window.addEventListener('online', () => {
    let databaseLokal = getLocalMemory();
    let adaPerubahan = false;

    for (let key in databaseLokal) {
        if (!databaseLokal[key].terverifikasi) {
            databaseLokal[key].terverifikasi = true;
            adaPerubahan = true;
            browsingOtomatis(key); 
        }
    }

    if (adaPerubahan) {
        localStorage.setItem("zinix_brain", JSON.stringify(databaseLokal));
        setTimeout(() => {
            tampilkanChatLayar("🤖 **[Sistem Otak Zinix]**: Koneksi internet terdeteksi! Zinix berhasil memverifikasi data-data asing yang lu masukkan pas offline tadi! 🔥", "ai-message");
        }, 1000);
    }
});
