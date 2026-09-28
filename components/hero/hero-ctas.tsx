"use client";

import { ArrowRight, Github, Linkedin, Mail, Phone, QrCode } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactButton } from "@/components/contact/contact-button";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroCtas(): ReactNode {
  return (
    <LayoutGroup>
      <motion.div
        layout
        transition={{ layout: { duration: 0.55, ease: EASE } }}
        className="mt-2 flex flex-wrap items-center gap-3"
      >
        <ContactButton />

        <motion.div
          layout
          transition={{ layout: { duration: 0.55, ease: EASE } }}
        >
          <Link
            href="/projects"
            className="border border-foreground/5 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground shadow-2xl transition-colors hover:bg-foreground/4"
          >
            View My Work
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </motion.div>

        {/* Quick Social & QR Badges */}
        <motion.div
          layout
          transition={{ layout: { duration: 0.55, ease: EASE } }}
          className="flex items-center gap-2 rounded-xl border border-foreground/8 bg-background/80 p-1 backdrop-blur-xs"
        >
          <a
            href="https://www.linkedin.com/in/bahreab-feleke-b6a97529b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bahreab's LinkedIn Profile"
            title="LinkedIn"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A66C2]/10 text-[#0A66C2] transition-colors hover:bg-[#0A66C2] hover:text-white"
          >
            <Linkedin className="h-4 w-4 fill-current" />
          </a>
          <a
            href="https://github.com/Jolly-Junior-main"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bahreab's GitHub Profile"
            title="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-foreground/8 text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="mailto:Bahreabfeleke@gmail.com"
            aria-label="Send Email"
            title="Email"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 transition-colors hover:bg-amber-500 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="tel:+251919477040"
            aria-label="Call +251 919 477 040"
            title="Call / WhatsApp: +251 919 477 040"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 transition-colors hover:bg-emerald-500 hover:text-white"
          >
            <Phone className="h-4 w-4" />
          </a>
          <Link
            href="/qr"
            aria-label="Scan or Share Portfolio QR Code"
            title="QR Code"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 transition-colors hover:bg-sky-500 hover:text-white"
          >
            <QrCode className="h-4 w-4" />
          </Link>
        </motion.div>
      </motion.div>
    </LayoutGroup>
  );
}
