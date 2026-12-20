"use client";

import {
  Armchair,
  ArrowLeftRight,
  ArrowRight,
  Bot,
  Building2,
  CalendarHeart,
  Check,
  Code2,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  Factory,
  Gamepad2,
  Github,
  Globe,
  GraduationCap,
  HeartHandshake,
  Layers,
  LineChart,
  Palette,
  Share2,
  Ship,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Trees,
  UtensilsCrossed,
  Wand2,
  X,
  Zap,
} from "lucide-react";
import { type ComponentType, type ReactNode, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

import { FadeIn } from "@/components/ui/motion-primitives";
import { ProjectsMagicTransformSection } from "@/components/projects/projects-magic-transform";

export type Project = {
  id: string;
  folderLabel: string;
  badge: string;
  accentColor: string;
  gradientGlow: string;
  icon: ComponentType<{ className?: string }>;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
  href: string;
  liveHref?: string;
  githubHref?: string;
  features: string[];
  techStack: string[];
};

export const PROJECTS: Project[] = [
  {
    id: "yoyo-juice",
    folderLabel: "YOYO . JUICE",
    badge: "Ethiopian Beverage & 3D Interactive",
    accentColor: "#FF9500",
    gradientGlow: "from-amber-600/25 via-orange-600/15 to-transparent",
    icon: Zap,
    iconLabel: "Yoyo Juice (ዮዮ ጁስ)",
    title:
      "Yoyo Juice: High-Energy Ethiopian Tropical Beverage Brand & 3D Interactive Experience.",
    description:
      "Interactive brand experience and 3D product showcase for Yoyo Juice (ዮዮ ጁስ), Ethiopia's certified tropical fruit drink brand manufactured in Sebeta. Features real-time 3D bottle gyroscopic tilt, 4 tropical flavors (Mango, Guava, Orange, Cocktail), crate case configurator, official production media, and localized Ethiopian nutritional bento.",
    meta: "Creative Technologist & UI/UX Architect, 2026",
    href: "/projects/yoyo-juice",
    liveHref: "/projects/yoyo-juice",
    githubHref: "https://www.youtube.com/watch?v=miFzMwDIXMM",
    imageRatio: 1440 / 900,
    image: "/projects/yoyo-juice.jpg",
    imageAlt: "Yoyo Juice Ethiopian Tropical Fruit Drink and 3D Interactive Brand Experience",
    features: [
      "Interactive 3D bottle render with spring physics gyroscopic cursor tilt & liquid reflections",
      "Dynamic 4-flavor engine morphing ambient radial gradients, palette accents, and Amharic labels",
      "Nutritional breakdown & direct comparison matrix vs. synthetic imported powder mixes",
      "Responsive tactile crate package builder with localized ETB currency pricing and cart state choreography",
    ],
    techStack: ["Next.js 16", "React 19", "Tailwind CSS v4", "Motion", "Ethiopian Product Media"],
  },
  {
    id: "belmo-living",
    folderLabel: "BELMO . LIVING",
    badge: "Luxury E-Commerce & Showroom",
    accentColor: "#C59B27",
    gradientGlow: "from-amber-600/20 via-yellow-600/10 to-transparent",
    icon: Armchair,
    iconLabel: "Belmo Living",
    title:
      "Belmo Living: Luxury Furniture Showroom, 3D Customizer & Cinematic E-Commerce Atelier.",
    description:
      "High-end interactive furniture showroom and digital e-commerce experience inspired by Apple's architectural product presentations. Features a 140-frame continuous scroll canvas scrubbing sequence, 50-frame spatial room metamorphosis, interactive 3D furniture customizer with live pricing and specification PDF exports, shoppable editorial lookbook, and executive showroom admin console.",
    meta: "Full-Stack Architect & Creative Technologist, 2025",
    href: "https://belmo-living.pages.dev/",
    liveHref: "https://belmo-living.pages.dev/",
    githubHref: "https://github.com/Jolly-Junior-main/belmo-living",
    imageRatio: 1440 / 900,
    image: "/projects/belmo-living.png",
    imageAlt: "Belmo Living Luxury Furniture Showroom and Cinematic E-Commerce Experience",
    features: [
      "Continuous scroll 140-frame HD WebP sequence with sub-pixel canvas scrubbing & choreography",
      "Spatial transformation 50-frame room metamorphosis with interactive dual-axis scrub handle",
      "Interactive 3D furniture customizer workbench with real-time HUD pricing & spec PDF export",
      "17-page luxury atelier ecosystem with White-Glove checkout and executive showroom admin console",
    ],
    techStack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Canvas 2D", "GSAP", "Cloudflare Pages"],
  },
  {
    id: "b2-technologies",
    folderLabel: "B2 . TECH",
    badge: "Enterprise Software & Cloud",
    accentColor: "#8B5CF6",
    gradientGlow: "from-purple-600/20 via-violet-600/10 to-transparent",
    icon: Cpu,
    iconLabel: "B2 Technologies",
    title:
      "B2 Technologies: Enterprise Digital Solutions, Cloud Edge Mesh & Software Architecture.",
    description:
      "Flagship enterprise corporate portal and technology solutions platform for B2 Technologies. Features obsidian glassmorphism aesthetics, dynamic 3D orbital architectural emblem with gyroscopic tilt interaction, 5 Core Pillars bento grid, Edge Cloud Mesh architecture with multi-region failover, 24/7 Zero-Trust threat defense showcase, and interactive engineering topology inspector.",
    meta: "Founder & Principal Systems Architect, 2025",
    href: "https://b2-technologies.pages.dev/",
    liveHref: "https://b2-technologies.pages.dev/",
    githubHref: "https://github.com/Jolly-Junior-main/b2-technologies",
    imageRatio: 1440 / 900,
    image: "/projects/b2-technologies.png",
    imageAlt: "B2 Technologies Enterprise Software and Cloud Solutions Platform",
    features: [
      "Obsidian glassmorphic UI architecture with violet metallic gradients and ambient lighting",
      "Dynamic 3D vector emblem with orbital rings, cursor tilt physics, and telemetry readouts",
      "Interactive 5 Core Pillars bento grid detailing cloud hosting, SOC security, and API mesh",
      "Case study repository with real-time architectural topology inspector and client intake bridge",
    ],
    techStack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Cloudflare Pages"],
  },
  {
    id: "alkan-college",
    folderLabel: "ALKAN . SIMS",
    badge: "Higher Ed & SIMS ERP",
    accentColor: "#0D9488",
    gradientGlow: "from-teal-600/20 via-emerald-600/10 to-transparent",
    icon: GraduationCap,
    iconLabel: "ALKAN College SIMS",
    title:
      "ALKAN College: Institutional Portal & Multi-Campus Student Information Management System.",
    description:
      "Full-scale institutional portal and enterprise Academic Management System (SIMS) for ALKAN Health Science, Business & Technology College (serving 14,000+ alumni across Addis Ababa, Bahir Dar, and Dessie). Modeled after AAU SIMS, featuring 5 role-gated operational portals (Registrar, Dean, Faculty, Student, Finance), online admission wizard with document uploads, application status tracking, and Prisma D1 SQLite edge database.",
    meta: "Lead Systems Architect & Full-Stack Developer, 2025",
    href: "https://alkan-sims.bahreabfeleke.workers.dev/",
    liveHref: "https://alkan-sims.bahreabfeleke.workers.dev/",
    githubHref: "https://github.com/Jolly-Junior-main/alkan-college-sims",
    imageRatio: 1440 / 900,
    image: "/projects/alkan-college.png",
    imageAlt: "ALKAN College Student Information Management System and Institutional Portal",
    features: [
      "Role-gated Academic Management System for Registrar, Campus Dean, Department Head, Faculty, & Students",
      "Multi-step online student admissions portal with real-time verification and application status tracker",
      "Curriculum engine supporting 12+ accredited Health Science, Business, and Computer Science programs",
      "Serverless Next.js 16 (React 19) + Prisma ORM + Cloudflare D1 SQLite database edge deployment",
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Prisma ORM", "Cloudflare D1"],
  },
  {
    id: "etege-hotel",
    folderLabel: "ETEGE . HOTEL",
    badge: "Hospitality & Digital Menu",
    accentColor: "#D97706",
    gradientGlow: "from-amber-500/20 via-orange-600/10 to-transparent",
    icon: UtensilsCrossed,
    iconLabel: "Etege Hotel & Catering",
    title:
      "Etege Hotel & Catering: Bilingual Hospitality Platform & Interactive Digital QR Table Menu.",
    description:
      "Production-grade hospitality web application and interactive contactless QR menu system for historic Etege Hotel & Catering in Addis Ababa. Features royal banquet event packages, authentic Ethiopian culinary showcase with real-time dietary tags, interactive table QR dining experience, and automated multi-channel WhatsApp/Telegram quotation dispatching.",
    meta: "Full-Stack Web Architect, 2025",
    href: "https://etege-hotel.pages.dev/",
    liveHref: "https://etege-hotel.pages.dev/",
    githubHref: "https://github.com/Jolly-Junior-main/etege-hotel-catering",
    imageRatio: 1440 / 900,
    image: "/projects/etege-hotel.png",
    imageAlt: "Etege Hotel & Catering Hospitality Platform and Digital QR Menu",
    features: [
      "Contactless table QR code digital menu (/foodmenu/) with high-resolution imagery and allergen filters",
      "Curated banquet packages: Royal Wedding, Grand Feast, Corporate Buffet, and Jebena Coffee Ceremony",
      "Automated WhatsApp direct booking workflow with pre-filled event parameters and quote generation",
      "Full bilingual localization (Amharic & English) optimized for mobile guests and global tourists",
    ],
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Firebase", "Cloudflare Pages"],
  },
  {
    id: "tiricard",
    folderLabel: "TIRICARD . COM",
    badge: "Featured Web Platform",
    accentColor: "#D97706",
    gradientGlow: "from-amber-500/20 via-orange-500/10 to-transparent",
    icon: Globe,
    iconLabel: "Tiricard",
    title:
      "Digital Invitation & Event Platform: Your Special Moments, Digitally Delivered.",
    description:
      "Production web application for bespoke wedding & celebration invitations with localized Ethiopian typography, guest RSVP telemetry, custom themes, and instant digital delivery.",
    meta: "Full-Stack Engineer & Creator, 2024 – Present",
    href: "https://tiricard.com",
    liveHref: "https://tiricard.com",
    githubHref: "https://github.com/Jolly-Junior-main/tiricard.com",
    imageRatio: 1024 / 640,
    image: "/projects/tiricard.png",
    imageAlt: "Tiricard Digital Invitation Platform Homepage",
    features: [
      "Bespoke event templates with Ge'ez & Amharic localized typography",
      "Interactive real-time guest RSVP tracking & guestbook messaging",
      "Dynamic wedding schedule itineraries and venue map navigation",
      "Instant digital delivery with secure QR check-in codes",
    ],
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Cloudflare Workers"],
  },
  {
    id: "semayi-building",
    folderLabel: "SEMAYI . ARCH",
    badge: "Architecture & Engineering Consultancy",
    accentColor: "#2E5C7D",
    gradientGlow: "from-sky-600/20 via-blue-700/10 to-transparent",
    icon: Building2,
    iconLabel: "SEMAYI Building Consulting",
    title:
      "SEMAYI Building Consulting PLC: Architectural, Structural & Engineering Advisory Platform.",
    description:
      "Comprehensive corporate web platform and digital practice hub for SEMAYI Building Consulting PLC. Features 8 multidisciplinary engineering disciplines, an interactive parametric construction cost estimator (ETB/USD), formal client consultation intakes, and zero-JS edge rendering across 28 compiled routes.",
    meta: "Lead Web Architect & UI/UX Designer, 2025",
    href: "https://semayi-building-consulting.pages.dev/",
    liveHref: "https://semayi-building-consulting.pages.dev/",
    githubHref: "https://github.com/Jolly-Junior-main/semayi-building-consulting",
    imageRatio: 1440 / 900,
    image: "/projects/semayi.png",
    imageAlt: "SEMAYI Building Consulting PLC Official Architectural Web Platform",
    features: [
      "Interactive parametric construction cost estimator calculating preliminary budgets in ETB and USD",
      "Comprehensive directory of 8 multidisciplinary practice divisions and project case studies",
      "Multi-step digital scope intake & consultation booking with unique tracking reference codes",
      "Zero-JS static edge performance across 28 compiled routes on Cloudflare Pages",
    ],
    techStack: ["Astro v5", "React 19", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
  },
  {
    id: "yohannes-abbay",
    folderLabel: "YACAE . ARCH",
    badge: "Architecture & RFP",
    accentColor: "#6366F1",
    gradientGlow: "from-indigo-500/20 via-purple-500/10 to-transparent",
    icon: Building2,
    iconLabel: "YACAE Architecture",
    title:
      "Yohannes Abbay Consulting Architects & Engineers: Corporate Platform & Master-Plan RFP Portal.",
    description:
      "Modern corporate web platform and project gallery for East Africa's leading architectural consultancy. Features bespoke dark architectural aesthetics, master-plan portfolio showcases, and interactive client RFP submission flows.",
    meta: "Full-Stack Web Architect, 2024",
    href: "https://yohannes-abbay-consultant.bahreabfeleke.workers.dev/",
    liveHref: "https://yohannes-abbay-consultant.bahreabfeleke.workers.dev/",
    githubHref: "https://github.com/Jolly-Junior-main/Yohannes-Abbay-Consultant",
    imageRatio: 1024 / 501,
    image: "/projects/yohannes-abbay.png",
    imageAlt: "Yohannes Abbay Consulting Architects & Engineers Platform",
    features: [
      "Interactive master-plan project galleries and civic architecture portfolios",
      "Full dark/light architectural aesthetic theme switcher",
      "Client Request for Proposal (RFP) initiation and project scope intake",
      "Global low-latency delivery via Cloudflare edge compute network",
    ],
    techStack: ["TypeScript", "React", "Tailwind CSS", "Cloudflare Pages"],
  },
  {
    id: "ees-architects",
    folderLabel: "EES . ARCH",
    badge: "Megaproject & Architecture",
    accentColor: "#0EA5E9",
    gradientGlow: "from-sky-500/20 via-blue-500/10 to-transparent",
    icon: Compass,
    iconLabel: "E.E.S Architects",
    title:
      "E.E.S Consulting Architects & Engineers: Windows of Africa Megaproject & Portal.",
    description:
      "Premier architectural engineering digital presence and master-plan showcase for East Africa. Features the monumental 'Windows of Africa' project visualization, multi-disciplinary engineering portfolios, 3D urban rendering galleries, and client RFP consultation intakes.",
    meta: "Full-Stack Web Architect, 2024 – Present",
    href: "https://www.eesarchitects.net/",
    liveHref: "https://www.eesarchitects.net/",
    imageRatio: 1024 / 499,
    image: "/projects/ees-architects.jpg",
    imageAlt: "E.E.S Consulting Architects Windows of Africa Master Plan",
    features: [
      "Showcase for landmark 'Windows of Africa' continental megaproject master plan",
      "High-definition 3D rendering galleries, civic portfolios & urban blueprints",
      "Integrated structural, MEP, and project management supervision directories",
      "Interactive multi-channel client consultation intake & institutional RFP workflows",
    ],
    techStack: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Cloudflare"],
  },
  {
    id: "ikhlas",
    folderLabel: "IKHLAS . PLC",
    badge: "Industrial Manufacturing",
    accentColor: "#10B981",
    gradientGlow: "from-emerald-500/20 via-teal-500/10 to-transparent",
    icon: Factory,
    iconLabel: "Ikhlas Industry",
    title:
      "Ikhlas Finishing Products & Industry PLC: Manufacturing & Architectural Systems Portal.",
    description:
      "Precision manufacturing portal and architectural finishing catalog engineered for Ethiopia. Features industrial product specifications, manufacturing processes, and instant quotation request engine.",
    meta: "Full-Stack Web Architect, 2024",
    href: "https://ikhlas-website.bahreabfeleke.workers.dev/",
    liveHref: "https://ikhlas-website.bahreabfeleke.workers.dev/",
    githubHref: "https://github.com/Jolly-Junior-main/ikhlas-Website",
    imageRatio: 1024 / 497,
    image: "/projects/ikhlas-industry.png",
    imageAlt: "Ikhlas Finishing Products & Industry PLC Platform",
    features: [
      "Extrusion precision EN 12020-2 architectural product catalog",
      "Interactive commercial quotation request & material spec estimator",
      "Overview of 3 regional industrial manufacturing hubs",
      "Qualicoat Class 2 & Anodized surface warranty documentation",
    ],
    techStack: ["TypeScript", "React", "Cloudflare Workers", "Tailwind CSS"],
  },
  {
    id: "dfih-hub",
    folderLabel: "DFIH . HUB",
    badge: "Environmental Intelligence",
    accentColor: "#10B981",
    gradientGlow: "from-emerald-500/20 via-teal-500/10 to-transparent",
    icon: Trees,
    iconLabel: "DFIH Information Hub",
    title:
      "Digital Forestry Information Hub (DFIH): Global Ecological Research & Data Platform.",
    description:
      "Next-generation environmental intelligence repository empowering researchers and policymakers. Features geospatial ecological telemetry, luxury glassmorphism UI design, sustainable management models, and real-time forestry analytics.",
    meta: "Full-Stack & UI/UX Architect, 2025",
    href: "https://dfih-frontend.pages.dev/",
    liveHref: "https://dfih-frontend.pages.dev/",
    githubHref: "https://github.com/Jolly-Junior-main/dfih-Fullstack-UI-UX",
    imageRatio: 1280 / 800,
    image: "/projects/dfih.png",
    imageAlt: "Digital Forestry Information Hub (DFIH) Live Web Platform",
    features: [
      "Global ecological research repository and forestry telemetry data layer",
      "Luxury glassmorphic UI design system with dynamic video visual backdrops",
      "Interactive analytics for sustainable management and climate policy decisions",
      "Next.js App Router architecture with optimized edge rendering pipelines",
    ],
    techStack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Radix UI", "Motion"],
  },
  {
    id: "lwach-swap",
    folderLabel: "LWACH . SWAP",
    badge: "Mobile Barter App",
    accentColor: "#14B8A6",
    gradientGlow: "from-teal-500/20 via-emerald-500/10 to-transparent",
    icon: ArrowLeftRight,
    iconLabel: "Lwach Item Swap",
    title:
      "Lwach Swap: Peer-to-Peer Item Exchange & Barter Marketplace Platform.",
    description:
      "Cross-platform item trading mobile application and web ecosystem. Built with React Native, Expo, and Node.js. Features swipe-to-swap discovery, mutual match celebrations, in-app trade chats, and multi-category exchange filters.",
    meta: "Mobile & Full-Stack Engineer, 2024 – 2025",
    href: "https://github.com/Jolly-Junior-main/Lwach_Mobile_App_Website",
    githubHref: "https://github.com/Jolly-Junior-main/Lwach_Mobile_App_Website",
    imageRatio: 1376 / 768,
    image: "/projects/lwach-swap.jpg",
    imageAlt: "Lwach Item Swap Mobile App UI Mockups",
    features: [
      "Swipe-to-swap intuitive peer-to-peer item discovery cards",
      "Two-way barter trade offer proposal builder with item combos",
      "Instant 'Match Found!' celebratory animations & direct chat channel",
      "Category filters for electronics, cameras, footwear, and literature",
    ],
    techStack: ["React Native", "Expo", "Node.js", "WebSockets", "MongoDB"],
  },
  {
    id: "kinash",
    folderLabel: "KINASH . APP",
    badge: "Mobile App & Marketplace",
    accentColor: "#3B82F6",
    gradientGlow: "from-blue-500/20 via-indigo-500/10 to-transparent",
    icon: Smartphone,
    iconLabel: "Kinash Marketplace",
    title:
      "Next-gen digital marketplace & mobile recharge application with administrative web portal.",
    description:
      "Built with React Native, Expo, and Cloudflare Pages. Features digital wallet transactions, merchant operations, and real-time order tracking.",
    meta: "Full-Stack & Mobile Engineer, 2024",
    href: "https://github.com/Jolly-Junior-main/Kinash-Mobile-App",
    githubHref: "https://github.com/Jolly-Junior-main/Kinash-Mobile-App",
    imageRatio: 819 / 1024,
    image: "/projects/kinash-marketplace.jpg",
    imageAlt: "Kinash Marketplace Mobile App UI/UX screens",
    features: [
      "Digital wallet payments & automated mobile recharge engine",
      "Merchant store onboarding and real-time product inventory sync",
      "Push notification alerts for transaction status and delivery updates",
      "High-speed serverless deployment on Cloudflare edge network",
    ],
    techStack: ["React Native", "Expo", "TypeScript", "Cloudflare Pages"],
  },
  {
    id: "epms",
    folderLabel: "EPMS . SYS",
    badge: "Enterprise PMS",
    accentColor: "#4F46E5",
    gradientGlow: "from-indigo-500/20 via-blue-500/10 to-transparent",
    icon: Layers,
    iconLabel: "EPMS Enterprise",
    title:
      "Full-stack Enterprise Property Management System with RBAC and financial telemetry.",
    description:
      "Architected with TypeScript, React, and Firebase. Features role-based access control, digital receipt verification, automated SMS engine, and revenue analytics.",
    meta: "Full-Stack Architect, 2024",
    href: "https://epms.bahreabfeleke.workers.dev/login",
    liveHref: "https://epms.bahreabfeleke.workers.dev/login",
    githubHref: "https://github.com/Jolly-Junior-main/EPMS",
    imageRatio: 1024 / 507,
    image: "/projects/epms-enterprise.png",
    imageAlt: "EPMS Commercial Property Management Portal login",
    features: [
      "Role-Based Access Control (RBAC) across owners, managers, and tenants",
      "Digital receipt verification with automated SMS alert dispatch",
      "Commercial building lease tracking & automated penalty calculations",
      "Enterprise financial telemetry with live occupancy and income metrics",
    ],
    techStack: ["TypeScript", "React", "Firebase", "Cloudflare Workers"],
  },
  {
    id: "kaldas",
    folderLabel: "KALDAS . SALON",
    badge: "Salon Operations",
    accentColor: "#EC4899",
    gradientGlow: "from-pink-500/20 via-rose-500/10 to-transparent",
    icon: Wand2,
    iconLabel: "Kaldas Salon Pro",
    title:
      "Comprehensive beauty salon and spa operations dashboard with scheduling.",
    description:
      "Developed with TypeScript, React, and Tailwind CSS. Features dynamic appointment scheduling, stylist assignment, client tracker, and inventory forecasting.",
    meta: "Frontend & UI/UX Engineer, 2024",
    href: "https://github.com/Jolly-Junior-main/Kaldas-Salon-Pro-Final",
    githubHref: "https://github.com/Jolly-Junior-main/Kaldas-Salon-Pro-Final",
    imageRatio: 1024 / 503,
    image: "/projects/kaldas-salon.png",
    imageAlt: "Kaldas Beauty Salon administrative portal",
    features: [
      "Dynamic drag-and-drop stylist appointment calendar and booking",
      "Comprehensive VIP client profiling and service history tracking",
      "Inventory burn-rate prediction and automated product reorder triggers",
      "Staff commission calculations and daily revenue reporting",
    ],
    techStack: ["TypeScript", "React", "Tailwind CSS", "Vite"],
  },
  {
    id: "video-generator-pro",
    folderLabel: "VIDEOGEN . AI",
    badge: "Generative AI Pipeline",
    accentColor: "#F43F5E",
    gradientGlow: "from-rose-500/20 via-orange-500/10 to-transparent",
    icon: Sparkles,
    iconLabel: "Video Generator Pro",
    title:
      "Multi-platform automation system for generative AI video rendering and distribution.",
    description:
      "Full-stack pipeline chaining text-to-video models (Wan 2.7, HunyuanVideo, LTX), automated scheduled posting across YouTube, TikTok, and Instagram.",
    meta: "Lead Systems & AI Engineer, 2025",
    href: "https://github.com/Jolly-Junior-main",
    githubHref: "https://github.com/Jolly-Junior-main",
    imageRatio: 752 / 497,
    image:
      "https://cdn.dribbble.com/userupload/46128964/file/b92b9d268dd928642ca94bd49e32923a.jpg?resize=752x497&vertical=center",
    imageAlt: "Video Generator Pro AI Automation Mockup",
    features: [
      "Multi-model video generation pipeline (Wan 2.7, Hunyuan, LTX)",
      "Automated multi-platform social media distribution scheduler",
      "Voiceover synthesis, auto-caption generation, and dynamic music mixing",
      "Distributed GPU rendering queue with real-time job telemetry",
    ],
    techStack: ["Python", "Node.js", "Express", "FFmpeg", "PyTorch"],
  },
  {
    id: "hundaf",
    folderLabel: "HUNDAF . CORE",
    badge: "Full-Stack Core",
    accentColor: "#059669",
    gradientGlow: "from-emerald-500/20 via-slate-500/10 to-transparent",
    icon: LineChart,
    iconLabel: "Hundaf Trading Core",
    title:
      "Scalable multi-service web platform and high-performance database layer.",
    description:
      "Architected multi-file web services in React, Node.js, and Python. Containerized with Docker, optimized SQL queries, and wrote deterministic test suites.",
    meta: "Full-Stack Developer & IT Specialist, 2024 – Present",
    href: "https://github.com/Jolly-Junior-main",
    githubHref: "https://github.com/Jolly-Junior-main",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/47357856/file/75841fa59f32f05ca6c5ddf02d08dfe6.png?resize=1024x768&vertical=center",
    imageAlt: "Hundaf Trading Core Mockup",
    features: [
      "High-throughput microservices architecture with optimized SQL indexing",
      "Multi-tier container orchestration using Docker and Linux systemd",
      "Deterministic integration testing suite and regression safety gates",
      "Automated data replication and disaster recovery failover pipelines",
    ],
    techStack: ["Python", "React", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    id: "ai-evaluation",
    folderLabel: "AIBENCH . SUITE",
    badge: "LLM Benchmark Suite",
    accentColor: "#8B5CF6",
    gradientGlow: "from-purple-500/20 via-violet-500/10 to-transparent",
    icon: Bot,
    iconLabel: "AI Benchmark Suite",
    title:
      "Deterministic evaluation harness and testing pipeline for generative code models.",
    description:
      "High-rigor benchmarking framework for testing LLM code generation across multi-file engineering problems, syntactic validity, and edge-case execution.",
    meta: "Senior AI Code Evaluator (TELUS / Postwork AI), 2025 – Present",
    href: "https://github.com/Jolly-Junior-main",
    githubHref: "https://github.com/Jolly-Junior-main",
    imageRatio: 1024 / 768,
    image:
      "https://cdn.dribbble.com/userupload/16560717/file/original-c6f745d50302d66609bfe080f99f5396.png?resize=1024x768&vertical=center",
    imageAlt: "AI Benchmark Suite Mockup",
    features: [
      "Deterministic test generation and multi-language evaluation harness",
      "Static code linting, type conformance, and AST mutation validation",
      "Benchmark metrics leaderboard across frontier generative models",
      "Sandboxed containerized code execution with memory & CPU quotas",
    ],
    techStack: ["Python", "PyTorch", "Docker", "pytest", "LLM APIs"],
  },
  {
    id: "erp-system",
    folderLabel: "ERP . SYSTEM",
    badge: "Enterprise Resource Planning",
    accentColor: "#0284C7",
    gradientGlow: "from-sky-500/20 via-cyan-500/10 to-transparent",
    icon: Database,
    iconLabel: "ERP Enterprise",
    title:
      "Modular Enterprise Resource Planning System: Inventory, Procurement & Ledger.",
    description:
      "Full-scale corporate ERP application integrating multi-location warehouse stock telemetry, automated sales invoicing, supplier purchase orders, and double-entry accounting.",
    meta: "Full-Stack Engineer, 2024",
    href: "https://github.com/Jolly-Junior-main/Erp-System",
    githubHref: "https://github.com/Jolly-Junior-main/Erp-System",
    imageRatio: 1024 / 640,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1024&q=80",
    imageAlt: "Enterprise Resource Planning System Dashboard",
    features: [
      "Multi-warehouse inventory tracking with automated stock level alerts",
      "Supplier procurement pipelines and customer purchase order lifecycle",
      "Automated financial ledger and VAT-compliant invoice generator",
      "Granular Role-Based Access Control (RBAC) and audit log tracking",
    ],
    techStack: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Docker"],
  },
  {
    id: "jj-ad-store",
    folderLabel: "JJ . ADSTORE",
    badge: "E-Commerce & Digital Media",
    accentColor: "#F59E0B",
    gradientGlow: "from-amber-500/20 via-yellow-500/10 to-transparent",
    icon: ShoppingBag,
    iconLabel: "J-J Ad Store",
    title:
      "Digital Advertising Asset Marketplace & Commercial Campaign Store.",
    description:
      "E-commerce web platform for browsing, licensing, and deploying digital advertising templates, motion graphics, and social media creative assets with instant checkout.",
    meta: "Full-Stack Developer, 2024",
    href: "https://github.com/Jolly-Junior-main/J-J-Ad-Store",
    githubHref: "https://github.com/Jolly-Junior-main/J-J-Ad-Store",
    imageRatio: 1024 / 640,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1024&q=80",
    imageAlt: "J-J Digital Ad Store & Creative Asset Marketplace",
    features: [
      "Interactive asset catalog with live preview and category filtering",
      "Instant digital asset licensing and secure download fulfillment",
      "Automated cart checkout and payment gateway integration",
      "Merchant dashboard for listing campaigns and tracking sales metrics",
    ],
    techStack: ["React", "JavaScript", "Tailwind CSS", "Node.js"],
  },
  {
    id: "nablis-agency",
    folderLabel: "NEW . NABLIS",
    badge: "Commercial Cleaning & Web",
    accentColor: "#65A30D",
    gradientGlow: "from-lime-500/20 via-emerald-500/10 to-transparent",
    icon: Palette,
    iconLabel: "New Nablis",
    title:
      "New Nablis Cleaning & Contracting: Commercial & Residential Services Portal.",
    description:
      "Full-featured corporate services and booking portal for New Nablis Cleaning & Contracting. Features online quote requests, interactive site visit bookings, multi-language support, and service catalogs.",
    meta: "Frontend & Full-Stack Architect, 2024",
    href: "https://new-nablis-website.pages.dev/",
    liveHref: "https://new-nablis-website.pages.dev/",
    githubHref: "https://github.com/Jolly-Junior-main/new-nablis-website",
    imageRatio: 1280 / 800,
    image: "/projects/nablis.png",
    imageAlt: "New Nablis Cleaning and Contracting Live Web Portal",
    features: [
      "Instant commercial and residential cleaning quotation request engine",
      "Interactive appointment scheduler for on-site inspection visits",
      "Bilingual localized language support and sleek modern aesthetic",
      "High-speed edge deployment on Cloudflare Pages with responsive UI",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
  },
  {
    id: "ethioviral",
    folderLabel: "ETHIOVIRAL",
    badge: "Media & Viral Discovery",
    accentColor: "#EF4444",
    gradientGlow: "from-red-500/20 via-rose-500/10 to-transparent",
    icon: Share2,
    iconLabel: "EthioViral Media",
    title:
      "EthioViral Media Platform: Viral Trend Aggregation & High-Velocity Content Portal.",
    description:
      "High-traffic media and viral video curation hub redesigned for Ethiopian audience engagement, featuring fast-loading video players, social sharing telemetry, and responsive editorial feeds.",
    meta: "Full-Stack Web Developer, 2024",
    href: "https://github.com/Jolly-Junior-main/ethioviral-redesign",
    githubHref: "https://github.com/Jolly-Junior-main/ethioviral-redesign",
    imageRatio: 1024 / 640,
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1024&q=80",
    imageAlt: "EthioViral Media and Social Aggregation Platform",
    features: [
      "Curated trending media feed with high-performance video embedding",
      "Instant social sharing triggers for Telegram, TikTok, and Instagram",
      "Responsive editorial layout optimized for mobile network speeds",
      "Category tagging across entertainment, tech, news, and culture",
    ],
    techStack: ["Next.js", "React", "Node.js", "Tailwind CSS"],
  },
  {
    id: "mikyas-almaz-wedding",
    folderLabel: "MIKYAS & ALMAZ",
    badge: "Celebration Platform",
    accentColor: "#F43F5E",
    gradientGlow: "from-rose-500/20 via-pink-500/10 to-transparent",
    icon: CalendarHeart,
    iconLabel: "Mikyas & Almaz",
    title:
      "Mikyas & Almaz Wedding: Interactive Digital Invitation, Photo Gallery & RSVP.",
    description:
      "Personalized wedding celebration web platform featuring bilingual ceremony itineraries, dynamic Google Maps venue directions, interactive guest RSVP submissions, and photo memory book.",
    meta: "Frontend Developer & Designer, 2024",
    href: "https://github.com/Jolly-Junior-main/mikyas-almaz-wedding",
    githubHref: "https://github.com/Jolly-Junior-main/mikyas-almaz-wedding",
    imageRatio: 1024 / 640,
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1024&q=80",
    imageAlt: "Mikyas & Almaz Wedding Digital Invitation Experience",
    features: [
      "Bespoke typography with Ge'ez and Amharic wedding vows layout",
      "Live RSVP guest tracking and dietary preference collection",
      "Integrated venue directions and ceremony countdown clock",
      "Interactive photo gallery with high-resolution memory slideshow",
    ],
    techStack: ["JavaScript", "HTML5", "CSS3 / Tailwind", "Cloudflare"],
  },
  {
    id: "bahreab-fikir-wedding",
    folderLabel: "BAHREAB & FIKIR",
    badge: "Wedding & RSVP Portal",
    accentColor: "#D946EF",
    gradientGlow: "from-fuchsia-500/20 via-pink-500/10 to-transparent",
    icon: HeartHandshake,
    iconLabel: "Bahreab & Fikir",
    title:
      "Bahreab & Fikir Wedding: Bespoke Digital Celebration Experience.",
    description:
      "Customized wedding portal with interactive count-down timer, personalized guest registry, RSVP check-in, and elegant floral animations.",
    meta: "Creator & Lead Developer, 2024",
    href: "https://github.com/Jolly-Junior-main/bahreab-fikir-wedding",
    githubHref: "https://github.com/Jolly-Junior-main/bahreab-fikir-wedding",
    imageRatio: 1024 / 640,
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1024&q=80",
    imageAlt: "Bahreab & Fikir Wedding Digital Portal",
    features: [
      "Interactive wedding schedule timeline and ceremony details",
      "Live RSVP confirmation system with guest name search",
      "Bespoke floral animations and personalized love story section",
      "Mobile-optimized design with zero latency edge delivery",
    ],
    techStack: ["TypeScript", "React", "Tailwind CSS", "Vite"],
  },
  {
    id: "yonas-mariam-wedding",
    folderLabel: "YONAS & MARIAM",
    badge: "Event & Celebration Portal",
    accentColor: "#EC4899",
    gradientGlow: "from-pink-500/20 via-rose-500/10 to-transparent",
    icon: Sparkles,
    iconLabel: "Yonas & Mariam",
    title:
      "Yonas & Mariam Wedding: Elegant Digital Invitation & RSVP Management.",
    description:
      "Luxury digital wedding invitation with real-time guest confirmations, venue location routing, custom Amharic calligraphy, and ceremony schedules.",
    meta: "Frontend Developer, 2024",
    href: "https://github.com/Jolly-Junior-main/yonas-mariam-wedding",
    githubHref: "https://github.com/Jolly-Junior-main/yonas-mariam-wedding",
    imageRatio: 1024 / 640,
    image:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1024&q=80",
    imageAlt: "Yonas & Mariam Wedding Celebration Platform",
    features: [
      "Digital ceremony invitation card with gold foil shimmer accents",
      "Interactive guest attendance confirmation with plus-one tracking",
      "Dynamic wedding venue map locator and navigation links",
      "Seamless responsiveness across iOS and Android browsers",
    ],
    techStack: ["JavaScript", "HTML5", "CSS3", "Netlify"],
  },
  {
    id: "solomon-selam-wedding",
    folderLabel: "SOLOMON & SELAM",
    badge: "Wedding Platform",
    accentColor: "#F59E0B",
    gradientGlow: "from-amber-500/20 via-orange-500/10 to-transparent",
    icon: CalendarHeart,
    iconLabel: "Solomon & Selam",
    title:
      "Solomon & Selam Wedding: Interactive Digital Invitation & RSVP Portal.",
    description:
      "Bespoke digital celebration site with guest RSVP telemetry, venue guide, schedule of events, and commemorative guestbook.",
    meta: "Frontend Developer, 2024",
    href: "https://github.com/Jolly-Junior-main/Solomon-selam-wedding",
    githubHref: "https://github.com/Jolly-Junior-main/Solomon-selam-wedding",
    imageRatio: 1024 / 640,
    image:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1024&q=80",
    imageAlt: "Solomon & Selam Wedding Interactive Platform",
    features: [
      "Elegant visual wedding theme with personalized event countdown",
      "Real-time guest RSVP logging and dietary preference collection",
      "Interactive venue route maps and schedule of ceremony activities",
      "Guestbook message board for friends and family congratulations",
    ],
    techStack: ["JavaScript", "Tailwind CSS", "HTML5", "Vercel"],
  },
  {
    id: "xo-game",
    folderLabel: "XO . ARENA",
    badge: "Interactive Gaming & AI",
    accentColor: "#3B82F6",
    gradientGlow: "from-blue-500/20 via-cyan-500/10 to-transparent",
    icon: Gamepad2,
    iconLabel: "XO Arena",
    title:
      "XO Arena: Real-Time Tic-Tac-Toe Game with Minimax AI Engine.",
    description:
      "Interactive gaming platform featuring unbeatable Minimax algorithm AI opponent, local 2-player multiplayer, smooth particle win animations, and score telemetry.",
    meta: "Game & Algorithm Developer, 2024",
    href: "https://github.com/Jolly-Junior-main/xo",
    githubHref: "https://github.com/Jolly-Junior-main/xo",
    imageRatio: 1024 / 640,
    image:
      "https://images.unsplash.com/photo-1612287233215-081cfb54e7d4?auto=format&fit=crop&w=1024&q=80",
    imageAlt: "XO Arena Game with Minimax AI Engine",
    features: [
      "Unbeatable AI opponent powered by Minimax recursive decision tree",
      "Dual mode: Single-player vs AI or local Pass-and-Play multiplayer",
      "Winning line detection with celebratory particle canvas effects",
      "Session scoreboard tracking win/loss/draw ratios in real time",
    ],
    techStack: ["JavaScript", "HTML5 Canvas", "CSS3", "Minimax AI Algorithm"],
  },
  {
    id: "algorithms-python",
    folderLabel: "ALGORITHMS . PY",
    badge: "Computer Science & DS",
    accentColor: "#10B981",
    gradientGlow: "from-emerald-500/20 via-green-500/10 to-transparent",
    icon: Code2,
    iconLabel: "Algorithms Python",
    title:
      "Python Data Structures & Algorithms Implementation Library.",
    description:
      "Comprehensive implementation of foundational and advanced computer science algorithms: Graph Theory, Dynamic Programming, Sorting, Trees, and Cryptography in clean Python.",
    meta: "Computer Science & Algorithm Specialist, 2023 – 2024",
    href: "https://github.com/Jolly-Junior-main/TheAlgorithms-Python",
    githubHref: "https://github.com/Jolly-Junior-main/TheAlgorithms-Python",
    imageRatio: 1024 / 640,
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1024&q=80",
    imageAlt: "Python Algorithms & Data Structures Codebase",
    features: [
      "Optimized implementations of Dijkstra, A*, BFS, and DFS graph traversals",
      "Sorting & search algorithm benchmarks (QuickSort, MergeSort, BinarySearch)",
      "Dynamic programming solutions for knapsack, LCS, and matrix chain multiplication",
      "Deterministic unit test coverage for every algorithm module using pytest",
    ],
    techStack: ["Python 3", "Data Structures", "Algorithms", "PyTest"],
  },
  {
    id: "abdi-import",
    folderLabel: "ABDI . LOGISTICS",
    badge: "Global Logistics",
    accentColor: "#0284C7",
    gradientGlow: "from-sky-500/20 via-blue-500/10 to-transparent",
    icon: Ship,
    iconLabel: "Abdi Import & Export",
    title:
      "Abdi Import & Export: Global Container Logistics & Operations Management Dashboard.",
    description:
      "Full-stack import/export enterprise operations platform. Features real-time international container route tracking, customs documentation pipelines, multi-warehouse inventory telemetry, and cargo analytics.",
    meta: "Full-Stack Logistics Architect, 2024",
    href: "https://github.com/Jolly-Junior-main/Abdiimpory",
    githubHref: "https://github.com/Jolly-Junior-main/Abdiimpory",
    imageRatio: 1376 / 768,
    image: "/projects/abdi-import.jpg",
    imageAlt: "Abdi Import & Export Logistics Operations Dashboard",
    features: [
      "Live international vessel & container route tracking map",
      "Real-time customs clearance telemetry & documentation pipeline",
      "Multi-category inventory table with SKU tracking and reorder alerts",
      "Import volume trend analytics and shipping cost optimization models",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
  },
];

export type ProjectsProps = {
  withHeadline?: boolean;
  viewMoreVisible?: boolean;
};

export function Projects({
  withHeadline = false,
  viewMoreVisible = false,
}: ProjectsProps): ReactNode {
  const items = viewMoreVisible ? PROJECTS.slice(0, 6) : PROJECTS;
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section className="relative w-full">
      <div className="mx-auto w-full max-w-275 px-6 sm:px-10">
        {withHeadline ? (
          <FadeIn className="flex flex-col items-center gap-5 pt-12 pb-10 text-center sm:pt-20 sm:pb-14">
            <h2 className="font-serif text-[2.5rem] font-medium leading-[1.05] tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]">
              My projects
            </h2>
            <p className="max-w-[33ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]">
              From playful experiments to thoughtful systems, a look at the
              work I&rsquo;m proud to have shipped.
            </p>
          </FadeIn>
        ) : null}

        {/* Folder Cards Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-2 xl:gap-8">
          {items.map((project, index) => (
            <ProjectFolderCard
              key={project.id}
              project={project}
              index={index}
              onClick={() => setActiveProject(project)}
            />
          ))}
        </div>

        {/* Magic Transform Section Under Project Folders */}
        <FadeIn delay={0.1} className="mt-12 sm:mt-16">
          <ProjectsMagicTransformSection />
        </FadeIn>

        {viewMoreVisible ? (
          <div className="mt-12 flex justify-center sm:mt-16">
            <Link
              href="/projects"
              className="border border-foreground/8 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              View all project folders ({PROJECTS.length})
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        ) : null}
      </div>

      {/* Project Folder Inspector Modal */}
      <ProjectFolderModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}

/**
 * Modern 3D Glossy Folder Card matching the reference design
 */
function ProjectFolderCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}): ReactNode {
  const Icon = project.icon;

  return (
    <FadeIn
      delay={Math.min(index * 0.05, 0.3)}
      className="group relative cursor-pointer select-none"
    >
      <div
        onClick={onClick}
        className="relative flex flex-col transition-all duration-300 hover:-translate-y-1.5 focus:outline-hidden"
      >
        {/* Top Folder Tab */}
        <div className="relative z-10 flex items-center">
          <div
            className="flex items-center gap-2 rounded-t-2xl border-t border-l border-r border-foreground/15 bg-background/90 px-4 py-2 text-xs font-mono font-semibold tracking-wider text-foreground backdrop-blur-md transition-colors group-hover:border-foreground/30 shadow-xs"
            style={{
              boxShadow: `0 -2px 10px -2px ${project.accentColor}20`,
            }}
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: project.accentColor }}
            />
            <span className="uppercase text-[11px] sm:text-xs">
              {project.folderLabel}
            </span>
          </div>

          {/* Quick status pill on tab right */}
          <div className="ml-auto flex items-center gap-1.5 pr-2">
            {project.liveHref && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                <Globe className="h-2.5 w-2.5" />
                <span>Live</span>
              </span>
            )}
            {project.githubHref && (
              <span className="inline-flex items-center gap-1 rounded-full border border-foreground/10 bg-foreground/5 px-2 py-0.5 text-[10px] font-medium text-foreground/70">
                <Github className="h-2.5 w-2.5" />
                <span>Code</span>
              </span>
            )}
          </div>
        </div>

        {/* Folder Main Body Container */}
        <div
          className="relative overflow-hidden rounded-b-3xl rounded-tr-3xl border border-foreground/15 bg-background/95 p-3.5 sm:p-4 shadow-md transition-all duration-300 group-hover:border-foreground/35 group-hover:shadow-xl"
          style={{
            borderColor: `${project.accentColor}30`,
          }}
        >
          {/* Subtle Ambient Gradient Glow */}
          <div
            className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br ${project.gradientGlow} blur-2xl opacity-40 transition-opacity duration-300 group-hover:opacity-80`}
          />

          {/* Screenshot / Image Surface */}
          <div
            className="relative w-full overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/5 shadow-inner"
            style={{ aspectRatio: 16 / 9.5 }}
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(min-width: 1024px) 540px, (min-width: 768px) 45vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              priority={index < 2}
            />

            {/* Glossy top-down sheen reflection */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-white/10" />

            {/* Hover overlay hint */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-black/40 backdrop-blur-[2px]">
              <span className="flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-4 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur-md">
                <span>View Details & Links</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>

          {/* Folder Content & Information */}
          <div className="flex flex-col gap-2 pt-3.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-foreground/10 bg-foreground/5 text-foreground">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <h3 className="font-semibold text-base sm:text-lg tracking-tight text-foreground line-clamp-1">
                {project.title}
              </h3>
            </div>

            <p className="text-xs sm:text-[13px] leading-relaxed text-foreground/70 line-clamp-2">
              {project.description}
            </p>

            {/* Folder Footer Meta & Tech Stack Pills */}
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2 border-t border-foreground/8 pt-2.5">
              <span className="text-[11px] font-medium text-foreground/50">
                {project.meta.split(",")[0]}
              </span>

              <div className="flex items-center gap-1.5">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-foreground/8 bg-foreground/4 px-2 py-0.5 text-[10px] font-mono text-foreground/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

/**
 * Luxury Project Folder Inspector Modal
 * Features atmospheric lighting, detailed architecture overview, features checklist,
 * and prominent Live and GitHub sections at the bottom.
 */
function ProjectFolderModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6 lg:p-8">
        {/* Backdrop with Ambient Lighting Glow */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Ambient Glow Spotlight behind card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.6, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none fixed h-[500px] w-[500px] rounded-full blur-3xl"
          style={{
            backgroundColor: `${project.accentColor}35`,
          }}
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative my-auto w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/15 bg-[#12141c]/95 p-6 sm:p-8 text-white shadow-2xl z-10 backdrop-blur-2xl max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Folder Tab Identifier */}
          <div className="flex items-center gap-2 text-xs font-mono font-semibold tracking-wider text-white/60 mb-4">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full shadow-sm"
              style={{ backgroundColor: project.accentColor }}
            />
            <span className="uppercase">{project.folderLabel}</span>
            <span className="mx-2 text-white/30">•</span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white/90">
              {project.badge}
            </span>
          </div>

          {/* Header & Icon */}
          <div className="flex items-start gap-4 pb-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 shadow-md"
              style={{
                backgroundColor: `${project.accentColor}25`,
                color: project.accentColor,
              }}
            >
              <project.icon className="h-6 w-6" />
            </div>

            <div className="flex flex-col gap-1 pr-6">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-tight">
                {project.title}
              </h2>
              <p className="text-xs sm:text-sm font-medium text-white/60">
                {project.meta}
              </p>
            </div>
          </div>

          {/* Project Screenshot Showcase */}
          <div
            className="relative my-4 w-full overflow-hidden rounded-2xl border border-white/10 shadow-lg"
            style={{ aspectRatio: project.imageRatio || 16 / 9 }}
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              className="object-cover"
            />
          </div>

          {/* Description Narrative */}
          <div className="py-2">
            <p className="text-sm leading-relaxed text-white/80 sm:text-[15px]">
              {project.description}
            </p>
          </div>

          {/* Architecture & Features Checklist */}
          <div className="my-4 rounded-2xl border border-white/8 bg-white/3 p-4 sm:p-5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3">
              Key Capabilities & Engineering Architecture
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-[13px] text-white/85 leading-snug"
                >
                  <span
                    className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full mt-0.5"
                    style={{
                      backgroundColor: `${project.accentColor}30`,
                      color: project.accentColor,
                    }}
                  >
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap items-center gap-1.5 py-2">
            <span className="text-xs text-white/50 mr-1 font-mono">STACK:</span>
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-mono text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* BOTTOM OF FOLDER: Dedicated Live and GitHub Sections */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-stretch gap-3.5">
            {project.liveHref && (
              <a
                href={project.liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 flex items-center justify-between rounded-2xl p-4 font-semibold text-white shadow-lg transition-all duration-200 hover:brightness-110 active:scale-[0.98] cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, ${project.accentColor}, #EA580C)`,
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
                    <Globe className="h-5 w-5 text-white" />
                  </span>
                  <div className="text-left">
                    <div className="text-sm font-bold flex items-center gap-1.5">
                      <span>Launch Live App</span>
                      <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <span className="text-[11px] font-normal text-white/80 font-mono">
                      {project.liveHref.replace(/^https?:\/\/(www\.)?/, "")}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            )}

            {project.githubHref && (
              <a
                href={project.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex-1 flex items-center justify-between rounded-2xl border border-white/15 bg-white/8 hover:bg-white/12 p-4 font-semibold text-white shadow-md transition-all duration-200 hover:border-white/30 active:scale-[0.98] cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                    <Github className="h-5 w-5 text-white" />
                  </span>
                  <div className="text-left">
                    <div className="text-sm font-bold">
                      View GitHub Repository
                    </div>
                    <span className="text-[11px] font-normal text-white/60 font-mono">
                      {project.githubHref.replace("https://github.com/", "")}
                    </span>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-white/70 transition-transform group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
