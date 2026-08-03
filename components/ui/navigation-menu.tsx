"use client";

import * as React from "react";
import { motion, useScroll, useMotionValueEvent, Variants } from "framer-motion";
import { Navigation, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { usePathname } from "next/navigation";
import Link from "next/link";

const navItems = [
  { name: "Beranda", href: "/" },
  { name: "Produk", href: "/produk" },
  { name: "Tentang Kami", href: "/tentang" },
  { name: "Galeri", href: "/galeri" },
  { name: "Kontak", href: "/kontak" },
];

const EXPAND_SCROLL_THRESHOLD = 80;

const containerVariants: Variants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      y: { type: "spring", damping: 18, stiffness: 250 },
      opacity: { duration: 0.3 },
      type: "spring",
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "4rem",
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 300,
      when: "afterChildren",
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const logoVariants: Variants = {
  expanded: { opacity: 1, x: 0, rotate: 0, transition: { type: "spring", damping: 15 } },
  collapsed: { opacity: 0, x: -25, rotate: -180, transition: { duration: 0.3 } },
};

const itemVariants: Variants = {
  expanded: { opacity: 1, x: 0, scale: 1, transition: { type: "spring", damping: 15 } },
  collapsed: { opacity: 0, x: -20, scale: 0.95, transition: { duration: 0.2 } },
};

const collapsedIconVariants: Variants = {
    expanded: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
    collapsed: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 300,
        delay: 0.15,
      }
    },
}

export function AnimatedNavFramer() {
  const [isExpanded, setExpanded] = React.useState(true);
  const pathname = usePathname();
  
  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);
  const scrollPositionOnCollapse = React.useRef(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    
    if (isExpanded && latest > previous && latest > 150) {
      setExpanded(false);
      scrollPositionOnCollapse.current = latest; 
    } 
    else if (!isExpanded && latest < previous && (scrollPositionOnCollapse.current - latest > EXPAND_SCROLL_THRESHOLD)) {
      setExpanded(true);
    }
    
    lastScrollY.current = latest;
  });

  const handleNavClick = (e: React.MouseEvent) => {
    if (!isExpanded) {
      e.preventDefault();
      setExpanded(true);
    }
  };

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={isExpanded ? "expanded" : "collapsed"}
        variants={containerVariants}
        whileHover={!isExpanded ? { scale: 1.1 } : {}}
        whileTap={!isExpanded ? { scale: 0.95 } : {}}
        onClick={handleNavClick}
        className={cn(
          "flex items-center overflow-hidden rounded-full border border-white/40 bg-white/60 shadow-[0_8px_32px_rgba(107,79,59,0.1)] backdrop-blur-xl h-16 max-w-[95vw] sm:max-w-none",
          !isExpanded && "cursor-pointer justify-center"
        )}
      >
        <motion.div
          variants={logoVariants}
          className="flex-shrink-0 flex flex-col justify-center pl-6 lg:pl-8 pr-2 lg:pr-6"
        >
          <span className="font-display-lg text-primary-stitch tracking-tight text-xl sm:text-2xl leading-none whitespace-nowrap">Mebel Kriya</span>
        </motion.div>
        
        {/* Desktop Links */}
        <motion.div
          className={cn(
            "hidden lg:flex items-center gap-2 sm:gap-6 pr-8 relative",
            !isExpanded && "pointer-events-none" 
          )}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <motion.div key={item.name} variants={itemVariants} className="relative inline-block">
                <Link
                  href={item.href}
                  onClick={(e) => e.stopPropagation()}
                  className={cn(
                    "relative font-body-md text-base tracking-widest transition-colors duration-300 px-3 py-2 whitespace-nowrap block",
                    isActive ? "text-primary-stitch font-bold" : "text-primary-stitch/80 hover:text-primary-stitch font-medium"
                  )}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-stitch"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
        
        {/* Mobile Menu Trigger */}
        <motion.div
          variants={logoVariants}
          className={cn(
            "flex lg:hidden pr-4 items-center justify-center",
            !isExpanded && "pointer-events-none opacity-0"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <Sheet>
            <SheetTrigger asChild>
              <button className="p-2 text-primary-stitch hover:bg-white/20 rounded-full transition-colors outline-none">
                <Menu className="w-6 h-6 stroke-[1.5]" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-surface-container-lowest border-l-0 shadow-2xl w-[300px]">
              <SheetTitle className="font-display-lg text-primary-stitch text-2xl mb-8 mt-6">
                Mebel Kriya
              </SheetTitle>
              <div className="flex flex-col gap-6 mt-12">
                {navItems.map((item) => {
                  const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "font-body-md text-xl tracking-widest transition-colors",
                        isActive ? "text-primary-stitch font-bold" : "text-on-surface-variant hover:text-primary-stitch"
                      )}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </SheetContent>
          </Sheet>
        </motion.div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            variants={collapsedIconVariants}
            animate={isExpanded ? "expanded" : "collapsed"}
          >
            <Menu className="h-6 w-6 text-primary-stitch stroke-[1.5]" />
          </motion.div>
        </div>
      </motion.nav>
    </div>
  );
}
