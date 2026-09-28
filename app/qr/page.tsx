import { createMetadata } from "@/lib/metadata";
import { Download, ExternalLink, QrCode } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "QR Code",
  description: "Scan to visit Bahreab Feleke's Portfolio.",
  path: "/qr",
});

export default function QrPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col items-center justify-center px-6 py-24 sm:py-32">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground/80">
          <QrCode className="h-3.5 w-3.5 text-sky-400" />
          <span>Interactive Portfolio Card</span>
        </div>

        <h1 className="font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Scan to Connect
        </h1>
        <p className="mt-2 text-base text-foreground/70">
          Point your phone camera to open Bahreab&rsquo;s portfolio or share with clients &amp; recruiters.
        </p>

        {/* QR Card Graphic */}
        <div className="relative mt-8 w-full max-w-sm overflow-hidden rounded-3xl border border-foreground/10 bg-[#080C14] p-2 shadow-2xl transition-transform hover:scale-[1.01]">
          <Image
            src="/portfolio-qr-card.svg"
            alt="Bahreab Feleke Portfolio QR Code Card"
            width={800}
            height={1100}
            priority
            className="h-auto w-full rounded-2xl object-contain"
          />
        </div>

        {/* Direct Contact Links on QR Page */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm text-foreground/75">
          <a
            href="tel:+251919477040"
            className="rounded-full border border-foreground/10 bg-foreground/5 px-3.5 py-1 font-semibold text-foreground transition hover:bg-foreground/10"
          >
            📞 +251 919 477 040
          </a>
          <a
            href="mailto:Bahreabfeleke@gmail.com"
            className="rounded-full border border-foreground/10 bg-foreground/5 px-3.5 py-1 text-foreground/80 transition hover:bg-foreground/10"
          >
            ✉️ Bahreabfeleke@gmail.com
          </a>
        </div>

        {/* Download & Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/portfolio-qr.png"
            download="Bahreab-Feleke-QR.png"
            className="inline-flex items-center gap-2 rounded-2xl bg-foreground px-5 py-3 text-sm font-semibold text-background shadow-sm transition hover:opacity-90 active:scale-95"
          >
            <Download className="h-4 w-4" />
            Download QR Code (PNG)
          </a>

          <a
            href="/portfolio-qr-card.svg"
            download="Bahreab-Feleke-Card.svg"
            className="inline-flex items-center gap-2 rounded-2xl border border-foreground/15 bg-background px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-foreground/5 active:scale-95"
          >
            <Download className="h-4 w-4" />
            Download Card (SVG)
          </a>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-foreground/10 bg-transparent px-5 py-3 text-sm font-medium text-foreground/70 transition hover:text-foreground active:scale-95"
          >
            <ExternalLink className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
