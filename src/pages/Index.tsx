import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OriginPillar from "@/components/OriginPillar";
import SystemBoot from "@/components/SystemBoot";
import HudOverlay from "@/components/HudOverlay";
import { Button } from "@/components/ui/button";

const origins = [
  {
    label: "Japanese",
    country: "Japanese",
    brands: ["Toyota / Lexus", "Honda / Acura", "Nissan / Infiniti", "Mazda", "Subaru"],
    stat: "REDLINE: 9,000 RPM",
  },
  {
    label: "Italian",
    country: "Italian",
    brands: ["Ferrari", "Lamborghini", "Maserati", "Alfa Romeo", "Pagani"],
    stat: "V12 DISPLACEMENT: 6.5L",
  },
  {
    label: "German",
    country: "German",
    brands: ["Porsche", "BMW / M", "Mercedes-AMG", "Audi / RS", "Volkswagen / GTI"],
    stat: "NÜRBURGRING: 6:43.30",
  },
  {
    label: "American",
    country: "American",
    brands: ["Ford / Shelby", "Chevrolet / Corvette", "Dodge / SRT", "Tesla", "Cadillac / V"],
    stat: "TORQUE: 797 LB-FT",
  },
];

const powerCurve = [0.23, 1, 0.32, 1] as [number, number, number, number];

const Index = () => {
  const [booted, setBooted] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleBootComplete = useCallback(() => setBooted(true), []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <AnimatePresence>
        {!booted && <SystemBoot onComplete={handleBootComplete} />}
      </AnimatePresence>

      {booted && (
        <>
          <HudOverlay />

          {/* Header */}
          <motion.header
            className="fixed top-0 inset-x-0 z-40 px-6 md:px-12 py-6 flex items-center justify-between"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: powerCurve }}
          >
            <div className="font-mono text-sm tracking-[0.2em] uppercase font-bold text-foreground">
              Apex<span className="text-accent">Ratio</span>
            </div>
            <div className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase hidden sm:block">
              Automotive Diagnostics
            </div>
          </motion.header>

          {/* Hero Section */}
          <motion.section
            className="relative min-h-screen flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            {/* Hero Text */}
            <div className="px-6 md:px-12 pt-28 md:pt-32 pb-8 md:pb-12 relative z-10">
              <motion.h1
                className="font-mono text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter uppercase italic text-foreground leading-none"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7, ease: powerCurve }}
              >
                Locate Your
                <br />
                <span className="text-gradient-accent">Machine.</span>
              </motion.h1>
              <motion.p
                className="mt-4 text-sm md:text-base text-muted-foreground max-w-lg leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                A diagnostic cross-reference of fiscal capacity and mechanical soul.
              </motion.p>
            </div>

            {/* Origin Pillars */}
            <div className="flex-1 flex border-t technical-line min-h-[50vh]">
              {origins.map((origin, i) => (
                <OriginPillar
                  key={origin.country}
                  {...origin}
                  index={i}
                  isActive={activeIndex === i}
                  onHover={() => setActiveIndex(i)}
                  onLeave={() => setActiveIndex(null)}
                  onClick={() => setActiveIndex(i)}
                />
              ))}
            </div>

            {/* CTA */}
            <motion.div
              className="px-6 md:px-12 py-8 md:py-12 border-t technical-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6, ease: powerCurve }}
            >
              <div className="space-y-1">
                <p className="font-mono text-[10px] text-muted-foreground tracking-[0.3em] uppercase">
                  Select Origin • Calibrate Inputs • Execute
                </p>
              </div>
              <Button variant="apex" size="lg">
                <span>Start Qualifying</span>
              </Button>
            </motion.div>
          </motion.section>
        </>
      )}
    </div>
  );
};

export default Index;
