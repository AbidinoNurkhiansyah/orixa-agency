"use client";

import Link from "next/link";
import Image from "next/image";
import logoImg from "@/assets/images/orixa-logo.png";
import { Button } from "@/components/ui/button";
import {
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

export function LandingFooter() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: "About Us", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Contact", href: "#" },
      { name: "Media Kit", href: "#" },
    ],
    solutions: [
      { name: "For Brands", href: "/#brand" },
      { name: "For Agencies", href: "/#agency" },
      { name: "For Talents", href: "/#talent" },
      { name: "Orixa Manager", href: "#" },
      { name: "Campaign Analytics", href: "#" },
    ],
    //  legal: [
    //    { name: 'Privacy Policy', href: '#' },
    //    { name: 'Terms of Service', href: '#' },
    //    { name: 'Cookie Policy', href: '#' },
    //  ]
  };

  const socials = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="relative bg-background pt-28 pb-12 overflow-hidden border-t border-primary/5">
      {/* Background Accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="max-w-[1920px] mx-auto px-6 md:px-[130px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-12 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <Link
              href="/"
              className="flex items-center gap-2 group cursor-pointer inline-flex"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full group-hover:bg-primary/40 transition-all" />
                <Image
                  src={logoImg}
                  alt="Orixa Logo"
                  width={40}
                  height={40}
                  className="relative group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="text-1xl font-bold tracking-tighter text-foreground">
                Orixa Digital Agency
              </span>
            </Link>
            <p className="text-foreground/50 max-w-sm leading-relaxed font-medium text-sm">
              Connecting world-class agencies with top-tier digital creators. We
              simplify campaign management and scale your influence to new
              heights.
            </p>
            <div className="flex gap-4">
              {socials.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm border border-primary/10"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2 space-y-7">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/80">
              Company
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-foreground/50 hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/30 group-hover:w-2 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-7">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/80">
              Solutions
            </h4>
            <ul className="space-y-4">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-foreground/50 hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/30 group-hover:w-2 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-7">
            <div className="bg-primary/5 rounded-[32px] p-8 border border-primary/10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-3xl -mr-12 -mt-12" />
              <div className="relative z-10 space-y-5">
                <h4 className="text-lg font-black tracking-tight text-foreground">
                  Stay Updated
                </h4>
                <p className="text-xs text-foreground/60 font-medium leading-relaxed">
                  Get the latest creator insights and campaign results directly.
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Email address"
                    className="bg-background border border-primary/10 rounded-xl px-4 py-2 w-full outline-none focus:border-primary transition-all text-xs font-medium"
                  />
                  <Button
                    size="icon"
                    className="shrink-0 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        {/* <div className="pt-12 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/30">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12">
            <p>&copy; {currentYear} Orixa Agency Platform.</p>
            <div className="flex gap-8">
              {footerLinks.legal.map(link => (
                <Link key={link.name} href={link.href} className="hover:text-primary transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <p className="flex items-center gap-2">
            Professional Management <span className="text-primary italic">for Creators</span>
          </p>
        </div> */}
      </div>
    </footer>
  );
}
