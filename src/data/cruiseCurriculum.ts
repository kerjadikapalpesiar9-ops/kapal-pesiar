import { CruiseDivision, EmergencyCodeItem, GlossaryItem } from "../types/cruise";

export const HERO_IMAGE_PATH = "/src/assets/images/hero_cruise_ocean_1795957188748.jpg";
export const GUIDE_COVER_IMAGE_PATH = "/src/assets/images/panduan_lengkap_cover_1795958000640.jpg";
export const FREE_GUIDE_URL = "https://lynk.id/kerjadikapalpesiar";

export const CRUISE_DIVISIONS: CruiseDivision[] = [
  {
    id: "safety-deck",
    code: "01",
    title: "Safety & Deck Operations",
    subtitle: "Keselamatan Pelayaran, Muster Drill & Keamanan Gangway",
    imagePath: "/src/assets/images/div_safety_muster_1795957187190.jpg",
    imageAlt: "Petugas keselamatan kapal pesiar memeriksa lifeboat di promenade deck",
    roles: ["Able Seaman", "Safety Officer", "Quartermaster", "Security Guard", "Muster Leader"],
    keyStandards: ["SOLAS", "STCW", "ISPS Code"],
    overview:
      "Divisi keselamatan dan dek bertanggung jawab atas integritas pelayaran, kesiapan lifeboat, pelaksanaan Muster Drill penumpang serta kru, dan pengawasan akses keluar-masuk di Gangway.",
    modules: [
      {
        id: "saf-muster",
        code: "SOP-SAF-01",
        title: "Prosedur Muster Drill & General Emergency",
        durationMinutes: 15,
        standardRef: "SOLAS Chapter III",
        summary:
          "Pelaksanaan latihan darurat wajib sebelum kapal berlayar (atau maksimal 24 jam setelah Embarkation) agar seluruh penumpang dan kru memahami Assembly Station masing-masing.",
        criticalMetricLabel: "Sinyal General Emergency",
        criticalMetricValue: "7 Pendek + 1 Panjang",
        steps: [
          {
            id: "saf-muster-1",
            label: "Identifikasi bunyi sinyal alarm General Emergency",
            detail:
              "Kenali 7 tiupan pendek diikuti 1 tiupan panjang melalui ship whistle dan Public Address (PA) System.",
          },
          {
            id: "saf-muster-2",
            label: "Ambil Lifejacket, pakaian hangat, dan sepatu tertutup",
            detail:
              "Kru kembali ke kabin secara tertib hanya jika kondisi aman, memakai pakaian lengan panjang, sepatu tertutup, serta membawa Crew ID dan Lifejacket.",
          },
          {
            id: "saf-muster-3",
            label: "Menuju Muster Station sesuai Station Bill",
            detail:
              "Gunakan tangga darurat (dilarang keras menggunakan lift tamu) dan posisikan diri di Assembly Station yang tertera pada Station Bill.",
          },
          {
            id: "saf-muster-4",
            label: "Absensi tamu, pemeriksaan Lifejacket & laporan ke Bridge",
            detail:
              "Scan kartu SeaPass tamu, pastikan tali Lifejacket terikat rapi tanpa menggantung, lalu laporkan status 'All Present and Accounted For' ke Navigation Bridge.",
          },
        ],
        doList: [
          "Selalu hafalkan nomor Lifeboat dan tugas spesifik pada Station Bill dalam 24 jam pertama Sign On.",
          "Bantu tamu lansia, anak-anak, dan tamu berkebutuhan khusus menuju Assembly Station lebih awal.",
          "Gunakan suara yang tegas namun tenang saat mengarahkan arus tamu di koridor sempit.",
        ],
        dontList: [
          "Jangan pernah menggunakan elevator (lift) saat sinyal General Emergency atau Fire Alarm berbunyi.",
          "Jangan membiarkan tali Lifejacket menjuntai di lantai karena berisiko membuat penumpang tersandung.",
          "Jangan meninggalkan Assembly Station sebelum perintah resmi 'Dismissal' dari Captain atau Staff Captain.",
        ],
        keyPhrases: [
          {
            english: "Please proceed calmly to your Muster Station using the stairs.",
            indonesian: "Silakan menuju Muster Station Anda dengan tenang menggunakan tangga.",
          },
          {
            english: "Keep your lifejacket straps tucked in so you do not trip.",
            indonesian: "Rapikan tali lifejacket Anda agar tidak tersandung saat berjalan.",
          },
        ],
      },
      {
        id: "saf-gangway",
        code: "SOP-SAF-02",
        title: "Pengawasan Gangway & Keamanan ISPS Code",
        durationMinutes: 12,
        standardRef: "ISPS Code Level 1–3",
        summary:
          "Kontrol akses ketat di Gangway saat kapal sandar di pelabuhan untuk mencegah penyusupan, barang terlarang, serta memastikan pencatatan keluar-masuk tamu dan kru secara real-time.",
        criticalMetricLabel: "Toleransi Zero-Miss Scan",
        criticalMetricValue: "100% ID Check",
        steps: [
          {
            id: "saf-gangway-1",
            label: "Verifikasi kartu SeaPass dan Crew ID di mesin scanner",
            detail:
              "Pastikan foto pada layar sistem keamanan cocok dengan wajah individu yang melintas saat Embarkation maupun Returning Onboard.",
          },
          {
            id: "saf-gangway-2",
            label: "Pemeriksaan X-Ray barang bawaan dan Metal Detector",
            detail:
              "Periksa seluruh tas tamu, kru, serta vendor pelabuhan untuk mendeteksi barang terlarang seperti senjata tajam, drone tanpa izin, atau setrika pribadi.",
          },
          {
            id: "saf-gangway-3",
            label: "Pengawasan kondisi fisik Gangway & pasang surut air laut",
            detail:
              "Pantau kemiringan Gangway, kekencangan safety net, dan garis batas aman akibat perubahan pasang surut air laut (tidal range).",
          },
        ],
        doList: [
          "Terapkan aturan 'No Card, No Entry' tanpa pengecualian bagi siapa pun.",
          "Laporkan segera ke Security Officer jika ditemukan barang sitaan atau pengunjung tanpa Visitor Pass.",
        ],
        dontList: [
          "Jangan meninggalkan posisi jaga Gangway tanpa serah terima resmi dengan kru pengganti.",
          "Jangan menerima titipan paket dari luar pelabuhan tanpa melalui manifest dan X-Ray.",
        ],
        keyPhrases: [
          {
            english: "May I see your SeaPass card and government photo ID, please?",
            indonesian: "Boleh saya periksa kartu SeaPass dan kartu identitas berfoto Anda?",
          },
          {
            english: "Please watch your step as the gangway is slightly steep.",
            indonesian: "Harap berhati-hati melangkah karena posisi gangway agak curam.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-saf-1",
        question: "Apa bunyi sinyal resmi General Emergency untuk memulai Muster Drill di kapal pesiar?",
        options: [
          "3 tiupan panjang terus-menerus",
          "7 tiupan pendek diikuti 1 tiupan panjang",
          "5 tiupan pendek diikuti 2 tiupan panjang",
          "1 tiupan panjang selama 30 detik",
        ],
        correctIndex: 1,
        explanation:
          "Menurut aturan SOLAS, sinyal General Emergency adalah 7 tiupan pendek diikuti 1 tiupan panjang (Seven Short and One Prolonged Blast).",
      },
      {
        id: "q-saf-2",
        question: "Fasilitas apa yang DILARANG keras digunakan saat sinyal darurat Muster Drill berbunyi?",
        options: [
          "Tangga darurat (Stairwell)",
          "Elevator (Lift tamu dan kru)",
          "Koridor Promenade Deck",
          "Pintu kedap air yang terbuka di jalur evakuasi",
        ],
        correctIndex: 1,
        explanation:
          "Elevator dapat berhenti mendadak akibat pemutusan daya atau terjebak asap saat kebakaran, sehingga seluruh kru dan tamu wajib memakai tangga.",
      },
      {
        id: "q-saf-3",
        question: "Dokumen pribadi di kabin kru yang mencantumkan nomor Lifeboat dan tugas darurat Anda disebut:",
        options: [
          "Crew Manifest",
          "Station Bill / Muster Card",
          "SeaPass Folio",
          "Port Clearance Letter",
        ],
        correctIndex: 1,
        explanation:
          "Station Bill (atau Cabin Muster Card) ditempel di setiap kabin kru dan menjelaskan lokasi Assembly Station, nomor Lifeboat, serta tugas darurat spesifik.",
      },
      {
        id: "q-saf-4",
        question: "Saat bertugas di Gangway dan melihat tali safety net di bawah tangga mulai kendur akibat air pasang, apa tindakan pertama Anda?",
        options: [
          "Menunggu shift berikutnya untuk memperbaikinya",
          "Menghentikan sementara arus lalu lintas tamu dan memanggil Deck Watch / Officer of the Watch",
          "Membiarkannya karena masih ada pegangan tangan",
          "Melepas jaring agar tidak tersangkut",
        ],
        correctIndex: 1,
        explanation:
          "Keselamatan akses Gangway adalah prioritas utama. Hentikan arus sementara bila tidak aman dan segera lapor ke Deck Watch untuk penyesuaian Gangway dan safety net.",
      },
      {
        id: "q-saf-5",
        question: "Istilah 'Port Manning' saat kapal sandar di pelabuhan berarti:",
        options: [
          "Seluruh kru wajib turun ke darat untuk istirahat",
          "Jadwal jaga wajib bagi sejumlah kru yang harus tetap standby di kapal demi kesiapan keselamatan darurat",
          "Proses pemuatan logistik makanan ke dalam kapal",
          "Pengecekan paspor tamu sebelum turun ke dermaga",
        ],
        correctIndex: 1,
        explanation:
          "Port Manning (atau In-Port Manning / IPM) adalah giliran jaga keselamatan di mana sebagian kru wajib tetap berada di kapal saat sandar untuk mengantisipasi keadaan darurat.",
      },
    ],
    scenarios: [
      {
        id: "sc-saf-1",
        mode: "operational",
        title: "Tamu Menolak Mengikuti Muster Drill",
        context:
          "Anda bertugas sebagai Muster Leader di Deck 5. Seorang tamu VIP menolak keluar dari bar karena merasa sudah berkali-kali naik kapal pesiar.",
        openingPrompt:
          "Guest: 'Look, I have cruised twelve times before. I know how to put on a lifejacket, I am not standing outside in the heat for this drill!' Bagaimana respons profesional dan tegas Anda?",
      },
      {
        id: "sc-saf-2",
        mode: "interview",
        title: "Wawancara Kru: Kesiapan Keselamatan & STCW",
        context:
          "Hiring Manager menanyakan kesiapan mental Anda menghadapi kondisi darurat di tengah laut.",
        openingPrompt:
          "Interviewer: 'If a fire alarm sounds at 3:00 AM while you are sleeping after a 12-hour shift, what is your exact mindset and first 3 actions?'",
      },
    ],
    starterQuestions: [
      "Apa perbedaan tugas saat In-Port Manning dan saat Sea Day?",
      "Bagaimana prosedur merespons sinyal Code Oscar (Man Overboard)?",
      "Apa saja sertifikat STCW dasar yang wajib dimiliki sebelum Sign On?",
    ],
  },
  {
    id: "housekeeping",
    code: "02",
    title: "Housekeeping",
    subtitle: "Sanitasi Kabin USPH, Turn-down Service & Chemical Safety",
    imagePath: "/src/assets/images/div_housekeeping_cabin_1795957188707.jpg",
    imageAlt: "Kabin kapal pesiar balkon laut yang bersih rapi dengan linen putih standar Housekeeping",
    roles: ["Stateroom Steward", "Assistant Cabin Steward", "Public Area Attendant", "Laundry Attendant", "Housekeeping Supervisor"],
    keyStandards: ["USPH / VSP", "SDS Chemical", "20-Min Turnover"],
    overview:
      "Divisi Housekeeping menjaga kebersihan stateroom tamu, koridor, serta area publik dengan standar inspeksi kesehatan maritim USPH (United States Public Health) yang sangat ketat.",
    modules: [
      {
        id: "hk-turnover",
        code: "SOP-HK-01",
        title: "Pembersihan Kabin & Turn-down Service",
        durationMinutes: 18,
        standardRef: "USPH & Luxury Hospitality",
        summary:
          "Standar tata cara masuk kabin, pembersihan menyeluruh dari area bersih ke area kotor, penataan tempat tidur, hingga layanan malam Turn-down Service.",
        criticalMetricLabel: "Target Waktu Per Kabin",
        criticalMetricValue: "20–25 Menit",
        steps: [
          {
            id: "hk-turn-1",
            label: "Prosedur Knock & Announce 3 Kali",
            detail:
              "Ketuk pintu 3 kali dengan jeda, ucapkan 'Housekeeping!' dengan suara jelas sebelum membuka pintu menggunakan master keycard.",
          },
          {
            id: "hk-turn-2",
            label: "Ganjal pintu dengan doorstop & inspeksi barang tamu",
            detail:
              "Biarkan pintu terbuka selama bekerja agar transparan, pisahkan linen kotor ke laundry bag (jangan pernah diletakkan di lantai).",
          },
          {
            id: "hk-turn-3",
            label: "Strip & Make Bed dengan sudut hospital corner",
            detail:
              "Pasang fitted sheet, duvet, dan bantal simetris tanpa kerutan, lalu bersihkan permukaan meja, cermin, dan area balkon.",
          },
          {
            id: "hk-turn-4",
            label: "Sanitasi kamar mandi & Turn-down Service sore hari",
            detail:
              "Desinfeksi wastafel, shower, dan toilet sesuai kode warna kain; pada sore hari lipat ujung selimut, tutup tirai, dan letakkan Daily Program serta cokelat/towel art.",
          },
        ],
        doList: [
          "Selalu cuci tangan atau ganti sarung tangan setiap kali berpindah dari area kamar mandi ke area tempat tidur.",
          "Simpan barang pribadi tamu (kacamata, paspor, uang tunai) di posisi semula tanpa memindahkannya sembarangan.",
          "Laporkan segera barang tertinggal (Lost & Found) ke Housekeeping Desk setelah tamu Check-out.",
        ],
        dontList: [
          "Jangan pernah menggunakan handuk tamu untuk mengelap kaca, lantai, atau wastafel.",
          "Jangan membiarkan troli Housekeeping menghalangi pintu darurat atau lebih dari separuh lebar koridor.",
          "Jangan masuk ke kabin berstatus 'Do Not Disturb (DND)' — laporkan ke Supervisor jika DND bertahan lebih dari 24 jam.",
        ],
        keyPhrases: [
          {
            english: "Good morning, Housekeeping! May I refresh your stateroom now?",
            indonesian: "Selamat pagi, Housekeeping! Bolehkah saya membersihkan kabin Anda sekarang?",
          },
          {
            english: "I have placed fresh towels and tomorrow's cruise compass on your desk.",
            indonesian: "Saya sudah menaruh handuk baru dan jadwal acara esok hari di meja Anda.",
          },
        ],
      },
      {
        id: "hk-color",
        code: "SOP-HK-02",
        title: "Chemical Color-Coding & Pencegahan Cross-Contamination",
        durationMinutes: 14,
        standardRef: "USPH Sanitation Code",
        summary:
          "Pemisahan ketat kain lap mikrofiber, sarung tangan, dan botol kimia pembersih berdasarkan kode warna agar bakteri kamar mandi tidak berpindah ke area tidur.",
        criticalMetricLabel: "Label Botol Kimia Wajib",
        criticalMetricValue: "100% Terlabel SDS",
        steps: [
          {
            id: "hk-col-1",
            label: "Gunakan sistem 4 warna kain mikrofiber secara disiplin",
            detail:
              "Merah khusus Toilet/Urinal; Kuning khusus Wastafel & Shower; Biru khusus Cermin & Kaca; Hijau khusus Meja & Furnitur Kabin.",
          },
          {
            id: "hk-col-2",
            label: "Periksa waktu kontak disinfektan (Contact Time)",
            detail:
              "Biarkan cairan sanitizer bekerja di permukaan selama 1–5 menit (sesuai petunjuk label SDS) sebelum dibilas atau dilap kering.",
          },
          {
            id: "hk-col-3",
            label: "Simpan bahan kimia di locker terkunci saat tidak diawasi",
            detail:
              "Jangan pernah meninggalkan botol semprot kimia di koridor atau area yang mudah dijangkau anak-anak.",
          },
        ],
        doList: [
          "Pastikan setiap botol semprot memiliki label nama bahan kimia dan kode bahaya yang terbaca jelas.",
          "Gunakan sarung tangan nitril dan kacamata pelindung saat mencampur konsentrat kimia.",
        ],
        dontList: [
          "Jangan pernah mencampur cairan pemutih (bleach/chlorine) dengan pembersih berbahan amonia atau asam karena menghasilkan gas beracun.",
          "Jangan mengisi ulang botol air mineral bekas dengan cairan pembersih.",
        ],
        keyPhrases: [
          {
            english: "We follow strict color-coded sanitation for every stateroom.",
            indonesian: "Kami menerapkan standar sanitasi berkode warna secara ketat di setiap kabin.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-hk-1",
        question: "Menurut standar color-coding Housekeeping, kain mikrofiber warna MERAH digunakan khusus untuk membersihkan area:",
        options: [
          "Cermin dan pintu kaca balkon",
          "Meja rias dan nakas tempat tidur",
          "Kloset / Toilet dan area berisiko kontaminasi tinggi",
          "Wastafel dan keran air minum",
        ],
        correctIndex: 2,
        explanation:
          "Kode warna Merah selalu dikhususkan untuk toilet/urinal agar tidak terjadi cross-contamination ke wastafel (Kuning), kaca (Biru), atau meja kabin (Hijau).",
      },
      {
        id: "q-hk-2",
        question: "Apa yang wajib Anda lakukan jika tanda 'Do Not Disturb' (DND) masih terpasang di pintu kabin tamu selama lebih dari 24 jam?",
        options: [
          "Tetap masuk diam-diam agar kabin tetap bersih",
          "Melaporkan ke Housekeeping Supervisor / Security untuk pengecekan kesejahteraan tamu (Welfare Check)",
          "Melepas kartu DND dari pintu",
          "Menunggu hingga hari terakhir pelayaran",
        ],
        correctIndex: 1,
        explanation:
          "Demi keselamatan tamu, jika status DND berlangsung lebih dari 24 jam tanpa respons, kru wajib melapor ke Supervisor untuk prosedur Welfare Check.",
      },
      {
        id: "q-hk-3",
        question: "Saat membersihkan kabin saat Turnaround Day (tamu baru akan Embarkation), di mana linen kotor harus diletakkan?",
        options: [
          "Ditumpuk langsung di karpet koridor dekat pintu",
          "Dimasukkan langsung ke dalam soiled linen bag di troli Housekeeping",
          "Diletakkan di atas tempat tidur yang sudah bersih sementara",
          "Ditumpuk di sudut kamar mandi",
        ],
        correctIndex: 1,
        explanation:
          "Linen kotor tidak boleh menyentuh lantai koridor atau permukaan bersih karena melanggar aturan USPH dan berisiko menyebarkan patogen.",
      },
      {
        id: "q-hk-4",
        question: "Mengapa mencampur cairan pembersih berbasis Chlorine (Bleach) dengan pembersih toilet berbahan asam sangat dilarang?",
        options: [
          "Warnanya menjadi pudar dan tidak wangi",
          "Membuat kain mikrofiber menyusut",
          "Menghasilkan reaksi gas klorin beracun yang berbahaya bagi pernapasan kru di ruang tertutup",
          "Menghabiskan stok kimia terlalu cepat",
        ],
        correctIndex: 2,
        explanation:
          "Kabin dan kamar mandi kapal adalah ruang berventilasi terbatas; campuran chlorine dan asam melepaskan gas klorin berbahaya yang dapat menyebabkan cedera paru fatal.",
      },
      {
        id: "q-hk-5",
        question: "Apa komponen utama layanan malam 'Turn-down Service' di stateroom tamu?",
        options: [
          "Mengepel ulang seluruh koridor dek",
          "Membuka lipatan selimut sudut tempat tidur, menutup tirai, mengganti handuk lembap, dan menaruh Daily Program esok hari",
          "Mengosongkan seluruh kulkas mini bar",
          "Mengganti gorden jendela balkon setiap malam",
        ],
        correctIndex: 1,
        explanation:
          "Turn-down Service menyiapkan kabin agar nyaman untuk istirahat malam tamu sekaligus memastikan jadwal aktivitas besok tersedia di meja.",
      },
    ],
    scenarios: [
      {
        id: "sc-hk-1",
        mode: "operational",
        title: "Tamu Kehilangan Jam Tangan di Kabin",
        context:
          "Setelah Anda selesai membersihkan kabin 8214, tamu kembali dan menuduh jam tangannya hilang dari meja rias.",
        openingPrompt:
          "Guest: 'Excuse me! I left my watch right here on the vanity before breakfast and now it is gone. You were the only person in my cabin!' Bagaimana Anda merespons sesuai SOP?",
      },
      {
        id: "sc-hk-2",
        mode: "interview",
        title: "Wawancara Cabin Steward: Manajemen Waktu & USPH",
        context:
          "Supervisor menanyakan bagaimana Anda menyelesaikan 16 kabin pada hari pergantian tamu (Turnaround Day).",
        openingPrompt:
          "Interviewer: 'On Turnaround Day you have 16 cabins to strip, sanitize, and inspect before 1:00 PM. How do you manage your workflow without skipping USPH hygiene steps?'",
      },
    ],
    starterQuestions: [
      "Bagaimana urutan kerja Turnaround Day agar 16 kabin selesai tepat waktu?",
      "Apa langkah protokol Housekeeping saat ada tamu mengalami gejala Norovirus (GI Illness)?",
      "Bagaimana cara menangani komplain tamu soal handuk kurang atau AC kabin panas?",
    ],
  },
  {
    id: "galley-culinary",
    code: "03",
    title: "Galley & Culinary",
    subtitle: "USPH Food Safety, HACCP & Kontrol Suhu Galley",
    imagePath: "/src/assets/images/div_galley_culinary_1795957188958.jpg",
    imageAlt: "Koki kapal pesiar bekerja di dapur stainless steel Galley yang bersih sesuai standar HACCP",
    roles: ["Commis / Cook", "Demi Chef de Partie", "Chef de Partie", "Galley Utility", "Pastry Cook"],
    keyStandards: ["USPH / VSP", "HACCP", "Danger Zone 5°C–57°C"],
    overview:
      "Divisi Galley mengelola produksi ribuan porsi hidangan setiap hari di laut dengan kepatuhan mutlak terhadap suhu pangan USPH, pencegahan alergen, dan sanitasi dapur stainless steel.",
    modules: [
      {
        id: "gal-temp",
        code: "SOP-GAL-01",
        title: "HACCP Temperature Danger Zone & Food Holding",
        durationMinutes: 16,
        standardRef: "USPH Vessel Sanitation Program",
        summary:
          "Pengendalian suhu penyimpanan dingin, pemasakan inti, dan penyajian panas agar bakteri patogen tidak berkembang biak selama operasional Galley dan Buffet.",
        criticalMetricLabel: "Danger Zone (Harus Dihindari)",
        criticalMetricValue: "5°C – 57°C",
        steps: [
          {
            id: "gal-temp-1",
            label: "Jaga suhu Cold Holding pada atau di bawah 5°C (41°F)",
            detail:
              "Periksa suhu chiller, salad bar, dan bahan mentah dengan probe thermometer terkalibrasi setiap 2–4 jam.",
          },
          {
            id: "gal-temp-2",
            label: "Jaga suhu Hot Holding minimal 57°C (135°F)",
            detail:
              "Makanan panas di bain-marie atau pass line wajib terjaga >= 57°C; jika turun di bawah batas > 4 jam, wajib dibuang (Discard).",
          },
          {
            id: "gal-temp-3",
            label: "Kalibrasi & sanitasi Probe Thermometer sebelum menusuk makanan",
            detail:
              "Gunakan alcohol wipe atau larutan sanitizer food-grade sebelum mengukur suhu internal daging (unggas minimal 74°C / 165°F).",
          },
          {
            id: "gal-temp-4",
            label: "Terapkan 4-Hour Rule (Time as a Public Health Control)",
            detail:
              "Tempel stiker label jam pembuatan/pengeluaran pada setiap tray makanan yang tidak memakai pemanas atau pendingin aktif.",
          },
        ],
        doList: [
          "Lakukan pencatatan suhu (Temperature Log) secara jujur dan real-time sebelum inspeksi USPH.",
          "Terapkan sistem FIFO (First In, First Out) dan tanggal kedaluwarsa pada setiap kontainer bahan makanan.",
          "Pisahkan talenan dan pisau sesuai warna bahan (Merah daging mentah, Biru ikan, Hijau sayur, Kuning unggas, Putih roti/dairy).",
        ],
        dontList: [
          "Jangan mencairkan daging beku (Thawing) di suhu ruang terbuka; lakukan di chiller <= 5°C atau di bawah air mengalir dingin.",
          "Jangan menyentuh makanan siap saji (Ready-to-Eat) dengan tangan telanjang; wajib gunakan sarung tangan atau penjepit bersih.",
          "Jangan bekerja di Galley jika mengalami gejala diare, muntah, atau luka terbuka tanpa penutup kedap air.",
        ],
        keyPhrases: [
          {
            english: "Chef, the chicken core temperature has reached 75°C and is ready for the pass.",
            indonesian: "Chef, suhu inti ayam sudah mencapai 75°C dan siap disajikan di pass.",
          },
          {
            english: "Please label and date this prep pan before storing it in the walk-in chiller.",
            indonesian: "Tolong beri label dan tanggal pada wadah prep ini sebelum disimpan di walk-in chiller.",
          },
        ],
      },
      {
        id: "gal-sink",
        code: "SOP-GAL-02",
        title: "Three-Compartment Sink & Konsentrasi Sanitizer",
        durationMinutes: 12,
        standardRef: "USPH Galley Utility SOP",
        summary:
          "Prosedur pencucian manual peralatan dapur menggunakan metode 3 bak (Wash, Rinse, Sanitize) serta pengujian strip kimia berkala.",
        criticalMetricLabel: "Konsentrasi Klorin Sanitizer",
        criticalMetricValue: "50 – 100 ppm",
        steps: [
          {
            id: "gal-sink-1",
            label: "Pre-scrape & Wash di bak pertama (air sabun hangat >= 43°C)",
            detail:
              "Bersihkan sisa makanan ke tempat sampah sebelum mencuci peralatan dengan deterjen food-grade.",
          },
          {
            id: "gal-sink-2",
            label: "Rinse di bak kedua dengan air bersih hangat",
            detail:
              "Bilas seluruh busa deterjen hingga bersih agar tidak menetralkan cairan sanitizer di bak ketiga.",
          },
          {
            id: "gal-sink-3",
            label: "Sanitize di bak ketiga & uji Test Strip (50–100 ppm Chlorine)",
            detail:
              "Rendam peralatan minimal 10–30 detik (Chlorine 50–100 ppm atau Quat 200 ppm), lalu keringkan secara Air-Dry (tanpa lap kain).",
          },
        ],
        doList: [
          "Uji konsentrasi larutan sanitizer menggunakan test strip setiap 2 jam atau setiap kali air diganti.",
          "Biarkan peralatan mengering secara alami di rak stainless berventilasi (Air-Drying).",
        ],
        dontList: [
          "Jangan mengelap peralatan Galley yang baru disanitasi dengan handuk kain karena mengembalikan bakteri.",
          "Jangan meletakkan peralatan bersih di bawah ketinggian 15 cm (6 inches) dari lantai Galley.",
        ],
        keyPhrases: [
          {
            english: "The sanitizer test strip reads 75 ppm chlorine, within USPH range.",
            indonesian: "Strip uji sanitizer menunjukkan 75 ppm klorin, sesuai standar USPH.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-gal-1",
        question: "Rentang suhu 'Temperature Danger Zone' menurut standar USPH di mana bakteri tumbuh paling cepat adalah:",
        options: [
          "0°C hingga 10°C",
          "5°C hingga 57°C (41°F – 135°F)",
          "60°C hingga 85°C",
          "-18°C hingga 0°C",
        ],
        correctIndex: 1,
        explanation:
          "USPH menetapkan Temperature Danger Zone berada di antara 5°C (41°F) dan 57°C (135°F). Makanan berisiko tidak boleh berada di rentang ini lebih dari 4 jam.",
      },
      {
        id: "q-gal-2",
        question: "Berapakah kadar konsentrasi klorin yang tepat pada bak ketiga (Sanitize) Three-Compartment Sink?",
        options: [
          "10 – 20 ppm",
          "50 – 100 ppm",
          "300 – 500 ppm",
          "1.000 ppm",
        ],
        correctIndex: 1,
        explanation:
          "Standar USPH untuk Chlorine sanitizer di bak rendam adalah 50–100 ppm. Terlalu rendah tidak membunuh patogen, terlalu tinggi meninggalkan residu kimia berbahaya.",
      },
      {
        id: "q-gal-3",
        question: "Setelah peralatan makan selesai direndam di bak sanitizer, cara pengeringan yang benar menurut USPH adalah:",
        options: [
          "Dilap dengan apron bersih agar cepat kering",
          "Dibiarkan mengering secara alami di rak berlubang (Air-Dry)",
          "Dikeringkan memakai tisu gulung kamar mandi",
          "Langsung ditumpuk saat masih basah",
        ],
        correctIndex: 1,
        explanation:
          "Air-drying adalah metode wajib USPH karena kain lap dapat memindahkan kembali mikroba ke permukaan alat yang sudah disanitasi.",
      },
      {
        id: "q-gal-4",
        question: "Berapa tinggi minimal rak penyimpanan bahan makanan atau peralatan bersih dari lantai Galley?",
        options: [
          "2 cm",
          "15 cm (6 inches)",
          "50 cm",
          "Boleh langsung menyentuh lantai asalkan memakai kardus",
        ],
        correctIndex: 1,
        explanation:
          "Semua bahan pangan dan alat bersih harus disimpan minimal 6 inches (15 cm) di atas lantai agar aman dari cipratan saat deck-washing dan memudahkan inspeksi hama.",
      },
      {
        id: "q-gal-5",
        question: "Jika makanan panas di buffet sudah berada pada suhu 46°C selama 4,5 jam tanpa pemanas memadai, apa yang wajib dilakukan?",
        options: [
          "Panaskan ulang sampai mendidih dan sajikan lagi",
          "Langsung dibuang (Discard) dan catat dalam Waste Log",
          "Pindahkan ke chiller untuk disajikan besok",
          "Campur dengan batch makanan yang baru dimasak",
        ],
        correctIndex: 1,
        explanation:
          "Makanan yang berada di Danger Zone lebih dari 4 jam berpotensi menghasilkan toksin bakteri yang tidak hilang walau dipanaskan ulang, sehingga wajib dibuang.",
      },
    ],
    scenarios: [
      {
        id: "sc-gal-1",
        mode: "operational",
        title: "Temuan Suhu Chiller Naik Saat Inspeksi USPH",
        context:
          "Anda seorang Commis. Saat jam makan siang, Anda mengecek suhu walk-in chiller dan melihat termometer menunjukkan 9°C pada tray daging marinasi.",
        openingPrompt:
          "Chef de Partie: 'Service starts in 15 minutes and the USPH auditor is on Deck 3! Why is this marinated meat sitting at 9°C? What do we do right now?'",
      },
      {
        id: "sc-gal-2",
        mode: "interview",
        title: "Wawancara Galley: Alergen & Cross-Contamination",
        context:
          "Executive Chef menguji pemahaman Anda tentang pesanan tamu yang memiliki alergi kacang (Severe Nut Allergy).",
        openingPrompt:
          "Interviewer: 'A guest in the Main Dining Room has a severe peanut and shellfish allergy. Explain step by step how you prepare their plate safely in a busy Galley.'",
      },
    ],
    starterQuestions: [
      "Apa arti kode warna talenan (Cutting Board) di Galley kapal pesiar?",
      "Bagaimana prosedur pelaporan jika kru Galley mengalami sakit perut (GI symptom)?",
      "Apa saja poin kritis yang paling sering dicek oleh inspektor USPH di dapur?",
    ],
  },
  {
    id: "fb-service",
    code: "04",
    title: "F&B Service",
    subtitle: "Main Dining Room, Barista & Responsible Alcohol Service",
    imagePath: "/src/assets/images/div_fb_service_1795957189152.jpg",
    imageAlt: "Ruang makan mewah Main Dining Room kapal pesiar dengan gelas kristal dan pemandangan laut",
    roles: ["Assistant Waiter", "Waiter / Waitress", "Bartender", "Bar Server", "Sommelier", "Room Service Attendant"],
    keyStandards: ["Sequence of Service", "Carding / Alcohol Law", "Allergen Alert"],
    overview:
      "Divisi Food & Beverage Service menciptakan pengalaman bersantap berkelas di Main Dining Room, Specialty Restaurant, Bar, dan Room Service sambil menjaga keamanan penyajian alergen serta alkohol.",
    modules: [
      {
        id: "fb-mdr",
        code: "SOP-FB-01",
        title: "Main Dining Room Sequence of Service",
        durationMinutes: 15,
        standardRef: "5-Star Maritime Dining",
        summary:
          "Alur pelayanan meja standar internasional mulai dari penyambutan tamu, pengecekan alergi makanan, penyajian dari sisi tepat, hingga table crumbing.",
        criticalMetricLabel: "Waktu Sapaan Awal Tamu",
        criticalMetricValue: "< 60 Detik",
        steps: [
          {
            id: "fb-mdr-1",
            label: "Sambut tamu dalam < 60 detik & konfirmasi Dietary / Allergies",
            detail:
              "Tanyakan secara proaktif apakah tamu memiliki alergi makanan (Gluten-free, Nut, Shellfish, Dairy) sebelum mengambil pesanan.",
          },
          {
            id: "fb-mdr-2",
            label: "Sajikan makanan dari sisi KIRI & minuman dari sisi KANAN",
            detail:
              "Terapkan arah pelayanan klasik agar tangan tidak menyilang di depan tamu, dan utamakan wanita serta tamu lebih tua (Ladies & Elders First).",
          },
          {
            id: "fb-mdr-3",
            label: "Lakukan Two-Minute / Two-Bite Check setelah hidangan utama tiba",
            detail:
              "Pastikan kematangan steak, suhu sup, atau rasa hidangan sesuai harapan tamu sebelum mereka telanjur selesai makan.",
          },
          {
            id: "fb-mdr-4",
            label: "Clearing & Crumbing sebelum Dessert",
            detail:
              "Bersihkan piring kotor secara serentak setelah seluruh tamu di meja selesai, lalu bersihkan remah roti dengan crumber sebelum menyajikan menu dessert.",
          },
        ],
        doList: [
          "Gunakan nampan khusus (Allergen Tray) dan tanda bendera alergi saat membawa pesanan tamu alergi dari Galley.",
          "Hafalkan komposisi menu harian, opsi vegan, dan pairing minuman sebelum shift makan malam dimulai.",
        ],
        dontList: [
          "Jangan menumpuk piring kotor terlalu tinggi di depan tamu atau memasukkan ibu jari ke permukaan dalam piring/gelas.",
          "Jangan menjanjikan bahan makanan bebas alergen tanpa mengecek langsung ke Chef / Sous Chef.",
        ],
        keyPhrases: [
          {
            english: "Good evening! Before we order, does anyone at the table have any food allergies?",
            indonesian: "Selamat malam! Sebelum memesan, apakah ada di meja ini yang memiliki alergi makanan?",
          },
          {
            english: "May I refresh your sparkling water or offer another beverage?",
            indonesian: "Bolehkah saya menambah air mineral Anda atau menawarkan minuman lain?",
          },
        ],
      },
      {
        id: "fb-alcohol",
        code: "SOP-FB-02",
        title: "Responsible Alcohol Service & Kebijakan Usia",
        durationMinutes: 12,
        standardRef: "CLIA & Flag State Law",
        summary:
          "Aturan ketat pengecekan batas usia minum alkohol (umumnya 21 tahun di perairan AS dan 18 tahun di perairan internasional tertentu) serta teknik menolak penyajian kepada tamu yang mabuk.",
        criticalMetricLabel: "Batas Usia Rute AS",
        criticalMetricValue: "21 Tahun",
        steps: [
          {
            id: "fb-alc-1",
            label: "Periksa SeaPass & usia legal pelayaran aktif",
            detail:
              "Sistem POS bar akan menampilkan tanda peringatan usia, namun Bartender/Bar Server tetap wajib verifikasi visual.",
          },
          {
            id: "fb-alc-2",
            label: "Kenali tanda-tanda tamu mabuk (Intoxication Signs)",
            detail:
              "Waspadai bicara melantur, kehilangan keseimbangan, agresif, atau tidak mampu memegang gelas dengan stabil.",
          },
          {
            id: "fb-alc-3",
            label: "Lakukan Cut-off dengan sopan & libatkan Bar Supervisor / Security",
            detail:
              "Tawarkan air mineral atau mocktail sebagai pengganti, hentikan penyajian alkohol dengan ramah tanpa mempermalukan tamu di depan umum.",
          },
        ],
        doList: [
          "Selalu ukur takaran minuman beralkohol menggunakan Jigger sesuai resep standar kapal.",
          "Segera panggil Security jika tamu yang sudah di-cut-off berpotensi jatuh di tangga atau area kolam renang.",
        ],
        dontList: [
          "Jangan pernah menyajikan alkohol kepada tamu di bawah umur meskipun dibelikan oleh orang tua atau temannya.",
          "Jangan mengonsumsi alkohol selama jam kerja atau melebihi batas BAC kru (Zero Tolerance saat bertugas).",
        ],
        keyPhrases: [
          {
            english: "I'd love to bring you a refreshing sparkling water with lime instead right now.",
            indonesian: "Saya ingin menawarkan air soda segar dengan jeruk nipis sebagai gantinya saat ini.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-fb-1",
        question: "Dalam tata cara pelayanan klasik di Main Dining Room, dari sisi manakah minuman disajikan dan piring kosong diangkat?",
        options: [
          "Keduanya dari sisi kiri tamu",
          "Minuman disajikan dari sisi KANAN, dan piring kotor diangkat dari sisi KANAN (atau sesuai standar kapal setelah penyajian dari kiri)",
          "Selalu dari belakang kursi tamu",
          "Bebas dari sisi mana saja yang paling dekat",
        ],
        correctIndex: 1,
        explanation:
          "Aturan klasik pelayanan makan menempatkan gelas minuman di sisi kanan tamu sehingga minuman disajikan dari kanan, sedangkan makanan umumnya disajikan dari kiri dan diangkat dari kanan.",
      },
      {
        id: "q-fb-2",
        question: "Seorang tamu berusia 20 tahun berlayar dari pelabuhan Miami, Amerika Serikat, memesan segelas wine saat kapal sudah di laut lepas. Apa keputusan yang benar?",
        options: [
          "Boleh disajikan karena kapal sudah di perairan internasional",
          "Ditolak dengan sopan sesuai kebijakan kapal pelayaran dari pelabuhan AS (minimal 21 tahun)",
          "Boleh jika orang tuanya menyetujui secara lisan",
          "Boleh disajikan asalkan tidak lebih dari dua gelas",
        ],
        correctIndex: 1,
        explanation:
          "Mayoritas kapal pesiar yang berangkat dari pelabuhan Amerika Serikat menerapkan batas usia legal alkohol 21 tahun sepanjang pelayaran tersebut.",
      },
      {
        id: "q-fb-3",
        question: "Apa tujuan utama melakukan 'Two-Minute / Two-Bite Check' setelah hidangan utama disajikan kepada tamu?",
        options: [
          "Agar tamu cepat selesai makan dan meja segera kosong",
          "Memastikan suhu, kematangan, dan rasa makanan sesuai pesanan sebelum tamu terlanjur makan banyak",
          "Untuk langsung menawarkan tagihan (bill)",
          "Mengambil kembali menu makan malam",
        ],
        correctIndex: 1,
        explanation:
          "Two-Bite Check memungkinkan kru mendeteksi kesalahan masakan (misalnya steak terlalu matang) lebih awal sehingga dapat segera diperbaiki demi kepuasan tamu.",
      },
      {
        id: "q-fb-4",
        question: "Saat tamu memesan makanan bebas gluten (Gluten-Free) di Main Dining Room, langkah paling aman bagi Waiter adalah:",
        options: [
          "Menebak dari nama menunya",
          "Menandai pesanan dengan Allergen Alert di sistem POS, berkonsultasi dengan Chef/Head Waiter, dan membawanya terpisah dengan penutup makanan",
          "Menyuruh tamu memilih sendiri di Buffet",
          "Mengikis roti dari atas sup sebelum diantar",
        ],
        correctIndex: 1,
        explanation:
          "Kontaminasi silang sekecil apa pun dapat memicu reaksi alergi berat; pesanan alergi wajib ditandai di POS dan diproses terpisah oleh Galley.",
      },
      {
        id: "q-fb-5",
        question: "Bagaimana sikap yang tepat saat melakukan 'Cut-off' terhadap tamu bar yang sudah tampak sempoyongan?",
        options: [
          "Berteriak di depan bar bahwa ia sudah mabuk",
          "Tetap memberinya satu minuman terakhir agar tidak marah",
          "Menarik diri ke sisi yang lebih tenang, menawarkan air mineral/makanan dengan sopan, dan memberi tahu Bar Supervisor",
          "Mengabaikannya hingga bar tutup",
        ],
        correctIndex: 2,
        explanation:
          "Menjaga martabat tamu sekaligus mencegah risiko cedera di kapal dilakukan dengan komunikasi tenang, menawarkan alternatif non-alkohol, dan melibatkan Supervisor.",
      },
    ],
    scenarios: [
      {
        id: "sc-fb-1",
        mode: "operational",
        title: "Salah Pesanan Steak & Tamu Terburu-buru ke Teater",
        context:
          "Anda Assistant Waiter/Waiter. Tamu memesan Ribeye Medium-Rare namun yang datang dari Galley adalah Well-Done, sementara tamu ingin menonton pertunjukan teater dalam 25 menit.",
        openingPrompt:
          "Guest: 'Waiter, I ordered this medium-rare and it's completely well-done! Plus my show starts in 25 minutes. What are you going to do?'",
      },
      {
        id: "sc-fb-2",
        mode: "interview",
        title: "Wawancara Waiter / Bartender: Upselling & Hospitality",
        context:
          "F&B Manager menanyakan bagaimana Anda meningkatkan penjualan minuman atau paket makan tanpa terkesan memaksa.",
        openingPrompt:
          "Interviewer: 'How do you upsell specialty wine or premium cocktails to cruise guests while keeping the conversation warm and natural?'",
      },
    ],
    starterQuestions: [
      "Bagaimana urutan set up table setting formal untuk Gala Dinner?",
      "Apa perbedaan tugas Assistant Waiter dan Waiter di Main Dining Room?",
      "Bagaimana cara menangani tagihan minuman (Beverage Package) yang ditolak sistem POS?",
    ],
  },
  {
    id: "guest-service",
    code: "05",
    title: "Guest Service & Front Desk",
    subtitle: "Embarkation, Penanganan Komplain LAST & Onboard Folio",
    imagePath: "/src/assets/images/div_guest_service_1795957189834.jpg",
    imageAlt: "Petugas Guest Service berseragam angkatan laut di meja resepsionis atrium kapal pesiar",
    roles: ["Guest Services Associate", "Front Desk Officer", "Concierge", "Shore Excursions Staff", "Night Auditor"],
    keyStandards: ["LAST Method", "Folio & Billing", "Embarkation Flow"],
    overview:
      "Divisi Guest Service menjadi pusat informasi 24 jam di atrium kapal, menangani check-in Embarkation, sengketa tagihan Onboard Folio, pemesanan Shore Excursions, hingga resolusi komplain tamu.",
    modules: [
      {
        id: "gs-last",
        code: "SOP-GS-01",
        title: "Resolusi Komplain Tamu dengan Metode LAST",
        durationMinutes: 15,
        standardRef: "Cruise Guest Relations Standard",
        summary:
          "Pendekatan empati terstruktur untuk meredam emosi tamu yang kecewa (bagasi terlambat, suara bising kabin, atau kesalahan tagihan) dan mengubahnya menjadi loyalitas.",
        criticalMetricLabel: "Batas Follow-Up Resolusi",
        criticalMetricValue: "Maks 30 Menit",
        steps: [
          {
            id: "gs-last-1",
            label: "L — Listen (Dengarkan tanpa memotong pembicaraan)",
            detail:
              "Pertahankan kontak mata, anggukkan kepala, catat poin keluhan, dan biarkan tamu meluapkan kekesalan hingga selesai.",
          },
          {
            id: "gs-last-2",
            label: "A — Apologize (Minta maaf dengan tulus atas dampaknya)",
            detail:
              "Ucapkan permintaan maaf atas ketidaknyamanan yang dirasakan tamu tanpa menyalahkan departemen lain.",
          },
          {
            id: "gs-last-3",
            label: "S — Solve (Berikan solusi konkret & batas waktu jelas)",
            detail:
              "Tawarkan opsi perbaikan langsung sesuai wewenang (Service Recovery), koordinasi dengan Housekeeping/Maintenance, dan konfirmasi waktu follow-up.",
          },
          {
            id: "gs-last-4",
            label: "T — Thank (Ucapkan terima kasih atas masukan tamu)",
            detail:
              "Berterima kasihlah karena tamu memberi kesempatan kapal memperbaiki layanan, lalu catat insiden pada Guest Feedback Log.",
          },
        ],
        doList: [
          "Selalu panggil tamu dengan nama belakangnya (misalnya 'Mr. Henderson') saat situasi memungkinkan.",
          "Lakukan follow-up call ke kabin tamu maksimal 30 menit setelah masalah dilaporkan selesai.",
        ],
        dontList: [
          "Jangan pernah berdebat atau mengatakan 'Itu bukan tugas divisi kami, silakan urus ke Housekeeping.'",
          "Jangan membocorkan nomor kabin atau data identitas tamu kepada pihak lain (Privacy & Security Policy).",
        ],
        keyPhrases: [
          {
            english: "I completely understand how frustrating that must be, Mr. Miller. Let me take ownership of this right away.",
            indonesian: "Saya sangat memahami rasa kecewa Anda, Pak Miller. Izinkan saya menangani hal ini secara langsung sekarang juga.",
          },
          {
            english: "I will personally check on this and call your stateroom within 20 minutes.",
            indonesian: "Saya akan memeriksa hal ini secara pribadi dan menghubungi kabin Anda dalam 20 menit.",
          },
        ],
      },
      {
        id: "gs-folio",
        code: "SOP-GS-02",
        title: "Embarkation, SeaPass & Audit Onboard Folio",
        durationMinutes: 14,
        standardRef: "Cashless Ship Operations",
        summary:
          "Pengelolaan kartu akses SeaPass/Medallion yang berfungsi ganda sebagai kunci kabin, identitas boarding, dan alat pembayaran nontunai di seluruh kapal.",
        criticalMetricLabel: "Verifikasi Kartu Tamu",
        criticalMetricValue: "100% Photo Match",
        steps: [
          {
            id: "gs-folio-1",
            label: "Verifikasi identitas & status kredit (Credit Card / Cash Deposit)",
            detail:
              "Pastikan akun Onboard Folio tamu aktif dan memiliki metode jaminan pembayaran yang valid saat Embarkation.",
          },
          {
            id: "gs-folio-2",
            label: "Penanganan penggantian SeaPass yang hilang atau demagnetized",
            detail:
              "Cek paspor atau verifikasi foto di sistem sebelum mencetak kartu baru, dan nonaktifkan kartu lama seketika.",
          },
          {
            id: "gs-folio-3",
            label: "Penjelasan transparan item tagihan (Gratuities, Shorex, Spa)",
            detail:
              "Jelaskan rincian transaksi beserta stempel waktu dan outlet; lakukan penyesuaian (Adjustment) hanya sesuai batas otorisasi.",
          },
        ],
        doList: [
          "Selalu nonaktifkan kartu SeaPass lama saat mencetak kartu pengganti agar tidak disalahgunakan untuk akses atau belanja.",
          "Ingatkan tamu pada malam terakhir pelayaran untuk memeriksa Onboard Folio sebelum pukul 22.00 agar antrean Debarkation pagi tidak menumpuk.",
        ],
        dontList: [
          "Jangan pernah mencetak ulang kunci kabin untuk tamu tanpa verifikasi foto layar atau tanda pengenal resmi.",
          "Jangan menaruh kartu SeaPass berdekatan dengan magnet ponsel saat menyerahkannya ke tamu.",
        ],
        keyPhrases: [
          {
            english: "For your security, I will verify your photo on file before issuing a replacement SeaPass.",
            indonesian: "Demi keamanan Anda, saya akan memverifikasi foto di sistem sebelum mencetak SeaPass pengganti.",
          },
        ],
      },
    ],
    quiz: [
      {
        id: "q-gs-1",
        question: "Apa kepanjangan dari metode standar penanganan komplain tamu 'LAST' di divisi Guest Service?",
        options: [
          "Look, Ask, Speak, Tell",
          "Listen, Apologize, Solve, Thank",
          "Learn, Act, Support, Transfer",
          "Lead, Answer, Settle, Track",
        ],
        correctIndex: 1,
        explanation:
          "LAST adalah singkatan dari Listen (Dengarkan), Apologize (Minta maaf tulus), Solve (Berikan solusi), dan Thank (Ucapkan terima kasih).",
      },
      {
        id: "q-gs-2",
        question: "Seorang tamu datang ke Front Desk meminta kunci duplikat kabin 9104, tetapi ia tidak membawa kartu identitas apa pun dan namanya tidak terdaftar di kabin tersebut. Apa tindakan Anda?",
        options: [
          "Langsung mencetak kartu agar tamu tidak menunggu",
          "Menolak dengan sopan dan meminta verifikasi bersama penghuni resmi yang terdaftar di sistem atau pengawalan Security",
          "Menyebutkan nama penghuni kabin 9104 kepadanya",
          "Memintanya menunggu di depan pintu kabin",
        ],
        correctIndex: 1,
        explanation:
          "Privasi dan keamanan tamu mutlak: dilarang memberikan kunci kabin atau membocorkan nama penghuni kabin kepada orang yang tidak terdaftar tanpa verifikasi resmi.",
      },
      {
        id: "q-gs-3",
        question: "Saat tamu mengeluhkan suara bising pipa di kabin dan meminta Anda menyelesaikan masalah itu, sikap komunikasi yang PALING tepat adalah:",
        options: [
          "'Maaf Pak, itu urusan divisi Engine/Maintenance, bukan Front Desk.'",
          "'Saya sangat memahami ketidaknyamanan Bapak. Saya akan segera menghubungi tim Engineering dan menelepon balik dalam 20 menit.'",
          "'Semua kapal memang berisik saat ombak besar, Pak.'",
          "'Silakan isi formulir komplain di hari terakhir.'",
        ],
        correctIndex: 1,
        explanation:
          "Di Guest Service, kru wajib mengambil kepemilikan masalah (Take Ownership), tidak menyalahkan divisi lain, dan memberi kepastian waktu follow-up.",
      },
      {
        id: "q-gs-4",
        question: "Mengapa kartu SeaPass lama wajib langsung dinonaktifkan di sistem saat tamu melapor kehilangan kartu?",
        options: [
          "Untuk menghemat memori server kapal",
          "Mencegah orang lain masuk ke kabin atau melakukan transaksi charge atas nama tamu tersebut",
          "Agar tamu wajib membayar biaya cetak kartu baru",
          "Karena kartu tidak bisa dipakai di darat",
        ],
        correctIndex: 1,
        explanation:
          "SeaPass adalah kunci kabin sekaligus alat pembayaran Cashless. Menonaktifkan kartu lama menutup risiko akses ilegal dan transaksi tidak sah.",
      },
      {
        id: "q-gs-5",
        question: "Apa arti istilah 'Debarkation / Disembarkation' di dunia kapal pesiar?",
        options: [
          "Proses naiknya tamu baru di hari pertama",
          "Proses turunnya tamu atau kru secara resmi dari kapal di akhir pelayaran atau akhir kontrak",
          "Latihan sekoci darurat",
          "Acara makan malam perpisahan dengan Kapten",
        ],
        correctIndex: 1,
        explanation:
          "Embarkation adalah proses naik ke kapal, sedangkan Debarkation / Disembarkation adalah proses turun meninggalkan kapal di pelabuhan tujuan akhir.",
      },
    ],
    scenarios: [
      {
        id: "sc-gs-1",
        mode: "operational",
        title: "Bagasi Tamu Belum Tiba Saat Makan Malam Embarkation",
        context:
          "Kapal baru berlayar pukul 17.00. Tamu marah di Guest Services Desk karena koper berisi obat-obatan dan baju makan malamnya belum sampai di kabin.",
        openingPrompt:
          "Guest: 'We sailed two hours ago and my suitcase is STILL missing! My blood pressure medication is inside there. Why is this ship so disorganized?!'",
      },
      {
        id: "sc-gs-2",
        mode: "interview",
        title: "Wawancara Guest Service: Menjaga Emosi & Multitasking",
        context:
          "Front Office Manager menguji ketahanan mental Anda menghadapi antrean panjang saat pagi hari Debarkation.",
        openingPrompt:
          "Interviewer: 'On Debarkation morning at 7:00 AM, 30 guests are queuing with billing disputes and lost passports. How do you stay calm, accurate, and polite?'",
      },
    ],
    starterQuestions: [
      "Bagaimana prosedur penanganan jika paspor tamu tertinggal di pelabuhan sebelumnya?",
      "Apa saja tugas Night Auditor di Front Desk kapal pesiar?",
      "Bagaimana cara menjelaskan Daily Gratuities (Service Charge) kepada tamu yang meminta penghapusan biaya?",
    ],
  },
];

export const EMERGENCY_CODES: EmergencyCodeItem[] = [
  {
    code: "Code Alpha",
    meaning: "Medical Emergency (Keadaan Darurat Medis)",
    alarmOrBroadcast: "Pengumuman PA System + tim medis menuju lokasi",
    immediateAction:
      "Kosongkan jalur akses sekitar pasien, panggil tim medis/911 kapal, jangan memindahkan pasien kecuali area tidak aman.",
  },
  {
    code: "Code Bravo",
    meaning: "Fire or Smoke Alert (Kebakaran atau Asap)",
    alarmOrBroadcast: "Pengumuman zona dek + aktivasi Fire Screen Doors",
    immediateAction:
      "Tutup pintu/ventilasi di sekitar area jika aman, bunyikan Break Glass Call Point terdekat, dan tunggu instruksi Fire Team.",
  },
  {
    code: "Code Oscar",
    meaning: "Man Overboard (Orang Jatuh ke Laut)",
    alarmOrBroadcast: "3 tiupan panjang + pengumuman sisi Portside/Starboard",
    immediateAction:
      "Teriak 'Man Overboard Port/Starboard!', lempar Lifebuoy terdekat, jangan lepaskan pandangan dari korban, dan lapor ke Bridge.",
  },
  {
    code: "Code Red",
    meaning: "Elevated GI Illness / Norovirus Outbreak Protocol",
    alarmOrBroadcast: "Peningkatan level sanitasi seluruh divisi",
    immediateAction:
      "Hentikan self-service di Buffet, gunakan sarung tangan & masker sesuai instruksi, sanitasi permukaan high-touch tiap 30 menit.",
  },
];

export const CRUISE_GLOSSARY: GlossaryItem[] = [
  {
    id: "gl-1",
    term: "Muster Drill",
    division: "safety-deck",
    divisionLabel: "Safety & Deck",
    category: "Keselamatan",
    definition:
      "Latihan keselamatan wajib bagi seluruh penumpang dan kru baru sebelum atau maksimal 24 jam setelah kapal berlayar untuk mengenali Assembly Station dan pemakaian Lifejacket.",
    usageExample: "Seluruh kru wajib mengikuti Crew Muster Drill setiap minggu atau saat jadwal rotasi keselamatan.",
  },
  {
    id: "gl-2",
    term: "Gangway",
    division: "safety-deck",
    divisionLabel: "Safety & Deck",
    category: "Operasional",
    definition:
      "Jembatan penghubung antara dek kapal dan dermaga pelabuhan yang diawasi ketat oleh tim Security dan Deck.",
    usageExample: "Pastikan membawa Crew ID dan passport copy saat melewati Gangway untuk shore leave.",
  },
  {
    id: "gl-3",
    term: "Portside & Starboard",
    division: "safety-deck",
    divisionLabel: "Safety & Deck",
    category: "Operasional",
    definition:
      "Portside adalah sisi KIRI kapal saat menghadap haluan (Bow), ditandai lampu merah. Starboard adalah sisi KANAN kapal, ditandai lampu hijau.",
    usageExample: "Kabin bernomor ganjil atau genap biasanya dikelompokkan berdasarkan sisi Portside dan Starboard.",
  },
  {
    id: "gl-4",
    term: "Forward (FWD) & Aft",
    division: "safety-deck",
    divisionLabel: "Safety & Deck",
    category: "Operasional",
    definition:
      "Forward adalah arah menuju bagian depan kapal (haluan/Bow), sedangkan Aft adalah arah menuju bagian belakang kapal (buritan/Stern).",
    usageExample: "Main Galley terletak di Deck 3 Aft agar dekat dengan Dining Room utama.",
  },
  {
    id: "gl-5",
    term: "In-Port Manning (IPM)",
    division: "safety-deck",
    divisionLabel: "Safety & Deck",
    category: "Keselamatan",
    definition:
      "Daftar tugas jaga keselamatan wajib saat kapal bersandar di pelabuhan. Kru yang masuk jadwal IPM dilarang turun ke darat.",
    usageExample: "Cek papan pengumuman Crew Office sebelum turun ke darat apakah nama Anda masuk daftar In-Port Manning.",
  },
  {
    id: "gl-6",
    term: "STCW",
    division: "safety-deck",
    divisionLabel: "Safety & Deck",
    category: "Keselamatan",
    definition:
      "Standards of Training, Certification and Watchkeeping for Seafarers — sertifikasi keselamatan maritim wajib internasional (Basic Safety Training, Crowd Management, Crisis Management).",
    usageExample: "Pelamar kru kapal pesiar wajib melampirkan sertifikat BST STCW yang masih aktif.",
  },
  {
    id: "gl-7",
    term: "USPH / VSP",
    division: "galley-culinary",
    divisionLabel: "Galley & Culinary",
    category: "Sanitasi",
    definition:
      "United States Public Health / Vessel Sanitation Program — standar inspeksi kebersihan, sanitasi makanan, air minum, dan pengendalian hama tertinggi bagi kapal pesiar.",
    usageExample: "Skor inspeksi USPH minimal 86 dari 100 untuk dinyatakan lulus standar sanitasi.",
  },
  {
    id: "gl-8",
    term: "Galley",
    division: "galley-culinary",
    divisionLabel: "Galley & Culinary",
    category: "Operasional",
    definition:
      "Istilah maritim untuk dapur di atas kapal yang dilengkapi lantai anti-selip, peralatan stainless steel, dan sistem pembuangan berstandar USPH.",
    usageExample: "Hanya staf dengan sepatu safety anti-selip dan hairnet yang boleh masuk ke area Galley.",
  },
  {
    id: "gl-9",
    term: "Temperature Danger Zone",
    division: "galley-culinary",
    divisionLabel: "Galley & Culinary",
    category: "Sanitasi",
    definition:
      "Rentang suhu 5°C hingga 57°C (41°F–135°F) di mana bakteri berbahaya berkembang biak paling cepat pada makanan.",
    usageExample: "Makanan dingin harus di <= 5°C dan makanan panas di >= 57°C agar tidak masuk Danger Zone.",
  },
  {
    id: "gl-10",
    term: "Cross-Contamination",
    division: "galley-culinary",
    divisionLabel: "Galley & Culinary",
    category: "Sanitasi",
    definition:
      "Perpindahan bakteri atau alergen dari bahan mentah/permukaan kotor ke makanan siap saji akibat alat potong, tangan, atau penyimpanan yang tercampur.",
    usageExample: "Gunakan talenan biru khusus ikan mentah untuk mencegah Cross-Contamination.",
  },
  {
    id: "gl-11",
    term: "Turn-down Service",
    division: "housekeeping",
    divisionLabel: "Housekeeping",
    category: "Operasional",
    definition:
      "Layanan penyiapan kamar pada sore/malam hari oleh Cabin Steward saat tamu makan malam: merapikan selimut, menutup tirai, mengganti handuk, dan menaruh jadwal harian.",
    usageExample: "Layanan Turn-down Service dimulai pukul 17.30 hingga 21.00 setiap malam.",
  },
  {
    id: "gl-12",
    term: "Turnaround Day",
    division: "housekeeping",
    divisionLabel: "Housekeeping",
    category: "Operasional",
    definition:
      "Hari tersibuk di kapal saat pelayaran berakhir dan dimulai kembali: tamu lama Debarkation pagi hari, seluruh kabin dibersihkan total, lalu tamu baru Embarkation siang hari.",
    usageExample: "Pada Turnaround Day, Housekeeping dan Galley bekerja ekstra cepat untuk persiapan tamu baru.",
  },
  {
    id: "gl-13",
    term: "SDS (Safety Data Sheet)",
    division: "housekeeping",
    divisionLabel: "Housekeeping",
    category: "Keselamatan",
    definition:
      "Dokumen informasi keselamatan bahan kimia yang menjelaskan cara pemakaian aman, alat pelindung diri (APD), dan pertolongan pertama bila terkena mata/kulit.",
    usageExample: "Setiap kru Housekeeping harus tahu lokasi binder SDS di Chemical Locker.",
  },
  {
    id: "gl-14",
    term: "DND (Do Not Disturb)",
    division: "housekeeping",
    divisionLabel: "Housekeeping",
    category: "Operasional",
    definition:
      "Tanda gantung atau indikator digital di pintu kabin bahwa tamu meminta privasi dan tidak ingin diganggu.",
    usageExample: "Catat jam terlihatnya DND di lembar kerja; jika lewat 24 jam wajib lapor Supervisor.",
  },
  {
    id: "gl-15",
    term: "Main Dining Room (MDR)",
    division: "fb-service",
    divisionLabel: "F&B Service",
    category: "Operasional",
    definition:
      "Restoran utama kapal pesiar berkapasitas besar dengan layanan meja formal multi-course untuk sarapan, makan siang, dan makan malam.",
    usageExample: "Waiter dan Assistant Waiter bekerja berpasangan mengelola satu station di Main Dining Room.",
  },
  {
    id: "gl-16",
    term: "Crumbing",
    division: "fb-service",
    divisionLabel: "F&B Service",
    category: "Operasional",
    definition:
      "Proses membersihkan remah roti atau sisa kecil di taplak meja menggunakan alat crumber dan piring kecil sebelum menyajikan dessert.",
    usageExample: "Lakukan Crumbing dengan tenang setelah piring hidangan utama dibersihkan.",
  },
  {
    id: "gl-17",
    term: "Cut-off (Alcohol Service)",
    division: "fb-service",
    divisionLabel: "F&B Service",
    category: "Keselamatan",
    definition:
      "Tindakan resmi menghentikan penjualan atau penyajian minuman beralkohol kepada tamu yang menunjukkan gejala mabuk demi keselamatan di laut.",
    usageExample: "Bartender wajib melapor ke Bar Manager setiap kali melakukan Cut-off kepada tamu.",
  },
  {
    id: "gl-18",
    term: "Embarkation & Debarkation",
    division: "guest-service",
    divisionLabel: "Guest Service",
    category: "Administrasi",
    definition:
      "Embarkation adalah proses registrasi dan naiknya tamu ke kapal di awal pelayaran; Debarkation adalah proses turun meninggalkan kapal di akhir pelayaran.",
    usageExample: "Tim Guest Service membantu mempercepat antrean keluhan paspor saat pagi Debarkation.",
  },
  {
    id: "gl-19",
    term: "Onboard Folio",
    division: "guest-service",
    divisionLabel: "Guest Service",
    category: "Administrasi",
    definition:
      "Rekening atau catatan tagihan elektronik tamu selama berada di kapal (belanja toko, bar, spa, shore excursions, dan service charge).",
    usageExample: "Tamu dapat mengecek Onboard Folio melalui aplikasi kapal atau di mesin kiosk Front Desk.",
  },
  {
    id: "gl-20",
    term: "SeaPass / Keycard",
    division: "guest-service",
    divisionLabel: "Guest Service",
    category: "Administrasi",
    definition:
      "Kartu pintar tamu yang berfungsi sebagai kunci pintu kabin, alat transaksi nontunai di kapal, dan kartu scan keluar-masuk di Gangway.",
    usageExample: "Selalu verifikasi foto pemilik SeaPass di sistem sebelum mencetak kartu pengganti.",
  },
  {
    id: "gl-21",
    term: "Shore Excursions (Shorex)",
    division: "guest-service",
    divisionLabel: "Guest Service",
    category: "Operasional",
    definition:
      "Program tur wisata darat resmi yang dijual oleh kapal saat bersandar di pelabuhan singgah (Port of Call).",
    usageExample: "Tamu peserta Shore Excursions mendapat prioritas naik Tender Boat lebih awal.",
  },
  {
    id: "gl-22",
    term: "Sign On & Sign Off",
    division: "general",
    divisionLabel: "Umum Kru",
    category: "Administrasi",
    definition:
      "Sign On adalah tanggal resmi kru naik kapal memulai kontrak kerja; Sign Off adalah tanggal resmi kru turun mengakhiri kontrak untuk cuti.",
    usageExample: "Kontrak rata-rata kru perhotelan kapal berlangsung 6 hingga 8 bulan antara Sign On dan Sign Off.",
  },
  {
    id: "gl-23",
    term: "C1/D Visa",
    division: "general",
    divisionLabel: "Umum Kru",
    category: "Administrasi",
    definition:
      "Visa khusus transit dan awak kapal (Crewmember Visa) yang diterbitkan pemerintah Amerika Serikat bagi kru kapal pesiar yang kapalnya singgah di pelabuhan AS.",
    usageExample: "Pastikan masa berlaku C1/D Visa dan paspor minimal 6 bulan sebelum jadwal Sign On.",
  },
  {
    id: "gl-24",
    term: "Seaman Book",
    division: "general",
    divisionLabel: "Umum Kru",
    category: "Administrasi",
    definition:
      "Buku Pelaut resmi (Seafarer's Identity Document) yang mencatat riwayat kapal, jabatan, dan tanggal Sign On/Sign Off pelaut.",
    usageExample: "Serahkan Paspor dan Seaman Book ke Crew Purser Office saat pertama kali tiba di kapal.",
  },
];
