"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  ArrowLeft,
  Sparkles,
  Leaf,
  Award,
  Check,
  ShoppingBag,
  ExternalLink,
  Droplets,
  Sun,
  ShieldCheck,
} from "lucide-react";

interface Flavor {
  id: string;
  name: string;
  amharicName: string;
  tagline: string;
  notes: string;
  primaryColor: string;
  secondaryColor: string;
  textColor: string;
  accentBg: string;
  canGradient: [string, string, string];
  fruit: string;
  volume: string;
  vitamins: string;
}

const FLAVORS: Flavor[] = [
  {
    id: "yoyo-mango",
    name: "Yoyo Mango",
    amharicName: "ዮዮ ማንጎ ጁስ",
    tagline: "Sun-ripened Rift Valley tropical mango with velvety sweet nectar.",
    notes: "Ethiopian Golden Mango • Natural Fruit Pulp • Vitamin C Rich",
    primaryColor: "#FF9500",
    secondaryColor: "#FFC300",
    textColor: "#121212",
    accentBg: "from-[#FF9500]/25 via-[#FFC300]/15 to-transparent",
    canGradient: ["#E85D04", "#FF8500", "#FFBA08"],
    fruit: "Golden Mango",
    volume: "350ml PET",
    vitamins: "100% DV Vit C",
  },
  {
    id: "yoyo-guava",
    name: "Yoyo Guava",
    amharicName: "ዮዮ ጓቫ (ዘይቱን)",
    tagline: "Exotic pink guava with delicate floral aroma and balanced natural tang.",
    notes: "Fresh Farm Guava • Botanical Nectar • High Dietary Fiber",
    primaryColor: "#E63946",
    secondaryColor: "#FF758F",
    textColor: "#121212",
    accentBg: "from-[#E63946]/25 via-[#FF758F]/15 to-transparent",
    canGradient: ["#D90429", "#EF233C", "#FF758F"],
    fruit: "Pink Guava",
    volume: "350ml PET",
    vitamins: "Rich in Antioxidants",
  },
  {
    id: "yoyo-orange",
    name: "Yoyo Orange",
    amharicName: "ዮዮ ብርቱካን",
    tagline: "Crisp, zesty citrus explosion bursting with morning sunshine vitality.",
    notes: "Sun-Kissed Orange • Natural Citrus Zest • Pure Refreshment",
    primaryColor: "#F77F00",
    secondaryColor: "#FCBF49",
    textColor: "#121212",
    accentBg: "from-[#F77F00]/25 via-[#FCBF49]/15 to-transparent",
    canGradient: ["#D62828", "#F77F00", "#FCBF49"],
    fruit: "Sun Orange",
    volume: "350ml PET",
    vitamins: "Triple Vit C Boost",
  },
  {
    id: "yoyo-cocktail",
    name: "Yoyo Tropical Blend",
    amharicName: "ዮዮ ኮክቴል ፍራፍሬ",
    tagline: "The beloved Ethiopian cocktail medley of mango, guava, and pineapple.",
    notes: "Mixed Fruit Blend • Traditional Spiced Nuance • Full-Bodied Taste",
    primaryColor: "#06D6A0",
    secondaryColor: "#118AB2",
    textColor: "#121212",
    accentBg: "from-[#06D6A0]/25 via-[#118AB2]/15 to-transparent",
    canGradient: ["#073B4C", "#118AB2", "#06D6A0"],
    fruit: "Multi-Fruit Mix",
    volume: "350ml PET",
    vitamins: "Multi-Nutrient Complex",
  },
];

export default function YoyoJuiceProject() {
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor>(FLAVORS[0]!);
  const [selectedPack, setSelectedPack] = useState<12 | 24>(12);
  const [cartCount, setCartCount] = useState<number>(0);
  const [isAdded, setIsAdded] = useState(false);

  // 3D Bottle Tilt Physics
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
    <div className="min-h-screen bg-[#080808] text-[#FAFAFA] font-sans selection:bg-[#FF9500] selection:text-black transition-colors duration-700">
      {/* Top Banner Ticker with Ethiopian Heritage */}
      <div className="relative overflow-hidden border-b border-white/10 bg-[#FF9500] py-2 text-xs font-bold uppercase tracking-wider text-black">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          className="flex whitespace-nowrap gap-8 font-mono"
        >
          <span>🇪🇹 ዮዮ ጁስ • PROUD ETHIOPIAN REFRESHMENT</span>
          <span>•</span>
          <span>CERTIFIED QUALITY (ES 6712)</span>
          <span>•</span>
          <span>SUN-RIPENED TROPICAL FRUIT NECTAR</span>
          <span>•</span>
          <span>PRODUCED IN SEBETA, OROMIA REGION</span>
          <span>•</span>
          <span>🇪🇹 ዮዮ ጁስ • PROUD ETHIOPIAN REFRESHMENT</span>
          <span>•</span>
          <span>CERTIFIED QUALITY (ES 6712)</span>
          <span>•</span>
          <span>SUN-RIPENED TROPICAL FRUIT NECTAR</span>
          <span>•</span>
          <span>PRODUCED IN SEBETA, OROMIA REGION</span>
        </motion.div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#080808]/85 border-b border-white/10">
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
                YOYO<span className="text-[#FF9500]">.</span>
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 rounded border border-white/20 text-[#FFC300] bg-white/5">
                ዮዮ ጁስ • Ethiopia
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-white/80">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>ES 6712 Certified</span>
            </div>

            <div className="flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/15 text-xs font-mono">
              <ShoppingBag className="w-3.5 h-3.5 text-[#FF9500]" />
              <span>Crate ({cartCount})</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Showcase */}
      <main className="relative overflow-hidden">
        {/* Ambient Gradient Glow */}
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 w-[750px] h-[550px] bg-gradient-radial ${selectedFlavor.accentBg} blur-[130px] pointer-events-none transition-all duration-700`}
        />

        <div className="max-w-7xl mx-auto px-6 pt-12 pb-20 lg:pt-16 lg:pb-28">
          {/* Header Title */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <motion.div
              key={selectedFlavor.id + "-pill"}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest bg-white/10 border border-white/15 mb-4 shadow-sm"
            >
              <Sun className="w-3.5 h-3.5 text-[#FFC300]" />
              <span className="font-bold text-white">{selectedFlavor.name}</span>
              <span className="text-white/40">•</span>
              <span className="text-[#FF9500] font-bold">{selectedFlavor.amharicName}</span>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight uppercase leading-[0.95] text-white">
              Pure Fruit Taste. <br />
              <span
                style={{ color: selectedFlavor.primaryColor }}
                className="transition-colors duration-500"
              >
                Proudly Ethiopian.
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-white/70 max-w-xl mx-auto font-sans leading-relaxed">
              {selectedFlavor.tagline} Bottled with care in Sebeta using premium sun-kissed fruits
              and natural pure spring water for everyday family vitality.
            </p>
          </div>

          {/* Interactive Bottle Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-6">
            {/* Left Column: Official Packaging Media */}
            <div className="lg:col-span-3 space-y-4 order-2 lg:order-1">
              {/* Commercial Production Snapshot Card */}
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md overflow-hidden group">
                <div className="relative aspect-video w-full rounded-xl overflow-hidden mb-3 border border-white/10 bg-black/40">
                  <Image
                    src="/projects/yoyo-juice.jpg"
                    alt="Yo-Yo Juice Commercial Production and Packaging in Ethiopia"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm text-[10px] font-mono px-2 py-0.5 rounded text-white border border-white/20">
                    Ethiopia Ad Media
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs font-mono text-white/80 mb-1">
                  <span className="font-bold">Official Production Media</span>
                  <a
                    href="https://www.youtube.com/watch?v=miFzMwDIXMM"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#FF9500] hover:underline flex items-center gap-1 text-[11px]"
                  >
                    <span>Watch Clip</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-[11px] text-white/50 leading-relaxed">
                  Yo-Yo Juice commercial production by Dynamics Media & Director Alexander Aweke in
                  Addis Ababa.
                </p>
              </div>

              {/* Quality Badges */}
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2.5 text-white/90 font-mono text-xs mb-1 font-bold">
                  <ShieldCheck className="w-4 h-4 text-green-400" />
                  <span>Bless Laboratory Certified</span>
                </div>
                <p className="text-[11px] text-white/50">
                  Tested and verified for national chemical, microbiological, and safety standards
                  under ES 6712.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2.5 text-white/90 font-mono text-xs mb-1 font-bold">
                  <Leaf className="w-4 h-4 text-[#FFC300]" />
                  <span>100% Real Fruit Nectar</span>
                </div>
                <p className="text-[11px] text-white/50">
                  Crafted from natural fruit pulp with zero harsh artificial preservatives.
                </p>
              </div>
            </div>

            {/* Middle: Interactive 3D Bottle Visual */}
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
                className="absolute w-84 h-84 rounded-full blur-3xl pointer-events-none transition-colors duration-700"
              />

              {/* Interactive 3D Bottle */}
              <motion.div
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative cursor-grab active:cursor-grabbing"
              >
                <div className="relative w-68 h-[440px] drop-shadow-[0_35px_35px_rgba(0,0,0,0.85)]">
                  <svg
                    viewBox="0 0 240 440"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full filter drop-shadow-2xl"
                  >
                    <defs>
                      {/* Cap Gradient */}
                      <linearGradient id="capGradient" x1="0" y1="0" x2="240" y2="0">
                        <stop offset="0%" stopColor="#D90429" />
                        <stop offset="50%" stopColor="#FF4D6D" />
                        <stop offset="100%" stopColor="#A0001E" />
                      </linearGradient>

                      {/* Bottle Body Liquid Gradient */}
                      <linearGradient id="juiceLiquid" x1="0" y1="0" x2="240" y2="0">
                        <stop offset="0%" stopColor={selectedFlavor.canGradient[0]} />
                        <stop offset="35%" stopColor={selectedFlavor.canGradient[1]} />
                        <stop offset="70%" stopColor={selectedFlavor.canGradient[2]} />
                        <stop offset="100%" stopColor={selectedFlavor.canGradient[0]} />
                      </linearGradient>

                      {/* Gloss Overlay */}
                      <linearGradient id="bottleGloss" x1="0" y1="0" x2="240" y2="0">
                        <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                        <stop offset="25%" stopColor="white" stopOpacity="0.1" />
                        <stop offset="65%" stopColor="black" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="black" stopOpacity="0.5" />
                      </linearGradient>
                    </defs>

                    {/* Bottle Cap */}
                    <rect x="95" y="15" width="50" height="26" rx="4" fill="url(#capGradient)" />
                    {/* Ridge Lines on Cap */}
                    <line
                      x1="105"
                      y1="18"
                      x2="105"
                      y2="38"
                      stroke="#FFFFFF"
                      strokeOpacity="0.4"
                      strokeWidth="2"
                    />
                    <line
                      x1="120"
                      y1="18"
                      x2="120"
                      y2="38"
                      stroke="#FFFFFF"
                      strokeOpacity="0.4"
                      strokeWidth="2"
                    />
                    <line
                      x1="135"
                      y1="18"
                      x2="135"
                      y2="38"
                      stroke="#FFFFFF"
                      strokeOpacity="0.4"
                      strokeWidth="2"
                    />

                    {/* Bottle Neck Ring */}
                    <rect x="90" y="41" width="60" height="8" rx="2" fill="#E5E5E5" />

                    {/* Bottle Neck Contour */}
                    <path
                      d="M96 49 C96 70 42 100 42 140 L42 380 C42 410 198 410 198 380 L198 140 C198 100 144 70 144 49 Z"
                      fill="url(#juiceLiquid)"
                      className="transition-all duration-700"
                    />

                    {/* Bottle Highlights & Reflections */}
                    <path
                      d="M96 49 C96 70 42 100 42 140 L42 380 C42 410 198 410 198 380 L198 140 C198 100 144 70 144 49 Z"
                      fill="url(#bottleGloss)"
                      pointerEvents="none"
                    />

                    {/* Main Label Wrap */}
                    <rect
                      x="42"
                      y="160"
                      width="156"
                      height="160"
                      rx="8"
                      fill="#FFFFFF"
                      className="drop-shadow-md"
                    />

                    {/* Top Green & Yellow Ribbon on Label */}
                    <rect x="42" y="160" width="156" height="8" fill="#FFC300" />
                    <rect x="42" y="168" width="156" height="6" fill="#107E44" />

                    {/* YOYO Wordmark */}
                    <text
                      x="120"
                      y="218"
                      textAnchor="middle"
                      fill="#D90429"
                      fontSize="36"
                      fontWeight="900"
                      fontFamily="Arial Black, Impact, sans-serif"
                      letterSpacing="2"
                    >
                      YOYO
                    </text>

                    {/* Amharic Label Name */}
                    <text
                      x="120"
                      y="242"
                      textAnchor="middle"
                      fill="#121212"
                      fontSize="14"
                      fontWeight="bold"
                      fontFamily="sans-serif"
                    >
                      {selectedFlavor.amharicName}
                    </text>

                    {/* Flavor Subtitle */}
                    <rect
                      x="60"
                      y="256"
                      width="120"
                      height="20"
                      rx="10"
                      fill={selectedFlavor.primaryColor}
                    />
                    <text
                      x="120"
                      y="270"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="bold"
                      fontFamily="monospace"
                      letterSpacing="1"
                    >
                      {selectedFlavor.fruit.toUpperCase()}
                    </text>

                    {/* Volume and Origin Tag */}
                    <text
                      x="120"
                      y="300"
                      textAnchor="middle"
                      fill="#666666"
                      fontSize="8"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      350ml • SEBETA ETHIOPIA
                    </text>
                  </svg>
                </div>

                {/* Micro Badge 1 */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-2 -right-4 bg-[#FF9500] text-black text-xs font-mono font-bold px-3 py-1.5 rounded-full shadow-xl border border-black/20 flex items-center gap-1.5"
                >
                  <Award className="w-3.5 h-3.5 text-black" />
                  <span>ES 6712 Certified</span>
                </motion.div>

                {/* Micro Badge 2 */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-2 -left-4 bg-[#111111] text-white text-xs font-mono font-bold px-3 py-1.5 rounded-full shadow-xl border border-white/20 flex items-center gap-1.5"
                >
                  <Droplets className="w-3.5 h-3.5 text-[#FFC300]" />
                  <span>350ml Natural Pulp</span>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column: Flavor Selector & Local Cart */}
            <div className="lg:col-span-3 space-y-6 order-3">
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md">
                <span className="text-[11px] font-mono uppercase tracking-widest text-white/50 block mb-3">
                  Select Yoyo Flavor (የጣዕም ምርጫ)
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
                            ? "bg-white/15 border-[#FF9500] shadow-sm"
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
                        <span className="text-[10px] text-white/40 truncate">{f.amharicName}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Case / Crate Selector */}
                <div className="mt-5 pt-5 border-t border-white/10">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-white/50 block mb-2">
                    Crate Package (የሳጥን መጠን)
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
                      <span>12-Bottle Crate</span>
                      <span className="text-[#FFC300] text-[10px] font-bold">ETB 450</span>
                    </button>
                    <button
                      onClick={() => setSelectedPack(24)}
                      className={`p-2.5 rounded-xl border text-xs font-mono flex flex-col items-center justify-center transition-all relative ${
                        selectedPack === 24
                          ? "bg-white/15 border-white text-white font-bold"
                          : "border-white/10 text-white/60 hover:border-white/20"
                      }`}
                    >
                      <span className="text-[9px] uppercase px-1 rounded bg-[#FF9500] text-black font-extrabold absolute -top-2">
                        Save 15%
                      </span>
                      <span>24-Bottle Crate</span>
                      <span className="text-[#FFC300] text-[10px] font-bold">ETB 820</span>
                    </button>
                  </div>
                </div>

                {/* Add to Crate CTA */}
                <button
                  onClick={handleAddToCart}
                  className="w-full mt-5 py-3.5 px-4 rounded-xl font-mono text-sm uppercase font-bold tracking-wider text-black bg-[#FF9500] hover:bg-[#FFA51E] transition-all flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 text-black" />
                      <span>Added to Crate!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-black" />
                      <span>Order Crate • ETB {selectedPack === 12 ? "450" : "820"}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Ingredients & Origin Tag */}
              <div className="px-4 py-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-white/60 font-mono">
                <span className="text-[#FFC300] font-bold block mb-1">
                  Taste Profile & Ingredients:
                </span>
                {selectedFlavor.notes}
              </div>
            </div>
          </div>
        </div>

        {/* Local Manufacturing Heritage Bento */}
        <section className="border-t border-white/10 bg-[#0C0C0C] py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FF9500] block mb-2">
                Ethiopian Beverage Benchmark
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                Authentic Tropical Nectar vs. Powdered Chemical Drinks
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Synthetic Import Card */}
              <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-white/40">
                    Imported Powder Mixes
                  </span>
                  <span className="text-xs font-mono text-red-400 bg-red-500/10 px-2 py-0.5 rounded">
                    Artificial
                  </span>
                </div>
                <h3 className="text-xl font-bold font-mono text-white/80">
                  Standard Powdered Flavors
                </h3>
                <ul className="space-y-3 text-sm text-white/60 font-sans">
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>Synthetic artificial flavor concentrates with zero real fruit pulp.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>High refined sugar compounds that spike and exhaust energy levels.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>No verified domestic standard testing or localized fresh supply.</span>
                  </li>
                </ul>
              </div>

              {/* Yoyo Juice Card */}
              <div className="p-8 rounded-3xl bg-white/[0.05] border-2 border-[#FF9500]/40 relative space-y-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#FF9500] font-bold">
                    ዮዮ ጁስ • Sebeta Standard
                  </span>
                  <span className="text-xs font-mono text-green-400 bg-green-500/10 px-2 py-0.5 rounded flex items-center gap-1 font-bold">
                    <Check className="w-3 h-3" /> Certified ES 6712
                  </span>
                </div>
                <h3 className="text-xl font-bold font-mono text-white">Yoyo Natural Fruit Drink</h3>
                <ul className="space-y-3 text-sm text-white/80 font-sans">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#FF9500] shrink-0 mt-0.5" />
                    <span>Real sun-ripened tropical fruit pulp packed with natural Vitamin C.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#FF9500] shrink-0 mt-0.5" />
                    <span>
                      Smooth, authentic fruit flavor crafted for Ethiopian family tables and cafes.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#FF9500] shrink-0 mt-0.5" />
                    <span>
                      Proudly manufactured in Sebeta, supporting local agro-processing and jobs.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Attribution & Navigation Footer */}
        <section className="border-t border-white/10 py-16 px-6 bg-[#080808]">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-white/50 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <Sparkles className="w-3.5 h-3.5 text-[#FF9500]" />
              <span>Ethiopian Brand Experience & 3D Interactive Showcase</span>
            </div>
            <p className="text-sm text-white/60 max-w-xl mx-auto font-sans leading-relaxed">
              Designed & engineered by <strong className="text-white">Bahreab Feleke</strong>.
              Featuring authentic Yo-Yo Juice branding and production imagery from Dynamics Media
              PLC. Built with Next.js 16, React 19, Tailwind CSS v4, and Motion.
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
