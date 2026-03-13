"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import logoImg from "@/assets/images/orixa-logo.png";
import { motion, AnimatePresence } from "framer-motion";

export function LandingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { title: "Home", href: "/#home" },
    { title: "For Brands", href: "/#brand" },
    { title: "For Agencies", href: "/#agency" },
    { title: "For Talents", href: "/#talent" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled || isOpen
          ? "bg-background/80 backdrop-blur-xl border-b border-primary/10 py-4 shadow-sm"
          : "bg-transparent py-6",
      )}
    >
      <div className="max-w-[1920px] mx-auto px-6 md:px-[130px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full group-hover:bg-primary/40 transition-all opacity-0 group-hover:opacity-100" />
            <Image
              src={logoImg}
              alt="Orixa Logo"
              width={36}
              height={36}
              className="relative group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-xl md:text-xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-foreground via-foreground to-primary/80">
              Orixa
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/60 hidden md:block">
              Digital Agency
            </span>
          </div>
        </Link>

        {/* Desktop Nav - Middle */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <motion.a
              key={link.title}
              href={link.href}
              whileHover={{ y: -1 }}
              className="relative text-sm font-semibold tracking-wide text-muted-foreground hover:text-foreground group/link"
            >
              {link.title}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-[width] duration-300 group-hover/link:w-full" />
            </motion.a>
          ))}
        </div>

        {/* Right Section - Auth & ThemeToggle */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Desktop Auth */}
          <div className="hidden xl:flex items-center gap-1 bg-muted/50 p-1 rounded-full border border-primary/10">
            <Button
              variant="ghost"
              className="rounded-full px-5 h-9 hover:bg-background hover:text-primary font-bold uppercase tracking-widest text-[9px] cursor-pointer"
              asChild
            >
              <Link href="/auth/client">Brand</Link>
            </Button>
            <Button
              variant="ghost"
              className="rounded-full px-5 h-9 hover:bg-background hover:text-primary font-bold uppercase tracking-widest text-[9px] cursor-pointer"
              asChild
            >
              <Link href="/auth/agency">Agency</Link>
            </Button>
            <Button
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 h-9 shadow-lg shadow-primary/20 font-bold uppercase tracking-widest text-[9px] cursor-pointer"
              asChild
            >
              <Link href="/auth/talent">Talent Login</Link>
            </Button>
          </div>

          <div className="hidden sm:flex xl:hidden">
            <Button
              className="bg-primary hover:bg-primary/90 text-white rounded-xl px-6 h-11 shadow-lg shadow-primary/20 font-bold uppercase tracking-widest text-[10px] cursor-pointer"
              asChild
            >
              <Link href="/auth/client">Get Started</Link>
            </Button>
          </div>

          <ThemeToggle />

          {/* Mobile Menu Toggle - Grouped with actions */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden rounded-full w-10 h-10 border border-transparent hover:border-primary/20 hover:bg-primary/10 text-primary transition-all"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden w-full bg-background/95 backdrop-blur-xl border-b border-primary/10 overflow-hidden"
          >
            <div className="px-6 py-10 flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/50 ml-1">
                  Navigation
                </p>
                {navLinks.map((link) => (
                  <Link
                    key={link.title}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-black tracking-tighter text-foreground hover:text-primary transition-colors"
                  >
                    {link.title}
                  </Link>
                ))}
              </div>

              <div className="h-px bg-primary/10" />

              <div className="flex flex-col gap-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary/50 ml-1">
                  Portals
                </p>
                <div className="grid grid-cols-1 gap-3">
                  <Button
                    variant="outline"
                    className="w-full h-14 rounded-2xl border-primary/20 bg-primary/5 text-primary font-bold uppercase tracking-widest text-[10px]"
                    asChild
                  >
                    <Link href="/auth/client" onClick={() => setIsOpen(false)}>
                      Brand Portal
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full h-14 rounded-2xl border-primary/20 bg-primary/5 text-primary font-bold uppercase tracking-widest text-[10px]"
                    asChild
                  >
                    <Link href="/auth/agency" onClick={() => setIsOpen(false)}>
                      Agency Portal
                    </Link>
                  </Button>
                  <Button
                    className="w-full h-14 bg-primary text-white rounded-2xl shadow-xl shadow-primary/20 font-bold uppercase tracking-widest text-[10px]"
                    asChild
                  >
                    <Link href="/auth/talent" onClick={() => setIsOpen(false)}>
                      Talent Access
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
