import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Card images
import PC_WEB_IMG from "../../assets/home/web-design.png";
import PC_MOBILE_IMG from "../../assets/home/mobile-app.png";
import PC_SEO_IMG from "../../assets/home/seo.png";
// Optional: if you add a real maintenance picture later, import it here
import PC_MAINT_IMG from "../../assets/home/maintenance.png";

// reveal once when the section scrolls into view
const useReveal = (threshold = 0.2) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown];
};

// same sparks as the Product Categories back side
const whySparks = [
  { l: "20%", s: 3, dur: "7s", d: "0s" },
  { l: "45%", s: 4, dur: "9s", d: "2s" },
  { l: "70%", s: 3, dur: "8s", d: "4s" },
  { l: "88%", s: 4, dur: "10s", d: "1s" },
];

const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

// ===== PAGE PATHS =====
// These must match the <Route path="..."> values in your App.jsx / router file.
const ROUTES = {
  web: "/website",
  mobile: "/mobile-app",
  maintenance: "/maintenance",
  seo: "/seo",
};

// ===== MAINTENANCE PICTURE (drawn, same neon style as the other card pictures) =====
// Used automatically when a card has no `image`.
const MaintenanceArt = () => {
  const Tile = ({ x, y, color, delay, children }) => (
    <g className="ab-bob" style={{ animationDelay: delay }}>
      <rect x={x} y={y} width="46" height="46" rx="13" fill="rgba(8,22,56,.78)" stroke={color} strokeWidth="1.6" style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
      <rect x={x + 3} y={y + 3} width="40" height="18" rx="10" fill="rgba(255,255,255,.07)" />
      <g
        transform={`translate(${x + 11},${y + 11}) scale(1.0)`}
        fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
        style={{ filter: `drop-shadow(0 0 4px ${color})` }}
      >
        {children}
      </g>
    </g>
  );

  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="mt-bg" cx="50%" cy="42%" r="75%">
          <stop offset="0%" stopColor="#3a2208" />
          <stop offset="45%" stopColor="#14213f" />
          <stop offset="100%" stopColor="#050d22" />
        </radialGradient>
        <radialGradient id="mt-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fb923c" stopOpacity=".55" />
          <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mt-srv" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b2d5a" />
          <stop offset="100%" stopColor="#0a1636" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" fill="url(#mt-bg)" />

      {/* perspective grid floor */}
      <g stroke="#7dd3fc" strokeOpacity=".16" strokeWidth="1">
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <line key={`h${n}`} x1="0" x2="400" y1={170 + n * 18} y2={170 + n * 18} />
        ))}
        {[-6, -4, -2, 0, 2, 4, 6].map((n) => (
          <line key={`v${n}`} x1={200 + n * 14} y1="170" x2={200 + n * 48} y2="300" />
        ))}
      </g>

      {/* glow behind the machine */}
      <circle cx="200" cy="118" r="105" fill="url(#mt-glow)" />

      {/* big rotating gear */}
      <g className="ab-spin" style={{ transformBox: "fill-box", transformOrigin: "center", animationDuration: "22s" }}>
        <circle cx="200" cy="118" r="78" fill="none" stroke="#fb923c" strokeOpacity=".55" strokeWidth="12" strokeDasharray="11 9" style={{ filter: "drop-shadow(0 0 8px #fb923c)" }} />
        <circle cx="200" cy="118" r="66" fill="none" stroke="#f59e0b" strokeOpacity=".5" strokeWidth="2" />
      </g>
      {/* small counter-rotating gear */}
      <g className="ab-spin" style={{ transformBox: "fill-box", transformOrigin: "center", animationDuration: "14s", animationDirection: "reverse" }}>
        <circle cx="285" cy="176" r="26" fill="none" stroke="#22d3ee" strokeOpacity=".6" strokeWidth="7" strokeDasharray="7 6" style={{ filter: "drop-shadow(0 0 6px #22d3ee)" }} />
        <circle cx="285" cy="176" r="19" fill="none" stroke="#22d3ee" strokeOpacity=".4" strokeWidth="1.5" />
      </g>

      {/* server rack */}
      <g style={{ filter: "drop-shadow(0 8px 14px rgba(0,0,0,.55))" }}>
        {[84, 114, 144].map((y, n) => (
          <g key={y}>
            <rect x="150" y={y} width="100" height="26" rx="7" fill="url(#mt-srv)" stroke="#fb923c" strokeOpacity=".85" strokeWidth="1.5" />
            <line x1="160" x2="206" y1={y + 13} y2={y + 13} stroke="#7dd3fc" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
            <circle className="fx-blink" cx="228" cy={y + 13} r="3" fill="#34d399" style={{ animationDelay: `${n * 0.4}s`, filter: "drop-shadow(0 0 4px #34d399)" }} />
            <circle className="fx-blink" cx="238" cy={y + 13} r="3" fill="#fb923c" style={{ animationDelay: `${n * 0.4 + 0.7}s`, filter: "drop-shadow(0 0 4px #fb923c)" }} />
          </g>
        ))}
      </g>

      {/* floating icon tiles */}
      <Tile x="46" y="58" color="#fb923c" delay="0s">
        <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z" transform="scale(.9)" />
      </Tile>
      <Tile x="312" y="52" color="#34d399" delay="0.8s">
        <path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6l8-3Z" transform="scale(.9)" />
        <path d="M8.5 12l2.5 2.5L15.5 10" transform="scale(.9)" />
      </Tile>
      <Tile x="62" y="140" color="#22d3ee" delay="1.4s">
        <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" transform="scale(.9)" />
      </Tile>
      <Tile x="316" y="112" color="#c084fc" delay="0.4s">
        <path d="M6 14v-2a6 6 0 0 1 12 0v2M4 14h3v5H4zM17 14h3v5h-3zM17 19c0 1.5-2 2-5 2" transform="scale(.9)" />
      </Tile>

      {/* sparkle dots */}
      {[[96, 120], [150, 62], [262, 70], [300, 150], [120, 178]].map(([x, y], n) => (
        <circle key={n} className="fx-blink" cx={x} cy={y} r="2" fill="#fde68a" style={{ animationDelay: `${n * 0.5}s`, filter: "drop-shadow(0 0 5px #fbbf24)" }} />
      ))}
    </svg>
  );
};

// ===== CARDS =====
// Edit text / images / page links / colours here only.
//  to    = the page this card opens (see ROUTES above)
//  image = picture for the front side (null = the drawn MaintenanceArt picture)
const solutions = [
  {
    key: "web",
    title: "Web Application Design & Development",
    text: "Custom, high-performance web applications with modern design, secure architecture and scalable code, built to turn your ideas into growing digital businesses.",
    image: PC_WEB_IMG,
    imgPos: "50% 40%",
    to: ROUTES.web,
    c: "#22d3ee",
    c2: "#3b82f6",
    back: "from-[#0b2c63] via-[#0a2150] to-[#07163a]",
    icon: (<><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4M7 9h6M7 12h10" /></>),
  },
  {
    key: "mobile",
    title: "Mobile App Design & Development",
    text: "Fast, intuitive and secure Android and iOS apps, crafted to engage your users, simplify everyday tasks and grow your brand on every screen.",
    image: PC_MOBILE_IMG,
    imgPos: "50% 40%",
    to: ROUTES.mobile,
    c: "#c084fc",
    c2: "#ec4899",
    back: "from-[#2b1660] via-[#1c1b5e] to-[#0f1a48]",
    icon: (<><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>),
  },
  {
    key: "maintenance",
    title: "Maintenance & Technical Support",
    text: "Website maintenance, application maintenance and dedicated technical support to keep your digital platforms fast, secure, updated and always online.",
    image: PC_MAINT_IMG ,
    imgPos: "65% 40%",
    to: ROUTES.maintenance,
    c: "#fb923c",
    c2: "#f59e0b",
    back: "from-[#3a1d0b] via-[#2a1a2e] to-[#0b1a3a]",
    icon: (<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4 2.5-2.5Z" />),
  },
  {
    key: "seo",
    title: "SEO Services",
    text: "Data-driven SEO that improves your search rankings, brings qualified organic traffic and turns visitors into loyal customers.",
    image: PC_SEO_IMG,
    imgPos: "50% 45%",
    to: ROUTES.seo,
    c: "#34d399",
    c2: "#06b6d4",
    back: "from-[#0b3d3f] via-[#0b2b4c] to-[#071a3a]",
    icon: (<><path d="M4 20V14M10 20V10M16 20V13M3 20h18" /><path d="M4 9l5-4 4 3 7-5M16 3h4v4" /></>),
  },
];

const SolutionCard = ({ item, index, shown }) => {
  const tiltRef = useRef(null);
  const [flipped, setFlipped] = useState(false); // touch / keyboard
  const navigate = useNavigate();
  const btnRef = useRef(null);

  // open the matching page (path comes from ROUTES at the top)
  const go = (e) => {
    e.stopPropagation();
    scrollTop();
    navigate(item.to);
  };

  // Click on the card: if the back side is showing and the click lands on the
  // "Learn more" button area, open the page; otherwise flip the card.
  // (Works even when the 3D layers swallow the click on the button itself.)
  const handleCardClick = (e) => {
    const hoverCapable = window.matchMedia("(hover: hover)").matches;
    const hovering = hoverCapable && tiltRef.current && tiltRef.current.matches(":hover");
    const backVisible = hovering ? !flipped : flipped;
    const b = btnRef.current;
    if (backVisible && b) {
      const r = b.getBoundingClientRect();
      if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) {
        go(e);
        return;
      }
    }
    setFlipped((f) => !f);
  };

  const move = (e) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((x - 0.5) * 10).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-(y - 0.5) * 8).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  };
  const leave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <div
      className={`ab-flip ${shown ? "ab-flip-in" : ""}`}
      style={{ animationDelay: `${index * 0.14}s`, perspective: "1200px" }}
    >
      <div
        ref={tiltRef}
        onMouseMove={move}
        onMouseLeave={leave}
        style={{ "--acc": item.c }}
        className="pc-tilt group relative aspect-[4/2.8] sm:aspect-[4/3] xl:aspect-[10/9]"
      >
        <span className="pointer-events-none absolute inset-x-6 -bottom-4 h-6 rounded-full bg-black/60 blur-xl" style={{ transform: "translateZ(-40px)" }} />

        <div
          className={`pc-flip ${flipped ? "pc-flipped" : ""}`}
          role="button"
          tabIndex={0}
          aria-label={`${item.title}. Press to flip card`}
          aria-pressed={flipped}
          onClick={handleCardClick}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
        >
          {/* ===== FRONT: full picture + heading at the bottom ===== */}
          <div
            className="pc-face absolute inset-0 overflow-hidden rounded-[22px] border bg-[#06152f]"
            style={{ borderColor: `${item.c}55`, boxShadow: `0 14px 40px rgba(0,0,0,.35), 0 0 0 1px ${item.c}14` }}
          >
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                draggable="false"
                style={{ objectPosition: item.imgPos }}
                className="pc-img h-full w-full object-cover"
              />
            ) : (
              <div className="pc-img absolute inset-0">
                <MaintenanceArt />
              </div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#041028]/95 via-[#041028]/60 to-transparent" />

            <div
              className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border bg-[#06152f]/70 backdrop-blur"
              style={{ borderColor: `${item.c}88`, color: item.c, boxShadow: `0 0 14px ${item.c}55` }}
            >
              <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 5px ${item.c})` }}>
                {item.icon}
              </svg>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4">
              <h4 className="text-[18px] max-md:text-[16px] font-bold leading-snug text-white [text-shadow:0_2px_10px_rgba(0,0,0,.7)] 2xl:text-[21px]">{item.title}</h4>
              <span className="mt-2 block h-[3px] w-10 rounded-full" style={{ background: `linear-gradient(90deg, ${item.c}, ${item.c2})`, boxShadow: `0 0 10px ${item.c}` }} />
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
              <span className="ab-bar absolute inset-y-0 left-0 w-1/3" style={{ background: `linear-gradient(90deg, transparent, ${item.c}, transparent)` }} />
            </div>
          </div>

          {/* ===== BACK: badge + heading on top, text + button at the bottom ===== */}
          <div
            className={`pc-face pc-back absolute inset-0 overflow-hidden rounded-[22px] border bg-gradient-to-br ${item.back}`}
            style={{ borderColor: `${item.c}99`, boxShadow: `0 18px 50px ${item.c}33` }}
          >
            <span className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: `radial-gradient(${item.c}33 1px, transparent 1px)`, backgroundSize: "16px 16px" }} />
            <span className="ab-glow pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full blur-3xl" style={{ background: `${item.c}40` }} />
            <span className="ab-glow pointer-events-none absolute -bottom-12 -right-8 h-32 w-32 rounded-full blur-3xl" style={{ background: `${item.c2}35`, animationDelay: "2s" }} />

            {whySparks.map((s, k) => (
              <span
                key={k}
                className="ab-spark pointer-events-none absolute bottom-0 rounded-full"
                style={{ left: s.l, width: s.s, height: s.s, background: item.c, boxShadow: `0 0 8px 2px ${item.c}`, animationDuration: s.dur, animationDelay: s.d }}
              />
            ))}

            <div className="absolute inset-0 flex flex-col justify-between gap-2 p-3.5">
              {/* top: small rotating 3D badge + heading */}
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0" style={{ perspective: "500px" }}>
                  <div className="bu-badge-rot relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
                    <span className="pointer-events-none absolute inset-0 rounded-[14px] blur-lg" style={{ background: `${item.c}66`, transform: "translateZ(-10px) scale(1.15)" }} />
                    <span className="ab-pulse pointer-events-none absolute inset-0 rounded-[14px] border" style={{ borderColor: item.c }} />
                    <span className="absolute inset-0 rounded-[14px]" style={{ background: item.c2, filter: "brightness(.35)", transform: "translateZ(-6px)" }} />
                    <span className="absolute inset-0 rounded-[14px]" style={{ background: item.c2, filter: "brightness(.55)", transform: "translateZ(-3px)" }} />
                    <div
                      className="relative h-full w-full rounded-[14px] p-[3px]"
                      style={{
                        background: `linear-gradient(145deg, ${item.c}cc, ${item.c}66 55%, ${item.c2}88)`,
                        boxShadow: `0 0 16px ${item.c}77, inset 0 2px 3px rgba(255,255,255,.5)`,
                        transform: "translateZ(4px)",
                      }}
                    >
                      <div
                        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[11px]"
                        style={{ background: `linear-gradient(145deg, ${item.c}99, ${item.c2}77 60%, #06122e)` }}
                      >
                        <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
                        <svg className="ab-bob relative h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 5px ${item.c})` }}>
                          {item.icon}
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <h4 className="text-[17px] font-bold leading-snug text-white max-md:text-[15px] 2xl:text-[19px]">{item.title}</h4>
              </div>

              {/* bottom: full text + button (no line clamp, nothing is cut) */}
              <div>
                <span className="mb-2 block h-[3px] w-10 rounded-full" style={{ background: `linear-gradient(90deg, ${item.c}, ${item.c2})`, boxShadow: `0 0 10px ${item.c}` }} />
                <p className="text-[14px] leading-snug text-slate-200 2xl:text-[16px]">
                  {item.text}
                </p>

                {/* opens the matching page inside the site */}
                <button
                  ref={btnRef}
                  type="button"
                  tabIndex={flipped ? 0 : -1}
                  onClick={go}
                  onKeyDown={(e) => e.stopPropagation()}
                  className="group/btn relative z-10 mt-2 inline-flex cursor-pointer w-fit items-center gap-2 overflow-hidden rounded-full border border-white/30 bg-[#0a1a38]/80 py-0.5 pl-4 pr-0.5 text-[13px] font-semibold text-white transition duration-300 hover:border-white/70 active:scale-95"
                >
                  <span className="ab-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                  <span className="relative">Learn more</span>
                  <span
                    className="relative flex h-5 w-5 items-center justify-center rounded-full text-[#06152f] transition-transform duration-500 group-hover/btn:-rotate-45"
                    style={{ background: `linear-gradient(135deg, ${item.c}, ${item.c2})`, boxShadow: `0 0 10px ${item.c}99` }}
                  >
                    <svg className="h-3 w-3" viewBox="0 0 20 20" fill="none">
                      <path d="M4 10H16M10 4L16 10L10 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
              <span className="ab-bar absolute inset-y-0 left-0 w-1/3" style={{ background: `linear-gradient(90deg, transparent, ${item.c}, transparent)` }} />
            </div>
          </div>
        </div>

        <div className="pc-glare pointer-events-none absolute inset-0 rounded-[22px]" />
      </div>
    </div>
  );
};

const DigitalSolutions = () => {
  const [headRef, headShown] = useReveal(0.3);
  const [gridRef, gridShown] = useReveal(0.1);

  return (
    <section id="digital-solutions" className="relative isolate px-5 pb-16 pt-6 max-md:px-4 max-md:pb-8 max-md:pt-2 lg:px-0">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="ab-orb absolute left-[-5%] top-[12%] h-60 w-60 rounded-full bg-cyan-500/10 blur-3xl" />
        <span className="ab-orb absolute bottom-[8%] right-[-4%] h-64 w-64 rounded-full bg-purple-500/10 blur-3xl" style={{ animationDelay: "3s" }} />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(125,211,252,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,.4) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {[10, 32, 55, 74, 92].map((l, i) => (
          <span
            key={l}
            className="ab-spark absolute bottom-0 h-1 w-1 rounded-full bg-cyan-200"
            style={{ left: `${l}%`, boxShadow: "0 0 8px 2px #67e8f9", animationDuration: `${9 + i}s`, animationDelay: `${i * 1.3}s` }}
          />
        ))}
      </div>

      <div className="hp-eco-wrap mx-auto max-w-[1600px]">
        <div ref={headRef} className={`bu-reveal mb-10 max-md:mb-5 text-center ${headShown ? "bu-in" : ""}`}>
          <div className="mb-3 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-300/70 sm:w-20" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">Our Expertise</span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-300/70 sm:w-20" />
          </div>
          <h3 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
            Discover Our <span className="ab-grad">Digital Solutions</span>
          </h3>
        </div>

        <div ref={gridRef} className="grid gap-6 max-md:!grid-cols-1 max-md:gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {solutions.map((c, i) => (
            <SolutionCard key={c.key} item={c} index={i} shown={gridShown} />
          ))}
        </div>
      </div>

      {/* ===== Styles copied from the Home page so this section looks and animates the same on any page ===== */}
      <style>{`
        @keyframes ab-spin { to { transform: rotate(360deg); } }
        @keyframes ab-shine { 0%,55% { transform: translateX(-150%) skewX(-18deg); } 100% { transform: translateX(560%) skewX(-18deg); } }
        @keyframes ab-bar { 0% { transform: translateX(-110%); } 100% { transform: translateX(310%); } }
        @keyframes ab-pulse { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(1.7); opacity: 0; } }
        @keyframes ab-bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
        @keyframes ab-spark { 0% { transform: translateY(0) scale(.5); opacity: 0; } 20% { opacity: 1; } 80% { opacity: .6; } 100% { transform: translateY(-150px) scale(1.2); opacity: 0; } }
        @keyframes ab-flip { 0% { opacity: 0; transform: translateY(50px) rotateX(-28deg) scale(.94); } 100% { opacity: 1; transform: translateY(0) rotateX(0) scale(1); } }
        @keyframes ab-orb { 0%,100% { transform: translate(0,0) scale(1); opacity: .6; } 50% { transform: translate(24px,-20px) scale(1.15); opacity: 1; } }
        @keyframes ab-glow { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
        @keyframes ab-gradmove { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes bu-reveal { from { opacity: 0; transform: translateY(60px) rotateX(14deg) scale(.96); } to { opacity: 1; transform: none; } }
        @keyframes bu-badge-rot {
          0%,100% { transform: rotateX(8deg) rotateY(-30deg); }
          50% { transform: rotateX(8deg) rotateY(30deg); }
        }
        @keyframes fx-blink { 0%,100% { opacity: .25; } 50% { opacity: 1; } }

        .ab-shine { animation: ab-shine 6s ease-in-out 1s infinite; }
        .ab-bar { animation: ab-bar 4.2s ease-in-out infinite; }
        .ab-pulse { animation: ab-pulse 2.6s ease-out infinite; }
        .ab-spin { animation: ab-spin 8s linear infinite; }
        .ab-bob { animation: ab-bob 3.5s ease-in-out infinite; }
        .ab-spark { animation: ab-spark linear infinite; opacity: 0; }
        .ab-orb { animation: ab-orb 11s ease-in-out infinite; }
        .ab-glow { animation: ab-glow 5s ease-in-out infinite; }
        .ab-flip { opacity: 0; transform-origin: 50% 100%; }
        .ab-flip-in { animation: ab-flip .9s cubic-bezier(.2,.8,.2,1) both; }
        .ab-grad {
          background-image: linear-gradient(90deg, #22d3ee, #3684ff, #a855f7, #3684ff, #22d3ee);
          background-size: 200% auto;
          -webkit-background-clip: text; background-clip: text;
          -webkit-text-fill-color: transparent; color: transparent;
          animation: ab-gradmove 7s linear infinite;
        }
        .bu-reveal { opacity: 0; transform-origin: 50% 100%; }
        .bu-in { animation: bu-reveal .9s cubic-bezier(.2,.8,.2,1) both; }
        .bu-badge-rot { animation: bu-badge-rot 5s ease-in-out infinite; }
        .fx-blink { animation: fx-blink 2.4s ease-in-out infinite; }

        /* keep the section aligned with the header logo on big screens */
        @media (min-width: 1024px) {
          .hp-eco-wrap { padding-left: max(2.5rem, calc((100vw - 1600px) / 2 + 2.5rem)); padding-right: max(2.5rem, calc((100vw - 1600px) / 2 + 2.5rem)); max-width: none; }
        }

        /* ---------- flip cards ---------- */
        .pc-tilt {
          --rx: 0deg; --ry: 0deg; --gx: 50%; --gy: 50%;
          transform-style: preserve-3d;
          transform: rotateX(var(--rx)) rotateY(var(--ry));
          transition: transform .25s ease-out;
          will-change: transform;
        }
        .pc-flip {
          position: absolute; inset: 0; cursor: pointer; outline: none; border-radius: 26px;
          transform-style: preserve-3d;
          transition: transform .85s cubic-bezier(.2,.8,.2,1);
        }
        .pc-flip:focus-visible { box-shadow: 0 0 0 3px var(--acc); }
        .pc-face { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .pc-back { transform: rotateY(180deg); }

        /* flip on hover (mouse) or when tapped / Enter pressed */
        @media (hover: hover) {
          .pc-tilt:hover .pc-flip { transform: rotateY(180deg); }
          .pc-tilt:hover .pc-flip.pc-flipped { transform: rotateY(0deg); }
        }
        .pc-flip.pc-flipped { transform: rotateY(180deg); }

        .pc-img { transform: scale(1); transition: transform .8s ease-out; }
        .pc-tilt:hover .pc-img { transform: scale(1.03); }

        .pc-glare {
          opacity: 0; transition: opacity .3s ease; transform: translateZ(1px);
          background: radial-gradient(240px circle at var(--gx) var(--gy), rgba(255,255,255,.22), transparent 70%);
          mix-blend-mode: soft-light;
        }
        .pc-tilt:hover .pc-glare { opacity: 1; }

        @media (hover: none) { .pc-tilt { transform: none !important; } }
        @media (prefers-reduced-motion: reduce) {
          .pc-flip, .pc-img, .pc-tilt { transition: none !important; }
          .ab-flip, .bu-reveal { opacity: 1; }
          .ab-flip-in, .bu-in, .ab-shine, .ab-bar, .ab-pulse, .ab-spin, .ab-bob, .ab-spark,
          .ab-orb, .ab-glow, .ab-grad, .bu-badge-rot, .fx-blink { animation: none !important; }
        }
      `}</style>
    </section>
  );
};

export default DigitalSolutions;