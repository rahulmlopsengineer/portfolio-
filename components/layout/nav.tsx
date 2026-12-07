"use client";

import Image from "next/image";
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  Github,
  FolderKanban,
  House,
  Linkedin,
  Mail,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from "react";

import PortfolioChat from "@/components/chat/portfolio-chat";
import Dock from "@/components/ui/dock";

type DockItem = {
  icon?: ReactNode;
  label?: string;
  active?: boolean;
  separator?: boolean;
  onClick?: () => void;
};

const subscribe = (): (() => void) => () => {};
const getSnapshot = (): boolean => true;
const getServerSnapshot = (): boolean => false;
type DockProps = {
  items: DockItem[];
  position?: "bottom" | "top" | "left" | "right";
  theme?: "dark" | "light";
  baseItemSize?: number;
  magnification?: number;
  distance?: number;
  panelHeight?: number;
  gap?: number;
  roundness?: number;
  bounce?: boolean;
  showLabels?: boolean;
  showIndicators?: boolean;
  className?: string;
  style?: CSSProperties;
};

const AccessibleDock = Dock as unknown as ComponentType<DockProps>;

export function Nav(): ReactNode {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [chatOpen, setChatOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const isDark = mounted && resolvedTheme === "dark";

  useEffect(() => {
    if (!contactOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setContactOpen(false);
        document
          .querySelector<HTMLButtonElement>(
            '.portfolio-dock [aria-label="Contact"]'
          )
          ?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [contactOpen]);

  const items: DockItem[] = [
    {
      icon: <House size={21} strokeWidth={1.8} />,
      label: "Home",
      active: pathname === "/",
      onClick: () => router.push("/"),
    },
    {
      icon: <FolderKanban size={21} strokeWidth={1.8} />,
      label: "Projects",
      active: pathname === "/projects" || pathname.startsWith("/projects/"),
      onClick: () => router.push("/projects"),
    },
    {
      icon: <BrainCircuit size={21} strokeWidth={1.8} />,
      label: "Chat",
      active: chatOpen,
      onClick: () => setChatOpen((open) => !open),
    },
    {
      icon: <Activity size={21} strokeWidth={1.8} />,
      label: "Status",
      active: pathname === "/status",
      onClick: () => router.push("/status"),
    },
    {
      icon: (
        <span className="relative block h-8 w-8 overflow-hidden rounded-full bg-sky-100">
          <Image
            src="/portrait/rahul.png"
            alt=""
            fill
            sizes="32px"
            className="object-cover object-center"
          />
        </span>
      ),
      label: "About",
      active: pathname === "/about",
      onClick: () => router.push("/about"),
    },
    {
      icon: <Mail size={21} strokeWidth={1.8} />,
      label: "Contact",
      active: contactOpen,
      onClick: () => setContactOpen((open) => !open),
    },
    { separator: true },
    {
      icon: isDark ? (
        <Sun size={21} strokeWidth={1.8} />
      ) : (
        <Moon size={21} strokeWidth={1.8} />
      ),
      label: isDark ? "Light mode" : "Dark mode",
      onClick: () => setTheme(isDark ? "light" : "dark"),
    },
  ];

  return (
    <>
      <nav aria-label="Primary navigation">
        <AccessibleDock
          items={items}
          position="bottom"
          theme="dark"
          baseItemSize={48}
          magnification={66}
          distance={150}
          panelHeight={66}
          gap={8}
          roundness={1}
          bounce={false}
          showLabels
          showIndicators
          className="portfolio-dock"
          style={{ position: "fixed", bottom: "20px", zIndex: 50 }}
        />
      </nav>
      <PortfolioChat open={chatOpen} onClose={() => setChatOpen(false)} />
      {contactOpen ? (
        <>
          <button
            type="button"
            aria-label="Close contact panel"
            className="fixed inset-0 z-[55] cursor-default bg-black/15 backdrop-blur-[2px] dark:bg-black/35"
            onClick={() => setContactOpen(false)}
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="dock-contact-title"
            className={`fixed bottom-[104px] left-1/2 z-[60] w-[min(25rem,calc(100vw-2rem))] -translate-x-1/2 rounded-[1.75rem] border p-5 shadow-2xl backdrop-blur-2xl sm:p-6 ${
              isDark
                ? "border-white/10 bg-[#17171b]/95 text-white shadow-black/50"
                : "border-black/10 bg-white/95 text-zinc-950 shadow-black/20"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className={`mb-2 font-mono text-[10px] tracking-[0.18em] uppercase ${isDark ? "text-white/45" : "text-black/45"}`}
                >
                  Let’s work together
                </p>
                <h2
                  id="dock-contact-title"
                  className="text-xl font-medium tracking-tight sm:text-2xl"
                >
                  Let’s connect
                </h2>
                <p
                  className={`mt-2 text-sm leading-relaxed ${isDark ? "text-white/60" : "text-black/60"}`}
                >
                  Have a project idea or collaboration opportunity?
                </p>
              </div>
              <button
                type="button"
                aria-label="Close contact panel"
                onClick={() => setContactOpen(false)}
                className={`focus-ring grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors ${isDark ? "text-white/65 hover:bg-white/10" : "text-black/60 hover:bg-black/5"}`}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=rahul.aimlengineering@gmail.com&su=Project%20Inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className={`focus-ring mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition-transform hover:scale-[1.01] ${isDark ? "bg-white text-zinc-950" : "bg-zinc-950 text-white"}`}
            >
              <Mail size={17} aria-hidden="true" />
              Send me an email
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <div
              className={`my-4 flex items-center gap-3 text-[10px] font-medium tracking-[0.16em] uppercase ${isDark ? "text-white/35" : "text-black/35"}`}
            >
              <span
                className={`h-px flex-1 ${isDark ? "bg-white/10" : "bg-black/10"}`}
              />
              Or find me here
              <span
                className={`h-px flex-1 ${isDark ? "bg-white/10" : "bg-black/10"}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://www.linkedin.com/in/rahul-goud-35b941441/"
                target="_blank"
                rel="noopener noreferrer"
                className={`focus-ring flex min-h-11 items-center justify-center gap-2 rounded-full border text-sm font-medium transition-colors ${isDark ? "border-white/10 text-white/85 hover:bg-white/8" : "border-black/10 text-black/80 hover:bg-black/5"}`}
              >
                <Linkedin size={17} aria-hidden="true" /> LinkedIn
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/rahulmlopsengineer"
                target="_blank"
                rel="noopener noreferrer"
                className={`focus-ring flex min-h-11 items-center justify-center gap-2 rounded-full border text-sm font-medium transition-colors ${isDark ? "border-white/10 text-white/85 hover:bg-white/8" : "border-black/10 text-black/80 hover:bg-black/5"}`}
              >
                <Github size={17} aria-hidden="true" /> GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </section>
        </>
      ) : null}
    </>
  );
}
