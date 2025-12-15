"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { portfolioItems, portfolioCount } from "@/lib/portfolio";

const SWIPE_THRESHOLD = 50;
const DRAG_CONSTRAINT = 100;

export default function PortfolioCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const navigate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setCurrentIndex((prev) => {
        const nextIndex = prev + newDirection;
        if (nextIndex < 0) return portfolioCount - 1;
        if (nextIndex >= portfolioCount) return 0;
        return nextIndex;
      });
    },
    []
  );

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const { offset, velocity } = info;
      const swipe = Math.abs(offset.x) * velocity.x;

      if (offset.x > SWIPE_THRESHOLD || swipe > 10000) {
        navigate(-1);
      } else if (offset.x < -SWIPE_THRESHOLD || swipe < -10000) {
        navigate(1);
      }
    },
    [navigate]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        navigate(-1);
      } else if (e.key === "ArrowRight") {
        navigate(1);
      }
    },
    [navigate]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const handleAreaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;

    if (clickX < width * 0.3) {
      navigate(-1);
    } else if (clickX > width * 0.7) {
      navigate(1);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  const currentItem = portfolioItems[currentIndex];

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Main carousel container */}
      <div
        className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-background-light cursor-pointer"
        onClick={handleAreaClick}
        role="region"
        aria-label="Portfolio gallery"
        aria-roledescription="carousel"
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
            className="absolute inset-0"
          >
            <Image
              src={currentItem.src}
              alt={currentItem.alt}
              fill
              className="object-cover select-none"
              sizes="(max-width: 768px) 100vw, 672px"
              priority={currentIndex === 0}
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows - desktop only */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(-1);
          }}
          className="absolute left-3 top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Previous image"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(1);
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Next image"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
          </svg>
        </button>

        {/* Click hint zones - visual feedback on hover (desktop) */}
        <div className="absolute inset-y-0 left-0 w-[30%] hidden md:block hover:bg-white/5 transition-colors" />
        <div className="absolute inset-y-0 right-0 w-[30%] hidden md:block hover:bg-white/5 transition-colors" />
      </div>

      {/* Progress indicator */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <span className="text-sm text-foreground-muted tabular-nums">
          {currentIndex + 1} / {portfolioCount}
        </span>
      </div>

      {/* Optional title/description display */}
      {(currentItem.title || currentItem.description) && (
        <div className="mt-3 text-center">
          {currentItem.title && (
            <h3 className="text-lg font-medium text-foreground">
              {currentItem.title}
            </h3>
          )}
          {currentItem.description && (
            <p className="text-sm text-foreground-muted mt-1">
              {currentItem.description}
            </p>
          )}
        </div>
      )}

      {/* Mobile swipe hint */}
      <p className="mt-3 text-center text-xs text-foreground-muted md:hidden">
        Swipe to browse
      </p>
    </div>
  );
}
