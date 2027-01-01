import { Language } from "@/context/LanguageContext";

export interface LocalizedTimelineCopy {
  title: string;
  organization?: string;
  period: string;
  description: string[];
}

export interface LocalizedProjectCopy {
  tagline: string;
  description: string;
  longDescription: string;
  problem: string;
  keyFrontendDecisions: string[];
  challenges: string;
  result: string;
  keyFeatures: string[];
}

export const UI_COPY: Record<
  Language,
  {
    nav: {
      stack: string;
      about: string;
      experience: string;
      projects: string;
      contact: string;
      downloadCv: string;
    };
    hero: {
      hi: string;
      im: string;
      buildPrefix: string;
      logic: string;
      state: string;
      toUi: string;
      startedOut: string;
      strikeText: string;
      nowText: string;
      soYeah: string;
      roleEnding: string;
      proofLine: string;
      wanna: string;
      seeWork: string;
      firstOrJust: string;
      letsTalk: string;
    };
    stack: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      description: string;
      categories: Record<string, string>;
      layers: Record<string, string>;
    };
    about: {
      noteTop: string;
      noteBottom: string;
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      paragraphs: string[];
      findMeOn: string;
      emailCopied: string;
    };
    experience: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      description: string;
      fullCv: string;
      orgRoleHeader: string;
      today: string;
      education: string;
      educationDegree: string;
      roleSingle: string;
      rolePlural: string;
      certificatesHeading: string;
      viewCert: string;
    };
    projects: {
      eyebrow: string;
      title: string;
      description: string;
      countLabel: string;
      stepProblem: string;
      stepBuilt: string;
      stepOutcome: string;
      roleLabel: string;
      stackLabel: string;
      liveDemo: string;
      fullCaseStudy: string;
      sourceCode: string;
      gallery: string;
      backToAll: string;
      sampleDataNote: string;
      previewOnly: string;
      roleOverviewHeading: string;
      decisionsHeading: string;
      featuresHeading: string;
      challengesHeading: string;
      detailsHeading: string;
      statusLabel: string;
      linksLabel: string;
      interestedTitle: string;
      interestedBody: string;
      discussProject: string;
    };
    activity: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      contributionsIn: string;
      streakSuffix: string;
      contributionSingular: string;
      contributionPlural: string;
      noContributions: string;
      publicSource: string;
      graphqlSource: string;
    };
    contact: {
      eyebrow: string;
      titleLine1: string;
      titleLine2: string;
      description: string;
      waSub: string;
      emailSubCopied: string;
      emailSubDefault: string;
      linkedinSub: string;
      githubSub: string;
      chatStatus: string;
      bubbleVisitor: string;
      bubbleReply: string;
      placeholder: string;
      enterHint: string;
      sendBtn: string;
      topics: { label: string; text: string }[];
    };
    footer: {
      subtitle: string;
      home: string;
      rights: string;
      builtWith: string;
    };
  }
> = {
  en: {
    nav: {
      stack: "Stack",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
      downloadCv: "Download CV",
    },
    hero: {
      hi: "Hi,",
      im: "I'm",
      buildPrefix: "I build the",
      logic: "logic",
      state: "state",
      toUi: "all the way to the UI",
      startedOut: "I started out",
      strikeText: "static layouts,",
      nowText: "now APIs & state too,",
      soYeah: "so yeah,",
      roleEnding: "frontend.",
      proofLine:
        "Built 8+ LMS features in React integrated with Go APIs during my internship. D4 Informatics at Universitas Airlangga.",
      wanna: "Wanna",
      seeWork: "see my work",
      firstOrJust: "first, or just",
      letsTalk: "let's talk",
    },
    stack: {
      eyebrow: "/stack",
      titleLine1: "Chosen to fit",
      titleLine2: "the use case.",
      description:
        "React, Next.js, and TypeScript are my core foundation—paired with typed API contracts, local persistence, and clean developer tooling.",
      categories: {
        Frontend: "Frontend",
        "Backend & Data": "Backend & Data",
        Tools: "Tools",
      },
      layers: {
        Frontend: "frontend",
        "Backend & Data": "backend & data",
        Tools: "tools",
      },
    },
    about: {
      noteTop: "that's me,",
      noteBottom: "informatics @ UNAIR",
      eyebrow: "/about",
      titleLine1: "The person behind",
      titleLine2: "the commits.",
      paragraphs: [
        "I'm a D4 Informatics student at Universitas Airlangga who spends most of the day bridging clean UI components with reliable backend contracts. During my internship at PT Kuanta Prima Indonesia, I built 8+ LMS modules in React integrated with Go APIs inside a 7-person team.",
        "I care about predictable state, strict TypeScript types, and small, reviewable pull requests. Before writing code, I map out loading, empty, and validation edge cases so QA and users don't hit surprises.",
        "Outside shipping code, I enjoy leading student engineering and community initiatives—from heading PSDM HIMTI to coordinating a 10-member KKN team in Madiun.",
      ],
      findMeOn: "Find me on",
      emailCopied: "Email copied",
    },
    experience: {
      eyebrow: "/experience",
      titleLine1: "Practical work &",
      titleLine2: "campus milestones.",
      description:
        "Click any timeline bar below to inspect responsibilities across my frontend internship, leadership roles, and degree.",
      fullCv: "Full CV",
      orgRoleHeader: "Organization / Role",
      today: "Today",
      education: "Education",
      educationDegree: "Universitas Airlangga, D4 Teknik Informatika",
      roleSingle: "1 role",
      rolePlural: "2 roles",
      certificatesHeading: "Certificates & Training",
      viewCert: "View",
    },
    projects: {
      eyebrow: "/projects",
      title: "Selected work.",
      description:
        "Every project starts with a real workflow problem. Expand any item to inspect the build.",
      countLabel: "projects",
      stepProblem: "Problem",
      stepBuilt: "What I built",
      stepOutcome: "Outcome",
      roleLabel: "Role",
      stackLabel: "Stack",
      liveDemo: "Live Demo",
      fullCaseStudy: "Full Case Study",
      sourceCode: "Source code",
      gallery: "Gallery",
      backToAll: "Back to all projects",
      sampleDataNote: "Built with sample data for demonstration",
      previewOnly: "Preview only",
      roleOverviewHeading: "Role & Overview",
      decisionsHeading: "Key Frontend Decisions",
      featuresHeading: "Implemented Features",
      challengesHeading: "Challenges",
      detailsHeading: "Tech Stack & Details",
      statusLabel: "Status",
      linksLabel: "Links",
      interestedTitle: "Interested in this project?",
      interestedBody:
        "Feel free to reach out to discuss the frontend implementation or source code.",
      discussProject: "Discuss this project",
    },
    activity: {
      eyebrow: "/activity",
      titleLine1: "What I work on,",
      titleLine2: "logged on GitHub.",
      contributionsIn: "contributions in",
      streakSuffix: "-day streak",
      contributionSingular: "contribution",
      contributionPlural: "contributions",
      noContributions: "No contributions",
      publicSource: "Live public data from GitHub",
      graphqlSource: "Live data via GitHub GraphQL",
    },
    contact: {
      eyebrow: "/contact",
      titleLine1: "Got an idea?",
      titleLine2: "Let's talk.",
      description:
        "An internship opening, a frontend project, or just a question about my work? Tell me about it—I usually reply within the same day.",
      waSub: "Fastest",
      emailSubCopied: "Copied to clipboard!",
      emailSubDefault: "Click to copy",
      linkedinSub: "Work profile",
      githubSub: "See the code",
      chatStatus: "usually replies within 24h",
      bubbleVisitor:
        "Hi Defrian, I'm looking for a frontend developer for our web app. Are you available this semester?",
      bubbleReply:
        "Hi! Yes, I'm available. Feel free to share the role or project brief here and we can discuss directly.",
      placeholder: "Tell me briefly about your internship or project...",
      enterHint: "Enter to send • continues in WhatsApp",
      sendBtn: "Send",
      topics: [
        {
          label: "Frontend internship",
          text: "Hi Defrian, we have a Frontend Developer internship opening and would like to connect with you.",
        },
        {
          label: "Build a website",
          text: "Hi Defrian, I'm looking for a frontend developer to help build a web application. Can we discuss?",
        },
        {
          label: "Collaborate",
          text: "Hi Defrian, I'd love to collaborate on a React / Next.js project.",
        },
      ],
    },
    footer: {
      subtitle:
        "Defrian Bagus Dewanta Putra • Frontend Developer (Open for Internship)",
      home: "Home",
      rights: "© 2026 Defrian Bagus Dewanta Putra. All rights reserved.",
      builtWith: "Built with Next.js & Tailwind CSS",
    },
  },
  id: {
    nav: {
      stack: "Teknologi",
      about: "Tentang",
      experience: "Pengalaman",
      projects: "Proyek",
      contact: "Kontak",
      downloadCv: "Unduh CV",
    },
    hero: {
      hi: "Hai,",
      im: "saya",
      buildPrefix: "Saya merancang",
      logic: "logika",
      state: "state",
      toUi: "hingga ke antarmuka UI",
      startedOut: "Awalnya cuma bikin",
      strikeText: "tampilan statis,",
      nowText: "sekarang nyambung API & state juga,",
      soYeah: "jadinya ya",
      roleEnding: "frontend.",
      proofLine:
        "Membangun 8+ fitur LMS di React terintegrasi Go API saat magang. Mahasiswa D4 Teknik Informatika Universitas Airlangga.",
      wanna: "Mau",
      seeWork: "lihat proyek saya",
      firstOrJust: "dulu, atau langsung",
      letsTalk: "ngobrol",
    },
    stack: {
      eyebrow: "/teknologi",
      titleLine1: "Dipilih sesuai",
      titleLine2: "kebutuhan sistem.",
      description:
        "React, Next.js, dan TypeScript menjadi fondasi utama saya—dipadukan dengan kontrak API yang rapi, penyimpanan lokal, serta tooling harian yang efisien.",
      categories: {
        Frontend: "Frontend",
        "Backend & Data": "Backend & Data",
        Tools: "Tools",
      },
      layers: {
        Frontend: "frontend",
        "Backend & Data": "backend & data",
        Tools: "tools",
      },
    },
    about: {
      noteTop: "itu saya,",
      noteBottom: "informatika @ UNAIR",
      eyebrow: "/tentang",
      titleLine1: "Sosok di balik",
      titleLine2: "setiap commit.",
      paragraphs: [
        "Saya mahasiswa D4 Teknik Informatika Universitas Airlangga yang sehari-hari menjembatani komponen UI yang bersih dengan kontrak backend yang andal. Saat magang (PKL) di PT Kuanta Prima Indonesia, saya membangun 8+ modul LMS menggunakan React dan integrasi Go API bersama tim beranggotakan 7 orang.",
        "Saya mengutamakan state yang terprediksi, TypeScript yang ketat, serta pull request yang fokus dan mudah direview. Sebelum mulai ngoding, saya memetakan alur loading, empty state, dan validasi form agar QA maupun pengguna tidak menemui kendala.",
        "Di luar ngoding, saya aktif memimpin tim mahasiswa dan program lapangan—mulai dari Kepala PSDM HIMTI hingga menjadi Ketua Kelompok KKN-BBK 8 beranggotakan 10 mahasiswa di Madiun.",
      ],
      findMeOn: "Temui saya di",
      emailCopied: "Email disalin",
    },
    experience: {
      eyebrow: "/pengalaman",
      titleLine1: "Pengalaman nyata &",
      titleLine2: "rekam jejak kampus.",
      description:
        "Klik bar timeline di bawah untuk melihat detail tanggung jawab selama magang frontend, kepemimpinan organisasi, dan kuliah.",
      fullCv: "CV Lengkap",
      orgRoleHeader: "Organisasi / Peran",
      today: "Sekarang",
      education: "Pendidikan",
      educationDegree: "Universitas Airlangga, D4 Teknik Informatika",
      roleSingle: "1 peran",
      rolePlural: "2 peran",
      certificatesHeading: "Sertifikat & Pelatihan",
      viewCert: "Lihat",
    },
    projects: {
      eyebrow: "/proyek",
      title: "Proyek pilihan.",
      description:
        "Setiap proyek berangkat dari kebutuhan alur kerja nyata. Klik untuk membuka detail arsitektur dan hasilnya.",
      countLabel: "proyek",
      stepProblem: "Masalah",
      stepBuilt: "Yang dibangun",
      stepOutcome: "Hasil",
      roleLabel: "Peran",
      stackLabel: "Teknologi",
      liveDemo: "Demo Langsung",
      fullCaseStudy: "Studi Kasus Lengkap",
      sourceCode: "Kode Sumber",
      gallery: "Galeri",
      backToAll: "Kembali ke semua proyek",
      sampleDataNote: "Dibangun dengan data sampel untuk demonstrasi",
      previewOnly: "Hanya pratinjau",
      roleOverviewHeading: "Peran & Ringkasan",
      decisionsHeading: "Keputusan Teknis Frontend",
      featuresHeading: "Fitur yang Diimplementasikan",
      challengesHeading: "Tantangan",
      detailsHeading: "Tech Stack & Detail",
      statusLabel: "Status",
      linksLabel: "Tautan",
      interestedTitle: "Tertarik dengan proyek ini?",
      interestedBody:
        "Silakan hubungi saya jika ingin berdiskusi tentang implementasi frontend maupun kode sumbernya.",
      discussProject: "Diskusikan proyek ini",
    },
    activity: {
      eyebrow: "/aktivitas",
      titleLine1: "Aktivitas ngoding,",
      titleLine2: "tercatat di GitHub.",
      contributionsIn: "kontribusi pada",
      streakSuffix: " hari beruntun",
      contributionSingular: "kontribusi",
      contributionPlural: "kontribusi",
      noContributions: "Tidak ada kontribusi",
      publicSource: "Data publik langsung dari GitHub",
      graphqlSource: "Data langsung via GitHub GraphQL",
    },
    contact: {
      eyebrow: "/kontak",
      titleLine1: "Ada ide atau peluang?",
      titleLine2: "Yuk diskusi.",
      description:
        "Lowongan magang, proyek web frontend, atau sekadar ingin bertanya soal kode? Hubungi saya kapan saja—biasanya saya balas di hari yang sama.",
      waSub: "Tercepat",
      emailSubCopied: "Tersalin ke clipboard!",
      emailSubDefault: "Klik untuk salin",
      linkedinSub: "Profil profesional",
      githubSub: "Lihat repositori",
      chatStatus: "biasanya balas dalam < 24 jam",
      bubbleVisitor:
        "Halo Defrian, kami sedang mencari Frontend Developer untuk aplikasi web kami. Apakah tersedia semester ini?",
      bubbleReply:
        "Halo! Ya, saya tersedia. Silakan bagikan detail peran atau brief proyeknya di sini agar bisa langsung kita diskusikan.",
      placeholder: "Ceritakan singkat kebutuhan magang atau proyek Anda...",
      enterHint: "Tekan Enter untuk kirim • lanjut ke WhatsApp",
      sendBtn: "Kirim",
      topics: [
        {
          label: "Magang Frontend",
          text: "Halo Defrian, kami ada lowongan magang Frontend Developer dan ingin berdiskusi lebih lanjut.",
        },
        {
          label: "Buat Website",
          text: "Halo Defrian, saya sedang mencari frontend developer untuk membangun aplikasi web. Bisa diskusi?",
        },
        {
          label: "Kolaborasi",
          text: "Halo Defrian, saya tertarik berkolaborasi di proyek React / Next.js.",
        },
      ],
    },
    footer: {
      subtitle:
        "Defrian Bagus Dewanta Putra • Frontend Developer (Terbuka untuk Magang)",
      home: "Beranda",
      rights: "© 2026 Defrian Bagus Dewanta Putra. Hak cipta dilindungi.",
      builtWith: "Dibangun dengan Next.js & Tailwind CSS",
    },
  },
};

export const TIMELINE_ID_OVERRIDES: Record<string, LocalizedTimelineCopy> = {
  "edu-unair": {
    title: "D4 Teknik Informatika (Sarjana Terapan)",
    period: "Perkiraan Lulus: 2027",
    description: [
      "Mahasiswa aktif D4 Teknik Informatika dengan IPK saat ini 3,03 / 4,00.",
      "Meraih sertifikat IBM SkillsBuild: Dasar-Dasar Komputasi Awan (Apr 2026).",
      "Meraih sertifikat Cisco Networking Academy: Partner: NDG Linux Unhatched (Okt 2024).",
    ],
  },
  "pkl-experience": {
    title: "Frontend Developer Intern (PKL)",
    period: "15 Agu 2026 - 15 Nov 2026",
    description: [
      "Membangun 8+ fitur aplikasi web Learning Management System (LMS) dengan React, termasuk dashboard, form asesmen, rapor siswa, dan dashboard pemantauan kepala sekolah.",
      "Mengintegrasikan komponen UI frontend dengan backend Go REST API di dalam tim beranggotakan 7 orang (backend, QA, dan PM).",
      "Mengelola perubahan kode melalui Git pull request serta menyelesaikan laporan bug di sisi frontend.",
      "Menelusuri dan mendokumentasikan bug lintas lapisan di luar cakupan frontend untuk membantu tim QA melakukan troubleshooting.",
    ],
  },
  "kkn-bbk-8-2026": {
    title: "Ketua Kelompok KKN-BBK 8",
    period: "Jul 2026 - Agu 2026",
    description: [
      "Memimpin tim mahasiswa lintas fakultas (10 anggota) dalam merancang dan mengeksekusi program pengabdian masyarakat pada 4 bidang: kesehatan, ekonomi, pendidikan, dan lingkungan.",
      "Mengkoordinasikan perencanaan program, pengelolaan anggaran Rp10 juta, serta kolaborasi dengan perangkat Desa Nglanduk, kader Posyandu/PKK, dan SDN 01 & SDN 02 Nglanduk.",
      "Mengawal 9 program kerja termasuk pendampingan UMKM Go Digital, edukasi literasi keuangan & anti pinjol ilegal, pendampingan belajar (BERLIAN, SIAGA, LENTERA), serta pengolahan limbah/kompos ramah lingkungan.",
    ],
  },
  "pkm-kc-2026": {
    title: "Ketua Tim PKM-KC",
    period: "2026",
    description: [
      "Memimpin tim beranggotakan 5 mahasiswa dalam penyusunan proposal PKM-KC 2026 berjudul NutriFocus mengenai perhatian dan konsentrasi belajar siswa di SMAN 17 Surabaya.",
      "Mengkoordinasikan pengumpulan data primer melalui wawancara, observasi, dan kuesioner skala Likert kepada 13 siswa kelas XI.",
      "Menyusun analisis deskriptif dan inferensial pada 14 indikator dampak untuk mengevaluasi korelasinya terhadap kesiapan belajar.",
    ],
  },
  "org-psdm-himti": {
    title: "Kepala Pengembangan Sumber Daya Mahasiswa (PSDM)",
    period: "Jan 2025 - Des 2025",
    description: [
      "Memimpin divisi beranggotakan sekitar 8 orang untuk merencanakan dan menjalankan program pengembangan internal anggota.",
      "Menyelenggarakan kegiatan kaderisasi dan orientasi jurusan untuk 135 mahasiswa baru Teknik Informatika.",
    ],
  },
  "org-inisialisasi-himti": {
    title: "Koordinator Inisialisasi",
    period: "Apr 2024",
    description: [
      "Memimpin perencanaan dan pelaksanaan program orientasi mahasiswa baru.",
      "Mengkoordinasikan antar divisi panitia dan mengawal berjalannya rundown acara.",
    ],
  },
};

export const PROJECT_ID_OVERRIDES: Record<string, LocalizedProjectCopy> = {
  "studio-web-showcase": {
    tagline: "Katalog Demo & Konsep Web Interaktif Multi-Niche",
    description:
      "Etalase web interaktif yang menampilkan empat template konsep/demo lintas industri F&B, grooming, korporat, dan travel dengan filter kategori serta tautan konsultasi WhatsApp.",
    longDescription:
      "Studio Web Showcase adalah katalog konsep/demo yang dibangun menggunakan React, TypeScript, Tailwind CSS, dan Framer Motion. Menampilkan empat identitas visual berbeda—Kala Roastery (Kafe), Fort Worth (Barbershop), NEXA_SYS (Korporat), dan Wonder Tour (Travel)—yang dapat diakses lewat switcher terpadu.",
    problem:
      "Pemilik bisnis sering kesulitan membayangkan tampilan website hanya dari penjelasan lisan, sehingga dibutuhkan contoh interaktif yang memperlihatkan perbedaan desain tiap industri.",
    keyFrontendDecisions: [
      "Membangun katalog demo interaktif dengan React, TypeScript, Tailwind CSS, React Router, dan Framer Motion dilengkapi filter kategori (All, F&B, Grooming, Corporate, Travel) serta bar switcher di atas untuk berpindah antar 4 template dalam satu aplikasi.",
    ],
    challenges:
      "Menjaga tipografi, palet warna, dan gaya visual dari empat tema yang kontras—dari kafe editorial terang hingga tema gelap korporat dan barbershop—agar tidak saling bertabrakan di dalam satu React SPA.",
    result:
      "Katalog konsep interaktif dengan data sampel, sudah dideploy di demo-project-lovat-beta.vercel.app lengkap dengan source code di GitHub.",
    keyFeatures: [
      "4 template konsep/demo: Kafe (Kala Roastery), Barbershop (Fort Worth), Korporat (NEXA_SYS), dan Travel (Wonder Tour)",
      "Tab filter kategori interaktif (All, F&B, Grooming, Corporate, Travel) di Katalog Live Demo",
      "Bar switcher di bagian atas untuk berpindah instan antar keempat template konsep",
      "Tautan konsultasi WhatsApp terformat otomatis di navigasi dan floating bar",
      "Transisi halaman dan komponen yang halus menggunakan Framer Motion dan React Router",
    ],
  },
  "kalts-chrome": {
    tagline: "Etalase E-Commerce Streetwear Monokrom & Katalog Drop 01",
    description:
      "Website streetwear untuk KALT.CHROME menampilkan katalog Drop 01, halaman detail produk, galeri lookbook, panduan ukuran, dan alur checkout terintegrasi WhatsApp.",
    longDescription:
      "KALT.CHROME adalah aplikasi e-commerce Next.js App Router dengan estetika editorial streetwear ber-kontras tinggi. Memadukan banner hero full-bleed, kartu lookbook Drop 01, detail produk interaktif, tabel ukuran sentimeter, dan tombol pesan via WhatsApp.",
    problem:
      "Brand streetwear independen membutuhkan etalase katalog visual yang kuat agar pembeli dapat mengecek koleksi Drop 01, melihat referensi ukuran dalam cm, dan memesan langsung tanpa proses checkout yang rumit.",
    keyFrontendDecisions: [
      "Mendesain layout editorial kontras tinggi berbasis Next.js App Router, React, TypeScript, dan Tailwind CSS dengan katalog Drop 01, galeri lookbook, panduan ukuran terperinci, serta pemesanan langsung ke WhatsApp.",
    ],
    challenges:
      "Menjaga konsistensi tipografi monokrom yang tegas serta memastikan tabel ukuran (size guide) dan foto produk tetap mudah dibaca pada layar mobile maupun desktop.",
    result:
      "Etalase brand streetwear lengkap yang sudah live di kaltschrome.vercel.app dengan kode sumber terbuka di GitHub.",
    keyFeatures: [
      "Hero full-bleed bertema monokrom dengan CTA koleksi Drop 01",
      "Katalog produk dan grid lookbook interaktif lengkap dengan quick-view",
      "Halaman manifesto brand dalam layout tiga kolom",
      "Tabel panduan ukuran (size chart) boxy & heavyweight dalam sentimeter beserta instruksi perawatan",
      "Tautan pemesanan produk langsung ke WhatsApp",
    ],
  },
  "pabrika-one": {
    tagline: "Landing Page Solusi ERP Manufaktur & Pratinjau Modul Interaktif",
    description:
      "Platform web pengenalan ERP operasional untuk perusahaan manufaktur dan distribusi skala menengah di Jawa Timur (50–300 karyawan), menampilkan alur inventori multi-gudang, Bill of Materials (BOM), work order, hingga akuntansi.",
    longDescription:
      "PabrikaOne adalah aplikasi Next.js yang memvisualisasikan alur sistem ERP terpadu untuk sektor manufaktur, distribusi, dan jasa. Pengunjung dapat menelusuri simulasi alur kerja 6 tahap dari pesanan sales (SO-2041) hingga faktur pajak dan laporan bulanan, mengeksplorasi 7 tab modul ERP, membuka halaman solusi spesifik (/manufaktur, /distribusi, /jasa), serta menjadwalkan demo.",
    problem:
      "Banyak pabrik dan perusahaan distribusi skala menengah masih mencatat stok bahan baku, work order, HPP, dan laporan keuangan di spreadsheet terpisah, sehingga sulit membayangkan bagaimana satu sistem ERP menyatukan seluruh bagian.",
    keyFrontendDecisions: [
      "Membangun stepper proses 6 tahap interaktif (Pesanan, Bahan baku, Produksi, Pengiriman, Faktur, Laporan) dan eksplorer 7 modul ERP menggunakan Next.js App Router, React, TypeScript, dan Tailwind CSS.",
      "Menyusun halaman solusi khusus industri (/manufaktur, /distribusi, /jasa) lengkap dengan diagram alur BOM, kontrol stok multi-gudang, serta formulir jadwal demo dengan validasi Zod.",
    ],
    challenges:
      "Menerjemahkan alur domain ERP yang kompleks—seperti Bill of Materials, progres work order, ekspor faktur pajak, dan mutasi bank—menjadi pratinjau visual interaktif yang ringkas dan mudah dipahami calon klien.",
    result:
      "Website showcase ERP Next.js multi-halaman yang sudah live di pabrika-one.vercel.app lengkap dengan source code di GitHub.",
    keyFeatures: [
      "Pratinjau tabel Daftar Perintah Kerja interaktif (SO-2041 / WO-1042) langsung di hero",
      "Garis proses 6 tahap dari meja sales, bahan baku, produksi, hingga laporan keuangan",
      "Eksplorer 7 modul ERP bertahap dengan simulasi tabel Bill of Materials (BOM)",
      "Halaman khusus solusi industri (/manufaktur, /distribusi, /jasa) dengan diagram alur sistem",
      "Formulir jadwal demo bervalidasi Zod, persetujuan UU PDP, serta integrasi tautan WhatsApp",
    ],
  },
  "arka-arsitektur": {
    tagline: "Website Profil & Portofolio Studio Arsitektur & Desain Interior Tropis",
    description:
      "Website studio arsitektur dan desain interior tropis untuk wilayah Sidoarjo dan Surabaya, dilengkapi video hero, filter 7 proyek portofolio, halaman detail proyek dinamis, serta wizard konsultasi 4 langkah.",
    longDescription:
      "Arka Ruang Studio adalah website profil berbasis Next.js App Router yang dirancang untuk firma arsitektur iklim tropis. Menggabungkan tipografi editorial yang hangat dan video latar dengan kontrol jeda, grid portofolio berfilter kategori, halaman studi kasus dinamis /proyek/[slug], alur kerja 6 tahap, dan formulir pengajuan konsultasi 4 langkah dengan validasi Zod.",
    problem:
      "Website studio arsitektur sering kali tampil statis sehingga belum menyampaikan atmosfer ruang sekaligus kejelasan tahapan kerja studio dari survei lahan hingga serah terima.",
    keyFrontendDecisions: [
      "Merancang antarmuka editorial dengan Next.js, TypeScript, Tailwind CSS, dan Motion mencakup kontrol jeda video latar hero, rute dinamis /proyek/[slug], serta filter portofolio (Semua, Residensial, Interior, Komersial, Renovasi & Masterplan).",
      "Membangun wizard konsultasi awal 4 langkah (jenis klien, layanan, jadwal/lokasi, dan kontak) memakai Radix UI, React Day Picker, serta validasi Zod.",
    ],
    challenges:
      "Menyeimbangkan tampilan foto arsitektur layar penuh dan pemutaran video latar agar tetap ringan, responsif, dan menjaga keterbacaan tipografi maupun aksesibilitas form multi-langkah.",
    result:
      "Website studio arsitektur live di arka-arsitektur-comprof.vercel.app lengkap dengan halaman detail proyek dan source code di GitHub.",
    keyFeatures: [
      "Hero arsitektur full-bleed dengan tombol jeda video dan sorotan proyek unggulan",
      "Galeri 7 proyek dengan filter kategori Residensial, Interior, Komersial, dan Renovasi & Masterplan",
      "Halaman detail proyek dinamis (/proyek/[slug]) menampilkan brief ruang, lokasi, dan galeri",
      "Timeline interaktif 6 tahap proses kerja studio dari konsultasi awal hingga serah terima",
      "Wizard penjadwalan konsultasi 4 langkah berbasis Radix UI, React Day Picker, dan Zod",
    ],
  },
  "kasara": {
    tagline: "PWA Manajemen Keuangan Pribadi & AI Receipt Scanner",
    description:
      "Aplikasi web mobile-first (PWA) untuk mencatat dan memantau arus kas pribadi dalam IDR (WIB), dilengkapi Supabase Auth & Postgres RLS, target budget kategori, ekspor CSV, PIN keamanan 6 digit, dan pemindai struk AI.",
    longDescription:
      "KASARA adalah Progressive Web App (PWA) manajemen keuangan pribadi berbasis React, Vite, React Router, dan Supabase. Dirancang khusus untuk mata uang Rupiah (IDR) dan zona waktu Asia/Jakarta, mencakup ringkasan kas bulanan, target budget kategori, pencarian riwayat transaksi + ekspor CSV, proteksi PIN 6 digit, serta fitur AI Receipt Scanner berbasis Edge Function dan Claude AI.",
    problem:
      "Mencatat pengeluaran harian dalam Rupiah sering terasa merepotkan jika seluruh item belanja harus diketik manual di HP dan detail struk keburu hilang.",
    keyFrontendDecisions: [
      "Membangun PWA mobile-first berbasis React + Vite + React Router dengan 4 navigasi utama (Home, Scan, History, Settings), format Rupiah (IDR), dan zona waktu Asia/Jakarta.",
      "Mengintegrasikan Supabase Auth (Login, Register, Lupa Password), PostgreSQL dengan Row-Level Security (RLS) & RPC ringkasan bulanan, kunci PIN keamanan 6 digit, ekspor CSV, dan Edge Function AI Receipt Scanner dengan kuota harian.",
    ],
    challenges:
      "Memastikan kompresi foto struk di sisi klien tetap di bawah 5 MB sebelum dikirim ke Edge Function AI Receipt Scanner, serta memproses gambar secara sementara tanpa penyimpanan permanen.",
    result:
      "Aplikasi PWA keuangan pribadi live di kasara-three.vercel.app terhubung ke Supabase Live, dengan kode sumber di GitHub.",
    keyFeatures: [
      "Alur autentikasi Supabase Auth lengkap: Login (/login), Daftar Akun (/register), dan Lupa Password",
      "Dashboard ringkasan kas bulanan menampilkan sisa dana, persentase pemakaian, total pemasukan & pengeluaran",
      "AI Receipt Scanner (/scan) dengan kompresi otomatis (JPEG/PNG/WEBP ≤ 5 MB) & kuota 10/10 per hari",
      "Riwayat transaksi (/history) dengan pencarian instan, filter tipe/tanggal/kategori, dan tombol Ekspor CSV",
      "Target budget bulanan, grafik batang pengeluaran per kategori, serta PIN keamanan 6 digit untuk ubah password",
    ],
  },
  "po-matahari-trans": {
    tagline: "Landing Page Sewa Bus Pariwisata Antar Kota & Booking WhatsApp",
    description:
      "Aplikasi web charter bus pariwisata untuk PO. Matahari Trans dengan filter kategori armada interaktif, cek jadwal & rute antar kota, serta konfirmasi pesanan ke WhatsApp tanpa DP.",
    longDescription:
      "Dibuat untuk PT Matahari Bersinar Abadi Indonesia (PO. Matahari Trans) yang berbasis di Boyolali/Solo, aplikasi Next.js ini menjadi pusat informasi digital untuk outing perusahaan, study tour sekolah, hingga rombongan keluarga. Pengunjung bisa mengecek rute antar kota, menyaring unit 14–50 kursi, meninjau standar keselamatan, dan mengirim detail pemesanan terformat langsung ke WhatsApp Admin.",
    problem:
      "Calon penyewa bus rombongan kerap kesulitan mengecek kapasitas armada, fasilitas interior, dan rute keberangkatan sebelum menghubungi admin, sehingga memicu tanya-jawab berulang.",
    keyFrontendDecisions: [
      "Membangun widget Cek Jadwal & Konfirmasi Pesanan yang mengumpulkan kota asal, tujuan, tanggal berangkat, durasi, tipe armada, serta jumlah peserta lalu memformat tautan pesan WhatsApp terstruktur secara otomatis.",
    ],
    challenges:
      "Merancang alur pemesanan tanpa hambatan (tanpa pembayaran DP di web) namun tetap memastikan admin menerima data rute, tanggal, dan tipe unit yang lengkap pada setiap pesan WhatsApp.",
    result:
      "Landing page Next.js 16 & Tailwind CSS multi-section lengkap dengan filter armada interaktif dan tautan konfirmasi WhatsApp otomatis; source code tersedia di GitHub.",
    keyFeatures: [
      "Form interaktif Cek Jadwal & Rute yang menghasilkan pesan WhatsApp terformat otomatis",
      "Katalog armada dengan filter kategori: Big Bus (50 Seat), Medium Bus (32–35 Seat), dan Minibus (14–19 Seat)",
      "Kartu jadwal rute antar kota lengkap dengan estimasi waktu tempuh dan tombol konfirmasi rute",
      "Informasi fasilitas kabin, standar keselamatan (Hino RM 280 ABS, APAR, pintu darurat), dan FAQ accordion",
      "Navbar sticky responsif dengan mobile drawer dan CTA langsung ke WhatsApp Admin",
    ],
  },
  "pos-kopiku": {
    tagline: "Prototipe Sistem Kasir (POS) & Manajemen Kafe",
    description:
      "Aplikasi Point of Sale (POS) dengan data sampel untuk mendemonstrasikan alur kasir kedai kopi, manajemen katalog menu, pelacakan meja QR, dan analitik laba pemilik.",
    longDescription:
      "POS-KOPIKU adalah prototipe sistem kasir kafe yang mencakup terminal kasir dengan filter kategori dan keranjang dine-in/take-away, pengelolaan stok dan varian menu, manajemen meja QR, kunci PIN Owner 4-digit, serta dashboard laporan pendapatan, HPP, dan laba kotor 12 bulan.",
    problem:
      "Kafe skala kecil membutuhkan layar kasir yang cepat untuk mencatat pesanan beserta kategori dan variannya, sekaligus menjaga agar laporan omzet, HPP, dan laba kotor tetap terlindung dari akses staf kasir biasa.",
    keyFrontendDecisions: [
      "Memisahkan workspace menjadi tab terfokus (Kasir, Katalog Menu, Meja & QR, Laporan & Laba) dengan Next.js App Router, React, TypeScript, dan Tailwind CSS; memakai Zustand untuk state keranjang, Dexie.js (IndexedDB) + Supabase untuk persistensi, serta layar kunci PIN 4-digit untuk halaman owner.",
    ],
    challenges:
      "Menjaga sinkronisasi katalog menu, mode stok, pilihan varian, pilihan meja, dan kalkulasi subtotal di layar kasir sambil memisahkan akses laporan keuangan pemilik melalui proteksi PIN.",
    result:
      "Prototipe POS fungsional yang sudah dideploy di pos-kopiku.vercel.app: mencakup terminal kasir, manajemen menu & stok, meja QR, kunci PIN, dan grafik penjualan 12 bulan.",
    keyFeatures: [
      "Terminal kasir dengan tab kategori, pencarian menu, toggle dine-in/take-away, dan pilih meja",
      "Manajemen katalog menu lengkap dengan mode stok dan dukungan varian",
      "Ringkasan meja & token QR self-order (status terisi vs tersedia)",
      "Layar kunci PIN Owner 4-digit untuk melindungi laporan keuangan",
      "Dashboard analitik pemilik berisi pendapatan, HPP (COGS), laba kotor, dan grafik batang 12 bulan",
    ],
  },
  "salon-crm": {
    tagline: "Platform Konsep Booking & Manajemen Klinik Kecantikan",
    description:
      "Demo manajemen klinik dan reservasi janji temu untuk klinik estetika, menghadirkan katalog perawatan, booking mandiri tanpa login, dan dashboard jadwal admin.",
    longDescription:
      "Dibangun dengan Next.js App Router, TypeScript, Prisma, dan PostgreSQL, AestheticCRM mendemonstrasikan tiga alur utama klinik: katalog layanan publik, alur booking mandiri 4 langkah yang mencegah jadwal bentrok, serta portal admin internal untuk pelacakan status reservasi dan tindak lanjut WhatsApp.",
    problem:
      "Pelanggan sering enggan melakukan reservasi jika dipaksa membuat akun terlebih dahulu, sementara klinik perlu mencegah bentrok jadwal terapis dan memantau status reservasi dengan mudah.",
    keyFrontendDecisions: [
      "Membagi aplikasi menjadi tiga alur: etalase layanan publik, form booking 4 langkah tanpa login (perawatan, terapis & tanggal, jam tersedia, nama & WhatsApp) menggunakan Zod, serta portal admin dengan Prisma & PostgreSQL untuk validasi ketersediaan slot.",
    ],
    challenges:
      "Merancang form booking multi-langkah yang tetap ringkas tanpa kewajiban login, sambil tetap memvalidasi slot terapis secara akurat terhadap database agar tidak terjadi jadwal ganda.",
    result:
      "Platform reservasi dan mini-CRM demo dengan data sampel (GlowLab Aesthetic Clinic): etalase layanan, booking 4 langkah anti-bentrok, serta dashboard filter status admin (Pending, Confirmed, Completed, Cancelled).",
    keyFeatures: [
      "Katalog perawatan publik dengan filter kategori, harga, durasi, dan profil terapis",
      "Alur booking mandiri 4 langkah tanpa perlu registrasi akun pasien",
      "Mencegah jadwal ganda melalui pengecekan ketersediaan terapis dan slot waktu",
      "Membuat tautan WhatsApp terformat otomatis untuk konsultasi dan konfirmasi janji temu",
      "Dashboard admin untuk filter status reservasi serta pengelolaan layanan dan terapis",
    ],
  },
  "jelajah-trip": {
    tagline: "Prototipe Platform Open Trip & Pemesanan Wisata Indonesia",
    description:
      "Prototipe platform pemesanan wisata yang dibangun dengan backend Go Fiber dan frontend React, menghadirkan eksplorasi destinasi, pencarian tanggal/peserta, dan autentikasi pengguna.",
    longDescription:
      "Jelajah Trip adalah aplikasi konsep pemesanan open-trip dengan arsitektur terpisah antara Go Fiber REST API, database PostgreSQL, dan frontend React. Menampilkan galeri destinasi kurasi Indonesia, filter pencarian di hero, serta alur login dan pengecekan pesanan berbasis JWT.",
    problem:
      "Wisatawan yang mencari paket open-trip di Indonesia membutuhkan katalog yang jelas serta cara cepat menyaring destinasi berdasarkan lokasi, tanggal keberangkatan, dan jumlah peserta.",
    keyFrontendDecisions: [
      "Membangun frontend terpisah dengan React, TypeScript, dan Tailwind CSS yang terhubung ke REST API Go (Fiber) dan PostgreSQL, menempatkan bar pencarian langsung di hero serta mengimplementasikan halaman login dan registrasi berbasis sesi JWT.",
    ],
    challenges:
      "Menjaga konsistensi koneksi frontend React dengan endpoint REST Go, termasuk pengelolaan state autentikasi JWT dan sinkronisasi hasil filter pencarian destinasi.",
    result:
      "Prototipe platform travel dengan data sampel wisata Indonesia, lengkap dengan source code di GitHub.",
    keyFeatures: [
      "Landing page dengan bar pencarian destinasi, tanggal keberangkatan, dan jumlah peserta",
      "Katalog destinasi kurasi Indonesia (Raja Ampat, Labuan Bajo, Bromo, Nusa Penida, Danau Toba, Yogyakarta)",
      "Alur autentikasi pengguna (login dan registrasi) berbasis sesi JWT",
      "Frontend React terpisah yang berkomunikasi dengan Go Fiber REST API dan PostgreSQL",
      "Tata letak responsif untuk perangkat desktop dan mobile",
    ],
  },
};
