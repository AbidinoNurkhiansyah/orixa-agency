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
        "fixed top-0 w-full z-50 transition-all duration-500",
        scrolled || isOpen
          ? "bg-background/80 backdrop-blur-xl border-b border-primary/10 py-4 shadow-sm"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-[1920px] mx-auto px-6 md:px-[130px] flex items-center justify-between">
        {/* Mobile Menu Toggle - Moved to LEFT */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden rounded-xl bg-primary/5 text-primary order-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </Button>

        {/* Logo - Order-2 on mobile, Order-1 on desktop */}
        <Link
          href="/"
          className="flex items-center gap-2 group cursor-pointer order-2 lg:order-1"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full group-hover:bg-primary/40 transition-all" />
            <Image
              src={logoImg}
              alt="Orixa Logo"
              width={42}
              height={42}
              className="relative group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <span className="text-lg md:text-1xl font-bold tracking-tighter text-foreground">
            Orixa Digital Agency
          </span>
        </Link>

        {/* Desktop Nav - Middle */}
        <div className="hidden lg:flex items-center gap-10 lg:order-2">
          {navLinks.map((link) => (
            <motion.a
              key={link.title}
              href={link.href}
              whileHover={{ y: -2 }}
              className="text-xs font-medium tracking-[0.2em] text-foreground hover:text-primary transition-colors"
            >
              {link.title}
            </motion.a>
          ))}
        </div>

        {/* Right Section - Auth & ThemeToggle at far ends */}
        <div className="flex items-center gap-2 md:gap-4 order-3">
          {/* Desktop Auth */}
          <div className="hidden sm:flex items-center gap-2">
            <Button
              variant="ghost"
              className="rounded-full px-6 hover:bg-primary/10 hover:text-primary font-medium uppercase tracking-widest text-[10px] cursor-pointer"
              asChild
            >
              <Link href="/auth/client">
                Brand Login
              </Link>
            </Button>
            <Button
              variant="ghost"
              className="rounded-full px-6 hover:bg-primary/10 hover:text-primary font-medium uppercase tracking-widest text-[10px] cursor-pointer"
              asChild
            >
              <Link href="/auth/agency">
                Agency Login
              </Link>
            </Button>
            <Button 
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 shadow-xl shadow-primary/30 font-medium uppercase tracking-widest text-[10px] h-12 cursor-pointer"
              asChild
            >
              <Link href="/auth/talent">
                Talent Login
              </Link>
            </Button>
          </div>

          <ThemeToggle />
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
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-bold tracking-tight text-foreground hover:text-primary transition-colors"
                >
                  {link.title}
                </Link>
              ))}
              <div className="h-px bg-primary/10 my-2" />
              <div className="grid grid-cols-1 gap-4">
                <Button
                  variant="outline"
                  className="w-full h-14 rounded-2xl border-primary/20 text-primary font-bold uppercase tracking-widest text-xs"
                  asChild
                >
                  <Link href="/auth/client" onClick={() => setIsOpen(false)}>
                    Brand Login
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="w-full h-14 rounded-2xl border-primary/20 text-primary font-bold uppercase tracking-widest text-xs"
                  asChild
                >
                  <Link href="/auth/agency" onClick={() => setIsOpen(false)}>
                    Agency Login
                  </Link>
                </Button>
                <Button 
                  className="w-full h-14 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 font-bold uppercase tracking-widest text-xs"
                  asChild
                >
                  <Link href="/auth/talent" onClick={() => setIsOpen(false)}>
                    Talent Login
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
