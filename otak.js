 
    // --- VARIABEL GLOBAL (Pastikan ini ada agar tidak error) ---
let ZINIX_USER_NAME = localStorage.getItem("user_name") || "";
let HAS_SHOWN_WELCOME = false;
let chatMemory = [];
let LAST_TOPIC = "";
// --- LOGIKA SELF-LEARNING ZINIX ---
let IS_LEARNING_MODE = false;
let UNKNOWN_QUESTION = "";

// Mengambil memori tambahan dari localStorage agar permanen
function getLocalMemory() {
    let memory = localStorage.getItem("zinix_brain");
    return memory ? JSON.parse(memory) : {};
}

// Menyimpan memori baru ke localStorage
function saveToLocalMemory(key, value, verified = false) {
    let memory = getLocalMemory();
    memory[key.toLowerCase()] = {
        jawaban: value,
        terverifikasi: verified,
        waktu: new Date().toLocaleString()
    };
    localStorage.setItem("zinix_brain", JSON.stringify(memory));
}

// Fungsi ini kita bikin tenang/kosong aja biar nggak otomatis buka tab baru lagi
//function browsingOtomatis(keyword) {
    // Kita matikan window.open-nya biar nggak ganggu lu lagi wkwk
   // console.log("Zinix mendeteksi kata baru: " + keyword + " (Menunggu jawaban manual dari user)");
//}

// --- 1. GANTI FUNGSI BROWSING OTOMATIS (Zinix Cari Mandiri di Latar Belakang) ---
function browsingOtomatis(keyword, callback) {
    // Menggunakan proxy gratis agar fetch internet tidak diblokir oleh browser (CORS)
    let urlPencarian = `https://api.allorigins.win/get?url=${encodeURIComponent('https://html.duckduckgo.com/html/?q=' + keyword)}`;
    
    fetch(urlPencarian)
        .then(response => {
            if (response.ok) return response.json();
            throw new Error('Network response was not ok.');
        })
        .then(data => {
            // Proses membaca isi HTML hasil pencarian internet secara mandiri
            let htmlText = data.contents;
            let parser = new DOMParser();
            let doc = parser.parseFromString(htmlText, 'text/html');
            
            // Ambil cuplikan teks deskripsi pertama yang ditemukan di internet
            let snippetElement = doc.querySelector('.result__snippet');
            
            if (snippetElement) {
                let hasilInternet = snippetElement.textContent.trim();
                callback(hasilInternet); // Kirim jawaban ke sistem otak
            } else {
                callback(null);
            }
        })
        .catch(err => {
            console.log("Zinix gagal tersambung ke mesin pencari: ", err);
            callback(null);
        });
}

// --- 2. GANTI FUNGSI PROSESZINIX (Anti-Mental ke Google & Langsung Jawab Mandiri) ---
function prosesZinix(pesanUser) {
    let kueri = pesanUser.toLowerCase().trim();
    let databaseBawaan = getKB(); 
    let databaseLokal = getLocalMemory(); 

    // 1. CEK DATABASE BAWAAN
    if (databaseBawaan[kueri]) {
        return databaseBawaan[kueri];
    }

    // 2. CEK DATABASE LOKAL (Hasil Zinix Browsing Sebelumnya)
    if (databaseLokal[kueri]) {
        let infoData = databaseLokal[kueri];
        return `${infoData.jawaban}\n\n_*Status Otak: ✅ Auto-Browsed Internets_`;
    }

    // 3. JIKA TIDAK ADA, ZINIX AKAN NYARI SENDIRI SEKARANG
    if (navigator.onLine) {
        // Tampilkan efek berpikir di layar chat sementara Zinix lagi nyari di internet
        setTimeout(() => {
            browsingOtomatis(pesanUser, (jawabanInternet) => {
                if (jawabanInternet) {
                    // Zinix nemu kodenya di internet! Simpan permanen ke otak pintar browser
                    saveToLocalMemory(pesanUser, jawabanInternet, true);
                    tampilkanChatLayar(`**[Zinix Mencari Di Internet... 🌐]**\n\nGua baru aja menjelajahi internet dan nemu ini soal **"${pesanUser}"**:\n\n${jawabanInternet}`, "ai-message");
                } else {
                    tampilkanChatLayar(`Aduh, gua udah coba browsing di internet soal **"${pesanUser}"**, tapi nggak nemu hasil yang cocok, Cok. 🥺`, "ai-message");
                }
            });
        }, 500);

        return "Bentar, kata itu asing banget. Biar gua searching mandiri dulu di internet... 🧠🌐";
    } else {
        // Jika offline, otomatis masuk mode belajar manual seperti biasa
        IS_LEARNING_MODE = true;
        UNKNOWN_QUESTION = pesanUser;
        return `Gua nggak tahu apa itu **"${pesanUser}"**, dan kita lagi OFFLINE jadi gua nggak bisa browsing sendiri. Maksud lu apa? Jelasin dong biar gua simpan! ⚠️`;
    }
}




function getKB() {
     var userName = ZINIX_USER_NAME || "bro";
     
        var faktaWow = [

        "Otak lu pake listrik 20 watt doang, sama kayak lampu tidur " + userName + " 🔥\n\nKarena: Meskipun otak kita super cerdas, energi listrik yang dihasilkan oleh miliaran sel saraf di otak cuma sekitar 12-20 watt. Pas banget cuma buat nyalain lampu bohlam kecil.",
    
        "Jantung gurita ada 3 biji, darahnya biru " + userName + " 🗿\n\nKarena: Dua jantung bertugas memompa darah ke insang, dan satu lagi ke seluruh tubuh. Darahnya biru karena mengandung protein berbasis tembaga bernama hemocyanin, bukan zat besi seperti manusia.",
    
        "Pisang itu berry, stroberi bukan berry " + userName + " 😂\n\nKarena: Secara botani, buah berry didefinisikan sebagai buah yang dihasilkan dari satu ovarium bunga dengan lapisan dalam berdaging dan berbiji banyak (seperti pisang). Sedangkan stroberi berasal dari bunga dengan banyak ovarium.",
    
        "Kita gabisa bersin sambil melek " + userName + " 🗿\n\nKarena: Bersin adalah refleks otomatis tubuh. Saat bersin, otak mengirimkan sinyal yang otomatis menutup kelopak mata sebagai mekanisme perlindungan agar kotoran yang keluar tidak masuk ke mata.",
    
        "Sehari di Venus lebih lama dari setahun di Venus " + userName + " 🔥\n\nKarena: Venus berputar pada porosnya sendiri (rotasi) sangat lambat yaitu butuh 243 hari Bumi. Tapi, Venus mengelilingi Matahari (revolusi) cuma butuh waktu 225 hari Bumi.",
    
        "Semut gapunya paru-paru, mereka napas pake lubang kecil di badan " + userName + " 🐜\n\nKarena: Semut bernapas menggunakan trakea yang terhubung dengan lubang-lubang kecil di sisi tubuh mereka bernama spirakel, sehingga oksigen bisa langsung masuk ke jaringan tubuh tanpa lewat paru-paru.",
    
        "Kecoa bisa hidup seminggu tanpa kepala " + userName + " 💀\n\nKarena: Kecoa tidak bernapas lewat kepala melainkan lewat lubang di tubuhnya, dan mereka punya sistem saraf terbuka. Mereka baru mati setelah seminggu karena kelaparan dan kehausan gak bisa minum.",
    
        "Madu murni itu ga bakalan pernah basi sampe kapanpun " + userName + " 🍯\n\nKarena: Madu punya kadar air yang sangat rendah dan tingkat keasaman (pH) yang tinggi. Kondisi ini bikin bakteri atau jamur gak akan bisa hidup atau berkembang biak di dalamnya.",
    
        "Awan kumulus yang keliatan ringan itu beratnya bisa ratusan ton " + userName + " ☁️\n\nKarena: Awan terbentuk dari miliaran tetesan air kecil yang tersebar di area yang sangat luas. Satu awan kumulus rata-rata bisa memiliki berat sekitar 500.000 kilogram atau 500 ton.",
    
        "Uid atau sidik jari kucing itu ada di idungnya, bukan di jempolnya " + userName + " 🐱\n\nKarena: Permukaan hidung kucing memiliki pola garis-garis unik yang khas dan berbeda untuk setiap kucing, mirip seperti fungsi sidik jari pada manusia.",
    
        "Suara bebek itu ga bergema dan gapada yang tau kenapa " + userName + " 🦆\n\nKarena: Mitos ini sempat ramai, namun setelah diteliti secara akustik, suara bebek sebenarnya tetap bergema. Hanya saja gema suaranya sangat lirih sehingga sering kali tertutup oleh suara asli bebek itu sendiri.",
        
        "Total berat semua semut di bumi mirip ama total berat semua manusia " + userName + " 🌎\n\nKarena: Meskipun satu semut itu super ringan, jumlah semut di bumi diperkirakan mencapai kisaran kuadriliun (angka dengan 15 nol), sehingga jika ditotal berat massanya setara dengan populasi manusia.",
    
        "Air sisa rebusan mi instan itu sebenernya mengandung vitamin " + userName + " 🍜\n\nKarena: Tepung terigu pembuat mi instan biasanya sudah diperkaya (difikasi) dengan zat besi, asam folat, dan berbagai vitamin B. Saat direbus, sebagian nutrisi tersebut larut ke dalam air rebusannya",
    
        "Warna asli wortel zaman dulu itu ungu, bukan oranye " + userName + " 🥕\n\nKarena: Wortel alami awalnya berwarna ungu atau kuning. Wortel berubah jadi oranye setelah petani di Belanda pada abad ke-17 melakukan persilangan tanaman untuk menghormati penguasa mereka, William of Orange.",
    
        "Air di bumi ini umurnya lebih tua daripada Matahari kita " + userName + " 💧\n\nKarena: Sebagian besar air yang ada di Bumi saat ini berasal dari es antarbintang yang sudah eksis di ruang angkasa jauh sebelum Matahari kita terbentuk di tata surya.",
        
            "Tomat dan mentimun itu sebenernya buah, bukan sayur " + userName + " 🍅\n\nKarena: Secara ilmu botani, segala sesuatu yang tumbuh dari bunga dan memiliki biji di dalamnya dikategorikan sebagai buah. Jadi, tomat, mentimun, cabai, dan terong itu aslinya buah-buahan.",

    "Lampu lalu lintas warna hijau dulunya adalah warna putih " + userName + " 🚦\n\nKarena: Pada sistem kereta api zaman dulu, warna hijau awalnya dipakai untuk tanda hati-hati dan putih untuk jalan. Tapi karena lensa warna putih sering lepas atau pecah dan malah bikin kecelakaan, akhirnya warna hijau digeser menjadi tanda aman/jalan.",

    "Sidik jari koala hampir mirip banget sama sidik jari manusia " + userName + " 🐨\n\nKarena: Garis-garis unik di jari koala sangat identik dengan manusia, sampai-sampai ahli forensik kepolisian pun bisa terkecoh kalau memeriksa tempat kejadian perkara (TKP) di habitat mereka.",

    "Panda palsu alias gak bener-bener tidur pas musim dingin " + userName + " 🐼\n\nKarena: Berbeda dengan beruang lain yang melakukan hibernasi total saat musim dingin, panda tidak bisa melakukannya karena makanan utama mereka (bambu) tidak mengandung cukup lemak untuk disimpan sebagai cadangan energi.",

    "Flamingo itu warna aslinya abu-abu, bukan pink " + userName + " 🦩\n\nKarena: Flamingo terlahir dengan bulu berwarna abu-abu kusam. Warna pink cerah yang mereka miliki didapatkan secara bertahap dari zat karotenoid yang ada pada makanan utama mereka, yaitu udang air asin dan alga biru-hijau.",

    "Emas murni itu lembek banget sampai bisa dibentuk pake tangan kosong " + userName + " 🪙\n\nKarena: Emas 24 karat memiliki struktur atom yang sangat fleksibel dan lunak. Makanya, perhiasan emas yang kita pakai sehari-hari harus dicampur dengan logam lain (seperti tembaga atau perak) supaya teksturnya keras.",

    "Satu hari di planet Jupiter cuma berlangsung selama 10 jam " + userName + " 🪐\n\nKarena: Meskipun Jupiter adalah planet paling besar di tata surya kita, kecepatan rotasi atau perputaran pada porosnya sendiri adalah yang paling ngebut dibanding planet lainnya.",

    "Hujan di planet Uranus dan Neptunus itu isinya berlian " + userName + " 💎\n\nKarena: Tekanan atmosfer yang sangat tinggi dan suhu ekstrem di dalam planet tersebut mampu memecah gas metana, lalu mengubah kandungan karbon di dalamnya menjadi kristal berlian yang keras dan jatuh seperti hujan.",

    "Kuda nil sebenernya gak bisa berenang di dalam air " + userName + " 🦛\n\nKarena: Badan mereka terlalu padat dan berat untuk bisa mengapung atau berenang. Saat di air, mereka sebenarnya cuma berjalan, berlari, atau melompat-lompat di dasar sungai menggunakan kekuatan kaki mereka.",

    "Garam dapur itu gabungan dari logam peledak dan gas beracun " + userName + " 🧂\n\nKarena: Secara kimia, garam dapur (NaCl) terbentuk dari Natrium (logam yang meledak jika kena air) dan Klorin (gas beracun yang mematikan). Namun saat menyatu, sifat berbahaya keduanya hilang dan malah jadi mineral penting buat tubuh.",

    "Suara petir itu sebenernya suara udara yang meledak " + userName + " ⚡\n\nKarena: Kilatan petir memanaskan udara di sekitarnya hingga suhu 30.000 derajat Celcius dalam sekejap. Pemanasan super cepat ini membuat udara memuai secara mendadak dan menciptakan gelombang kejut berupa suara menggelegar.",

    "Burung hantu gak bisa muter bola matanya sama sekali " + userName + " 🦉\n\nKarena: Mata burung hantu tidak berbentuk bulat seperti mata manusia, melainkan berbentuk tabung silinder yang tertanam kuat di tengkoraknya. Sebagai gantinya, mereka dianugerahi kemampuan memutar leher hingga 270 derajat.",

    "Air mata punya rasa yang berbeda tergantung emosi kita " + userName + " 💧\n\nKarena: Saat kita menangis karena sedih, air mata akan mengandung lebih banyak hormon berbasis protein. Sedangkan saat menangis karena marah atau bahagia, kelenjar air mata melepaskan lebih banyak kadar garam sehingga rasanya lebih asin.",

    "Menara Eiffel bisa tambah tinggi kalau musim panas " + userName + " 🗼\n\nKarena: Menara Eiffel terbuat dari besi pudel. Ketika suhu udara meningkat tajam di musim panas, struktur besi tersebut mengalami pemuaian termal yang bisa membuat tinggi menara bertambah hingga 15 centimeter.",

    "Ikan mas koki bakal berubah warna jadi putih kalau ditaruh di tempat gelap " + userName + " 🐟\n\nKarena: Ikan mas koki membutuhkan cahaya matahari atau sinar UV untuk memproduksi pigmen warna pada kulit mereka. Jika kekurangan cahaya dalam waktu lama, sel pigmen mereka akan memudar dan berubah menjadi putih pucat."

        ];
        var randomFakta = faktaWow[Math.floor(Math.random() * faktaWow.length)];

        return {
            "tanya lain": "**Nih " + userName + ":**\n\n" + randomFakta + "\n\nMau bahas apa lagi? Bebas 😊",
            "ganti topik": "**Oke ganti " + userName + "!**\n\n" + randomFakta + "\n\nTanya apa aja, gas 🔥",
            "random": randomFakta,
            "perkalian": "**Cara Perkalian Susun " + userName + ":**\n\nContoh: 23 x 12\n```\n 23\n 12 x\n --\n 46\n 23\n ---\n 276\n```\nIntinya: kalikan satu-satu terus jumlahin. Mau latihan soal? 😎",
            "pembagian": "**Porogapit " + userName + ":**\n\nContoh: 144 : 12 = 12\n```\n 12\n12/144\n 12\n --\n 24\n --\n 0\n```\nKuncinya nebak angka yang pas dikali 🚀",
            "persen": "**Ngitung Persen " + userName + ":**\n\n**Rumus:** (Bagian / Total) x 100\n\n**Contoh Diskon:**\nBaju 200rb diskon 30%\n200.000 x 30/100 = 60.000\nBayar: 140.000\n\nGampang kan? 🗿",
            "ibukota": "**Ibukota Negara:**\n1. Indonesia: **Jakarta**\n2. Jepang: **Tokyo**\n3. AS: **Washington, D.C.**\n4. Inggris: **London**\n5. Prancis: **Paris**\n\nNegara mana lagi " + userName + "?",
            "jepang": "**Ibukota Jepang: Tokyo**\n\nKota terpadat + tercanggih. Surganya anime & teknologi " + userName + " 🗿",
            "gunung": "**Gunung Tertinggi: Everest** 8.848m\n\n**Indonesia:** Puncak Jaya 4.884m, ada saljunya " + userName + " 🔥",
            "bumi": "**Fakta Bumi " + userName + ":**\n\n1. **Bentuk:** Bulat pepat\n2. **Umur:** 4.5 miliar tahun\n3. **Kecepatan muter:** 1.670 km/jam tapi kita nggak kerasa 🗿",
            "planet": "**Info Planet " + userName + ":**\n1. **Terdekat Matahari:** Merkurius\n2. **Terbesar:** Jupiter\n3. **Cincin:** Saturnus\n4. **Paling panas:** Venus 471°C",
            "cahaya": "**Kecepatan Cahaya: 300.000 km/detik**\n\nDari Matahari ke Bumi cuma 8 menit " + userName + ".",
            "langit biru": "**Kenapa Langit Biru " + userName + "?**\n\nCahaya matahari ketabrak molekul udara. Warna biru gelombang pendek, jadi paling banyak nyebar ke mata kita.\n\nSore jadi jingga karena cahayanya lewat atmosfer lebih tebel 🗿",
            "jantung gurita": "**Kenapa Gurita 3 Jantung " + userName + "?**\n\n1. **2 jantung** buat mompa darah ke insang doang\n2. **1 jantung** buat mompa ke seluruh badan\n\nDarahnya biru karena pake tembaga, bukan besi kayak kita. Ribet emang hidupnya 😂🗿",
            "ai": "**Artificial Intelligence:**\n\nTeknologi biar mesin bisa belajar dari data & ngambil keputusan sendiri.\n\nDipake di filter TikTok, YouTube, sama saya ini " + userName + " 🚀",
            "html": "**HTML:**\n\n*HyperText Markup Language*. Kerangka dasar website " + userName + ".",
            "javascript": "**JavaScript:**\n\nBahasa program biar web bisa interaktif. Chat ini 100% jalan karena JS " + userName + " 😂",
            "lampu": "**Penemu Lampu: Thomas Alva Edison** 1879\n\nGagal 1000x tapi gas terus. Mental baja " + userName + " 🔥",
            "presiden": "**Presiden Indonesia: Prabowo Subianto**\n\n*Data 2026 ya " + userName + "* 😂",
            "cinta": "**Cinta Itu Apa, " + userName + "?**\n\nVersi Zinix: **Komitmen + Aksi + Sabar**\n\n1. **Komitmen:** Milih orang yang sama tiap hari, walau lagi nggak lucu 😂\n2. **Aksi:** Dibuktiin pake perbuatan, bukan gombal doang\n3. **Sabar:** Nerima kurangnya, bukan cari yang sempurna\n\nKalo cuma perasaan doang tanpa 3 itu, namanya naksir " + userName + " 🗿🔥\n\nLagi bucin ya?",
            "hidup": "**Hidup Itu Apa " + userName + "?**\n\nKata Zinix: **Kayak game, levelnya makin susah tapi skill lu juga naik**. Bug itu fitur, error itu guru 😂🗿\n\nJalanin aja, jangan AFK 🔥",
            "bahagia": "**Gimana Biar Bahagia " + userName + "?**\n\n**Rumus Zinix:**\n1. **Bersyukur:** Bandingin ke bawah, bukan ke atas mulu\n2. **Bergerak:** Badan sehat, pikiran ikut sehat\n3. **Berbagi:** Bikin orang lain senyum, lu auto senyum\n\nBahagia nggak nunggu kaya " + userName + ". Mulai dari hal kecil 💪",
            "motivasi": "**Buat " + userName + ":**\n\n> *'Mulai aja dulu. Sempurna itu jebakan. Yang penting jalan terus.'*\n\nLu udah ngoding sampe V3.3, berarti mental lu kuat 🔥",
            "sukses": "**3 Rumus Sukses " + userName + ":**\n\n1. **Mulai:** 1% aksi > 99% ide\n2. **Konsisten:** 30 menit/hari ngalahin 10 jam/bulan\n3. **Error = Data:** Debug hidup kayak debug kode 🗿",
            "galau": "**Protokol Anti Galau " + userName + ":**\n\n1. **Tulis:** Keluarin unek-unek ke kertas\n2. **Gerak:** Push up/jalan 10 menit\n3. **1 Win:** Beresin tugas kecil dulu\n\nLu nggak sendiri 💪",
            "pembuat": "**Developer Saya: Jainul**\n\nUmur 14 tahun. Dia yang ngoding saya dari 0 " + userName + " 🗿🔥",
            "siapa pembuatmu": "**Saya dibuat Jainul**\n\nAnak 14 tahun, founder Z-innovationix " + userName + " 🚀",
            "siapa kamu": "**Nama:** Z-innovationix\n**Panggilan:** Zinix\n**Versi:** V3.4 Pro\n\nDatabase V3.3 utuh + bisa browsing " + userName + " 🚀",
            "nama kamu": "Nama gua Zinix Cok 🗿 V3.7.1",
            "siapa kamu": "Gua Zinix 🗿 AI buatan lu",
            "apa itu ai": "AI = Artificial Intelligence / Kecerdasan Buatan Cok 🗿\n\nProgram komputer yg bisa mikir kyk manusia. Contohnya gua",
            "lagi bucin": "Lagi bucin ya? 😂 Cerita dong",
            "ya": "Wah iya kah 😂 Ceritain dong.",
            "sip": "Sip Cok 🔥",
            "ok": "Oke gass 🔥",
            "halo": "Halo juga Cok 🔥",
            "hai": "Hai Cok 🗿",
            "nggak papa": "**Owalah**. Kirain ada apa-apa 😂.\n\nAda yang mau kita bahas lagi? Sebutkan kalo ada Cok 😂",
            "nggak ada": "**Nggak papa** Cok!.\n\nKalo ada chat Zinix, Zinix siap membantu sebisanya 😂",
            "opo": "**Bahasa Indonesia aja** Cok\n\n**Zinix nggak ngerti** kalo **Bahasa daerahmu**" ,
            "opok o": "**Bahasa Indonesia aja Cok**\n\n**Zinix nggak ngerti** Kalo **Bahasa daerahmu**" ,
            "aparah": "**Bahasa Indonesia aja** Cok\n\n**Zinix nggak ngerti** Kalo **Bahasa daerahmu**" ,
            "what": "**Bahasa Indonesia aja** Cok.\n\n**Zinix nggak ngerti** Kalo **Bahasa daerahmu**",
            "ada": "**Sebutkan aja**, Zinix siap bantu sebisanya 😅",
            "santai": "Oke siap, Zinix masuk mode santai",
            "nix": "ada yang bisa Zinix bantu " + userName + " ?",
            "siapa jainul": "**Jainul adalah developer saya** " + userName + "\n\nKamu kenal Jainul " + userName + " ?",
            "Kenal": "Wah, iya! Gimana tingkah Jainul " + userName + " Apakah Jainul aneh/murung terus? 😂",
            "Begitulah": "Ada lanjutanya atau hanya gini aja?",
            "ngga usa": "Oke siap 😉.\n\nAda yang di bantu lagi? 😌", 
            "tingkah jainuk aneh": "Lah, kan 😂. Jainul tuh dari duluh suka gitu, dia aja nggak punya pacar meskipun di WA-nya banyak notif cewek yang akrab 😂.",
            "masa sih": "Ya, kan aku AInya 😎",
            "emangnya Jainul belum punya pacar": "Belum! Coba lu bujuk dia kalau dia mau 😌",
            "ngga": "Nggak papa sih " + userName + " 😂" ,
            "tambah": "Kalo tambah-tambahan itu intinya digabungin " + userName + ". Contoh: 5 + 7 = 12. Gampang lah ya! 🗿",
        "kurang": "Kurang-kurangan itu sisa. Punya permen 10 dimakan 3, sisa 7. Jangan kurang kasih sayang aja 😂",
        "kali": "**Rumus Perkalian:**\nBilangan yang sama ditambahin berulang kali.\nContoh: 3 x 4 = 4 + 4 + 4 = 12.",
        "bagi": "**Rumus Pembagian:**\nKebalikan dari kali. 12 : 3 = 4 karena 4 x 3 = 12 " + userName + " 🚀",
        
        // --- Rumus Bangun Datar ---
        "luas persegi": "**Rumus Luas Persegi:**\nSisi x Sisi (s²)\nContoh: Sisi 5cm, Luasnya 25cm² " + userName + " 🗿",
        "keliling persegi": "**Rumus Keliling Persegi:**\n4 x Sisi. Kalo sisinya 5, kelilingnya 20.",
        "luas segitiga": "**Rumus Luas Segitiga:**\n1/2 x alas x tinggi. Jangan lupa setengahnya ya! 🔥",
        "luas lingkaran": "**Rumus Luas Lingkaran:**\nπ x r² (Pi kali jari-jari kuadrat). Pi itu 22/7 atau 3,14.",
        "keliling lingkaran": "**Rumus Keliling Lingkaran:**\n2 x π x r atau π x d (diameter).",

        // --- Bangun Ruang ---
        "volume kubus": "**Volume Kubus:**\nSisi x Sisi x Sisi (s³). Satuannya jangan lupa kubik (³).",
        "volume balok": "**Volume Balok:**\nPanjang x Lebar x Tinggi (p x l x t) " + userName + " 🚀",
        "volume tabung": "**Volume Tabung:**\nLuas alas x tinggi = π x r² x t.",

        // --- Tips & Trik ---
        "akar kuadrat": "**Akar Kuadrat (√):**\nCari angka yang kalo dikali angka itu sendiri hasilnya pas.\nContoh: √25 = 5 (karena 5x5=25).",
        "pecahan": "**Pecahan itu pembagian " + userName + ":**\nAtas namanya Pembilang, bawah namanya Penyebut. Jangan kebalik! 🗿",
        "desimal": "Bilangan yang pake koma-koma. Contoh: 0,5 itu sama aja kayak 1/2.",
        "rumus phytagoras": "**Phytagoras (Segitiga Siku-siku):**\na² + b² = c². \nSisi miring (c) itu selalu yang paling panjang " + userName + " 🔥",

        // --- Obrolan MTK Santai ---
        "mtk susah": "Kata siapa? MTK itu seni menghitung " + userName + ". Kalo pusing, mending kita ngopi dulu ☕😂",
        "logaritma": "Waduh, ini level sepuh! Singkatnya: Logaritma itu nyari pangkat. 2 log 8 = 3, karena 2 pangkat 3 hasilnya 8.",
        "aljabar": "Matematika yang pake huruf (x, y, z). Biasanya buat nyari nilai yang belum diketahui. Kayak nyari kepastian dari dia, eaaa! 😂🗿",
        "pi": "Pi (π) itu konstanta lingkaran. Nilainya 3,14159... tapi biasanya dibuletin jadi 3,14 aja biar gak tipes hitungnya 😂",
    // ==========================================
    // BERITA & SEJARAH MASA LALU
    // ==========================================
    "dinosaurus": "Asteroid selebar 10 km menghantam Bumi 66 juta tahun lalu, memicu musim dingin global yang memunahkan dinosaurus.",
    "borobudur": "Candi Borobudur dibangun pada abad ke-9 oleh Kerajaan Syailendra, menggunakan lebih dari 2 juta balok batu andesit.",
    "proklamasi": "Indonesia menyatakan kemerdekaannya pada 17 Agustus 1945 di Jalan Pegangsaan Timur No. 56, Jakarta.",
    "majapahit": "Kerajaan Majapahit mencapai puncak kejayaannya di bawah Raja Hayam Wuruk dan Patih Gajah Mada dengan Sumpah Palapa.",
    "apollo11": "Neil Armstrong dan Buzz Aldrin menjadi manusia pertama yang mendarat di Bulan pada 20 Juli 1969 dalam misi Apollo 11.",
    "internet awal": "Jaringan internet pertama di dunia bernama ARPANET, berhasil mengirimkan pesan pertama kata 'LO' pada tahun 1969.",
    "tembok berlin": "Runtuhnya Tembok Berlin pada tahun 1989 menandai berakhirnya Perang Dingin dan penyatuan kembali Jerman.",
    "t rex": "Tyrannosaurus Rex memiliki gigitan terkuat di antara hewan darat purba, mencapai tekanan hingga 6 ton.",
    "piramida": "Piramida Agung Giza di Mesir dibangun sebagai makam Firaun Khufu dan sempat menjadi bangunan tertinggi di dunia selama 3.800 tahun.",
    "batavia": "Jakarta dulunya bernama Batavia saat menjadi pusat pemerintahan Perusahaan Hindia Timur Belanda (VOC).",

    // ==========================================
    // BERITA & TREN MASA KINI
    // ==========================================
    "ai generatif": "Teknologi AI generatif kini mampu menciptakan video, musik, dan kode pemrograman berkualitas tinggi dalam hitungan detik.",
    "pemanasan global": "Suhu rata-rata Bumi terus memecahkan rekor tertinggi, memicu pencairan es kutub dan cuaca ekstrem di berbagai negara.",
    "mobil listrik": "Produsen otomotif global berbondong-bondong menghentikan produksi mesin bensin dan beralih penuh ke baterai lithium-ion.",
    "wisata angkasa": "Perusahaan swasta mulai membuka penerbangan komersial ke batas luar angkasa bagi warga sipil yang mampu membayar tiketnya.",
    "kripto blockchain": "Teknologi blockchain semakin diadopsi untuk sistem keamanan data, identitas digital, dan transaksi keuangan global.",
    "kerja remote": "Sistem kerja jarak jauh (work from anywhere) menjadi standar baru bagi perusahaan teknologi dan kreatif di seluruh dunia.",
    "starlink": "Satelit orbit rendah menyediakan internet cepat di area pelosok bumi yang sebelumnya tidak terjangkau kabel serat optik.",
    "gen z": "Generasi Z mendominasi tren pasar digital dengan mengutamakan isu kesehatan mental, inklusivitas, dan keberlanjutan lingkungan.",
    "deepfake": "Teknologi manipulasi wajah (deepfake) berbasis AI semakin canggih, memicu tantangan baru dalam memerangi hoaks video.",
    "maritim id": "Indonesia terus memperkuat infrastruktur tol laut untuk memangkas biaya logistik antar-pulau di seluruh nusantara.",

    // ==========================================
    // PREDIKSI & BERITA MASA DEPAN
    // ==========================================
    "mars 2050": "Ilmuwan memprediksi koloni manusia pertama di planet Mars sudah berhasil membangun kubah ekosistem mandiri pada tahun 2050.",
    "komputer kuantum": "Komputer kuantum masa depan akan mampu memecahkan enkripsi terkuat saat ini hanya dalam hitungan menit.",
    "daging lab": "Peternakan konvensional diprediksi berkurang drastis karena daging hasil kultivasi laboratorium menjadi lebih murah dan ramah lingkungan.",
    "mobil terbang": "Regulasi lalu lintas udara kota besar mulai diterapkan untuk mengatur jalur taksi terbang otonom (tanpa pilot).",
    "indonesia emas": "Pada tahun 2045, Indonesia diproyeksikan masuk dalam 5 besar kekuatan ekonomi dunia berkat bonus demografi.",
    "android sosial": "Robot humanoid dengan kecerdasan buatan diprediksi akan mulai bekerja sebagai perawat lansia dan pelayan toko secara massal.",
    "baterai solid": "Teknologi baterai solid-state masa depan membuat pengisian daya HP dan mobil listrik hanya memakan waktu 2 menit untuk bertahan berminggu-minggu.",
    "peta genom": "Dunia medis masa depan mampu mengedit gen manusia sebelum lahir untuk menghilangkan potensi penyakit bawaan lahir.",
    "kiamat sampah": "Jika tidak ditangani, volume sampah plastik di laut diprediksi akan melebihi jumlah total ikan pada beberapa dekade mendatang.",
    "energi fusi": "Reaktor fusi nuklir (matahari buatan) diprediksi mulai menyuplai listrik bersih tanpa limbah radioaktif untuk kota-kota besar.",
        // ==========================================
    // SEJARAH & PERADABAN DUNIA (MASA LALU)
    // ==========================================
    "pompeii": "Kota kuno Pompeii di Romawi hancur total dan terkubur awan panas serta abu vulkanik akibat letusan Gunung Vesuvius pada tahun 79 Masehi.",
    "black death": "Wabah pes atau Black Death pada abad ke-14 memusnahkan hampir sepertiga hingga setengah populasi seluruh benua Eropa.",
    "titanic": "Kapal pesiar mewah RMS Titanic tenggelam di Samudra Atlantik Utara pada tahun 1912 setelah menabrak gunung es dalam pelayaran perdananya.",
    "renaissance": "Abad Renaisans (abad ke-14 hingga ke-17) menjadi era kebangkitan ilmu pengetahuan, budaya, dan seni di Eropa setelah Zaman Kegelapan.",
    "alexander agung": "Alexander Agung dari Makedonia membangun salah satu kekaisaran terbesar dalam sejarah kuno, membentang dari Yunani hingga India sebelum usia 30 tahun.",
    "penisilin": "Alexander Fleming menemukan penisilin pada tahun 1928, menjadikannya antibiotik pertama di dunia yang menyelamatkan jutaan nyawa dari infeksi bakteri.",
    "viking": "Bangsa Viking adalah penjelajah, pedagang, dan prajurit tangguh asal Skandinavia yang berhasil mencapai Amerika Utara jauh sebelum Christopher Columbus.",

    // ==========================================
    // FENOMENA ALAM & SAINS GLOBAL (MASA KINI)
    // ==========================================
    "palung mariana": "Palung Mariana di Samudra Pasifik adalah titik terdalam di Bumi, mencapai kedalaman hampir 11 kilometer di bawah permukaan laut.",
    "aurora": "Fenomena cahaya aurora borealis dan aurora australis terjadi akibat tabrakan antara partikel bermuatan dari matahari dengan medan magnet atmosfer Bumi.",
    "teleskop webb": "Teleskop Luar Angkasa James Webb milik NASA mengirimkan foto-foto galaksi purba paling tajam dan terjauh yang pernah dilihat peradaban manusia.",
    "migrasi kupu kupu": "Kupu-kupu Monarch melakukan migrasi massal sejauh ribuan kilometer dari Kanada menuju Meksiko setiap tahun dengan akurasi navigasi yang luar biasa.",
    "patahan san andreas": "Patahan San Andreas di California merupakan salah satu batas lempeng tektonik paling aktif di dunia yang berpotensi memicu gempa bumi besar.",
    "terumbu karang": "Great Barrier Reef di Australia, struktur hidup terbesar di dunia yang bisa dilihat dari luar angkasa, kini terancam oleh fenomena pemutihan karang akibat suhu laut naik.",

    // ==========================================
    // TEKNOLOGI & DINAMIKA DUNIA (MASA KINI)
    // ==========================================
    "metaverse": "Konsep dunia virtual tiga dimensi (3D) terus dikembangkan agar manusia bisa bekerja, bermain, dan bersosialisasi menggunakan kacamata VR secara real-time.",
    "neuralink": "Uji coba cip komputer implan pada otak manusia mulai menunjukkan hasil positif untuk membantu penderita kelumpuhan mengoperasikan perangkat digital lewat pikiran.",
    "crypto mining": "Aktivitas penambangan mata uang kripto global beralih ke sumber energi hijau karena kritik keras terhadap konsumsi listriknya yang luar biasa besar.",
    "pencetakan 3d": "Teknologi cetak 3D kini tidak hanya membuat plastik, tapi sudah bisa mencetak rumah beton, komponen roket, hingga jaringan organ tubuh buatan.",
    "megacity": "Tren urbanisasi global melahirkan kawasan megacity, yaitu kota dengan populasi di atas 10 juta jiwa seperti Tokyo, Jakarta, dan Shanghai.",

    // ==========================================
    // PREDIKSI & VISI FUTURISTIK (MASA DEPAN)
    // ==========================================
    "lift luar angkasa": "Konsep lift luar angkasa menggunakan kabel karbon nanotube raksasa diprediksi bisa memangkas biaya transportasi logistik ke orbit Bumi hingga 90%.",
    "kepunahan bahasa": "Ahli bahasa memprediksi lebih dari separuh dari 7.000 bahasa di dunia saat ini akan punah pada akhir abad ini akibat globalisasi digital.",
    "wisata palung": "Di masa depan, kapal selam canggih komersial diprediksi akan membuka rute wisata ekstrem menuju dasar palung terdalam laut bagi publik.",
    "asisten hologram": "Asisten rumah tangga berbasis kecerdasan buatan diprediksi tidak lagi berbentuk speaker pintar, melainkan proyeksi hologram 3D yang interaktif.",
    "zaman es baru": "Beberapa siklus astronomi memprediksi Bumi akan memasuki fase pendinginan global kecil (Little Ice Age) dalam beberapa ratus tahun ke depan.",
    "kolonisasi asteroid": "Perusahaan tambang masa depan menargetkan asteroid di dekat Bumi untuk ditambang kandungan emas, platinum, dan besi langkanya.",
    "kacamata ar total": "Smartphone diprediksi akan mulai ditinggalkan dan digantikan sepenuhnya oleh kacamata AR (Augmented Reality) yang menampilkan layar langsung di depan mata pengguna.",
        // ==========================================
    // SEJARAH NUSANTARA & DUNIA (MASA LALU)
    // ==========================================
    "krakatau 1883": "Letusan Gunung Krakatau pada tahun 1883 menciptakan suara paling keras yang pernah tercatat dalam sejarah, terdengar hingga jarak 4.800 kilometer.",
    "sriwijaya": "Kerajaan Sriwijaya pada abad ke-7 menjadi pusat perdagangan maritim sekaligus pusat pembelajaran agama Buddha terbesar di Asia Tenggara.",
    "perpustakaan alexandria": "Perpustakaan Besar Alexandria di Mesir kuno yang menyimpan ribuan gulungan ilmu pengetahuan dunia hancur terbakar, menjadi salah satu kerugian terbesar peradaban manusia.",
    "penjelajahan cheng ho": "Laksamana Cheng Ho dari China memimpin armada laut raksasa pada abad ke-15, melakukan ekspedisi damai ke berbagai belahan dunia termasuk berkunjung ke Nusantara.",
    "penemuan roda": "Roda pertama kali ditemukan oleh peradaban Mesopotamia sekitar tahun 3.500 SM, awalnya bukan untuk transportasi melainkan untuk roda pembuat tembikar.",
    "zaman karbon": "Sekitar 300 juta tahun lalu, Bumi dipenuhi hutan raksasa yang tidak bisa membusuk karena belum ada bakteri pengurai kayu. Sisa pohon inilah yang menjadi batu bara saat ini.",

    // ==========================================
    // SAINS, ALAM, & KEDOKTERAN (MASA KINI)
    // ==========================================
    " Tardigrade": "Tardigrade atau beruang air adalah makhluk mikroskopis paling tangguh di Bumi, mampu bertahan hidup di radiasi ekstrem, suhu membeku, hingga ruang hampa udara.",
    "segitiga bermuda": "Sains modern membuktikan bahwa angka kecelakaan di Segitiga Bermuda secara statistik sama dengan wilayah laut sibuk lainnya di dunia; sebagian besar disebabkan cuaca ekstrem.",
    "gurun atacama": "Gurun Atacama di Chili adalah tempat terkering di Bumi, di mana beberapa stasiun cuaca di sana tercatat belum pernah menerima setetes air hujan pun sepanjang sejarah.",
    "plasmid plastik": "Ilmuwan berhasil mengisolasi bakteri pemakan plastik (Ideonella sakaiensis) yang kini dikembangkan massal untuk membantu mengurai limbah botol PET secara biologis.",
    "medis mrna": "Kesuksesan teknologi vaksin mRNA membuka jalan baru bagi dunia medis untuk mengembangkan terapi penyembuhan kanker dan penyakit autoimun berbasis genetik.",
    "lubang hitam": "Teleskop Event Horizon berhasil menangkap foto nyata pertama dari lubang hitam (black hole) bernama M87*, membuktikan teori relativitas umum Einstein terbukti sangat akurat.",

    // ==========================================
    // SIBER & BUDAYA DIGITAL (MASA KINI)
    // ==========================================
    "serangan ransomware": "Keamanan siber global kini berfokus pada ancaman ransomware, di mana peretas mengunci data perusahaan besar dan meminta tebusan berupa mata uang kripto.",
    "influencer ai": "Tren model dan influencer virtual berbasis AI yang memiliki jutaan pengikut di media sosial mulai menggeser dominasi kontrak iklan model manusia.",
    "e sports": "Industri e-sports telah resmi diakui sebagai cabang olahraga prestasi global dengan total hadiah turnamen dunia mencapai ratusan miliar rupiah.",
    "daur ulang gadget": "Limbah elektronik (e-waste) kini menjadi tambang baru; beberapa perusahaan mulai mengekstrak emas dan tembaga dari komponen HP bekas untuk didaur ulang.",

    // ==========================================
    // PREDIKSI EKSTREM & DISRUPSI (MASA DEPAN)
    // ==========================================
    "kiamat internet": "Ilmuwan memperingatkan potensi badai matahari ekstrem di masa depan yang bisa merusak jaringan satelit dan kabel bawah laut, memicu lumpuhnya internet global berbulan-bulan.",
    "wisata inti bumi": "Meskipun sulit, prediksi rekayasa material masa depan memproyeksikan pembuatan kapsul tahan tekanan ekstrem untuk mengeksplorasi lapisan mantel atas Bumi.",
    "pensiun manusia": "Dengan otomatisasi robotika tingkat tinggi, konsep Universal Basic Income (gaji buta dari pemerintah untuk warga) diprediksi akan diterapkan karena kelangkaan lapangan kerja.",
    "pemukiman bawah laut": "Akibat naiknya permukaan air laut, arsitek masa depan mulai merancang kota terapung dan pemukiman bawah laut mandiri yang memanfaatkan energi arus laut.",
    "avatar digital": "Di masa depan, setelah seseorang meninggal dunia, kepribadian dan memorinya yang tersimpan di cloud diprediksi bisa dihidupkan kembali dalam bentuk bot obrolan atau avatar interaktif.",
    "hujan berlian": "Misi ruang angkasa masa depan ke planet raksasa gas seperti Neptunus dan Uranus diprediksi akan berfokus pada penambangan berlian yang terbentuk secara alami di atmosfer ekstremnya.",
    "halo zinix": "Halo sisan " + userName + "! Piye, aman to? 🗿",
        "piye kabare": "Apik-apik wae, sistemku joss. Sampeyan dewe piye? Sehat? 🔥",
        "suwun": "Iyo, podo-podo. Santai wae karo aku, koyo karo sopo wae 😂",
        "matur nuwun": "Nggih, sami-sami " + userName + ". Mugo berkah!",
        "ndasmu": "Loh, kok nggas? Sabar maseee, duso lho 😂🗿",

        // Kondisi User
        "ngantuk": "Turu maseee! HP-ne diselehke, sesuk lanjut ngoding maneh karo aku 💤",
        "ngelih": "Ndang madhang kono. Ojo kakean mikir, mengko masuk angin " + userName + " 🗿",
        "gabut": "Gabut yo? Ayo nggarap tugas wae opo curhat kene, tak rungokne 😂",
        "mumet": "Ngemil dhisik, ditarik napas... Ojo dipikir nemen-nemen, ndak cepet tuwo 🔥",

        // Pengetahuan Umum (Versi Jawa)
        "sopo jainul": "Jainul kuwi sing nggawe aku (developer-ku). Isih bocah tapi wis pinter ngoding, sangar to? 🗿🔥",
        "zinix iki opo": "Aku iki asistenmu sing paling ngganteng dewe neng kene 😂",
        "jepang": "Ibukotane Tokyo mase. Surgane anime karo teknologi canggih 🚀",
        "mangan": "Wis madhang durung? Nek durung, gek ndang golek sego kucing kono 😂",

        // Guyonan
        "guyon": "Opo bedane sampeyan karo gajian? Nek gajian mampir sedhela, nek sampeyan mampir neng atiku terus. Eaaa! 😂🔥",
        "lucu": "Mesti wae, Zinix kan bakat dadi komika sakjane 🗿",
        
        // Default Jawa
        "mboh": "Kok mboh? Ojo bingung ta, ayo tak ewangi mikir!",
        "ora weruh": "Yowis nek ora weruh, tak kandani kene...",
        "hello": "Hi there! How's it going, " + userName + "? 😊",
        "how are you": "I'm doing great! Just a bunch of code running smoothly. How about you?",
        "good morning": "Good morning! Hope you have a productive day, " + userName + "! ☀️",
        "good night": "Good night! Get some rest, don't forget to turn off your screen. 💤",
        "thank you": "You're very welcome! Anytime. 🙌",
        
        // Learning English (Umum)
        "belajar bahasa inggris": "Sure! Mau mulai dari mana? Kita bisa bahas Grammar, Vocab, atau slang (bahasa gaul).",
        "what is your name": "My name is Zinix. Your cool AI assistant! 😎",
        "i love you": "Oh, that's sweet! I love you too as my favorite user! 😂🔥",
        
        // Vocab/Slang
        "slang": "**English Slang 101 for " + userName + ":**\n\n1. **Ghosting:** Ngilang tiba-tiba.\n2. **Cap:** Bohong (No cap = jujur/gak bohong).\n3. **Slay:** Keren banget.\n4. **Flex:** Pamer.\n\nMau contoh kalimatnya?",
        
        // Common Questions
        "jam berapa": "Check your taskbar, " + userName + "! I don't have a watch, but I know it's time for us to chat! 😂",
        "help me": "I'm here! What do you need help with? Translation? Grammar? Just ask!",
        
        // Default English response
        "english please": "Alright, from now on I will try to reply in English if I can! 🚀",
        "tambah": "Kalo tambah-tambahan itu intinya digabungin " + userName + ". Contoh: 5 + 7 = 12. Gampang lah ya! 🗿",
        "kurang": "Kurang-kurangan itu sisa. Punya permen 10 dimakan 3, sisa 7. Jangan kurang kasih sayang aja 😂",
        "kali": "**Rumus Perkalian:**\nBilangan yang sama ditambahin berulang kali.\nContoh: 3 x 4 = 4 + 4 + 4 = 12.",
        "bagi": "**Rumus Pembagian:**\nKebalikan dari kali. 12 : 3 = 4 karena 4 x 3 = 12 " + userName + " 🚀",
        
        // --- Rumus Bangun Datar ---
        "luas persegi": "**Rumus Luas Persegi:**\nSisi x Sisi (s²)\nContoh: Sisi 5cm, Luasnya 25cm² " + userName + " 🗿",
        "keliling persegi": "**Rumus Keliling Persegi:**\n4 x Sisi. Kalo sisinya 5, kelilingnya 20.",
        "luas segitiga": "**Rumus Luas Segitiga:**\n1/2 x alas x tinggi. Jangan lupa setengahnya ya! 🔥",
        "luas lingkaran": "**Rumus Luas Lingkaran:**\nπ x r² (Pi kali jari-jari kuadrat). Pi itu 22/7 atau 3,14.",
        "keliling lingkaran": "**Rumus Keliling Lingkaran:**\n2 x π x r atau π x d (diameter).",

        // --- Bangun Ruang ---
        "volume kubus": "**Volume Kubus:**\nSisi x Sisi x Sisi (s³). Satuannya jangan lupa kubik (³).",
        "volume balok": "**Volume Balok:**\nPanjang x Lebar x Tinggi (p x l x t) " + userName + " 🚀",
        "volume tabung": "**Volume Tabung:**\nLuas alas x tinggi = π x r² x t.",

        // --- Tips & Trik ---
        "akar kuadrat": "**Akar Kuadrat (√):**\nCari angka yang kalo dikali angka itu sendiri hasilnya pas.\nContoh: √25 = 5 (karena 5x5=25).",
        "pecahan": "**Pecahan itu pembagian " + userName + ":**\nAtas namanya Pembilang, bawah namanya Penyebut. Jangan kebalik! 🗿",
        "desimal": "Bilangan yang pake koma-koma. Contoh: 0,5 itu sama aja kayak 1/2.",
        "rumus phytagoras": "**Phytagoras (Segitiga Siku-siku):**\na² + b² = c². \nSisi miring (c) itu selalu yang paling panjang " + userName + " 🔥",

        // --- Obrolan MTK Santai ---
        "mtk susah": "Kata siapa? MTK itu seni menghitung " + userName + ". Kalo pusing, mending kita ngopi dulu ☕😂",
        "logaritma": "Waduh, ini level sepuh! Singkatnya: Logaritma itu nyari pangkat. 2 log 8 = 3, karena 2 pangkat 3 hasilnya 8.",
        "aljabar": "Matematika yang pake huruf (x, y, z). Biasanya buat nyari nilai yang belum diketahui. Kayak nyari kepastian dari dia, eaaa! 😂🗿",
        "pi": "Pi (π) itu konstanta lingkaran. Nilainya 3,14159... tapi biasanya dibuletin jadi 3,14 aja biar gak tipes hitungnya 😂" 
       
       //bisa lu tambah dewe
    
    };
  }