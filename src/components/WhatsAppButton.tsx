"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { quoteLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons/BrandIcons";

/** Floating WhatsApp shortcut that appears once the visitor scrolls past the hero. */
export function WhatsAppButton() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 560));

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={quoteLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Vishnu SR Technologies on WhatsApp (opens in a new tab)"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border border-white/10 bg-charcoal/95 p-3.5 text-white shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur sm:bottom-7 sm:right-7 sm:pr-5"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-slate-blue text-charcoal">
            <WhatsAppIcon className="size-[18px]" />
          </span>
          <span className="hidden text-sm font-semibold sm:inline">WhatsApp Us</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
