import { PROFILE } from "@/lib/portfolio";
import Link from "next/link";
import { ContactSection } from "./components/ContactSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { ProjectShowcase } from "./components/ProjectShowcase";
import { StackSection } from "./components/StackSection";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#08090a] text-zinc-100">
      {/* Subtle CSS atmospheric backdrop — zero WebGL overhead */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_18%_0%,rgba(16,185,129,0.11),transparent_70%),radial-gradient(ellipse_55%_40%_at_86%_8%,rgba(6,182,212,0.08),transparent_68%)]" />
        <div className="bg-grid-subtle absolute inset-0" />
      </div>

      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <ProjectShowcase />
        <ExperienceSection />
        <StackSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <p className="font-mono">
            © 2027 {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-5">
            <Link href="#work" className="transition-colors hover:text-zinc-200">
              Work
            </Link>
            <Link href="#experience" className="transition-colors hover:text-zinc-200">
              Experience
            </Link>
            <Link href="#stack" className="transition-colors hover:text-zinc-200">
              Stack
            </Link>
            <Link href="#home" className="font-mono text-zinc-400 transition-colors hover:text-emerald-300">
              Top ↑
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
