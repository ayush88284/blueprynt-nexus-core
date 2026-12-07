import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import logoImage from "@/assets/blueprynt-logo.png";
import { contact, services } from "@/data/site";

const footerLinks = {
  Company: [
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Work", path: "/work" },
    { name: "Blog", path: "/blog" },
  ],
  Collaborate: [
    { name: "Brand Enquiry", path: "/brand-enquiry" },
    { name: "Creator Registration", path: "/influencer-register" },
    { name: "Contact", path: "/contact" },
  ],
  Legal: [
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms of Service", path: "/terms" },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Twitter, href: "#", label: "X (Twitter)" },
];

const Footer = () => (
  <footer className="relative overflow-hidden bg-[#0b0c0f] text-[#f5f3ee]">
    <div className="container relative mx-auto px-6 pt-20">
      <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-16 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">Have a project in mind?</p>
          <a href={`mailto:${contact.email}`} className="group mt-4 inline-flex items-center gap-4 font-display text-4xl font-light tracking-[-0.04em] md:text-6xl">
            {contact.email}
            <ArrowUpRight className="h-8 w-8 text-white/50 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-10 md:w-10" />
          </a>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-white/60">
            {contact.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-white">
                {p}
              </a>
            ))}
            <span>{contact.city}</span>
          </div>
        </div>
        <div className="flex gap-2">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/40 hover:text-white"
            >
              <s.icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link to="/" className="group -ml-4 mb-3 flex items-center">
            <img src={logoImage} alt="BLUEPRYNT" className="-my-10 h-36 w-auto transition-transform duration-300 group-hover:scale-[1.03]" />
          </Link>
          <p className="max-w-sm leading-relaxed text-white/55">
            BLUEPRYNT is an AI-first marketing and automation studio based in Mumbai.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.id} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/55">
                {s.title}
              </li>
            ))}
          </ul>
        </div>
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="mb-5 font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-white/40">{heading}</h3>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-white/65 transition-colors duration-300 hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>

    <motion.div
      className="pointer-events-none relative select-none text-center font-display text-[19vw] font-light leading-[0.78] tracking-[-0.06em] text-white/[0.06]"
      initial={{ y: "30%", opacity: 0 }}
      whileInView={{ y: "0%", opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden
    >
      BLUEPRYNT
    </motion.div>

    <div className="container relative mx-auto flex flex-col items-center justify-between gap-3 border-t border-white/10 px-6 py-6 text-sm text-white/45 md:flex-row">
      <p>© {new Date().getFullYear()} BLUEPRYNT. All rights reserved.</p>
      <p>Find your missing piece.</p>
    </div>
  </footer>
);

export default Footer;
