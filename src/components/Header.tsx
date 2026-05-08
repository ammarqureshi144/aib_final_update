import { Link } from "@tanstack/react-router";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoSingle from "@/assets/logo-single.jpg";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-xl shadow-card ring-2 ring-primary/20 transition-transform group-hover:rotate-6 group-hover:scale-110">
            <img src={logoSingle} alt="Simple Connect logo" className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-primary">AIB</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Communications</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {[
            { to: "/", label: "Home" },
            { to: "/privacy", label: "Privacy" },
            { to: "/ccpa", label: "California" },
            { to: "/terms", label: "Terms" },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-pink" }}
              className="relative text-sm font-semibold text-foreground transition-colors hover:text-pink after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-pink after:transition-all hover:after:w-full"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <a
          href="tel:8886529992"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-card transition-all hover:scale-105 hover:bg-primary/90 md:inline-flex animate-pulse-glow"
        >
          <Phone className="h-4 w-4" />
          888-652-9992
        </a>

        <button onClick={() => setOpen(!open)} className="rounded-md p-2 md:hidden" aria-label="Menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {[
                { to: "/", label: "Home" },
                { to: "/privacy", label: "Privacy Policy" },
                { to: "/ccpa", label: "California Rights" },
                { to: "/terms", label: "Terms" },
              ].map((l) => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted">
                  {l.label}
                </Link>
              ))}
              <a href="tel:8886529992" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">
                <Phone className="h-4 w-4" /> 888-652-9992
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
