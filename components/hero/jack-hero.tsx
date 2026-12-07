"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { ContactButton } from "@/components/contact/contact-button";

interface JackHeroProps {
  avatarSrc?: string;
  name?: string;
  location?: string;
  role?: string;
  tagline?: string;
  headline?: ReactNode;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function JackHero({
  avatarSrc = "/avatar.png",
  headline,
}: JackHeroProps): ReactNode {
  return (
    <section className="relative flex min-h-[85vh] w-full flex-col items-center justify-center px-6 pt-32 pb-20 text-center sm:px-10 sm:pt-38 sm:pb-28">
      {/* 1. Circular Avatar — animates in immediately (delay: 0) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, filter: "blur(8px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.65, delay: 0, ease: EASE }}
        className="mb-8 sm:mb-10"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 350, damping: 22 }}
          className="relative h-36 w-36 overflow-hidden rounded-full shadow-md sm:h-44 sm:w-44"
        >
          {/* Wrapper div applies scale so overflow-hidden on parent correctly clips it */}
          <div
            className="absolute inset-0"
            style={{ transform: "scale(1.45)", transformOrigin: "center 28%" }}
          >
            <Image
              src={avatarSrc}
              alt="Jack profile portrait"
              fill
              priority
              sizes="176px"
              className="object-cover object-center"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* 2. Main Headline — light mode: near-black; dark mode: white */}
      <motion.div
        initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
        className="mx-auto max-w-4xl"
      >
        {headline ? (
          headline
        ) : (
          <h1 className="text-balance text-[1.75rem] font-medium leading-[1.15] tracking-tight text-neutral-900 sm:text-[2.5rem] md:text-[3rem] lg:text-[3.4rem] dark:text-white">
            <span className="block">Hello, I&rsquo;m Rahul, an AI engineer</span>
            <span className="block">&amp; product builder turning ideas into</span>
            <span className="block">intelligent products that actually work.</span>
          </h1>
        )}
      </motion.div>

      {/* 3. CTA Buttons — invert between light & dark seamlessly */}
      <motion.div
        initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.75, delay: 0.2, ease: EASE }}
        className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3.5"
      >
        {/* "See my work" — light: white card / dark: dark card */}
        <Link
          href="/projects"
          className="focus-ring inline-flex h-11 items-center justify-center rounded-xl border border-neutral-200/90 bg-white px-5 text-sm font-medium text-neutral-900 shadow-xs transition-all hover:bg-neutral-50 active:scale-[0.98] dark:border-white/12 dark:bg-neutral-900/90 dark:text-white dark:hover:bg-neutral-800/80"
        >
          See my work
        </Link>

        {/* "Contact" — interactive email copy button, inverts automatically */}
        <ContactButton />
      </motion.div>
    </section>
  );
}
