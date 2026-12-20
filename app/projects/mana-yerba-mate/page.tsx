"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  ArrowLeft,
  Sparkles,
  Zap,
  Leaf,
  Award,
  Check,
  ShoppingBag,
  ExternalLink,
  Flame,
  Droplets,
} from "lucide-react";

interface Flavor {
  id: string;
  name: string;
  tagline: string;
  notes: string;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  accentBg: string;
  badgeBg: string;
  canGradient: [string, string, string];
  caffeine: string;
  sugar: string;
  calories: string;
}

const FLAVORS: Flavor[] = [
  {
    id: "wild-citrus",
    name: "Wild Citrus",
    tagline: "High-voltage sunshine & zesty botanical snap.",
    notes: "Tangerine • Key Lime • Green Yerba Maté",
    primaryColor: "#FF5500",
    secondaryColor: "#FFCC00",
    textColor: "#121212",
    accentBg: "from-[#FF5500]/20 via-[#FFCC00]/10 to-transparent",
    badgeBg: "bg-[#FF5500] text-white",
    canGradient: ["#FF3B00", "#FF6F00", "#FFB703"],
    caffeine: "160mg",
    sugar: "0g",
    calories: "5 kcal",
  },
  {
    id: "original-mate",
    name: "Original Maté",
    tagline: "Earthy, velvety, traditional Amazonian clarity.",
    notes: "Whole Leaf Maté • Smoky Cedar • Natural Spring Water",
    primaryColor: "#107E44",
    secondaryColor: "#4ADE80",
    textColor: "#121212",
    accentBg: "from-[#107E44]/25 via-[#4ADE80]/10 to-transparent",
    badgeBg: "bg-[#107E44] text-white",
    canGradient: ["#0B532E", "#15803D", "#22C55E"],
    caffeine: "160mg",
    sugar: "0g",
    calories: "5 kcal",
  },
  {
    id: "passion-peach",
    name: "Passion Peach",
    tagline: "Sun-drenched velvet peach with sparkling acidity.",
    notes: "Golden Peach • Passionfruit • White Tea Infusion",
    primaryColor: "#FF4D6D",
    secondaryColor: "#FFB3C1",
    textColor: "#121212",
    accentBg: "from-[#FF4D6D]/25 via-[#FFA07A]/15 to-transparent",
    badgeBg: "bg-[#FF4D6D] text-white",
    canGradient: ["#E01E37", "#FF4D6D", "#FFA07A"],
    caffeine: "160mg",
    sugar: "0g",
    calories: "5 kcal",
  },
  {
    id: "glacier-mint",
    name: "Glacier Mint",
    tagline: "Crisp sub-zero mountain freeze & botanical lift.",
    notes: "Peppermint • Spearmint • Citrus Peel",
    primaryColor: "#0284C7",
    secondaryColor: "#38BDF8",
    textColor: "#121212",
    accentBg: "from-[#0284C7]/25 via-[#38BDF8]/15 to-transparent",
    badgeBg: "bg-[#0284C7] text-white",
    canGradient: ["#0369A1", "#0284C7", "#38BDF8"],
    caffeine: "160mg",
    sugar: "0g",
    calories: "5 kcal",
  },
];

export default function ManaYerbaMateProject() {
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor>(FLAVORS[0]!);
  const [selectedPack, setSelectedPack] = useState<12 | 24>(12);
  const [cartCount, setCartCount] = useState<number>(0);
  const [isAdded, setIsAdded] = useState(false);

  // 3D Can Hover Tilt Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-200, 200], [15, -15]), {
    damping: 20,
    stiffness: 150,
  });
  const rotateY = useSpring(useTransform(mouseX, [-200, 200], [-15, 15]), {
    damping: 20,
    stiffness: 150,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleAddToCart = () => {
    setCartCount((prev) => prev + (selectedPack === 12 ? 1 : 2));
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#FAFAFA] font-sans selection:bg-[#FF5500] selection:text-white transition-colors duration-700">
      {/* Top Banner Ticker */}
      <div className="relative overflow-hidden border-b border-white/10 bg-[#FF5500] py-2 text-xs font-bold uppercase tracking-wider text-black">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 18, ease: "linear", repeat: Infinity }}
          className="flex whitespace-nowrap gap-8 font-mono"
        >
          <span>⚡ Awwwards Site of the Day Reference</span>
          <span>•</span>
          <span>100% Organic Yerba Maté</span>
          <span>•</span>
          <span>160mg Clean Caffeine</span>
          <span>•</span>
          <span>Theobromine Sustained Focus</span>
          <span>•</span>
          <span>Zero Refined Sugar</span>
          <span>•</span>
          <span>⚡ Awwwards Site of the Day Reference</span>
          <span>•</span>
          <span>100% Organic Yerba Maté</span>
          <span>•</span>
          <span>160mg Clean Caffeine</span>
          <span>•</span>
          <span>Theobromine Sustained Focus</span>
          <span>•</span>
          <span>Zero Refined Sugar</span>
        </motion.div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#080808]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link
              href="/projects"
              className="group flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/70 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to Portfolio</span>
            </Link>
            <div className="hidden sm:block h-4 w-px bg-white/20" />
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-tighter text-xl text-white font-mono">
                MANA<span className="text-[#FF5500]">.</span>
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest px-1.5 py-0.5 rounded border border-white/20 text-white/60">
                Yerba Maté
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://mobbin.com/sites/mana-yerba-mate-585ccb3f-57e3-47ef-8eb0-f4b45b1ab9e5/fa2e03d4-5957-4db5-93aa-daddc4182657/preview"
              target="_blank"
              rel="noreferrer"
              className="hidden md:flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border border-white/20 text-white/80 hover:bg-white/10 transition-colors"
            >
              <span>Mobbin Reference</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/15 text-xs font-mono">
              <ShoppingBag className="w-3.5 h-3.5 text-[#FF5500]" />
              <span>Bag ({cartCount})</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Interactive Showcase */}
      <main className="relative overflow-hidden">
        {/* Ambient Gradient Glow */}
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[550px] bg-gradient-radial ${selectedFlavor.accentBg} blur-[120px] pointer-events-none transition-all duration-700`}
        />

        <div className="max-w-7xl mx-auto px-6 pt-12 pb-24 lg:pt-16 lg:pb-32">
          {/* Top Label & Tagline */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <motion.div
              key={selectedFlavor.id + "-pill"}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest bg-white/10 border border-white/15 mb-4"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFCC00]" />
              <span>{selectedFlavor.name} Edition</span>
              <span className="text-white/40">•</span>
              <span className="text-white/70">{selectedFlavor.caffeine} Caffeine</span>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase leading-[0.95] text-white">
              Sustained Power. <br />
              <span
                style={{ color: selectedFlavor.primaryColor }}
                className="transition-colors duration-500"
              >
                Zero Jitters.
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/70 max-w-xl mx-auto font-sans leading-relaxed">
              {selectedFlavor.tagline} Brewed with shade-grown organic yerba maté, raw botanicals,
              and invigorating natural electrolytes.
            </p>
          </div>

          {/* Central 3D Interactive Can Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-6">
            {/* Left Specs Column */}
            <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-white/90 font-mono text-sm mb-1">
                  <Zap className="w-4 h-4 text-[#FFCC00]" />
                  <span className="font-bold">160mg Clean Caffeine</span>
                </div>
                <p className="text-xs text-white/60">
                  Naturally bound with theobromine for smooth, prolonged focus without the 2 PM
                  crash.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-white/90 font-mono text-sm mb-1">
                  <Leaf className="w-4 h-4 text-[#4ADE80]" />
                  <span className="font-bold">100% Certified Organic</span>
                </div>
                <p className="text-xs text-white/60">
                  Responsibly harvested from native forest canopies in South America.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm">
                <div className="flex items-center gap-3 text-white/90 font-mono text-sm mb-1">
                  <Droplets className="w-4 h-4 text-[#38BDF8]" />
                  <span className="font-bold">0g Sugar • 5 Calories</span>
                </div>
                <p className="text-xs text-white/60">
                  No erythritol, artificial syrups, or synthetic sweetness. Just real brewed flavor.
                </p>
              </div>
            </div>

            {/* Middle Interactive Floating Can */}
            <div
              className="lg:col-span-6 flex flex-col items-center justify-center relative min-h-[480px] order-1 lg:order-2"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Outer Glow Halo */}
              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.35, 0.55, 0.35],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  background: `radial-gradient(circle, ${selectedFlavor.primaryColor} 0%, transparent 70%)`,
                }}
                className="absolute w-80 h-80 rounded-full blur-3xl pointer-events-none transition-colors duration-700"
              />

              {/* Interactive 3D Can Visual */}
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative cursor-grab active:cursor-grabbing"
              >
                {/* SVG High-Fidelity Styled Beverage Can */}
                <div className="relative w-64 h-[420px] drop-shadow-[0_35px_35px_rgba(0,0,0,0.85)]">
                  <svg
                    viewBox="0 0 240 400"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full filter drop-shadow-2xl"
                  >
                    <defs>
                      {/* Top Rim Metallic Gradient */}
                      <linearGradient id="canRimTop" x1="0" y1="0" x2="240" y2="0">
                        <stop offset="0%" stopColor="#A3A3A3" />
                        <stop offset="30%" stopColor="#FAFAFA" />
                        <stop offset="50%" stopColor="#D4D4D4" />
                        <stop offset="80%" stopColor="#737373" />
                        <stop offset="100%" stopColor="#525252" />
                      </linearGradient>

                      {/* Dynamic Can Body Gradient */}
                      <linearGradient id="canBodyGradient" x1="0" y1="0" x2="240" y2="0">
                        <stop offset="0%" stopColor={selectedFlavor.canGradient[0]} />
                        <stop offset="35%" stopColor={selectedFlavor.canGradient[1]} />
                        <stop offset="65%" stopColor={selectedFlavor.canGradient[2]} />
                        <stop offset="100%" stopColor={selectedFlavor.canGradient[0]} />
                      </linearGradient>

                      {/* Gloss Overlay */}
                      <linearGradient id="canGloss" x1="0" y1="0" x2="240" y2="0">
                        <stop offset="0%" stopColor="white" stopOpacity="0.45" />
                        <stop offset="25%" stopColor="white" stopOpacity="0.1" />
                        <stop offset="70%" stopColor="black" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="black" stopOpacity="0.6" />
                      </linearGradient>
                    </defs>

                    {/* Can Top Lid & Lip */}
                    <path
                      d="M40 28 C40 16 200 16 200 28 L200 42 C200 48 40 48 40 42 Z"
                      fill="url(#canRimTop)"
                    />
                    <ellipse cx="120" cy="24" rx="72" ry="8" fill="#525252" />
                    <ellipse cx="120" cy="23" rx="68" ry="7" fill="#262626" />
                    {/* Pull Tab */}
                    <rect x="110" y="20" width="20" height="6" rx="2" fill="#D4D4D4" />

                    {/* Can Taper Neck */}
                    <path d="M40 42 L24 64 L216 64 L200 42 Z" fill="url(#canRimTop)" />

                    {/* Main Can Cylinder Body */}
                    <rect
                      x="20"
                      y="64"
                      width="200"
                      height="295"
                      rx="14"
                      fill="url(#canBodyGradient)"
                      className="transition-all duration-700"
                    />

                    {/* Body Gloss / Lighting Reflection */}
                    <rect
                      x="20"
                      y="64"
                      width="200"
                      height="295"
                      rx="14"
                      fill="url(#canGloss)"
                      pointerEvents="none"
                    />

                    {/* Can Base Rim */}
                    <path
                      d="M20 355 L36 385 C40 392 200 392 204 385 L220 355 Z"
                      fill="url(#canRimTop)"
                    />
                    <ellipse cx="120" cy="384" rx="76" ry="6" fill="#404040" />

                    {/* Graphic Typography on Can */}
                    <g transform="translate(120, 210) rotate(-90)">
                      <text
                        x="0"
                        y="0"
                        textAnchor="middle"
                        fill="#111111"
                        fontSize="38"
                        fontWeight="900"
                        fontFamily="monospace"
                        letterSpacing="4"
                      >
                        MANA
                      </text>
                      <text
                        x="0"
                        y="22"
                        textAnchor="middle"
                        fill="#111111"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="sans-serif"
                        letterSpacing="3"
                      >
                        ORGANIC YERBA MATÉ
                      </text>
                    </g>

                    {/* Small Badge On Can */}
                    <rect
                      x="85"
                      y="290"
                      width="70"
                      height="22"
                      rx="11"
                      fill="#111111"
                      fillOpacity="0.85"
                    />
                    <text
                      x="120"
                      y="304"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      160MG CAFFEINE
                    </text>
                  </svg>
                </div>

                {/* Floating Micro Badge 1 */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-3 -right-6 bg-white text-black text-xs font-mono font-bold px-3 py-1.5 rounded-full shadow-xl border border-black/10 flex items-center gap-1.5"
                >
                  <Award className="w-3.5 h-3.5 text-[#FF5500]" />
                  <span>Awwwards SOTD</span>
                </motion.div>

                {/* Floating Micro Badge 2 */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-2 -left-6 bg-[#111111] text-white text-xs font-mono font-bold px-3 py-1.5 rounded-full shadow-xl border border-white/20 flex items-center gap-1.5"
                >
                  <Flame className="w-3.5 h-3.5 text-[#FFCC00]" />
                  <span>Interactive 3D Tilt</span>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Flavor Selector & Purchase Card */}
            <div className="lg:col-span-3 space-y-6 order-3">
              {/* Flavor Selector */}
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
                <span className="text-[11px] font-mono uppercase tracking-widest text-white/50 block mb-3">
                  Select Flavor Profile
                </span>

                <div className="grid grid-cols-2 gap-2">
                  {FLAVORS.map((f) => {
                    const isSelected = f.id === selectedFlavor.id;
                    return (
                      <button
                        key={f.id}
                        onClick={() => setSelectedFlavor(f)}
                        className={`p-2.5 rounded-xl text-left border transition-all text-xs font-mono flex flex-col gap-1 ${
                          isSelected
                            ? "bg-white/15 border-white shadow-sm"
                            : "bg-white/[0.02] border-white/10 text-white/60 hover:text-white hover:border-white/30"
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full inline-block"
                            style={{ backgroundColor: f.primaryColor }}
                          />
                          <span className="font-bold truncate text-white">{f.name}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Pack Size Selector */}
                <div className="mt-5 pt-5 border-t border-white/10">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-white/50 block mb-2">
                    Case Size
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedPack(12)}
                      className={`p-2.5 rounded-xl border text-xs font-mono flex flex-col items-center justify-center transition-all ${
                        selectedPack === 12
                          ? "bg-white/15 border-white text-white font-bold"
                          : "border-white/10 text-white/60 hover:border-white/20"
                      }`}
                    >
                      <span>12-Pack</span>
                      <span className="text-white/40 text-[10px]">$38.00</span>
                    </button>
                    <button
                      onClick={() => setSelectedPack(24)}
                      className={`p-2.5 rounded-xl border text-xs font-mono flex flex-col items-center justify-center transition-all relative ${
                        selectedPack === 24
                          ? "bg-white/15 border-white text-white font-bold"
                          : "border-white/10 text-white/60 hover:border-white/20"
                      }`}
                    >
                      <span className="text-[9px] uppercase px-1 rounded bg-[#FF5500] text-black font-extrabold absolute -top-2">
                        Save 15%
                      </span>
                      <span>24-Pack</span>
                      <span className="text-white/40 text-[10px]">$64.00</span>
                    </button>
                  </div>
                </div>

                {/* Add to Bag CTA */}
                <button
                  onClick={handleAddToCart}
                  className="w-full mt-5 py-3.5 px-4 rounded-xl font-mono text-sm uppercase font-bold tracking-wider text-black bg-[#FF5500] hover:bg-[#FF6A1A] transition-all flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 text-black" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-black" />
                      <span>Add to Bag • ${selectedPack === 12 ? "38.00" : "64.00"}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Tasting Notes */}
              <div className="px-4 py-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-white/50 font-mono">
                <span className="text-white/80 font-bold block mb-1">Tasting Notes:</span>
                {selectedFlavor.notes}
              </div>
            </div>
          </div>
        </div>

        {/* Nutritional Comparison Bento Matrix */}
        <section className="border-t border-white/10 bg-[#0C0C0C] py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF5500] block mb-2">
                Why Yerba Maté?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                Chemical Sludge vs. Pure Amazonian Leaf
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Traditional Energy Drink Card */}
              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-white/40">
                    Legacy Competitors
                  </span>
                  <span className="text-xs font-mono text-red-400 bg-red-500/10 px-2 py-0.5 rounded">
                    Toxic Routine
                  </span>
                </div>
                <h3 className="text-xl font-bold font-mono text-white/80">
                  Standard Energy Drinks
                </h3>
                <ul className="space-y-3 text-sm text-white/60 font-sans">
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>Synthetic petroleum-derived caffeine with rapid harsh spikes.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>Up to 42g refined corn syrup or chemical aspartame aftertaste.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>The notorious 2:00 PM palpitations, anxiety, and crash.</span>
                  </li>
                </ul>
              </div>

              {/* Mana Yerba Maté Card */}
              <div className="p-8 rounded-3xl bg-white/[0.05] border-2 border-[#FF5500]/40 relative space-y-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#FF5500] font-bold">
                    The Modern Standard
                  </span>
                  <span className="text-xs font-mono text-green-400 bg-green-500/10 px-2 py-0.5 rounded flex items-center gap-1 font-bold">
                    <Check className="w-3 h-3" /> Clean Botanical
                  </span>
                </div>
                <h3 className="text-xl font-bold font-mono text-white">Mana Yerba Maté</h3>
                <ul className="space-y-3 text-sm text-white/80 font-sans">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                    <span>
                      160mg whole-plant caffeine with theobromine for prolonged calm alertness.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                    <span>0g sugar, 5 calories, and 24 essential minerals & polyphenols.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                    <span>Smooth 6-hour release curve with absolute zero crash.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Project & Design Attribution Footer */}
        <section className="border-t border-white/10 py-16 px-6 bg-[#080808]">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-white/50 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <Award className="w-3.5 h-3.5 text-[#FFCC00]" />
              <span>Design Study & Interactive Showcase</span>
            </div>
            <p className="text-sm text-white/60 max-w-xl mx-auto font-sans leading-relaxed">
              Engineered by{" "}
              <strong className="text-white">Bahreab Feleke</strong> based on the award-winning{" "}
              <a
                href="https://mobbin.com/sites/mana-yerba-mate-585ccb3f-57e3-47ef-8eb0-f4b45b1ab9e5/fa2e03d4-5957-4db5-93aa-daddc4182657/preview"
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-[#FF5500] transition-colors"
              >
                Mana Yerba Maté showcase on Mobbin
              </a>
              . Built with Next.js 16, React 19, Tailwind CSS v4, and Motion.
            </p>
            <div className="pt-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white/80 hover:text-white px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Developer Portfolio</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
