import { motion } from "framer-motion";

interface OriginPillarProps {
  label: string;
  country: string;
  brands: string[];
  stat: string;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
  index: number;
}

const wireframes: Record<string, JSX.Element> = {
  Japanese: (
    <svg viewBox="0 0 400 600" className="absolute inset-0 w-full h-full opacity-[0.04]" preserveAspectRatio="xMidYMid slice">
      <path d="M50 450 Q100 420 150 430 Q200 380 250 400 Q300 370 350 420 L350 500 L50 500Z" stroke="currentColor" fill="none" strokeWidth="1"/>
      <path d="M80 440 Q150 400 200 415 Q260 390 320 430" stroke="currentColor" fill="none" strokeWidth="0.5"/>
      <ellipse cx="120" cy="460" rx="25" ry="25" stroke="currentColor" fill="none" strokeWidth="0.5"/>
      <ellipse cx="300" cy="460" rx="25" ry="25" stroke="currentColor" fill="none" strokeWidth="0.5"/>
    </svg>
  ),
  Italian: (
    <svg viewBox="0 0 400 600" className="absolute inset-0 w-full h-full opacity-[0.04]" preserveAspectRatio="xMidYMid slice">
      <path d="M40 460 Q80 400 160 410 Q200 360 240 380 Q320 370 360 440 L360 500 L40 500Z" stroke="currentColor" fill="none" strokeWidth="1"/>
      <path d="M100 430 Q200 370 300 420" stroke="currentColor" fill="none" strokeWidth="0.5"/>
      <ellipse cx="110" cy="470" rx="22" ry="22" stroke="currentColor" fill="none" strokeWidth="0.5"/>
      <ellipse cx="310" cy="470" rx="22" ry="22" stroke="currentColor" fill="none" strokeWidth="0.5"/>
    </svg>
  ),
  German: (
    <svg viewBox="0 0 400 600" className="absolute inset-0 w-full h-full opacity-[0.04]" preserveAspectRatio="xMidYMid slice">
      <path d="M60 440 Q120 410 180 420 Q220 400 280 410 Q340 400 360 440 L360 500 L60 500Z" stroke="currentColor" fill="none" strokeWidth="1"/>
      <path d="M90 430 Q200 390 320 425" stroke="currentColor" fill="none" strokeWidth="0.5"/>
      <ellipse cx="130" cy="465" rx="28" ry="28" stroke="currentColor" fill="none" strokeWidth="0.5"/>
      <ellipse cx="290" cy="465" rx="28" ry="28" stroke="currentColor" fill="none" strokeWidth="0.5"/>
    </svg>
  ),
  American: (
    <svg viewBox="0 0 400 600" className="absolute inset-0 w-full h-full opacity-[0.04]" preserveAspectRatio="xMidYMid slice">
      <path d="M30 450 Q100 410 170 430 Q220 400 270 420 Q340 400 370 440 L370 510 L30 510Z" stroke="currentColor" fill="none" strokeWidth="1"/>
      <path d="M70 440 Q200 390 340 430" stroke="currentColor" fill="none" strokeWidth="0.5"/>
      <ellipse cx="120" cy="475" rx="30" ry="30" stroke="currentColor" fill="none" strokeWidth="0.5"/>
      <ellipse cx="300" cy="475" rx="30" ry="30" stroke="currentColor" fill="none" strokeWidth="0.5"/>
    </svg>
  ),
};

const powerCurve = [0.23, 1, 0.32, 1] as [number, number, number, number];

const originFlags: Record<string, { flag: string; ariaLabel: string }> = {
  Japanese: { flag: "🇯🇵", ariaLabel: "Japan" },
  Italian: { flag: "🇮🇹", ariaLabel: "Italy" },
  German: { flag: "🇩🇪", ariaLabel: "Germany" },
  American: { flag: "🇺🇸", ariaLabel: "United States" },
};

const OriginPillar = ({ label, country, brands, stat, isActive, onHover, onLeave, onClick, index }: OriginPillarProps) => {
  return (
    <motion.div
      className="relative overflow-hidden cursor-pointer border-r technical-line flex flex-col justify-end last:border-r-0"
      animate={{ flex: isActive ? 2 : 0.6 }}
      transition={{ duration: 0.5, ease: powerCurve }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onClick}
    >
      {/* Wireframe BG */}
      <motion.div
        animate={{ scale: isActive ? 1.05 : 1, opacity: isActive ? 0.08 : 0.04 }}
        transition={{ duration: 0.6, ease: powerCurve }}
        className="absolute inset-0 text-foreground"
      >
        {wireframes[country]}
      </motion.div>

      {/* Accent glow on active */}
      {isActive && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-accent/10 via-transparent to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Top edge highlight */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

      {/* Content */}
      <div className="relative z-10 p-6 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * index, duration: 0.6, ease: powerCurve }}
        >
          {/* Origin flag */}
          <span
            className="font-mono text-lg leading-none text-muted-foreground tracking-widest select-none"
            role="img"
            aria-label={originFlags[country]?.ariaLabel ?? country}
            title={label}
          >
            {originFlags[country]?.flag ?? `0${index + 1}`}
          </span>

          {/* Country label */}
          <h2 className="font-mono text-2xl md:text-4xl font-bold tracking-tighter uppercase italic mt-2 text-foreground">
            {label}
          </h2>

          {/* Stat */}
          <p className="font-mono text-xs text-accent mt-2 font-data tracking-wider">
            {stat}
          </p>

          {/* Brands - only show when active */}
          <motion.div
            animate={{ opacity: isActive ? 1 : 0, height: isActive ? "auto" : 0 }}
            transition={{ duration: 0.3, ease: powerCurve }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-1">
              {brands.map((brand) => (
                <p key={brand} className="text-sm text-muted-foreground font-sans">
                  {brand}
                </p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default OriginPillar;
