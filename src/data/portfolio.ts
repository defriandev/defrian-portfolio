import {
  Project,
  SkillGroup,
  TimelineItem,
  CertificateItem,
  ContactInfo,
  RecommendationItem,
  ClientWorkItem,
} from "@/types";

export const CONTACT_INFO: ContactInfo = {
  email: "defrianbagus1@gmail.com",
  whatsappUrl: "https://wa.me/62859183875494",
  whatsappDisplay: "+62 859-1838-75494",
  githubUrl: "https://github.com/defriandev",
  githubHandle: "@defriandev",
  linkedinUrl: "https://linkedin.com/in/defrian",
};

export const PROJECTS: Project[] = [
  {
    slug: "studio-web-showcase",
    title: "Studio Web Showcase",
    tagline: "Interactive Multi-Niche Concept & Demo Catalog",
    description:
      "An interactive web showcase presenting four concept/demo templates across F&B, grooming, corporate, and travel niches with category filtering and WhatsApp inquiry links.",
    longDescription:
      "Studio Web Showcase is a concept/demo catalog built with React, TypeScript, Tailwind CSS, and Framer Motion. It demonstrates four distinct visual directions—Kala Roastery (Cafe), Fort Worth (Barbershop), NEXA_SYS (Company), and Wonder Tour (Travel)—accessible through a unified demo switcher and filterable catalog.",
    status: "Completed",
    demoStatus: "live",
    role: "Frontend Developer",
    problem:
      "Business owners find it hard to imagine a website from a verbal description, so they need interactive examples that show how design differs by industry.",
    keyFrontendDecisions: [
      "Built an interactive demo catalog with React, TypeScript, Tailwind CSS, React Router, and Framer Motion, with category filters (All, F&B, Grooming, Corporate, Travel) and a top switcher bar to move between four concept demos in one app. Created four distinct visual identities in a single codebase: Kala Roastery (café), Fort Worth (barbershop), NEXA_SYS (corporate), and Wonder Tour (travel), each with a WhatsApp consultation link.",
    ],
    challenges:
      "Keeping typography, color palettes, and styling of four contrasting themes, from a light editorial café to dark corporate and barbershop themes, from clashing inside one React SPA.",
    result:
      "An interactive concept catalog with sample data, deployed at demo-project-lovat-beta.vercel.app, with source code on GitHub.",
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vite",
      "React Router",
    ],
    keyFeatures: [
      "4 concept/demo templates: Cafe (Kala Roastery), Barbershop (Fort Worth), Company (NEXA_SYS), and Travel (Wonder Tour)",
      "Interactive category filter tabs (All, F&B, Grooming, Corporate, Travel) in Katalog Live Demo",
      "Top demo switcher bar allowing instant navigation between the four concept templates",
      "Pre-filled WhatsApp consultation links integrated into the navigation and floating bar",
      "Smooth page and component transitions powered by Framer Motion and React Router",
    ],
    liveUrl: "https://demo-project-lovat-beta.vercel.app/",
    repoUrl: "https://github.com/defriandev/demo-project",
    // TODO: Optional previewVideo ({ src: "/videos/studio-web-showcase.mp4", type: "video/mp4" })
    fallbackImage: "/images/projects/studio-web-showcase.svg",
    screenshots: [
      {
        src: "/images/projects/studio-web-showcase-desktop.png",
        alt: "Studio Web Showcase landing page with headline and Katalog Live Demo category filter tabs",
        caption: "Main Concept Showcase & Katalog Live Demo (Desktop)",
        device: "desktop",
        width: 1280,
        height: 676,
      },
      {
        src: "/images/projects/studio-web-showcase-cafe.jpg",
        alt: "Kala Roastery cafe concept demo template with warm serif typography and menu buttons",
        caption: "01 / Cafe — Kala Roastery Concept Demo",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/studio-web-showcase-barber.jpg",
        alt: "Fort Worth barbershop concept demo template with dark brick background and booking CTA",
        caption: "02 / Barbershop — Fort Worth Concept Demo",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/studio-web-showcase-company.png",
        alt: "NEXA_SYS corporate concept demo template with dark theme and metric cards",
        caption: "03 / Company — NEXA_SYS Concept Demo",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/studio-web-showcase-travel.jpg",
        alt: "Wonder Tour travel concept demo template with split-screen ocean photo and serif headline",
        caption: "04 / Travel — Wonder Tour Concept Demo",
        device: "desktop",
        width: 1024,
        height: 540,
      },
    ],
    featured: true,
  },
  {
    slug: "kalts-chrome",
    title: "KALT.CHROME",
    tagline: "Streetwear Catalog & Lookbook Concept",
    description:
      "A monochrome editorial streetwear catalog and lookbook web application built with sample product data, featuring category filtering, live SKU search, a Quick View drawer, and a localStorage shopping cart with pre-filled WhatsApp checkout links.",
    longDescription:
      "KALT.CHROME is a static client-side catalog and lookbook concept for an independent streetwear drop. Built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, and Framer Motion, it pairs high-contrast monochrome editorial typography with interactive product filtering, size and material inspection, and browser-persisted cart management via useSyncExternalStore and localStorage.",
    status: "Completed",
    demoStatus: "live",
    role: "Frontend Developer",
    problem:
      "Local apparel catalog sites often rely on generic e-commerce templates and require backend logins just to browse sizing, materials, and place an inquiry.",
    keyFrontendDecisions: [
      "Built a static client-side catalog using Next.js App Router, React 19, TypeScript, Tailwind CSS v4, and Framer Motion without backend or login complexity. Implemented category filtering, live search by name or SKU, a Quick View drawer with size charts and material specs, and a Mini Cart drawer persisted in localStorage via useSyncExternalStore that generates pre-filled WhatsApp order messages.",
    ],
    challenges:
      "Keeping browser-persisted cart state synchronized across components without React hydration mismatches, while keeping masked text reveals and scroll parallax smooth on GPU-composited transform and opacity properties.",
    result:
      "A deployed monochrome streetwear catalog and lookbook prototype with sample data, live at kaltschrome.vercel.app, with source code on GitHub.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    keyFeatures: [
      "Editorial hero with masked text reveal, scroll parallax visuals, and hover-pausable marquee",
      "Interactive product catalog with category filters (ALL, BOXY FIT, HEAVYWEIGHT, CHROME SERIES) and live name/SKU search",
      "Slide-in Quick View drawer with studio gallery, M-XXL size selector, material specs, and size chart",
      "Mini Cart drawer persisted in localStorage via useSyncExternalStore with quantity controls and total calculation",
      "Pre-filled WhatsApp order links for single-item inquiries and multi-item cart checkout",
    ],
    liveUrl: "https://kaltschrome.vercel.app/",
    repoUrl: "https://github.com/defriandev/Kalts-Chrome",
    fallbackImage: "/images/projects/kalts-chrome.svg",
    screenshots: [
      {
        src: "/images/projects/kalts-chrome-desktop.jpg",
        alt: "KALT.CHROME dark monochrome editorial hero with bold Heavyweight Graphic Tees headline and two model visuals",
        caption: "Editorial Hero — Drop 01 Archive (Desktop)",
        device: "desktop",
        width: 1024,
        height: 536,
      },
      {
        src: "/images/projects/kalts-chrome-catalog.jpg",
        alt: "KALT.CHROME interactive catalog showing category filter tabs, SKU search bar, and four graphic tee product cards",
        caption: "Interactive Catalog & Category Filters (Desktop)",
        device: "desktop",
        width: 1024,
        height: 536,
      },
      {
        src: "/images/projects/kalts-chrome-lookbook.jpg",
        alt: "KALT.CHROME Drop 01 lookbook grid displaying numbered look cards with quick view actions",
        caption: "Drop 01 Lookbook Grid (Desktop)",
        device: "desktop",
        width: 1024,
        height: 536,
      },
      {
        src: "/images/projects/kalts-chrome-about.jpg",
        alt: "KALT.CHROME brand manifesto section explaining identity, vision, and mission in a three-column monochrome layout",
        caption: "Brand Manifesto & Identity Pillars (Desktop)",
        device: "desktop",
        width: 1024,
        height: 536,
      },
      {
        src: "/images/projects/kalts-chrome-sizeguide.png",
        alt: "KALT.CHROME boxy and heavyweight size chart table in centimeters with care instructions and footer links",
        caption: "Size Guide Table & Footer (Desktop)",
        device: "desktop",
        width: 1024,
        height: 536,
      },
    ],
    featured: true,
  },
  {
    slug: "pabrika-one",
    title: "PabrikaOne",
    tagline: "Manufacturing ERP Solution & Interactive Module Preview",
    description:
      "An operational ERP landing and interactive product walkthrough for East Java SME manufacturers (50–300 employees), showcasing multi-warehouse inventory, Bill of Materials (BOM), work orders, and accounting workflows.",
    longDescription:
      "PabrikaOne is a Next.js web platform presenting an integrated manufacturing, distribution, and services ERP system. Visitors can step through an interactive 6-stage order-to-report pipeline (Sales Order SO-2041 to tax invoice & accounting), explore 7 modular ERP tabs with Bill of Materials previews, inspect industry-specific workflow pages (/manufaktur, /distribusi, /jasa), and submit a demo request.",
    status: "Completed",
    demoStatus: "live",
    role: "Frontend Developer",
    problem:
      "SME factories and distributors often track raw materials, work orders, COGS, and financial reports across disconnected spreadsheets, making it hard to understand how one ERP connects every department.",
    keyFrontendDecisions: [
      "Built an interactive 6-stage process stepper (Pesanan, Bahan baku, Produksi, Pengiriman, Faktur, Laporan) and 7-module explorer (Produksi, Inventori, Akuntansi, Pembelian, Penjualan, HR & Payroll, Proyek) with Next.js App Router, React, TypeScript, and Tailwind CSS.",
      "Implemented dedicated industry route views (/manufaktur, /distribusi, /jasa) illustrating BOM allocation, multi-warehouse stock control, and project billing flows alongside a Zod-validated demo request form.",
    ],
    challenges:
      "Translating complex ERP domain concepts—Bill of Materials, work order progress, tax invoice export, and bank reconciliation—into clear, interactive UI previews that decision-makers can inspect in seconds.",
    result:
      "A deployed multi-route Next.js ERP showcase live at pabrika-one.vercel.app with source code hosted on GitHub.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "Lucide React",
    ],
    keyFeatures: [
      "Interactive hero Work Order table preview (SO-2041 / WO-1042) with status highlights",
      "6-stage end-to-end order lifecycle tracker from sales desk to monthly financial reporting",
      "7-tab modular ERP showcase with live Bill of Materials (BOM) & stock allocation tables",
      "Dedicated vertical solution pages (/manufaktur, /distribusi, /jasa) with system flow diagrams",
      "Zod-validated demo booking form with UU PDP consent & pre-filled WhatsApp inquiry links",
    ],
    liveUrl: "https://pabrika-one.vercel.app/",
    repoUrl: "https://github.com/defriandev/PabrikaOne-Solution",
    fallbackImage: "/images/projects/pabrika-desktop.png",
    screenshots: [
      {
        src: "/images/projects/pabrika-desktop.png",
        alt: "PabrikaOne ERP hero section with manufacturing headline and interactive Daftar Perintah Kerja SO-2041 table",
        caption: "Hero & Work Order Tracker Preview (Desktop)",
        device: "desktop",
        width: 1280,
        height: 676,
      },
      {
        src: "/images/projects/pabrika-manufaktur.png",
        alt: "PabrikaOne Manufaktur solution page illustrating BOM recipe, Work Order WO-1042, and linked accounting",
        caption: "Manufacturing Solution & BOM Flow (/manufaktur)",
        device: "desktop",
        width: 1280,
        height: 676,
      },
      {
        src: "/images/projects/pabrika-distribusi.png",
        alt: "PabrikaOne Distribusi solution page showing multi-warehouse stock control across Surabaya, Sidoarjo, and Gresik",
        caption: "Multi-Warehouse Distribution Flow (/distribusi)",
        device: "desktop",
        width: 1280,
        height: 676,
      },
      {
        src: "/images/projects/pabrika-jasa.png",
        alt: "PabrikaOne Jasa solution page displaying project execution, HR payroll, and billing workflow",
        caption: "Services Project & Billing Flow (/jasa)",
        device: "desktop",
        width: 1280,
        height: 676,
      },
    ],
    featured: true,
  },
  {
    slug: "arka-arsitektur",
    title: "Arka Ruang Studio",
    tagline: "Tropical Architecture & Interior Design Studio Platform",
    description:
      "An editorial architecture and interior design studio showcase built for tropical living in Sidoarjo and Surabaya, featuring a video hero, filterable 7-project portfolio, dynamic project case pages, and a 4-step consultation wizard.",
    longDescription:
      "Arka Ruang Studio is a Next.js App Router web experience tailored for a tropical architecture firm. It pairs warm editorial typography and a toggleable hero ambient video with a category-filtered portfolio grid, individual /proyek/[slug] detail pages, a 6-stage interactive work-process timeline, and a 4-step project consultation form validated with Zod.",
    status: "Completed",
    demoStatus: "live",
    role: "Frontend Developer",
    problem:
      "Architecture studio websites often feel static and fail to communicate both visual atmosphere and the step-by-step client journey from land survey to handover.",
    keyFrontendDecisions: [
      "Built an editorial Next.js, TypeScript, Tailwind CSS, and Motion interface featuring a hero ambient video pause/play control, dynamic /proyek/[slug] portfolio pages, and category filters (Semua, Residensial, Interior, Komersial, Renovasi & Masterplan).",
      "Engineered a 4-step consultation intake wizard (project type, scope, location/schedule, and contact) using Radix UI, React Day Picker, and Zod validation.",
    ],
    challenges:
      "Balancing full-bleed architectural imagery and ambient video playback with crisp typography, responsive navigation, and accessible multi-step form controls.",
    result:
      "A live tropical architecture studio showcase deployed at arka-arsitektur.vercel.app, complete with dynamic project pages and source code on GitHub.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Motion",
      "Zod",
      "Radix UI",
    ],
    keyFeatures: [
      "Full-bleed architectural hero with video pause/play toggle and featured project spotlight",
      "Filterable 7-project portfolio across Residential, Interior, Commercial, and Masterplan categories",
      "Dynamic case-study pages (/proyek/[slug]) showcasing architectural briefs, location, and visuals",
      "Interactive 6-stage studio process timeline from initial consultation to handover",
      "4-step consultation scheduler with Radix UI, React Day Picker, and Zod validation",
    ],
    liveUrl: "https://arka-arsitektur.vercel.app/",
    repoUrl: "https://github.com/defriandev/ARKA-Arsitektur-Comprof",
    fallbackImage: "/images/projects/arka-arsitektur-desktop.png",
    screenshots: [
      {
        src: "/images/projects/arka-arsitektur-desktop.png",
        alt: "Arka Ruang Studio editorial hero with tropical architecture photo, video control, and Rumah Teras Angin spotlight",
        caption: "Editorial Hero & Featured Project Spotlight (Desktop)",
        device: "desktop",
        width: 1280,
        height: 676,
      },
      {
        src: "/images/projects/arka-arsitektur-portfolio.png",
        alt: "Arka Ruang Studio two-column architectural portfolio grid showcasing Rumah Teras Angin and Kedai Lengkung",
        caption: "Selected Works Grid — Tropical Architecture Showcase",
        device: "desktop",
        width: 1280,
        height: 676,
      },
      {
        src: "/images/projects/arka-arsitektur-konsultasi.png",
        alt: "Arka Ruang Studio 4-step consultation request wizard with client type and service selectors",
        caption: "4-Step Consultation Request Wizard (Langkah 1–4)",
        device: "desktop",
        width: 1280,
        height: 676,
      },
      {
        src: "/images/projects/arka-arsitektur-rumah.png",
        alt: "Arka Ruang Studio residential project detail page for Rumah Teras Angin in Buduran, Sidoarjo",
        caption: "Residential Case Study — Rumah Teras Angin",
        device: "desktop",
        width: 1280,
        height: 676,
      },
      {
        src: "/images/projects/arka-arsitektur-kedai.png",
        alt: "Arka Ruang Studio commercial architecture detail page for Kedai Lengkung in Gubeng, Surabaya",
        caption: "Commercial Case Study — Kedai Lengkung",
        device: "desktop",
        width: 1280,
        height: 676,
      },
    ],
    featured: true,
  },
  {
    slug: "po-matahari-trans",
    title: "PO. Matahari Trans",
    tagline: "Intercity Charter Bus Landing Page & WhatsApp Booking",
    description:
      "A tourism bus charter web application for PO. Matahari Trans featuring interactive fleet category filtering, intercity schedule & route lookup, and formatted WhatsApp booking confirmation without upfront DP.",
    longDescription:
      "Built for PT Matahari Bersinar Abadi Indonesia (PO. Matahari Trans) based in Boyolali/Solo, this Next.js application serves as a digital booking hub for corporate outings, school study tours, and family charters. Visitors can check intercity routes, filter bus units from 14 to 50 seats, inspect interior/safety specifications, and send structured booking inquiries directly to WhatsApp Admin.",
    status: "Completed",
    demoStatus: "coming-soon",
    role: "Frontend Developer",
    problem:
      "Prospective group charter customers often struggle to check fleet capacities, interior facilities, and intercity route availability before contacting an operator, causing repetitive manual Q&A for admins.",
    keyFrontendDecisions: [
      "Built a Quick Schedule & Route Confirmation widget that collects origin, destination, departure date, duration, fleet type, and passenger count, then formats a structured WhatsApp inquiry URL via a dedicated message builder.",
      "Implemented an interactive Fleet Showcase with category filter tabs (Semua Armada, Big Bus 50 Seat, Medium Bus 32–35 Seat, Minibus 14–19 Seat) and per-unit WhatsApp confirmation actions.",
      "Organized modular data files (fleet, routes, testimonials, FAQ) and responsive sections including safety standards, booking steps, and a mobile drawer navbar.",
    ],
    challenges:
      "Designing a frictionless booking flow that eliminates upfront payment steps while ensuring admins receive complete route, date, and unit details in every WhatsApp message.",
    result:
      "A complete multi-section Next.js 16 & Tailwind CSS landing page with interactive fleet filtering and automated WhatsApp confirmation links; source code is hosted on GitHub.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Lucide React",
    ],
    keyFeatures: [
      "Interactive Quick Schedule & Route Confirmation form generating pre-filled WhatsApp messages",
      "Filterable Fleet Showcase covering Big Bus (50 Seat), Medium Bus (32–35 Seat), and Minibus (14–19 Seat)",
      "Intercity route schedule cards with travel estimates and direct route confirmation links",
      "Interior facilities, safety standards (Hino RM 280 ABS, APAR, emergency exits), and FAQ accordion",
      "Responsive sticky navbar with mobile drawer and direct WhatsApp Admin CTA",
    ],
    liveUrl: undefined,
    repoUrl: "https://github.com/defriandev/PO-MatahariTrans",
    fallbackImage: "/images/projects/po-matahari-trans.svg",
    screenshots: [
      {
        src: "/images/projects/po-matahari-trans-desktop.jpg",
        alt: "PO. Matahari Trans hero section with Grey Bus Signature visual and Cek Jadwal & Konfirmasi Pesanan widget",
        caption: "Hero & Quick Schedule WhatsApp Confirmation (Desktop)",
        device: "desktop",
        width: 1024,
        height: 535,
      },
      {
        src: "/images/projects/po-matahari-trans-routes.jpg",
        alt: "PO. Matahari Trans intercity routes from Boyolali and Solo with region filter tabs and WhatsApp confirmation buttons",
        caption: "Intercity Routes & Region Filter (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/po-matahari-trans-features.png",
        alt: "PO. Matahari Trans service standards grid highlighting modern fleet, no-DP booking, cabin entertainment, and safety",
        caption: "Service Standards & Key Advantages (Desktop)",
        device: "desktop",
        width: 1024,
        height: 536,
      },
    ],
    featured: true,
  },
  {
    slug: "pos-kopiku",
    title: "POS-KOPIKU",
    tagline: "Point of Sale & Cafe Management System Prototype",
    description:
      "A Point of Sale (POS) web application built with sample data to demonstrate coffee shop cashier workflows, menu catalog management, QR table tracking, and owner profit analytics.",
    longDescription:
      "POS-KOPIKU is a demonstration POS workspace for a cafe workflow. It features a cashier terminal with category filters and dine-in/take-away order carts, menu item creation with stock and variant options, QR table management, a 4-digit Owner PIN lock, and an owner analytics view showing revenue, COGS (HPP), and gross profit charts.",
    status: "Completed",
    demoStatus: "live",
    role: "Frontend Developer",
    problem:
      "Small cafés need a cashier screen that records orders quickly, including menu categories and variants, while keeping revenue, cost (COGS), and gross profit reports away from regular cashier staff.",
    keyFrontendDecisions: [
      "Split the workspace into focused tabs (Cashier, Menu Catalog, Tables & QR, Reports & Profit) with Next.js App Router, React, TypeScript, and Tailwind CSS. Used Zustand for cart state (dine-in or take-away, table selection, order items) so the cashier screen stays responsive without reloads, with Dexie.js (IndexedDB) and Supabase for local and database storage. Added a 4-digit PIN lock screen in front of the owner analytics page.",
    ],
    challenges:
      "Keeping the menu catalog, stock, variant and table selection, and subtotal calculations consistent on the cashier screen, while separating the cashier view from the owner reports behind a PIN screen.",
    result:
      "A working POS prototype with sample data, deployed at pos-kopiku.vercel.app: cashier terminal, menu and stock management, table and QR management, PIN lock, and a sales and COGS dashboard covering 12 months.",
    // Frontend technologies ordered first
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "Dexie.js",
      "Supabase",
    ],
    keyFeatures: [
      "Cashier terminal with category tabs, item search, dine-in/take-away toggle, and table selection",
      "Menu catalog management with stock modes and variant support",
      "Table and QR self-order token overview (occupied vs. available status)",
      "4-digit Owner PIN lock screen protecting financial reports",
      "Owner analytics dashboard displaying revenue, COGS (HPP), gross profit, and 12-month bar charts",
    ],
    liveUrl: "https://pos-kopiku.vercel.app/",
    repoUrl: "https://github.com/defriandev/POS-KOPIKU",
    fallbackImage: "/images/projects/pos-kopiku.svg",
    screenshots: [
      {
        src: "/images/projects/pos-kopiku-desktop.jpg",
        alt: "POS-KOPIKU cashier terminal showing categorized coffee and food menu cards with an order cart sidebar",
        caption: "Cashier Terminal & Order Cart (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/pos-kopiku-analytics.png",
        alt: "POS-KOPIKU owner analytics dashboard displaying total revenue, COGS, gross profit cards, and a 12-month bar chart",
        caption: "Owner Analytics & COGS Report (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/pos-kopiku-qr.png",
        alt: "POS-KOPIKU table and QR self-order management grid showing table numbers and occupancy badges",
        caption: "Table & QR Self-Order Management (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/pos-kopiku-pin.png",
        alt: "POS-KOPIKU 4-digit owner PIN keypad lock screen protecting financial reports",
        caption: "4-Digit Owner PIN Lock Screen (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
    ],
    featured: true,
  },
  {
    slug: "salon-crm",
    title: "AestheticCRM",
    tagline: "Beauty Clinic & Salon Booking Concept Platform",
    description:
      "A practice management and appointment booking demo for an aesthetic clinic concept, featuring a treatment catalog, self-service booking without login, and an admin schedule dashboard.",
    longDescription:
      "Built with Next.js App Router, TypeScript, Prisma, and PostgreSQL, AestheticCRM demonstrates a three-part clinic workflow: a public treatment showcase, a 4-step self-service booking flow that prevents overlapping appointments through availability checks, and an internal admin portal for reservation status tracking, service/therapist management, and pre-filled WhatsApp follow-up links.",
    status: "Completed",
    demoStatus: "coming-soon",
    role: "Frontend Developer",
    problem:
      "Clients often hesitate to book when forced to create an account first, while the clinic needs to avoid overlapping therapist schedules and track booking status easily.",
    keyFrontendDecisions: [
      "Split the app into three flows: a public service showcase, a 4-step self-service booking form (treatment, therapist and date, available time, name and WhatsApp, no login), and an admin dashboard. Used Next.js, TypeScript, Tailwind CSS, and Zod for form validation, with Prisma and PostgreSQL to check therapist availability and prevent overlapping appointments. Added a pre-filled WhatsApp link for consultation and follow-up.",
    ],
    challenges:
      "Designing a multi-step booking flow that stays short without requiring login, while still validating therapist slots and dates against the database, and keeping services and therapists configured in the admin panel in sync with the public showcase.",
    result:
      "A demo reservation platform and mini-CRM with sample data (GlowLab Aesthetic Clinic): service showcase, 4-step booking that prevents overlapping slots through availability checks, admin filtering by booking status (Pending, Confirmed, Completed, Cancelled), and service and therapist management.",
    // Frontend technologies ordered first
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zod",
      "Prisma",
      "PostgreSQL",
    ],
    keyFeatures: [
      "Public treatment catalog with category filtering, pricing, duration, and therapist profiles",
      "4-step self-service booking flow without requiring patient account registration",
      "Prevents overlapping appointments through real-time therapist and slot availability checks",
      "Generates pre-filled WhatsApp links for appointment consultation and follow-up",
      "Admin dashboard for reservation status filtering (Pending, Confirmed, Completed, Cancelled) and service management",
    ],
    liveUrl: undefined,
    repoUrl: "https://github.com/defriandev/salon-CRM",
    fallbackImage: "/images/projects/salon-crm.svg",
    screenshots: [
      {
        src: "/images/projects/salon-crm-desktop.png",
        alt: "AestheticCRM platform overview page showing three navigation cards for public catalog, patient booking, and admin CRM",
        caption: "Platform Overview & Entry Points (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/salon-crm-catalog.png",
        alt: "GlowLab Aesthetic Clinic treatment catalog displaying four skincare services with category filters and prices",
        caption: "Public Treatment Catalog (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/salon-crm-booking.png",
        alt: "AestheticCRM booking flow step showing therapist selection, date picker, and available time slots",
        caption: "Self-Service Booking: Therapist & Time Slot Selection (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/salon-crm-admin.png",
        alt: "AestheticCRM admin reservation schedule dashboard with status summary cards and filter tabs",
        caption: "Admin Reservation Dashboard (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/salon-crm-services.png",
        alt: "AestheticCRM admin configuration table listing clinic treatments, categories, durations, prices, and active status",
        caption: "Admin Service & Therapist Configuration (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
    ],
    featured: true,
  },
  {
    slug: "jelajah-trip",
    title: "Jelajah Trip",
    tagline: "Open Trip & Tour Booking Platform Prototype",
    description:
      "A tourism booking platform prototype engineered with a Go Fiber backend and React frontend, featuring destination discovery, date/participant search, and user authentication.",
    longDescription:
      "Jelajah Trip is a concept tour booking web application built with a decoupled Go Fiber REST API, PostgreSQL database, and React frontend. It presents curated Indonesian destination cards, search filters by destination, departure date, and group size, along with account login and order lookup flows using sample tour data.",
    status: "Completed",
    demoStatus: "coming-soon",
    role: "Frontend Developer",
    problem:
      "Travelers looking for open-trip packages across Indonesia need a clear catalog and a quick way to filter destinations by place, departure date, and group size.",
    keyFrontendDecisions: [
      "Built a decoupled React, TypeScript, and Tailwind CSS frontend that talks to a Go (Fiber) REST API with PostgreSQL. Placed the search filters (destination, date, participants) directly in the landing-page hero and presented destinations as scannable cards. Implemented login and registration pages with JWT-based sessions.",
    ],
    challenges:
      "Connecting the React frontend to the Go REST endpoints consistently, including handling JWT authentication state and keeping destination search results in sync.",
    result:
      "A travel platform prototype with sample data, with source code on GitHub.",
    // Frontend technologies ordered first
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Go",
      "Fiber",
      "PostgreSQL",
      "JWT",
    ],
    keyFeatures: [
      "Landing page with destination, departure date, and participant count search bar",
      "Curated Indonesian destinations catalog (Raja Ampat, Labuan Bajo, Bromo, Nusa Penida, Danau Toba, Yogyakarta)",
      "User authentication flow (login and registration) backed by JWT session handling",
      "Decoupled React frontend communicating with a Go Fiber REST API and PostgreSQL database",
      "Responsive layout structured for desktop and mobile browsing",
    ],
    liveUrl: undefined,
    repoUrl: "https://github.com/defriandev/jelajah-trip",
    fallbackImage: "/images/projects/jelajah-trip.svg",
    screenshots: [
      {
        src: "/images/projects/jelajah-trip-desktop.jpg",
        alt: "Jelajah Trip homepage hero with archipelago banner, floating navbar, and destination search bar",
        caption: "Homepage Hero & Trip Search Filter (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/jelajah-trip-destinations.jpg",
        alt: "Jelajah Trip Indonesian destinations gallery featuring Raja Ampat, Labuan Bajo, Bromo, Nusa Penida, Danau Toba, and Yogyakarta",
        caption: "Curated Indonesian Destinations Gallery (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/jelajah-trip-packages.jpg",
        alt: "Jelajah Trip featured package cards displaying trip durations, remaining seat quota badges, ratings, and pricing",
        caption: "Featured Trip Packages & Quota Badges (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/jelajah-trip-reviews.png",
        alt: "Jelajah Trip traveler reviews section with star ratings and destination tags",
        caption: "Traveler Reviews Section (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
      {
        src: "/images/projects/jelajah-trip-cta.jpg",
        alt: "Jelajah Trip private expedition consultation section with WhatsApp link and dark green footer",
        caption: "Consultation Call-to-Action & Footer (Desktop)",
        device: "desktop",
        width: 1024,
        height: 540,
      },
    ],
    featured: true,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    description: "Core UI, routing, validation, and animation technologies used across my projects and internship.",
    skills: [
      { name: "TypeScript", description: "Type-safe frontend and full-stack Next.js development", icon: "/images/skills/typescript.svg" },
      { name: "React", description: "Component architecture used in LMS internship and web projects", icon: "/images/skills/react.svg" },
      { name: "Next.js", description: "App Router, static generation, and full-stack web apps", icon: "/images/skills/nextjs.svg" },
      { name: "Tailwind CSS", description: "Responsive utility-first layouts and component styling", icon: "/images/skills/tailwindcss.svg" },
      { name: "JavaScript", description: "ES6+ syntax, async API handling, and browser APIs", icon: "/images/skills/javascript.svg" },
      { name: "HTML5 & CSS3", description: "Semantic markup, Flexbox, Grid, and responsive design", icon: "/images/skills/html-css.svg" },
      { name: "Zustand", description: "Lightweight client state management for POS cart workflows", icon: "/images/skills/zustand.svg" },
      { name: "Framer Motion", description: "Layout and transition animations in React interfaces", icon: "/images/skills/framer-motion.svg" },
      { name: "React Router", description: "Client-side routing for multi-template React SPAs", icon: "/images/skills/react-router.svg" },
    ],
  },
  {
    category: "Backend & Data",
    description: "APIs, schema validation, authentication, and persistence layers integrated with frontend UIs.",
    skills: [
      { name: "REST API", description: "Integrating React interfaces with Go and Node.js backend endpoints", icon: "/images/skills/rest-api.svg" },
      { name: "Go (Fiber)", description: "Decoupled REST API backend for tour search and authentication", icon: "/images/skills/go.svg" },
      { name: "PostgreSQL & Prisma", description: "Relational schema querying and ORM integration in web apps", icon: "/images/skills/postgresql-prisma.svg" },
      { name: "Supabase", description: "Hosted database and backend integration for web prototypes", icon: "/images/skills/supabase.svg" },
      { name: "Dexie.js", description: "IndexedDB wrapper for offline-first local browser persistence", icon: "/images/skills/dexie.svg" },
      { name: "Zod", description: "Runtime schema validation for booking forms and API payloads", icon: "/images/skills/zod.svg" },
      { name: "JWT", description: "Token-based user authentication and session handling", icon: "/images/skills/jwt.svg" },
    ],
  },
  {
    category: "Tools",
    description: "Build, version control, editor, and deployment tools used in daily development.",
    skills: [
      { name: "Git", description: "Branching, pull requests, and bug-fix tracking", icon: "/images/skills/git.svg" },
      { name: "GitHub", description: "Repository hosting and collaborative pull request workflows", icon: "/images/skills/github.svg" },
      { name: "Vite", description: "Fast development server and bundling for React SPA projects", icon: "/images/skills/vite.svg" },
      { name: "VS Code", description: "Primary code editor with TypeScript and ESLint integration", icon: "/images/skills/vscode.svg" },
      { name: "Vercel", description: "Frontend hosting and preview deployments", icon: "/images/skills/vercel.svg" },
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "edu-unair",
    title: "D4 Teknik Informatika (Applied Bachelor in Informatics)",
    organization: "Universitas Airlangga",
    location: "Surabaya, Indonesia",
    period: "Expected Graduation: 2027",
    type: "education",
    description: [
      "Undergraduate Informatics student with a current GPA of 3.03 / 4.00.",
      "Earned IBM SkillsBuild certificate: Dasar-Dasar Komputasi Awan (Cloud Computing Fundamentals, Apr 2026).",
      "Earned Cisco Networking Academy certificate: Partner: NDG Linux Unhatched (Oct 2024).",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: "pkl-experience",
    title: "Frontend Developer Intern (PKL)",
    organization: "PT Kuanta Prima Indonesia",
    location: "Indonesia",
    period: "15 Aug 2026 - 15 Nov 2026",
    type: "experience",
    description: [
      "Built 8+ features for a Learning Management System (LMS) web application in React, including dashboards, assessment forms, student report cards, and a principal overview dashboard.",
      "Integrated frontend UI components with Go backend APIs inside a 7-person team (backend, QA, and PM).",
      "Managed source changes through Git pull requests and resolved reported frontend bug issues.",
      "Investigated and reported cross-layer application bugs outside the frontend scope to assist QA troubleshooting.",
    ],
    technologies: ["React", "Go (API Integration)", "REST API", "Git"],
  },
  {
    id: "kkn-bbk-8-2026",
    title: "KKN Group Leader (Ketua Kelompok KKN-BBK 8)",
    organization: "Belajar Bersama Komunitas, Universitas Airlangga",
    location: "Desa Nglanduk, Kab. Madiun",
    period: "Jul 2026 - Aug 2026",
    type: "organization",
    description: [
      "Led a 10-member interdisciplinary student team executing community service programs across four focus areas: health, economy, education, and environment.",
      "Coordinated program planning, Rp10M budget allocation, and stakeholder collaboration with village officials, Posyandu/PKK cadres, and SDN 01 & SDN 02 Nglanduk.",
      "Oversaw 9 community initiatives including UMKM Go Digital workshops, financial literacy & anti-illegal-loan education, student mentoring (BERLIAN, SIAGA, LENTERA), and eco-friendly waste/composting programs.",
    ],
    technologies: ["Team Leadership", "Program Management", "Stakeholder Coordination"],
  },
  {
    id: "pkm-kc-2026",
    title: "PKM Team Leader (Ketua Tim PKM-KC)",
    organization: "Program Kreativitas Mahasiswa, Universitas Airlangga",
    location: "Surabaya, Indonesia",
    period: "2026",
    type: "organization",
    description: [
      "Led a 5-member student team in preparing the PKM-KC 2026 proposal titled NutriFocus on student attention and learning concentration at SMAN 17 Surabaya.",
      "Coordinated primary data collection through interviews, observations, and Likert-scale questionnaires with 13 Grade XI students.",
      "Compiled descriptive and inferential analysis across 14 impact indicators to evaluate correlations with learning readiness.",
    ],
    technologies: ["Team Leadership", "Research Coordination", "Data Analysis"],
  },
  {
    id: "org-psdm-himti",
    title: "Head of Human Resource Development (Kepala PSDM)",
    organization: "HIMTI Universitas Airlangga",
    location: "Surabaya, Indonesia",
    period: "Jan 2025 - Dec 2025",
    type: "organization",
    description: [
      "Led a division of around 8 members to plan and execute internal member development programs.",
      "Organized departmental onboarding and orientation activities for 135 incoming Informatics students.",
    ],
    technologies: ["Team Leadership", "People Development", "Event Coordination"],
  },
  {
    id: "org-inisialisasi-himti",
    title: "Initialization Coordinator (Koordinator Inisialisasi)",
    organization: "HIMTI Universitas Airlangga",
    location: "Surabaya, Indonesia",
    period: "Apr 2024",
    type: "organization",
    description: [
      "Led the planning and execution of the new student orientation program.",
      "Coordinated organizing committee divisions and managed event rundown execution.",
    ],
    technologies: ["Event Planning", "Cross-Team Coordination"],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-kuanta-magang",
    name: "Program Magang Mandiri (Hasil: Sangat Baik)",
    issuer: "Kuanta Indonesia",
    issuedDate: "15 Nov 2026",
    credentialId: "30/MM/XI/2026",
    image: "/images/certs/kuanta-magang-mandiri.png",
    alt: "Kuanta Indonesia Magang Mandiri certificate awarded to Defrian Bagus Dewanta Putra with Sangat Baik result",
    width: 2400,
    height: 1662,
  },
  {
    id: "cert-google-cloud-genai",
    name: "Introduction to Generative AI",
    issuer: "Google Cloud",
    issuedDate: "Dec 2026",
    credentialId: "GC-GENAI-2026-94812",
    image: "/images/certs/google-cloud-genai.jpg",
    alt: "Google Cloud certificate of completion for Introduction to Generative AI awarded to Defrian Bagus Dewanta Putra",
    width: 2000,
    height: 1500,
  },
  {
    id: "cert-claude-101",
    name: "Claude 101",
    issuer: "Claude Academy (Anthropic)",
    issuedDate: "31 Dec 2026",
    credentialId: "CLD-101-44A9348E722FFFBCC",
    image: "/images/certs/claude-academy-101.jpg",
    alt: "Claude Academy Anthropic certificate of completion for Claude 101 awarded to Defrian Bagus Dewanta Putra",
    width: 2000,
    height: 1500,
  },
  {
    id: "cert-openai-ai-foundations",
    name: "AI Foundations",
    issuer: "OpenAI Academy",
    issuedDate: "Dec 2026",
    credentialId: "OA-AIF-2026-98412",
    image: "/images/certs/openai-academy-ai-foundations.jpg",
    alt: "OpenAI Academy certificate of completion for AI Foundations awarded to Defrian Bagus Dewanta Putra",
    width: 2000,
    height: 1500,
  },
  {
    id: "cert-ibm-cloud",
    name: "Dasar-Dasar Komputasi Awan (Cloud Computing Fundamentals)",
    issuer: "IBM SkillsBuild",
    issuedDate: "17 Apr 2026",
    credentialId: "PLAN-2EC3A305F2C3",
    image: "/images/certs/ibm-skillsbuild-cloud.png",
    alt: "IBM SkillsBuild completion certificate for Dasar-Dasar Komputasi Awan awarded to Defrian Bagus Dewanta Putra",
    width: 1024,
    height: 625,
  },
  {
    id: "cert-cisco-linux",
    name: "Partner: NDG Linux Unhatched",
    issuer: "Cisco Networking Academy",
    issuedDate: "11 Oct 2024",
    image: "/images/certs/cisco-ndg-linux.jpg",
    alt: "Cisco Networking Academy certificate for Partner: NDG Linux Unhatched awarded to Defrian Bagus Dewanta Putra",
    width: 1120,
    height: 790,
  },
];

export const RECOMMENDATIONS: RecommendationItem[] = [
  // TODO: Add verified recommendation(s): { name, role, company, quote }
];

export const CLIENT_WORK: ClientWorkItem[] = [
  // TODO: Add verified client work with permissionToShow: true:
  // { name, industry, scope, result, link, permissionToShow }
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
