// components/Footer.tsx
"use client";

import Link from "next/link";
import { ArrowUpRight, Instagram, Facebook, Linkedin, Twitter } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { CONTACT_INFO } from "@/data/contact";
import { HolidayHoursNotice } from "./HolidayHoursNotice";

export function Footer() {
  // Footer 元素专用的微动效果
  const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
  const footerItemVariant: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: smoothEase } },
  };

  return (
    <footer className="bg-[#1a1c18] text-[#F8F5F1] pt-16 sm:pt-24 pb-12 sm:pb-16 page-padding-x overflow-hidden">

      {/* Top Section: Grid Layout */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }} // 露出20%时触发
        variants={{
          visible: { transition: { staggerChildren: 0.1 } }
        }}
        className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16 md:gap-8 mb-16 sm:mb-24"
      >

        {/* Column 1: Brand & Address */}
        <motion.div variants={footerItemVariant} className="md:col-span-4 space-y-8">
          <img
            src="/AushenLogo.webp"
            alt="Aushen"
            className="h-10 w-auto brightness-0 invert opacity-90"
          />
          <div className="text-sm leading-relaxed text-white/60 pt-2">
            <a
              href={CONTACT_INFO.mapDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open directions to ${CONTACT_INFO.addressLabel}`}
              className="inline-block rounded-sm hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1c18]"
            >
              <span>{CONTACT_INFO.addressLine1}</span>
              <br />
              <span>{CONTACT_INFO.addressLine2}</span>
            </a>
            <p className="mt-4">
              <a
                href={CONTACT_INFO.landlineLink}
                aria-label={`Call landline ${CONTACT_INFO.landlineDisplay}`}
                className="rounded-sm hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1c18]"
              >
                Landline: {CONTACT_INFO.landlineDisplay}
              </a>
              <br />
              <a
                href={CONTACT_INFO.phoneLink}
                aria-label={`Call ${CONTACT_INFO.phoneDisplay}`}
                className="rounded-sm hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1c18]"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label={`Email ${CONTACT_INFO.email}`}
                className="rounded-sm hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1c18]"
              >
                {CONTACT_INFO.email}
              </a>
            </p>
            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/40 mb-2">
                Open Hours
              </p>
              <HolidayHoursNotice tone="dark" />
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                {CONTACT_INFO.openingHours.map(({ days, hours }) => (
                  <div key={days} className="contents">
                    <dt>{days}</dt>
                    <dd>{hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>

        {/* Column 2: Navigation Links */}
        <motion.div variants={footerItemVariant} className="md:col-span-2 space-y-6">
          <h4 className="font-serif text-lg text-white">Explore</h4>
          <ul className="space-y-4 text-sm text-white/60">
            {[
              { label: "Products", href: "/products" },
              { label: "Accessories", href: "/accessories/" },
              { label: "Projects", href: "/projects" },
              { label: "Services", href: "/services" },
              { label: "Blog", href: "/blog" },
              { label: "Our Story", href: "/about" },
            ].map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-white transition-colors block w-max group">
                  {item.label}
                  <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-px bg-white/50"></span>
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Column 3: Utility Links */}
        <motion.div variants={footerItemVariant} className="md:col-span-2 space-y-6">
          <h4 className="font-serif text-lg text-white">Company</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li>
              <Link href="/contact" className="hover:text-white transition-colors block w-max">
                Contact
              </Link>
            </li>
            <li>
              <a
                href={CONTACT_INFO.careersMailto}
                className="hover:text-white transition-colors block w-max"
              >
                Careers
              </a>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors block w-max"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-condition"
                className="hover:text-white transition-colors block w-max"
              >
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Column 4: Showroom CTA */}
        <motion.div variants={footerItemVariant} className="md:col-span-4 flex flex-col justify-between h-full gap-6">
          <div>
            <h4 className="font-serif text-2xl sm:text-3xl md:text-4xl leading-tight mb-2">
              Need help choosing stone?
            </h4>
            <p className="text-white/40 text-sm mb-8">
              Send us your project details or visit the Cheltenham showroom.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact/"
              className="group inline-flex min-h-12 items-center justify-between gap-4 bg-[#F8F5F1] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1a1c18] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1c18]"
            >
              Start an Enquiry
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={CONTACT_INFO.mapDirectionsUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-12 items-center justify-between gap-4 border border-white/20 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-white/75 transition-colors hover:border-white/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1a1c18]"
              aria-label={`Get directions to ${CONTACT_INFO.addressLabel}`}
            >
              Get Directions
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>

      </motion.div>

      {/* Middle Section: Socials & Copyright */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        viewport={{ once: true }}
        className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end pt-8 sm:pt-12"
      >
        <div className="flex gap-6 mb-8 md:mb-0">
          {[
            { Icon: Instagram, href: "https://www.instagram.com/aushenstone/", label: "Aushen Stone on Instagram" },
            { Icon: Facebook, href: "https://www.facebook.com/aushenstone3192/", label: "Aushen Stone on Facebook" },
            { Icon: Linkedin, href: "https://www.linkedin.com", label: "LinkedIn" },
            { Icon: Twitter, href: "https://x.com", label: "X" },
          ].map(({ Icon, href, label }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-all duration-300"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <div className="text-white/30 text-xs uppercase tracking-widest flex gap-8">
          <span>© 2026 Aushen Stone</span>
        </div>
      </motion.div>

    </footer>
  );
}
