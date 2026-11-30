import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Sun, Moon } from "lucide-react";

export function ThemeButton() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return document.documentElement.classList.contains("dark") || true;
    }
    return true;
  });

  // Har click par nayi wave start karne ke liye (bina kisi wait ke!)
  const [currentWave, setCurrentWave] = useState(null); // { id, x, y }
  const [mounted, setMounted] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const handleThemeChange = (e) => {
    // 1. Agar pichhli wave ka timer chal raha ho toh use turant cancel karo
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    // 2. Button ke center coordinates calculate karo
    const rect = e.currentTarget.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    // 3. Theme turant badlo (CSS transition se 1.2s mein smoothly morph hoga)
    setIsDark((prev) => !prev);

    // 4. Nayi wave turant start karo (unique ID se har click par fresh animation trigger hogi)
    setCurrentWave({
      id: Date.now(),
      x: originX,
      y: originY,
    });

    // 5. Wave poori hone ke baad cleanup karo (1.45s baad)
    timeoutRef.current = setTimeout(() => {
      setCurrentWave(null);
    }, 1450);
  };

  return (
    <div className="relative flex items-center">
      {/* Theme Toggle Button */}
      <button
        onClick={handleThemeChange}
        type="button"
        aria-label="Toggle Theme"
        className="group relative z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm cursor-pointer border border-slate-300 dark:border-white/20 bg-slate-100/80 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/20 text-slate-800 dark:text-white backdrop-blur-sm active:scale-95 transition-all duration-200"
      >
       {isDark ? (
        <Moon className="w-4 h-4 text-cyan-300 transition-transform duration-500 group-hover:-rotate-12" />
      ) : (
        <Sun className="w-4 h-4 text-amber-500 transition-transform duration-500 group-hover:rotate-45" />
      )}
        <span className="tracking-wide">
          {isDark ? "Dark" : "Light"}
        </span>
      </button>

      {/* Transparent Water Ripple Wave - Re-triggers immediately on each click */}
      {mounted && currentWave && createPortal(
        <div key={currentWave.id} className="fixed inset-0 pointer-events-none z-[99999] overflow-hidden">
          <div
            style={{
              left: `${currentWave.x}px`,
              top: `${currentWave.y}px`,
            }}
            className="
              absolute w-[250vmax] h-[250vmax] rounded-full pointer-events-none
              animate-water-wave
              bg-transparent
              border-[25px] border-cyan-400/30 dark:border-yellow-300/30
              shadow-[inset_0_0_90px_rgba(56,189,248,0.25),0_0_90px_rgba(56,189,248,0.3)]
              dark:shadow-[inset_0_0_90px_rgba(253,224,71,0.25),0_0_90px_rgba(253,224,71,0.3)]
            "
          />
        </div>,
        document.body
      )}
    </div>
  );
}
