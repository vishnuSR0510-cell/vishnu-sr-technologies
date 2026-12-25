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
          className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-white/10 bg-ink-950/90 p-2 text-white shadow-[0_20px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl sm:bottom-7 sm:right-7 sm:pr-5"
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-brass-400 text-ink-950 transition-transform duration-300 group-hover:scale-105">
            <WhatsAppIcon className="size-5" />
          </span>
          <span className="hidden text-sm font-medium sm:inline">WhatsApp us</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
