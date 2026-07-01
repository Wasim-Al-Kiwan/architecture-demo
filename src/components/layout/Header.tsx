"use client";

import Button from "@/components/ui/Button";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const navItems = [
  { key: "home", href: "/" },
  { key: "projects", href: "/projects" },
  { key: "services", href: "/services" },
  { key: "presentation", href: "/presentation" },
  { key: "contact", href: "/contact" },
] as const;

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, pathname]);

  const switchLocale = locale === "en" ? "ar" : "en";

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled || open ? "glass" : "bg-transparent"
      )}
    >
      <div className="container-wide flex items-center justify-between h-14 md:h-[4.5rem] px-5 md:px-10">
        <Link href="/" className="relative z-50">
          <span className="font-serif text-lg md:text-xl text-light tracking-wide">
            Atelier <span className="text-gold">Forma</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "relative text-[0.8125rem] tracking-wide py-1 transition-colors duration-300",
                  active ? "text-gold" : "text-beige/75 hover:text-light"
                )}
              >
                {t(item.key)}
                {active && (
                  <span className="absolute -bottom-1 inset-x-0 h-px bg-gold/60" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href={pathname}
            locale={switchLocale}
            className="text-xs text-muted hover:text-gold transition-colors px-2 py-1 border border-border hover:border-gold/30"
          >
            {switchLocale === "ar" ? "عربي" : "EN"}
          </Link>
          <Button href="/contact" variant="primary" size="sm">
            {t("requestDemo")}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden relative z-50 text-light p-2 -me-2"
          aria-label={open ? t("close") : t("menu")}
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span
              className={cn(
                "block h-px bg-light transition-all duration-300",
                open && "rotate-45 translate-y-[5px]"
              )}
            />
            <span
              className={cn(
                "block h-px bg-light transition-all duration-300",
                open && "opacity-0 scale-x-0"
              )}
            />
            <span
              className={cn(
                "block h-px bg-light transition-all duration-300",
                open && "-rotate-45 -translate-y-[5px]"
              )}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden bg-background/95 backdrop-blur-xl flex flex-col justify-center px-8"
          >
            <nav className="flex flex-col gap-1">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.key}
                  initial={{ opacity: 0, x: locale === "ar" ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "block font-serif text-3xl py-4 border-b border-border/50",
                      pathname === item.href ? "text-gold" : "text-light"
                    )}
                  >
                    {t(item.key)}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-10 flex flex-col gap-4">
              <Button href="/contact" size="lg" className="w-full">
                {t("requestDemo")}
              </Button>
              <Link
                href={pathname}
                locale={switchLocale}
                className="text-center text-muted hover:text-gold text-sm"
              >
                {switchLocale === "ar" ? "التبديل إلى العربية" : "Switch to English"}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
