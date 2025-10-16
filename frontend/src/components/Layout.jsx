import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "../components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components/ui/tooltip";
import { Menu, Phone, Mail, Sun, Moon, MessageCircle } from "lucide-react";
import { COMPANY } from "../mock";
import LogoFull from "./Logo";

const navItemClass = ({ isActive }) =>
  `group relative px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"} after:content-[""] after:absolute after:left-2 after:right-2 after:-bottom-0.5 after:h-0.5 after:bg-orange-500 after:rounded after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:origin-left`;

function ThemeToggle() {
  const [theme, setTheme] = useState("system");
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const t = stored || (prefersDark ? "dark" : "light");
    setTheme(t);
    document.documentElement.classList.toggle("dark", t === "dark");
  }, []);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.classList.toggle("dark", next === "dark");
  }
  return (
    <Button variant="outline" size="icon" onClick={toggle} aria-label="Toggle theme" className="transition-transform hover:rotate-6">
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </Button>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const headerClass = `sticky top-0 z-40 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all ${scrolled ? "bg-background/90 shadow-sm" : "bg-background/80"}`;
  return (
    <header className={headerClass}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <LogoFull size={28} />
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" className={navItemClass} end>Home</NavLink>
            <NavLink to="/services" className={navItemClass}>Services</NavLink>
            <NavLink to="/about" className={navItemClass}>About</NavLink>
            <NavLink to="/contact" className={navItemClass}>Contact</NavLink>
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <a href={`tel:${COMPANY.phone}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><Phone size={16} /> {COMPANY.phone}</a>
            <ThemeToggle />
            <Link to="/contact"><Button className="bg-orange-600 hover:bg-orange-700">Get Quote</Button></Link>
          </div>
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="shrink-0"><Menu /></Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="mt-8 flex flex-col gap-2">
                  <NavLink onClick={() => setOpen(false)} to="/" className={navItemClass} end>Home</NavLink>
                  <NavLink onClick={() => setOpen(false)} to="/services" className={navItemClass}>Services</NavLink>
                  <NavLink onClick={() => setOpen(false)} to="/about" className={navItemClass}>About</NavLink>
                  <NavLink onClick={() => setOpen(false)} to="/contact" className={navItemClass}>Contact</NavLink>
                  <a href={`mailto:${COMPANY.email}`} className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground"><Mail size={16} /> {COMPANY.email}</a>
                  <a href={`tel:${COMPANY.phone}`} className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Phone size={16} /> {COMPANY.phone}</a>
                  <div className="pt-2"><ThemeToggle /></div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t py-10 mt-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2">
            <LogoFull size={28} />
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">Professional CCTV & security solutions for homes and businesses across India.</p>
        </div>
        <div>
          <h4 className="font-medium mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-foreground">About</Link></li>
            <li><Link to="/services" className="hover:text-foreground">Services</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a className="hover:text-foreground" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
            <li><a className="hover:text-foreground" href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a></li>
            <li>{COMPANY.address}</li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-3">Legal</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>© {new Date().getFullYear()} WatchYou Services</li>
            <li>All rights reserved</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  const number = (COMPANY.phone || "").replace(/\D/g, "");
  const normalized = number.startsWith("91") ? number : (number.length === 10 ? `91${number}` : number);
  const msg = encodeURIComponent("Hello WatchYou Services, I’d like a CCTV/security quote.");
  const link = `https://wa.me/${normalized}?text=${msg}`;
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <a href={link} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
             className="fixed bottom-6 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-colors animate-[pulse_2.5s_ease-in-out_infinite]">
            <MessageCircle size={22} />
          </a>
        </TooltipTrigger>
        <TooltipContent>
          <span>Chat on WhatsApp</span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
