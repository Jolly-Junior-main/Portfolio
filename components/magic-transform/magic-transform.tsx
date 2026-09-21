"use client";

import {
  memo,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  ArrowLeftRight,
  Building2,
  Code2,
  Compass,
  Cpu,
  Factory,
  Globe,
  Layers,
  Ship,
  Sparkles,
  Smartphone,
  Wand2,
  CheckCircle2,
  Terminal,
} from "lucide-react";

const KEYFRAMES_ID = "magic-transform-doc-keyframes";
const KEYFRAMES_CSS = `@keyframes magic-transform-doc-slide {
  from { transform: translate3d(var(--mt-from), 0, 0); }
  to   { transform: translate3d(var(--mt-to), 0, 0); }
}`;

export interface MagicTransformDocument {
  id: string;
  title?: string;
  subtitle?: string;
  badge?: string;
  color?: string;
  icon?: any;
  tech?: string[];
  lines?: number;
}

export interface MagicTransformResult {
  id: string;
  label: string;
  color: string;
  textColor?: string;
  category?: string;
  codeSnippet?: string;
}

export interface MagicTransformProps {
  documents?: MagicTransformDocument[];
  results?: MagicTransformResult[];
  height?: number | string;
  width?: number | string;
  documentDuration?: number;
  documentWidth?: number;
  documentHeight?: number;
  documentGap?: number;
  axisColor?: string;
  backgroundColor?: string;
  centerContent?: ReactNode;
  centerSize?: number;
  particleCount?: number;
  classNames?: {
    root?: string;
    document?: string;
    axis?: string;
    center?: string;
    particle?: string;
    result?: string;
    resultBody?: string;
  };
  paused?: boolean;
  className?: string;
  style?: CSSProperties;
}

export const DEFAULT_DOCUMENTS: MagicTransformDocument[] = [
  {
    id: "tiricard",
    title: "Tiricard.com",
    subtitle: "Digital Invitation Platform",
    badge: "Web Platform",
    color: "#D97706",
    icon: Globe,
    tech: ["TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    id: "yacae",
    title: "YACAE Platform",
    subtitle: "Architecture & Engineering",
    badge: "Enterprise Web",
    color: "#4F46E5",
    icon: Building2,
    tech: ["TypeScript", "Next.js", "Cloudflare"],
  },
  {
    id: "ees",
    title: "E.E.S Architects",
    subtitle: "Windows of Africa Master Plan",
    badge: "Megaproject",
    color: "#0EA5E9",
    icon: Compass,
    tech: ["TypeScript", "React", "Cloudflare"],
  },
  {
    id: "ikhlas",
    title: "Ikhlas Industry",
    subtitle: "Manufacturing & Aluminum",
    badge: "Industrial Portal",
    color: "#16A34A",
    icon: Factory,
    tech: ["TypeScript", "React", "Cloudflare Workers"],
  },
  {
    id: "abdi",
    title: "Abdi Import & Export",
    subtitle: "Container Logistics",
    badge: "Logistics Dashboard",
    color: "#0284C7",
    icon: Ship,
    tech: ["TypeScript", "Next.js", "Docker"],
  },
  {
    id: "lwach",
    title: "Lwach Item Swap",
    subtitle: "P2P Barter Marketplace",
    badge: "Mobile App",
    color: "#10B981",
    icon: ArrowLeftRight,
    tech: ["React Native", "Expo", "Node.js"],
  },
  {
    id: "kinash",
    title: "Kinash Marketplace",
    subtitle: "Mobile App & Recharge",
    badge: "Mobile App",
    color: "#0284C7",
    icon: Smartphone,
    tech: ["React Native", "Expo", "Cloudflare"],
  },
  {
    id: "epms",
    title: "EPMS Enterprise",
    subtitle: "Property Management",
    badge: "Enterprise SaaS",
    color: "#2563EB",
    icon: Layers,
    tech: ["TypeScript", "React", "Firebase"],
  },
  {
    id: "kaldas",
    title: "Kaldas Salon Pro",
    subtitle: "Salon & Spa Operations",
    badge: "Web Portal",
    color: "#7C3AED",
    icon: Wand2,
    tech: ["TypeScript", "React", "Tailwind"],
  },
  {
    id: "video-gen",
    title: "Video Generator Pro",
    subtitle: "AI Video Automation",
    badge: "Generative AI",
    color: "#E11D48",
    icon: Sparkles,
    tech: ["Node.js", "Express", "AI Pipeline"],
  },
  {
    id: "hundaf",
    title: "Hundaf Trading Core",
    subtitle: "Multi-Service Platform",
    badge: "Full-Stack",
    color: "#0D9488",
    icon: Cpu,
    tech: ["Python", "PostgreSQL", "Docker"],
  },
  {
    id: "ai-eval",
    title: "AI Benchmark Suite",
    subtitle: "LLM Code Evaluation",
    badge: "AI Evaluator",
    color: "#D97706",
    icon: Code2,
    tech: ["Python", "PyTorch", "Telemetry"],
  },
];

export const DEFAULT_RESULTS: MagicTransformResult[] = [
  {
    id: "res-ts",
    label: "TypeScript 5",
    color: "#3178C6",
    textColor: "#ffffff",
    category: "Type Safety",
    codeSnippet: "type StrictSchema<T> = ...",
  },
  {
    id: "res-rn",
    label: "React Native",
    color: "#00D8FF",
    textColor: "#000000",
    category: "Cross-Platform",
    codeSnippet: "<AppProvider theme={dark}>",
  },
  {
    id: "res-py",
    label: "Python 3.12",
    color: "#EAB308",
    textColor: "#000000",
    category: "AI & Pipeline",
    codeSnippet: "async def eval_pipeline():",
  },
  {
    id: "res-node",
    label: "Node.js & Express",
    color: "#22C55E",
    textColor: "#ffffff",
    category: "Microservices",
    codeSnippet: "app.use('/api', router);",
  },
  {
    id: "res-pg",
    label: "PostgreSQL & SQL",
    color: "#336791",
    textColor: "#ffffff",
    category: "Database",
    codeSnippet: "SELECT * FROM core_metrics;",
  },
  {
    id: "res-cf",
    label: "Cloudflare Workers",
    color: "#F59E0B",
    textColor: "#000000",
    category: "Edge Deploy",
    codeSnippet: "export default { fetch };",
  },
  {
    id: "res-docker",
    label: "Docker & Linux",
    color: "#6366F1",
    textColor: "#ffffff",
    category: "Containerization",
    codeSnippet: "FROM node:20-alpine",
  },
  {
    id: "res-tw",
    label: "Tailwind CSS 4",
    color: "#14B8A6",
    textColor: "#ffffff",
    category: "Modern UI/UX",
    codeSnippet: "@theme { --accent: #7c3aed; }",
  },
];

const DefaultCenterWand = ({ size = 32 }: { size?: number }) => (
  <svg
    width={size}
    height={(57 / 63) * size}
    viewBox="0 0 63 57"
    fill="none"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    className="text-foreground drop-shadow-sm"
  >
    <path
      d="M16.9883 0.633911C19.5173 -0.654995 22.3394 0.207113 24.6621 1.56555L26.7285 2.77356L24.3115 6.9054L22.2461 5.69739C20.3583 4.5933 19.4591 4.74681 19.1611 4.89856L19.1602 4.89954C18.9155 5.0241 18.4181 5.46239 18.125 6.93567C17.8387 8.37572 17.8405 10.4141 18.2266 12.9767C18.4261 14.3009 18.7244 15.7285 19.1152 17.2374C20.6688 17.0074 22.2869 16.8192 23.9561 16.6808C26.7507 12.1642 29.7392 8.32115 32.6191 5.4845C34.6752 3.45936 36.7752 1.84852 38.8018 0.913208C40.7972 -0.00756875 43.124 -0.442579 45.2354 0.630981L45.2402 0.632935C46.7598 1.4098 47.7221 2.75607 48.2891 4.23059C48.849 5.68704 49.0781 7.39449 49.0869 9.19836L49.0986 11.5909L44.3125 11.6144L44.3008 9.2218C44.2936 7.76171 44.1029 6.68073 43.8213 5.94836C43.5492 5.24095 43.2511 4.99368 43.0664 4.89758L42.9551 4.85168C42.6485 4.74911 42.0029 4.70738 40.8076 5.25891C39.4734 5.87462 37.8244 7.07555 35.9775 8.89465C34.0001 10.8424 31.9089 13.3887 29.8496 16.3986C30.2685 16.3927 30.6896 16.3888 31.1123 16.3888C39.2274 16.3888 46.6748 17.482 52.1758 19.3156C54.9137 20.2281 57.3026 21.3677 59.0557 22.7491C60.7816 24.1093 62.2244 25.9864 62.2246 28.3556C62.2245 30.3972 61.1425 32.0811 59.7607 33.3585C58.3791 34.6356 56.5011 35.7031 54.3623 36.5861L52.1504 37.4991L50.3242 33.0743L52.5361 32.1613C54.3856 31.3977 55.6997 30.5945 56.5117 29.8439C57.3226 29.0941 57.4374 28.592 57.4375 28.3556C57.4373 28.0811 57.2726 27.4387 56.0928 26.5089C54.9391 25.5998 53.1213 24.6763 50.6621 23.8566C45.7686 22.2255 38.8561 21.1759 31.1123 21.1759C29.6347 21.1759 28.1871 21.214 26.7783 21.2872C26.0737 22.5086 25.3826 23.781 24.7119 25.0968C24.1552 26.189 23.6329 27.2758 23.1426 28.3497C23.6341 29.4263 24.1567 30.5164 24.7148 31.6115H24.7158C28.2309 38.5139 32.3038 44.197 35.9785 47.8165C37.8251 49.6353 39.4728 50.8352 40.8066 51.4503C42.0008 52.0009 42.6461 51.9593 42.9531 51.8566L43.0645 51.8107C43.2832 51.6985 43.6968 51.3472 43.9971 50.213C44.2968 49.0806 44.3962 47.4527 44.1963 45.3517C43.7981 41.1682 42.2674 35.638 39.6523 29.6359L38.6973 27.4425L43.085 25.5304L44.041 27.7247C46.7865 34.0262 48.5015 40.0607 48.9619 44.8986C49.1911 47.3078 49.1222 49.5568 48.624 51.4386C48.1269 53.316 47.1125 55.1192 45.2383 56.0753L45.2363 56.0763C43.1252 57.151 40.7987 56.7173 38.8027 55.797C36.7756 54.8623 34.6754 53.252 32.6191 51.2267C28.5864 47.2545 24.3434 41.3077 20.7168 34.298C19.479 37.7579 18.6413 40.9697 18.2256 43.7316C17.8398 46.2947 17.8374 48.334 18.124 49.7745C18.3807 51.0645 18.7944 51.5607 19.0576 51.7482L19.1602 51.8116L19.1621 51.8126C19.5397 52.0053 20.7776 52.1209 23.2949 50.3361L25.2471 48.9513L28.0156 52.8566L26.0635 54.2404C23.3614 56.1562 19.9735 57.5986 16.9883 56.0763V56.0773C14.8766 55.0021 13.8587 52.8647 13.4297 50.7091C12.9941 48.5198 13.0627 45.8735 13.4922 43.0197C14.1377 38.7306 15.6472 33.659 17.9092 28.3497C17.092 26.4314 16.3752 24.5433 15.7598 22.713C14.2388 23.0498 12.8324 23.4333 11.5625 23.8566C9.1035 24.6762 7.2855 25.5999 6.13184 26.5089C4.95201 27.4387 4.78729 28.0812 4.78711 28.3556C4.78726 28.7825 5.25106 29.943 7.9834 31.3722L10.1035 32.4816L7.88477 36.7228L5.76465 35.6134C2.82393 34.0752 0.000114308 31.7068 0 28.3556C0.000183998 25.9864 1.44301 24.1093 3.16895 22.7491C4.92202 21.3678 7.31108 20.2281 10.0488 19.3156C11.3888 18.8689 12.845 18.467 14.3975 18.1134C14.0073 16.5685 13.7047 15.0872 13.4941 13.6896C13.0643 10.8363 12.9944 8.191 13.4297 6.00208C13.8584 3.84658 14.8766 1.70906 16.9883 0.633911ZM20.7354 19.4396C19.3193 19.4396 18.1711 20.587 18.1709 22.0031C18.1709 23.4192 19.3192 24.5675 20.7354 24.5675C22.1515 24.5675 23.2998 23.4192 23.2998 22.0031C23.2996 20.587 22.1514 19.4396 20.7354 19.4396Z"
      fill="currentColor"
    />
  </svg>
);

const CodeWaveLine = ({ width, amplitude = 1.6 }: { width: number; amplitude?: number }) => {
  const count = Math.max(8, Math.floor(width / 6));
  const step = width / count;
  let d = `M 0 ${amplitude}`;
  for (let i = 0; i < count; i++) {
    const x1 = i * step + 0.25 * step;
    const y1 = i % 2 === 0 ? 0 : 2 * amplitude;
    const x2 = i * step + 0.75 * step;
    const y2 = i % 2 === 0 ? 2 * amplitude : 0;
    const xEnd = (i + 1) * step;
    d += ` C ${x1} ${y1} ${x2} ${y2} ${xEnd} ${amplitude}`;
  }
  return (
    <svg
      width={width}
      height={2 * amplitude + 1}
      viewBox={`0 0 ${width} ${2 * amplitude + 1}`}
      style={{ display: "block" }}
      aria-hidden="true"
    >
      <path d={d} fill="none" stroke="currentColor" strokeWidth={0.9} className="text-foreground/25" />
    </svg>
  );
};

const ProjectDocumentCard = memo(function ProjectDocumentCard({
  doc,
  seed,
  width,
  height,
}: {
  doc: MagicTransformDocument;
  seed: number;
  width: number;
  height: number;
}) {
  const Icon = doc.icon || Code2;
  const contentWidth = width - 32;

  const pseudoRandom = useMemo(() => {
    return (step: number) => {
      const v = 233280 * Math.sin(9301 * seed + 49297 * step);
      return v - Math.floor(v);
    };
  }, [seed]);

  return (
    <div
      className="flex h-full w-full flex-col justify-between overflow-hidden p-4 select-none"
      style={{ minHeight: height }}
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-foreground/10 bg-background/80 shadow-xs"
            style={{ color: doc.color || "var(--foreground)" }}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span
            className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
            style={{
              backgroundColor: `${doc.color || "#7c3aed"}18`,
              color: doc.color || "#7c3aed",
            }}
          >
            {doc.badge || "Project"}
          </span>
        </div>

        <div>
          <h4 className="text-[15px] font-semibold leading-tight text-foreground line-clamp-1">
            {doc.title || "Project"}
          </h4>
          <p className="text-[12px] text-foreground/60 line-clamp-1">
            {doc.subtitle || "Source Repository"}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 my-auto py-1">
        <div className="flex items-center gap-1.5 pb-1">
          <Terminal className="h-3 w-3 text-foreground/40" />
          <span className="text-[10px] font-mono text-foreground/40">source.architecture</span>
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <CodeWaveLine
            key={i}
            width={contentWidth * (0.65 + 0.3 * pseudoRandom(i + 10))}
          />
        ))}
      </div>

      {doc.tech && doc.tech.length > 0 && (
        <div className="flex flex-wrap gap-1 pt-1 border-t border-foreground/8">
          {doc.tech.slice(0, 3).map((t, idx) => (
            <span
              key={idx}
              className="rounded-md bg-foreground/5 px-1.5 py-0.5 text-[10px] font-mono text-foreground/75"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
});

const SlidingDocument = memo(function SlidingDocument({
  doc,
  index,
  total,
  beat,
  documentWidth,
  documentHeight,
  documentGap,
  centerX,
  paused,
  className,
}: {
  doc: MagicTransformDocument;
  index: number;
  total: number;
  beat: number;
  documentWidth: number;
  documentHeight: number;
  documentGap: number;
  centerX: number;
  paused: boolean;
  className?: string;
}) {
  const fromX = centerX - total * (documentWidth + documentGap);
  const toX = centerX + documentWidth + documentGap;

  const style: CSSProperties = {
    width: documentWidth,
    height: documentHeight,
    top: 0,
    left: 0,
    position: "absolute",
    willChange: "transform",
    // @ts-ignore
    "--mt-from": `${fromX}px`,
    "--mt-to": `${toX}px`,
    animationName: "magic-transform-doc-slide",
    animationDuration: `${beat * total}s`,
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
    animationDelay: `${-index * beat}s`,
    animationPlayState: paused ? "paused" : "running",
    transform: paused ? `translate3d(${fromX}px, 0, 0)` : undefined,
  };

  return (
    <div className={className} style={style}>
      <ProjectDocumentCard
        doc={doc}
        seed={index + 1}
        width={documentWidth}
        height={documentHeight}
      />
    </div>
  );
});

const ResultMiniCard = ({
  result,
}: {
  result: MagicTransformResult;
}) => (
  <div className="flex flex-col gap-1.5 rounded-xl border border-foreground/10 bg-background/95 p-3 shadow-md backdrop-blur-md transition-all">
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-1.5">
        <span
          className="h-2 w-2 rounded-full ring-2 ring-foreground/10"
          style={{ backgroundColor: result.color }}
        />
        <span className="text-[11px] font-mono font-medium text-foreground/85">
          {result.category || "Output"}
        </span>
      </div>
      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
    </div>
    {result.codeSnippet && (
      <div className="rounded-md bg-foreground/5 px-2 py-1 font-mono text-[10px] text-foreground/75 truncate">
        {result.codeSnippet}
      </div>
    )}
  </div>
);

export function MagicTransform({
  documents = DEFAULT_DOCUMENTS,
  results = DEFAULT_RESULTS,
  height = 540,
  width = "100%",
  documentDuration = 4,
  documentWidth = 240,
  documentHeight = 340,
  documentGap = 50,
  axisColor = "#7C3AED",
  backgroundColor,
  centerContent,
  centerSize = 64,
  particleCount = 22,
  classNames,
  paused = false,
  className,
  style,
}: MagicTransformProps) {
  useEffect(() => {
    if (typeof document === "undefined" || document.getElementById(KEYFRAMES_ID)) return;
    const styleEl = document.createElement("style");
    styleEl.id = KEYFRAMES_ID;
    styleEl.textContent = KEYFRAMES_CSS;
    document.head.appendChild(styleEl);
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const [stageWidth, setStageWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    setStageWidth(el.clientWidth);
    let timer: any = null;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? el.clientWidth;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        setStageWidth((prev) => (Math.abs(prev - w) < 1 ? prev : w));
      }, 100);
    });
    ro.observe(el);
    return () => {
      if (timer) clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  const totalDocs = Math.max(1, documents.length);
  const centerX = stageWidth / 2;
  const [beatCount, setBeatCount] = useState(0);
  const startTimeRef = useRef(0);

  const memoKey = useMemo(
    () => `${documentDuration}|${documentWidth}|${documentGap}|${totalDocs}|${centerX}`,
    [documentDuration, documentWidth, documentGap, totalDocs, centerX]
  );

  useEffect(() => {
    if (paused || stageWidth <= 0) return;
    startTimeRef.current = performance.now();
    const cycleTotal = documentDuration * totalDocs;
    const travelDistance = (totalDocs + 1) * (documentWidth + documentGap);
    const hitTime =
      ((totalDocs * (documentWidth + documentGap) - documentWidth) / travelDistance) *
      cycleTotal;

    let interval: any = null;
    const elapsed = ((performance.now() - startTimeRef.current) / 1000 - hitTime) % documentDuration;
    const initialDelay = ((elapsed % documentDuration) + documentDuration) % documentDuration;
    const firstTrigger = initialDelay < 0.001 ? documentDuration : documentDuration - initialDelay;

    const timeout = setTimeout(() => {
      setBeatCount((c) => c + 1);
      interval = setInterval(() => {
        setBeatCount((c) => c + 1);
      }, documentDuration * 1000);
    }, firstTrigger * 1000);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [paused, stageWidth, documentDuration, totalDocs, documentWidth, documentGap, memoKey]);

  const centerSafeRadius = centerSize / 2 + 40;

  const particles = useMemo(() => {
    const list = [];
    for (let i = 0; i < particleCount; i++) {
      const res = results[i % results.length];
      const r = 9301 * i;
      const rnd = (step: number) => {
        const v = 233280 * Math.sin(r + 49297 * step);
        return v - Math.floor(v);
      };
      const angle = (rnd(1) - 0.5) * 1.4;
      const distance = 90 + 240 * rnd(2);
      list.push({
        id: i,
        color: res ? res.color : axisColor,
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance * 0.7,
        rot: (rnd(3) - 0.5) * 360,
        size: 8 + Math.floor(10 * rnd(4)),
        delay: 0.12 * rnd(5),
      });
    }
    return list;
  }, [particleCount, results]);

  const isAnimated = beatCount > 0 && !paused;

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-foreground/10 bg-background/50 backdrop-blur-xl select-none",
        classNames?.root,
        className
      )}
      style={{ width, height, background: backgroundColor, ...style }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--color-foreground) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          opacity: 0.03,
        }}
      />

      {stageWidth > 0 && (
        <div
          className="pointer-events-none absolute z-10 overflow-hidden"
          style={{
            left: 0,
            width: centerX,
            top: `calc(50% - ${documentHeight / 2}px)`,
            height: documentHeight,
          }}
          aria-hidden="true"
        >
          {documents.map((doc, idx) => (
            <SlidingDocument
              key={doc.id}
              doc={doc}
              index={idx}
              total={totalDocs}
              beat={documentDuration}
              documentWidth={documentWidth}
              documentHeight={documentHeight}
              documentGap={documentGap}
              centerX={centerX}
              paused={paused}
              className={cn(
                "rounded-2xl border border-foreground/10 bg-background/95 shadow-xl backdrop-blur-md",
                classNames?.document
              )}
            />
          ))}
        </div>
      )}

      <div
        className={cn("pointer-events-none absolute z-20", classNames?.axis)}
        style={{
          width: 72,
          height: documentHeight + 40,
          left: "50%",
          top: "50%",
          transform: "translate(-100%, -50%)",
          background: `linear-gradient(90deg, transparent 0%, ${axisColor}15 60%, ${axisColor}35 100%)`,
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute z-20"
        style={{
          width: 2.5,
          height: documentHeight + 40,
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          background: axisColor,
          boxShadow: `0 0 16px ${axisColor}, 0 0 32px ${axisColor}99`,
        }}
        aria-hidden="true"
      />

      <motion.div
        key={`center-${beatCount}`}
        className={cn(
          "pointer-events-none absolute left-1/2 top-1/2 z-30 flex items-center justify-center rounded-2xl border border-foreground/10 bg-background/95 p-3.5 shadow-2xl backdrop-blur-xl",
          classNames?.center
        )}
        style={{
          width: centerSize,
          height: centerSize,
          translate: "-50% -50%",
        }}
        initial={{ scale: 1, boxShadow: `0 10px 40px ${axisColor}33` }}
        animate={
          beatCount === 0
            ? { scale: 1, boxShadow: `0 10px 40px ${axisColor}33` }
            : {
                scale: [1, 1.2, 1],
                boxShadow: [
                  `0 10px 40px ${axisColor}33`,
                  `0 10px 70px ${axisColor}DD`,
                  `0 10px 40px ${axisColor}33`,
                ],
              }
        }
        transition={{
          duration: Math.min(0.6, 0.5 * documentDuration),
          ease: [0.16, 1, 0.3, 1],
          times: [0, 0.25, 1],
        }}
      >
        {centerContent ?? <DefaultCenterWand size={centerSize - 26} />}
      </motion.div>

      {stageWidth > 0 && isAnimated && (
        <div
          key={`particles-${beatCount}`}
          className="pointer-events-none absolute left-1/2 top-1/2 z-20"
          aria-hidden="true"
        >
          {particles.map((p) => {
            const dur = Math.min(1.2 * documentDuration, 2.4);
            return (
              <motion.div
                key={p.id}
                className={cn("absolute", classNames?.particle)}
                style={{
                  left: 0,
                  top: 0,
                  width: p.size,
                  height: p.size,
                  translate: "-50% -50%",
                  willChange: "transform, opacity",
                }}
                initial={{ x: 0, y: 0, rotate: 0, opacity: 0, scale: 0.2 }}
                animate={{
                  x: p.dx,
                  y: p.dy,
                  rotate: p.rot,
                  scale: 1,
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  default: { duration: dur, ease: [0.16, 1, 0.3, 1], delay: p.delay },
                  opacity: {
                    duration: dur,
                    times: [0, 0.12, 0.5, 1],
                    ease: "easeOut",
                    delay: p.delay,
                  },
                }}
              >
                <div
                  className="h-full w-full rounded-md"
                  style={{
                    background: p.color,
                    boxShadow: `0 2px 6px ${p.color}80`,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      )}

      {stageWidth > 0 && isAnimated && (
        <div
          key={`results-${beatCount}`}
          className="pointer-events-none absolute left-1/2 top-1/2 z-20"
          aria-hidden="true"
        >
          {results.map((res, idx) => {
            const count = results.length;
            const spreadAngle =
              ((count === 1 ? 0.5 : idx / (count - 1)) - 0.5) * 1.15 +
              ((53 * idx) % 11 - 5) / 60;
            const distance = 250 + ((29 * idx) % 70);
            const targetX = Math.cos(spreadAngle) * distance + 0.35 * centerSafeRadius;
            const targetY = Math.sin(spreadAngle) * distance;
            const rot = ((53 * idx) % 30) - 15;
            const delay = (0.03 * idx) % 0.14;
            const dur = Math.min(1.1 * documentDuration, 2.5);

            return (
              <motion.div
                key={res.id}
                className={cn("absolute flex w-[180px] flex-col gap-2", classNames?.result)}
                style={{
                  left: 0,
                  top: 0,
                  transformOrigin: "0% 50%",
                  willChange: "transform, opacity",
                }}
                initial={{ x: 0, y: 0, rotate: rot, opacity: 0, scale: 0.3 }}
                animate={{
                  x: targetX,
                  y: targetY,
                  rotate: 0.2 * rot,
                  scale: 1,
                  opacity: [0, 1, 1, 0],
                }}
                transition={{
                  default: { duration: dur, ease: [0.16, 1, 0.3, 1], delay },
                  opacity: {
                    duration: dur,
                    times: [0, 0.1, 0.6, 1],
                    ease: "easeOut",
                    delay,
                  },
                }}
              >
                <div
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12px] font-semibold tracking-tight shadow-md select-none"
                  style={{
                    backgroundColor: res.color,
                    color: res.textColor || "#ffffff",
                  }}
                >
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span className="truncate">{res.label}</span>
                </div>

                <div className={classNames?.resultBody}>
                  <ResultMiniCard result={res} />
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {stageWidth > 0 && paused && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20" aria-hidden="true">
          {results.slice(0, 4).map((res, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = centerSafeRadius + 200 * col;
            const y = -120 + 130 * row;
            return (
              <div
                key={res.id}
                className={cn("absolute flex w-[180px] flex-col gap-2", classNames?.result)}
                style={{ left: 0, top: 0, transform: `translate(${x}px, ${y}px)` }}
              >
                <div
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12px] font-semibold tracking-tight shadow-md"
                  style={{ backgroundColor: res.color, color: res.textColor || "#ffffff" }}
                >
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span className="truncate">{res.label}</span>
                </div>
                <ResultMiniCard result={res} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MagicTransform;
