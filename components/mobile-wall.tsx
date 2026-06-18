"use client"

export function MobileWall() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background px-8 text-center md:hidden" style={{ paddingBottom: "15vh" }}>
      {/* Logo */}
      <div className="mb-8 flex items-center gap-2.5">
        <div className="relative h-5 w-5">
              <div className="absolute inset-0 rounded-full border-primary/70" />
              <div className="absolute top-1 left-1 h-1.5 w-1.5 rounded-full bg-primary" />
              <div className="absolute right-1 top-1 h-1 w-1 rounded-full bg-primary/50" />
              <div className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary/30" />
            </div>
        <span className="font-mono text-sm font-semibold tracking-tight text-foreground">
          oesis
        </span>
      </div>

      {/* Message */}
      <p className="mb-3 max-w-xs text-base font-medium text-foreground">
        Spatial thinking needs space.
      </p>
      <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
        oesis is built for large screens. Open it on a desktop or laptop browser to get the full experience.
      </p>
    </div>
  )
}
