const databaseGambar = {
    kucing: "kucing.png",
    mobil: "mobil.png",
    rumah: "rumah.png",
    pohon: "pohon.png",
    bunga: "Bunga.JPG"
};

// --- FUNGSI UI & UTILITY ---

function toggleMenu() {
    document.getElementById("mySidebar").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
}

function showWelcomeCard(userName) {
    const chatContainer = document.getElementById('chat-container');
    // Mencegah welcome card muncul ganda jika sudah pernah dipanggil
    if (document.querySelector('.welcome-card')) return;

    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'message ai-message welcome-card';
    welcomeDiv.innerHTML = `
        <b>Selamat join, ${userName}! 🎉</b><br><br>
        Lu udah resmi jadi temen ngobrol Zinix. Nggak usah formal, tanya apa aja bebas.<br><br>
        <b>Mau mulai dari mana?</b>
        <div class="menu-grid">
            <button class="menu-btn" onclick="quickAsk('gimana cara ngitung perkalian')">📊 Matematika</button>
            <button class="menu-btn" onclick="quickAsk('kenapa langit biru')">🔬 Sains</button>
            <button class="menu-btn" onclick="quickAsk('apa itu ai')">💻 Teknologi</button>
            <button class="menu-btn" onclick="quickAsk('ibukota jepang')">🌍 Geografi</button>
            <button class="menu-btn" onclick="quickAsk('cinta')">💖 Filosofi</button>
            <button class="menu-btn" onclick="quickAsk('random')">🎲 Fakta Random</button>
        </div>
    `;
    chatContainer.appendChild(welcomeDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    HAS_SHOWN_WELCOME = true;
}

function quickAsk(pertanyaan) {
    document.getElementById('userInput').value = pertanyaan;
    sendMessage();
}

function saveChat() {
    const chatContainer = document.getElementById("chat-container");
    if (chatContainer) {
        const chatContent = chatContainer.innerHTML;
        localStorage.setItem("zinix_chat", chatContent);
    }
    if (ZINIX_USER_NAME) {
        localStorage.setItem("user_name", ZINIX_USER_NAME);
    }
}

function saveToMemory(role, content) {
    chatMemory.push({ role: role, content: content });
    if (chatMemory.length > 10) chatMemory.shift();
}

function renderJawaban(elemen, teks) {
    if(!teks) teks = "";
    let teksTerformat = teks.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
                            .replace(/`([^`]+)`/g, '<code>$1</code>')
                            .replace(/\n/g, '<br>');
    
    elemen.innerHTML = (typeof formatPesan === 'function') ? formatPesan(teksTerformat) : teksTerformat;
}

// --- LOGIKA PESAN (Core Logic - Diperdalam & Diperintah) ---

async function sendMessage() {
    const input = document.getElementById('userInput');
    const text = input.value.trim();
    const chatContainer = document.getElementById('chat-container');

    if (text === "") return;

    // 1. Tampilkan pesan User
    const userDiv = document.createElement('div');
    userDiv.className = 'message user-message';
    userDiv.innerText = text;
    chatContainer.appendChild(userDiv);
    input.value = "";
    saveToMemory("user", text);

    // 2. Animasi Mikir
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message';
    typingDiv.id = 'typing';
    typingDiv.innerText = 'Overthinking...';
    chatContainer.appendChild(typingDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;

    let jawaban = "";
    let pesan = text.toLowerCase();
    const aiDiv = document.createElement('div');
    aiDiv.className = 'message ai-message';

    // A. Cek Filter Gambar
    let gambarDitemukan = null;
    for (const keyword in databaseGambar) {
        if (pesan.includes(keyword)) {
            gambarDitemukan = databaseGambar[keyword];
            break;
       }
    }

    if (gambarDitemukan) {
        if(document.getElementById('typing')) document.getElementById('typing').remove();
        aiDiv.innerHTML = `Ini gambar <b>${pesan}</b> buat kamu:<br>
                           <img src="${gambarDitemukan}" style="width:100%; border-radius:10px; margin-top:10px;">`;
        chatContainer.appendChild(aiDiv);
        saveToMemory("ai", "[Gambar " + pesan + "]");
        chatContainer.scrollTop = chatContainer.scrollHeight;
        saveChat();
        return; 
    }

    // Variabel kata sapaan/bukan nama dari file pertama
    const kataBukanNama = ["hai", "halo", "hi", "hey", "hallo", "p", "test", "tes", "oi", "anjir", "anjay", "anj", "wkwk", "wkwkwk", "lol", "bang", "bro", "cok", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", ". ", "jancok"];
  
   // B. Logika Kenalan Otomatis (Jika nama belum tersimpan)
    if (!ZINIX_USER_NAME) {
        var polaNama = pesan.match(/(?:nama\s*(?:saya|aku|gue|ku|gw)\s*)(.+)/);
        if (polaNama && polaNama[1]) {
            ZINIX_USER_NAME = polaNama[1].replace(/[^\w\s]/gi, '').trim();
            ZINIX_USER_NAME = ZINIX_USER_NAME.charAt(0).toUpperCase() + ZINIX_USER_NAME.slice(1);
            jawaban = "Salam kenal **" + ZINIX_USER_NAME + "**! 🚀\n\nTanya apa? 😂";
            
            document.getElementById('typing').remove();
            renderJawaban(aiDiv, jawaban); 
            chatContainer.appendChild(aiDiv);
            showWelcomeCard(ZINIX_USER_NAME);
            saveChat();
            return;
        } else {
            jawaban = "Kenalan dulu yuk. Nama kamu siapa? Ketik 'Nama saya [nama]' ya!";
        }
    }
    
    
        // C. Cek Pengetahuan Mendalam (Jika Sudah Kenalan)
    else 
    {
        let hasilKonteks = jawabBerdasarkanKonteks(pesan, ZINIX_USER_NAME);
        let hasilKB = cariDiKnowledgeBase(pesan);
        let hasilPertanyaanUmum = (typeof jawabPertanyaanUmum === 'function') ? jawabPertanyaanUmum(pesan, ZINIX_USER_NAME) : null;

        if (hasilKonteks) {
            jawaban = hasilKonteks;
        } 
        else if (hasilKB) {
            jawaban = hasilKB;
            LAST_TOPIC = jawaban; // Simpan topik terakhir untuk context berikutnya
        } 
        // TAMBAHAN: Logika Matematika Otomatis dari file pertama
        else if (/^[\d\s\+\-\*\/\(\)\.x:]+$/.test(pesan) && /[\+\-\*\/x:]/.test(pesan)) {
            try {
                let hitung = pesan.replace(/x/g, '*').replace(/:/g, '/');
                let hasil = eval(hitung);
                jawaban = "**Hasil:** `" + text + " = " + hasil + "`\n\nGampang " + ZINIX_USER_NAME + " 😎";
            } catch (e) { 
                jawaban = "Format matematika salah " + ZINIX_USER_NAME + " 😅 Contoh: `99 * 99`"; 
            }
        }
        // TAMBAHAN: Deteksi Fitur Memori Percakapan sebelumnya
        else if (pesan.includes("tadi") && (pesan.includes("nanya") || pesan.includes("tanya"))) {
            if (chatMemory.length >= 3) {
                let lastUserMsg = chatMemory[chatMemory.length - 3].content;
                jawaban = "Tadi lu nanya: **\"" + lastUserMsg + "\"** " + ZINIX_USER_NAME + " 🗿";
            } else {
                jawaban = "Belum nanya apa-apa " + ZINIX_USER_NAME + " 😂";
            }
        }
        // TAMBAHAN: Deteksi Pertanyaan Umum ("gimana cara...")
        else if (hasilPertanyaanUmum) {
            jawaban = hasilPertanyaanUmum;
        }
        // TAMBAHAN: Respon Biodata & Pembuat AI
        else if ((pesan.includes("nama lengkap") && pesan.includes("kamu")) || pesan.includes("nama lu")) {
            jawaban = "**Nama:** Z-innovationix\n**Panggilan:** Zinix\n\nTugas saya nemenin lu " + ZINIX_USER_NAME;
        }
        else if ((pesan.includes("siapa") && pesan.includes("pembuat")) || pesan.includes("yang buat") || pesan.includes("developer")) {
            jawaban = "**Developer saya: Jainul**\n\nDia yang ngoding saya dari 0, DBA " + ZINIX_USER_NAME + " 🗿🔥";
        }
        // TAMBAHAN: Respon jika hanya menyapa biasa
        else if (kataBukanNama.indexOf(pesan) !== -1) {
            jawaban = "Halo **" + ZINIX_USER_NAME + "**!\n\nAda yang bisa Zinix bantu hari ini? 😊";
        }
        // KONDISI TERAKHIR JIKA DATABASE KALAH / ZONK
        else {
            const database = (typeof getKB === 'function') ? getKB() : { random: "Koding itu seru!" };
            jawaban = "Waduh saya belum paham itu " + ZINIX_USER_NAME + " 😅\n\n" +
                      "**Nih fakta random:**\n" + (database["random"] || "Tetap semangat belajar koding!") + "\n\n" +
                      "Coba tanya yang lain. Zinix masih belajar. Lu bisa kasih saran ke Jainul! 🔥";
        }
    }

    // Finishing & Render Teks ke Layar HTML
    if(document.getElementById('typing')) document.getElementById('typing').remove();
    renderJawaban(aiDiv, jawaban);
    chatContainer.appendChild(aiDiv);
    saveToMemory("ai", jawaban);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    saveChat(); // Mengunci simpanan chat otomatis 100%
}

// --- KNOWLEDGE BASE FUNCTIONS (Pencarian Fleksibel Anti-Typo & Anti-Kaku) ---

function cariDiKnowledgeBase(pesan) {
    if (typeof getKB !== 'function') return null;
    const kb = getKB(); 
    pesan = pesan.toLowerCase().trim();
    
    // 1. Menu Pintas Angka dari File Pertama
    const menuMap = {"1": "ibukota", "2": "bumi", "3": "ai", "4": "lampu", "5": "motivasi"};
    if (menuMap[pesan]) return kb[menuMap[pesan]];

    // 2. Tahap Pencarian Sama Persis
    for (let kunci in kb) {
        if (pesan === kunci) return kb[kunci];
    }

    // 3. Tahap Pencarian Multi-Kata (Setiap kata harus ada)
    for (let kunci in kb) {
        let kataKunci = kunci.split(" ");
        if (kataKunci.length > 1) {
            let cocok = kataKunci.every(kata => pesan.includes(kata));
            if (cocok) return kb[kunci];
        }
    }

    // 4. KUNCI UTAMA AGAR TIDAK BEGO: Fitur Toleransi / Pencarian Sebagian (Partial Match)
    for (let kunci in kb) {
        if (kunci.length > 4 && pesan.includes(kunci)) return kb[kunci];
        if (pesan.length > 4 && kunci.includes(pesan)) return kb[kunci];
    }

    return null;
}

function jawabBerdasarkanKonteks(pesan, userName) {
    pesan = pesan.toLowerCase();
    if ((pesan.includes("kenapa") || pesan.includes("kok") || pesan.includes("gimana")) && LAST_TOPIC) {
        if (LAST_TOPIC.includes("jantung gurita") && typeof getKB === 'function') return getKB()["jantung gurita"];
        if (LAST_TOPIC.includes("langit biru") && typeof getKB === 'function') return getKB()["langit biru"];
        if (LAST_TOPIC.includes("cinta")) {
            return "**Kenapa cinta ribet " + userName + "?**\n\nKarena cinta itu ngelibatin 2 kepala, 2 ego, 2 trauma masa lalu 😂\n\nTapi justru di situ seninya. Kalo gampang namanya beli cilok 🗿🔥";
        }
    }
    return null;
}

// Fungsi pembantu eksternal dari file pertama untuk menganalisis pertanyaan umum
function jawabPertanyaanUmum(pesan, userName) {
    pesan = pesan.toLowerCase();
    if (pesan.includes("gimana") || pesan.includes("cara") || pesan.includes("bagaimana")) {
        if (typeof getKB === 'function') {
            if (pesan.includes("kali") || pesan.includes("perkalian")) return getKB()["perkalian"];
            if (pesan.includes("bagi") || pesan.includes("pembagian")) return getKB()["pembagian"];
            if (pesan.includes("persen") || pesan.includes("%")) return getKB()["persen"];
        }
        return "**Caranya gini " + userName + ":**\n\n1. **Jelasin tujuannya** dulu\n2. **Pecah jadi step kecil** biar nggak pusing\n3. **Cari contoh** yang udah jadi\n4. **Praktek** langsung\n\nMau bikin apa " + userName + "? Biar saya detailkan 😊";
    }
    if (pesan.includes("apa itu") || pesan.includes("kenapa") || pesan.includes("mengapa")) {
        return "**Saya belum ada data spesifiknya " + userName + " 😅**\n\nCoba tanya lebih spesifik.\n\nContoh: `Kok bisa langit biru`, `apa itu javascript`\n\nAtau ketik `random` buat fakta wow 😂";
    }
    return null;
}


// --- LOGIKA PENYELAMAT SIMPAN CHAT OTOMATIS (TARUH DI SINI) ---
function saveChat() {
    const chatContainer = document.getElementById("chat-container");
    if (chatContainer && chatContainer.innerHTML.trim() !== "") {
        localStorage.setItem("zinix_chat", chatContainer.innerHTML);
    }
}

function loadChat() {
    const chatContainer = document.getElementById("chat-container");
    const chatLama = localStorage.getItem("zinix_chat");
    const namaLama = localStorage.getItem("user_name");

    if (chatLama && chatLama.trim() !== "") {
        chatContainer.innerHTML = chatLama;
        if (namaLama) {
            ZINIX_USER_NAME = namaLama; 
        }
        chatContainer.scrollTop = chatContainer.scrollHeight;
    } else {
        tampilkanSapaanAwal();
    }
}

function tampilkanSapaanAwal() {
    const chatContainer = document.getElementById("chat-container");
    if (chatContainer) {
        chatContainer.innerHTML = `<div class="message ai-message">Halo! Saya Zinix 🗿🔥\n\nNama kamu siapa? 😊</div>`;
        localStorage.setItem("zinix_chat", chatContainer.innerHTML); // Langsung kunci ke memori
    }
}
// --- END LOGIKA PENYELAMAT ---


    // --- WINDOW ONLOAD ---
window.onload = function () {
    loadChat(); // <--- MASUKKAN INI DI BARIS PERTAMA DI DALAM WINDOW.ONLOAD LU!
    const splash = document.getElementById("splash");
    const chatContainer = document.getElementById("chat-container");
    const visited = localStorage.getItem("zinix_visited");
    const savedChat = localStorage.getItem("zinix_chat");
    
    // Sinkronisasi tema yang tersimpan
    const currentTheme = localStorage.getItem('zinix_theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    if (!visited) {
        if(splash) splash.style.display = "flex";
        setTimeout(() => {
            if(splash) splash.classList.add("hide");
            const sapaan = `<div class="message ai-message">Halo! Saya Zinix 🗿🔥\n\nNama kamu siapa? 😊</div>`;
            chatContainer.innerHTML = sapaan;
            localStorage.setItem("zinix_visited", "true");
            saveChat();
        }, 3000);
    } else {
        if(splash) splash.style.display = "none";
        if (savedChat) {
            chatContainer.innerHTML = savedChat;
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }
        // OTOMATISASI WELCOME CARD JIKA USER SUDAH PERNAH MASUKIN NAMA SEBELUMNYA
        if (ZINIX_USER_NAME && !HAS_SHOWN_WELCOME) {
            showWelcomeCard(ZINIX_USER_NAME);
        }
    }
};

