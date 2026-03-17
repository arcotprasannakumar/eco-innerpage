import { useEffect, useMemo, useRef, useState } from "react";

const DEFAULT_TABS = [
  { id: "product-info", label: "Overview" },
  { id: "specifications", label: "Specs" },
  { id: "reviews", label: "Reviews" },
  { id: "related", label: "Related" },
];

export default function ProductTabs({ tabs = DEFAULT_TABS }) {
  const safeTabs = useMemo(
    () => (Array.isArray(tabs) ? tabs.filter((t) => t?.id && t?.label) : DEFAULT_TABS),
    [tabs]
  );

  const [activeId, setActiveId] = useState(safeTabs[0]?.id ?? "product-info");
  const [topPx, setTopPx] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const shellRef = useRef(null);
  const stickyOffsetRef = useRef(0);
  const sectionElsRef = useRef([]);

  useEffect(() => {
    const header = document.getElementById("site-header");

    const measure = () => {
      const headerH = header ? header.offsetHeight : 0;
      setTopPx(headerH);

      const tabsH = shellRef.current ? shellRef.current.offsetHeight : 0;
      const stickyOffset = headerH + tabsH + 12;
      stickyOffsetRef.current = stickyOffset;
      document.documentElement.style.setProperty("--sticky-offset", `${stickyOffset}px`);
    };

    const updateSections = () => {
      sectionElsRef.current = safeTabs
        .map((t) => document.getElementById(t.id))
        .filter(Boolean);
    };

    let rafId = 0;
    const onScroll = () => {
      setScrolled(window.scrollY > 4);

      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const sections = sectionElsRef.current;
        if (!sections.length) return;

        // Pick the last section whose top has crossed the sticky offset line.
        const y = window.scrollY + stickyOffsetRef.current + 2;
        let current = sections[0];
        for (const el of sections) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= y) current = el;
        }
        if (current?.id) setActiveId(current.id);
      });
    };

    measure();
    updateSections();
    onScroll();

    window.addEventListener("resize", () => {
      measure();
      updateSections();
      onScroll();
    });
    window.addEventListener("scroll", onScroll, { passive: true });

    let ro;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(() => {
        measure();
        updateSections();
        onScroll();
      });
      if (header) ro.observe(header);
      if (shellRef.current) ro.observe(shellRef.current);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (ro) ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [safeTabs]);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;
    setActiveId(id);
    const top = section.getBoundingClientRect().top + window.scrollY - stickyOffsetRef.current;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  return (
    <div
      className={`sticky z-40 ${scrolled ? "shadow-sm" : ""}`}
      style={{ top: `${topPx}px` }}
    >
      <div ref={shellRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-3">
        <div
          className={`inline-flex items-center gap-1 rounded-full p-1 ring-1 backdrop-blur-xl transition ${
            scrolled
              ? "bg-white/65 ring-slate-200/70"
              : "bg-white/80 ring-slate-200/60"
          }`}
        >
        {safeTabs.map((t) => {
          const active = t.id === activeId;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => scrollToSection(t.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
              aria-current={active ? "page" : undefined}
            >
              {t.label}
            </button>
          );
        })}
        </div>
      </div>
    </div>
  );
}
