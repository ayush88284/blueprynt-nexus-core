import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logoImage from "@/assets/blueprynt-logo.png";
import { cn } from "@/lib/utils";
import { EASE } from "@/components/motion/primitives";
import { setScrollLocked } from "@/components/motion/SmoothScroll";
import { announcement } from "@/data/site";
import { useDialogFocus } from "@/hooks/use-dialog-focus";

const navItems = [
  { name: "Services", path: "/services" },
  { name: "Work", path: "/work" },
  { name: "About", path: "/about" },
  { name: "Creators", path: "/influencer-register" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  useDialogFocus(isOpen, [toggleRef, menuRef], () => setIsOpen(false));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location.pathname]);
  useEffect(() => setScrollLocked(isOpen), [isOpen]);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50">
        {/* Announcement bar */}
        <motion.div
          initial={false}
          animate={{ height: scrolled ? 0 : 40, opacity: scrolled ? 0 : 1 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="overflow-hidden border-b border-white/5 bg-[#f5f3ee] text-[#0b0c0f]"
        >
          <Link to={announcement.to} className="flex h-10 items-center justify-center gap-3 px-4 text-[13px]">
            <span className="truncate">{announcement.text}</span>
            <span className="hidden items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0b0c0f]/50 underline-offset-4 hover:underline sm:inline-flex">
              Read more <ArrowUpRight className="h-3 w-3" />
            </span>
          </Link>
        </motion.div>

        <nav
          className={cn(
            "border-b transition-colors duration-500",
            scrolled ? "border-white/[0.06] bg-[#0b0c0f]/[0.96] backdrop-blur-xl" : "border-transparent bg-gradient-to-b from-black/40 to-transparent",
          )}
        >
          <div className="container mx-auto flex h-[68px] items-center justify-between px-6">
            {/* Logo (image and size unchanged; negative margin trims the PNG's padding). */}
            <Link to="/" className="group relative z-[70] -ml-3 flex items-center">
              <img
                src={logoImage}
                alt="BLUEPRYNT"
                className="-my-12 h-36 w-auto transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>

            <div className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "text-[15px] transition-colors duration-300",
                    location.pathname === item.path ? "text-white" : "text-white/60 hover:text-white",
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="hidden items-center gap-2.5 lg:flex">
              <Link
                to="/contact"
                className="inline-flex h-10 items-center rounded-full border border-white/20 px-5 text-[14px] text-white transition-colors hover:border-white/50"
              >
                Talk to us
              </Link>
              <Link
                to="/brand-enquiry"
                className="inline-flex h-10 items-center rounded-full bg-[#f5f3ee] px-5 text-[14px] font-medium text-[#0b0c0f] transition-colors hover:bg-white"
              >
                Start your BLUEPRYNT
              </Link>
            </div>

            <button
              ref={toggleRef}
              className="relative z-[70] flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-[#0b0c0f] px-6 pb-10 pt-28 sm:px-8 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="my-auto flex flex-col gap-1">
              {[{ name: "Home", path: "/" }, ...navItems, { name: "Contact", path: "/contact" }].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: EASE }}
                >
                  <Link
                    to={item.path}
                    className={cn(
                      "block py-1 font-display text-[clamp(2.25rem,11vw,3rem)] font-light leading-tight tracking-tight",
                      location.pathname === item.path ? "text-white" : "text-white/50",
                    )}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-10">
                <Link
                  to="/brand-enquiry"
                  className="inline-flex h-12 items-center rounded-full bg-[#f5f3ee] px-6 font-medium text-[#0b0c0f]"
                >
                  Start your BLUEPRYNT
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
