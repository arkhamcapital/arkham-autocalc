import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface SystemBootProps {
  onComplete: () => void;
}

const SystemBoot = ({ onComplete }: SystemBootProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 200);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-background flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="space-y-6 text-center">
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground">
          System Check
        </p>
        <div className="w-64 h-px bg-secondary relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-accent"
            style={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
        <p className="font-mono text-xs text-accent font-data">
          {Math.min(Math.floor(progress), 100)}%
        </p>
      </div>
    </motion.div>
  );
};

export default SystemBoot;
