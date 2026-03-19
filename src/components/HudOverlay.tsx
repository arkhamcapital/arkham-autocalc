const HudOverlay = () => {
  return (
    <>
      {/* Corner markers */}
      <div className="fixed top-4 left-4 z-30 pointer-events-none">
        <div className="w-6 h-6 border-l border-t technical-line" />
      </div>
      <div className="fixed top-4 right-4 z-30 pointer-events-none">
        <div className="w-6 h-6 border-r border-t technical-line" />
      </div>
      <div className="fixed bottom-4 left-4 z-30 pointer-events-none">
        <div className="w-6 h-6 border-l border-b technical-line" />
      </div>
      <div className="fixed bottom-4 right-4 z-30 pointer-events-none">
        <div className="w-6 h-6 border-r border-b technical-line" />
      </div>

      {/* Side data */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-30 pointer-events-none hidden md:block">
        <div className="font-mono text-[10px] text-muted-foreground/40 tracking-widest space-y-3 -rotate-90 origin-center">
          <p>APEXRATIO V1.0</p>
        </div>
      </div>
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-30 pointer-events-none hidden md:block">
        <div className="font-mono text-[10px] text-muted-foreground/40 tracking-widest space-y-3 rotate-90 origin-center">
          <p>LATERAL G: 1.2g</p>
        </div>
      </div>
    </>
  );
};

export default HudOverlay;
