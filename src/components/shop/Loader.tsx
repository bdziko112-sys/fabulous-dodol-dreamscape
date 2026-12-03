import { useEffect, useState } from "react";

/** Branded intro shown on the first page load only; root never remounts on navigation. */
export function Loader() {
  const [phase, setPhase] = useState<"show" | "leave" | "gone">("show");
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setPhase("leave");
      setTimeout(() => setPhase("gone"), 700);
    };
    const minTimer = setTimeout(() => { if (document.readyState === "complete") finish(); }, 1400);
    const onLoad = () => setTimeout(finish, 300);
    window.addEventListener("load", onLoad);
    const safety = setTimeout(finish, 3500); // never get stuck
    return () => { clearTimeout(minTimer); clearTimeout(safety); window.removeEventListener("load", onLoad); };
  }, []);
  if (phase === "gone") return null;
  return (
    <div aria-hidden className={`fixed inset-0 z-[100] grid place-items-center bg-ink text-ink-foreground transition-opacity duration-700 ${phase === "leave" ? "pointer-events-none opacity-0" : "opacity-100"}`}>
      <div className="flex flex-col items-center">
        <div className="overflow-hidden">
          <div className="animate-rise font-display text-5xl tracking-[0.35em] text-gold md:text-7xl" style={{ paddingInlineStart: "0.35em" }}>ORLEVAN</div>
        </div>
        <div className="mt-3 text-[10px] uppercase tracking-[0.5em] text-champagne/70 animate-fade-up" style={{ animationDelay: "400ms" }}>Maison</div>
        <div className="mt-8 h-px w-48 overflow-hidden bg-champagne/20">
          <div className="h-full origin-left bg-gold" style={{ animation: "load-bar 1.4s cubic-bezier(.6,.1,.2,1) both" }} />
        </div>
      </div>
    </div>
  );
}
