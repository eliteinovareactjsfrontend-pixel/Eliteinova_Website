import React, { useEffect, useRef } from "react";

const Background = () => {
  const rootRef = useRef(null);

  // Soft mouse parallax (desktop only, skipped for reduced motion)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const onMove = (e) => {
      const el = rootRef.current;
      if (!el) return;
      el.style.setProperty("--mx", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
      el.style.setProperty("--my", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const particles = Array.from({ length: 48 }, (_, i) => ({
    id: i,
    left: `${(i * 37 + 11) % 100}%`,
    delay: `${-(i % 12) * 1.7}s`,
    duration: `${14 + (i % 9) * 2}s`,
    size: `${2 + (i % 4)}px`,
    color: i % 5,
  }));

  const streaks = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    top: `${12 + i * 14}%`,
    delay: `${i * -2.5}s`,
    duration: `${12 + i * 2}s`,
  }));

  const spheres = [
    { left: "9%", top: "22%", size: 65, delay: "0s" },
    { left: "83%", top: "35%", size: 90, delay: "-5s" },
    { left: "68%", top: "78%", size: 48, delay: "-9s" },
    { left: "25%", top: "83%", size: 38, delay: "-3s" },
  ];

  // Only three small cubes, parked at the far screen edges (never over content)
  const cubes = [
    { left: "1.5%", top: "58%", size: 34, duration: "34s", delay: "0s" },
    { left: "96%", top: "20%", size: 28, duration: "40s", delay: "-12s" },
    { left: "95%", top: "74%", size: 38, duration: "36s", delay: "-22s" },
  ];

  // Skyline: few, smooth silhouettes
  const backTowers = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: `${i * 7.2 - 1}%`,
    width: `${4 + (i % 3) * 1.2}%`,
    height: `${42 + ((i * 31) % 48)}%`,
  }));

  const frontTowers = Array.from({ length: 9 }, (_, i) => ({
    id: i,
    left: `${i * 11.8 + 1}%`,
    width: `${5 + (i % 3) * 1.4}%`,
    height: `${30 + ((i * 43) % 50)}%`,
    delay: `${-(i % 4) * 2.2}s`,
    beacon: i % 3 === 1,
  }));

  const faces = ["front", "back", "right", "left", "top", "bottom"];

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="elite-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0c1e3f]"
    >
      {/* 1. BASE NAVY BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_10%,rgba(25,76,145,.35),transparent_55%),linear-gradient(135deg,#0c1e3f,#102a55_50%,#091a37)]" />

      {/* 2. ANIMATED AURORA */}
      <div className="absolute -inset-[30%] opacity-75 blur-[75px]">
        <div className="absolute -left-[10%] top-[5%] h-[55vw] w-[65vw] rounded-full bg-[radial-gradient(ellipse,rgba(0,210,255,.25),transparent_70%)] animate-[auroraOne_22s_ease-in-out_infinite_alternate]" />

        <div className="absolute -right-[15%] top-[25%] h-[55vw] w-[70vw] rounded-full bg-[radial-gradient(ellipse,rgba(35,105,255,.25),transparent_70%)] animate-[auroraTwo_27s_ease-in-out_infinite_alternate]" />

        <div className="absolute bottom-[-5%] left-[20%] h-[45vw] w-[55vw] rounded-full bg-[radial-gradient(ellipse,rgba(135,75,255,.18),transparent_70%)] animate-[auroraThree_30s_ease-in-out_infinite_alternate]" />
      </div>

      {/* 2B. SOFT STAR FIELD */}
      <div className="elite-stars absolute inset-x-0 top-0 h-[50%]" />

      {/* 3. 3D PERSPECTIVE GRID */}
      <div className="absolute inset-x-0 bottom-[-20%] h-[65%] overflow-hidden opacity-[0.13] [perspective:600px]">
        <div className="absolute inset-0 origin-top [transform:rotateX(65deg)]">
          <div className="grid-floor h-full w-full" />
        </div>
      </div>

      {/* 3B. FLOOR RIPPLES (very soft) */}
      <div className="absolute inset-x-0 bottom-[1%] h-[22%]">
        {[0, -3.5].map((d, i) => (
          <span
            key={i}
            className="elite-ripple absolute bottom-0 left-1/2"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </div>

      {/* 4. FLOATING PARTICLES */}
      <div className="absolute inset-0 overflow-hidden [perspective:1000px]">
        {particles.map((p) => (
          <span
            key={p.id}
            className={`elite-particle particle-${p.color} absolute bottom-[-15px] rounded-full`}
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* 5. HOLOGRAPHIC ORBIT RINGS */}
      <div className="absolute left-[75%] top-[28%] h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 opacity-30 sm:h-[380px] sm:w-[380px]">
        <div className="absolute inset-0 rounded-full border border-cyan-300/50 animate-[orbitSpin_22s_linear_infinite]" />

        <div className="absolute inset-[12%] rounded-full border border-blue-400/40 [transform:rotateX(65deg)] animate-[orbitReverse_28s_linear_infinite]" />

        <div className="absolute inset-[25%] rounded-full border border-purple-400/40 [transform:rotateY(65deg)] animate-[orbitSpin_35s_linear_infinite]" />

        <div className="absolute left-1/2 top-1/2 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_25px_8px_rgba(34,211,238,.4)] animate-pulse" />
      </div>

      {/* 6. MOVING LIGHT STREAKS */}
      <div className="absolute inset-0 overflow-hidden">
        {streaks.map((s) => (
          <div
            key={s.id}
            className="elite-streak absolute left-[-40%] h-px w-[35%]"
            style={{
              top: s.top,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
      </div>

      {/* 7. FLOATING GLASS SPHERES */}
      <div className="absolute inset-0 overflow-hidden">
        {spheres.map((s, i) => (
          <div
            key={i}
            className="elite-sphere absolute rounded-full"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      {/* 7B. EDGE 3D CUBES (subtle) */}
      <div className="elite-parallax-cubes absolute inset-0">
        {cubes.map((c, i) => (
          <div
            key={i}
            className="elite-cube-wrap absolute [perspective:800px]"
            style={{
              left: c.left,
              top: c.top,
              width: c.size,
              height: c.size,
              animationDelay: c.delay,
            }}
          >
            <div
              className="elite-cube"
              style={{
                "--s": `${c.size / 2}px`,
                animationDuration: c.duration,
                animationDelay: c.delay,
              }}
            >
              {faces.map((f) => (
                <span key={f} className={`cube-face cube-${f}`} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 8. DIGITAL ENERGY WAVES */}
      <div className="absolute inset-x-0 bottom-[12%] h-[180px] overflow-hidden opacity-30">
        <div className="elite-wave absolute inset-0" />
        <div className="elite-wave elite-wave-two absolute inset-0" />
      </div>

      {/* 8B. SOFT LIGHT BEAMS */}
      <div className="absolute inset-0 mix-blend-screen">
        <span className="elite-beam" style={{ left: "22%" }} />
        <span
          className="elite-beam elite-beam-blue"
          style={{ left: "70%", animationDelay: "-6s", animationDuration: "14s" }}
        />
      </div>

      {/* 8C. HORIZON GLOW */}
      <div className="elite-horizon absolute inset-x-0 bottom-0 h-[30%]" />

      {/* 8D. SKYLINE: low, faded, silhouette style */}
      <div className="elite-skyline absolute inset-x-0 bottom-0 h-[24%]">
        <div className="elite-row-back absolute inset-0">
          {backTowers.map((t) => (
            <div
              key={t.id}
              className="elite-tower tower-back absolute bottom-0"
              style={{ left: t.left, width: t.width, height: t.height }}
            />
          ))}
        </div>

        <div className="elite-row-front absolute inset-0">
          {frontTowers.map((t) => (
            <div
              key={t.id}
              className={`elite-tower tower-front absolute bottom-0 ${
                t.beacon ? "tower-beacon" : ""
              }`}
              style={{
                left: t.left,
                width: t.width,
                height: t.height,
                "--wd": t.delay,
              }}
            />
          ))}
        </div>
      </div>

      {/* 8E. ROLLING FOG (blends skyline into page) */}
      <div className="elite-fog absolute inset-x-0 bottom-0 h-[20%]" />

      {/* 8F. NEON EDGE LINE */}
      <div className="elite-edge absolute inset-x-0 bottom-0 h-px" />

      {/* 8G. REFERENCE-STYLE HERO LIGHT TRAILS */}
      <div className="elite-hero-trails absolute inset-0 overflow-hidden">
        <span className="elite-hero-trail elite-hero-trail-one" />
        <span className="elite-hero-trail elite-hero-trail-two" />
        <span className="elite-hero-trail elite-hero-trail-three" />
        <span className="elite-hero-frame" />
      </div>

      {/* 8H. LAYERED BLUE WAVE RIBBONS */}
      <div className="elite-bottom-ribbons absolute inset-x-0 bottom-0 h-[42%] overflow-hidden">
        <span className="elite-ribbon elite-ribbon-back" />
        <span className="elite-ribbon elite-ribbon-mid" />
        <span className="elite-ribbon elite-ribbon-front" />
        <span className="elite-ribbon-glow" />
      </div>

      {/* 8I. SUBTLE ARCHITECTURAL LIGHT BLOOM */}
      <div className="elite-architecture-glow absolute inset-0" />

      {/* 9. AMBIENT LIGHT */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_35%,rgba(3,12,30,.28)_100%)] animate-[ambientBreath_12s_ease-in-out_infinite_alternate]" />

      {/* ALL CSS ANIMATIONS IN SAME FILE */}
      <style>{`
        @keyframes auroraOne {
          0% { transform: translate(0,0) scale(1); }
          50% { transform: translate(15%,12%) scale(1.15); }
          100% { transform: translate(28%,-5%) scale(.95); }
        }

        @keyframes auroraTwo {
          0% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-18%,-12%) scale(1.12); }
          100% { transform: translate(-25%,10%) scale(.95); }
        }

        @keyframes auroraThree {
          0% { transform: translate(0,0) scale(.9); }
          50% { transform: translate(12%,-15%) scale(1.15); }
          100% { transform: translate(-12%,-5%) scale(1); }
        }

        .elite-particle {
          opacity: 0;
          background: #5eeeff;
          box-shadow: 0 0 8px rgba(0,220,255,.9),
                      0 0 18px rgba(0,145,255,.55);
          animation: particleFloat linear infinite;
          will-change: transform, opacity;
        }

        .particle-1 { background: #38a5ff; box-shadow: 0 0 12px rgba(40,145,255,.9); }
        .particle-2 { background: #a78bfa; box-shadow: 0 0 12px rgba(160,100,255,.8); }
        .particle-3 { background: #8be9ff; box-shadow: 0 0 15px rgba(90,220,255,.9); }
        .particle-4 { background: white; box-shadow: 0 0 10px rgba(255,255,255,.7); }

        @keyframes particleFloat {
          0% { transform: translate3d(0,0,-100px) scale(.5); opacity: 0; }
          15% { opacity: .7; }
          50% { transform: translate3d(35px,-50vh,50px) scale(1.1); opacity: .8; }
          85% { opacity: .5; }
          100% { transform: translate3d(-30px,-110vh,120px) scale(.4); opacity: 0; }
        }

        /* Perspective grid */
        .grid-floor {
          background-image:
            linear-gradient(rgba(34,211,238,.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,.5) 1px, transparent 1px);
          background-size: 65px 65px;
          animation: gridMove 18s linear infinite;
          mask-image: linear-gradient(to bottom, transparent, black 35%, transparent);
        }

        @keyframes gridMove {
          from { background-position: 0 0; }
          to { background-position: 0 65px; }
        }

        @keyframes orbitSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes orbitReverse {
          from { transform: rotate(360deg) rotateX(65deg); }
          to { transform: rotate(0deg) rotateX(65deg); }
        }

        /* Light streaks */
        .elite-streak {
          background: linear-gradient(90deg, transparent, rgba(34,211,238,.7), rgba(100,160,255,.35), transparent);
          box-shadow: 0 0 12px rgba(34,211,238,.3);
          animation: streakMove linear infinite;
        }

        @keyframes streakMove {
          0% { transform: translateX(0); opacity: 0; }
          20% { opacity: .7; }
          80% { opacity: .5; }
          100% { transform: translateX(420%); opacity: 0; }
        }

        /* Glass spheres */
        .elite-sphere {
          background: radial-gradient(circle at 30% 25%, rgba(255,255,255,.15), rgba(34,211,238,.06) 35%, rgba(59,130,246,.025) 70%, transparent);
          border: 1px solid rgba(103,232,249,.18);
          box-shadow: inset 0 0 20px rgba(34,211,238,.08), 0 0 30px rgba(59,130,246,.08);
          backdrop-filter: blur(2px);
          animation: sphereFloat 12s ease-in-out infinite alternate;
        }

        @keyframes sphereFloat {
          0% { transform: translate3d(0,0,0) rotate(0deg); }
          50% { transform: translate3d(25px,-35px,40px) rotate(90deg); }
          100% { transform: translate3d(-15px,20px,0) rotate(180deg); }
        }

        /* Energy waves */
        .elite-wave {
          border-top: 1px solid rgba(34,211,238,.45);
          border-radius: 50%;
          transform: rotate(-5deg) scale(1.2);
          animation: waveMove 12s ease-in-out infinite alternate;
        }

        .elite-wave-two {
          border-color: rgba(139,92,246,.4);
          transform: rotate(5deg) scale(1.1);
          animation-delay: -5s;
        }

        @keyframes waveMove {
          0% { transform: translateY(20px) rotate(-5deg) scale(1.2); }
          100% { transform: translateY(-25px) rotate(5deg) scale(1.35); }
        }

        @keyframes ambientBreath {
          0% { opacity: .5; }
          100% { opacity: .9; }
        }

        /* =========================================================
           REFINED ADDITIONS
           ========================================================= */

        /* Stars */
        .elite-stars {
          background-image:
            radial-gradient(1px 1px at 12% 20%, rgba(255,255,255,.8), transparent),
            radial-gradient(1px 1px at 28% 62%, rgba(180,230,255,.7), transparent),
            radial-gradient(1.5px 1.5px at 44% 14%, rgba(255,255,255,.8), transparent),
            radial-gradient(1px 1px at 58% 48%, rgba(180,220,255,.6), transparent),
            radial-gradient(1.5px 1.5px at 72% 26%, rgba(255,255,255,.8), transparent),
            radial-gradient(1px 1px at 86% 70%, rgba(200,180,255,.7), transparent),
            radial-gradient(1px 1px at 94% 16%, rgba(255,255,255,.7), transparent);
          background-size: 460px 340px;
          opacity: .5;
          animation: starTwinkle 6s ease-in-out infinite alternate;
          mask-image: linear-gradient(to bottom, black 30%, transparent);
        }

        @keyframes starTwinkle {
          0% { opacity: .3; }
          100% { opacity: .65; }
        }

        /* Floor ripples */
        .elite-ripple {
          width: 56vw;
          height: 10vw;
          margin-left: -28vw;
          border-radius: 50%;
          border: 1px solid rgba(34,211,238,.35);
          box-shadow: 0 0 18px rgba(34,211,238,.15);
          transform: scale(.2);
          opacity: 0;
          animation: rippleOut 9s ease-out infinite;
        }

        @keyframes rippleOut {
          0% { transform: scale(.2); opacity: 0; }
          20% { opacity: .35; }
          100% { transform: scale(1.5); opacity: 0; }
        }

        /* Cubes: small, faint, edges only */
        .elite-parallax-cubes {
          opacity: .45;
          transform: translate3d(calc(var(--mx, 0) * -10px), calc(var(--my, 0) * -8px), 0);
          transition: transform .5s ease-out;
        }

        .elite-cube-wrap { animation: cubeFloat 16s ease-in-out infinite alternate; }

        .elite-cube {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          animation: cubeSpin linear infinite;
        }

        .cube-face {
          position: absolute;
          inset: 0;
          border: 1px solid rgba(103,232,249,.35);
          background: linear-gradient(135deg, rgba(34,211,238,.06), rgba(99,102,241,.03));
        }

        .cube-front  { transform: translateZ(var(--s)); }
        .cube-back   { transform: rotateY(180deg) translateZ(var(--s)); }
        .cube-right  { transform: rotateY(90deg) translateZ(var(--s)); }
        .cube-left   { transform: rotateY(-90deg) translateZ(var(--s)); }
        .cube-top    { transform: rotateX(90deg) translateZ(var(--s)); }
        .cube-bottom { transform: rotateX(-90deg) translateZ(var(--s)); }

        @keyframes cubeSpin {
          from { transform: rotateX(0deg) rotateY(0deg); }
          to { transform: rotateX(360deg) rotateY(360deg); }
        }

        @keyframes cubeFloat {
          0% { translate: 0 0; }
          100% { translate: 8px -22px; }
        }

        /* Beams */
        .elite-beam {
          position: absolute;
          bottom: 0;
          width: 150px;
          height: 62vh;
          transform-origin: 50% 100%;
          background: linear-gradient(to top, rgba(34,211,238,.16), transparent 80%);
          clip-path: polygon(46% 100%, 54% 100%, 100% 0, 0 0);
          filter: blur(6px);
          opacity: .5;
          animation: beamSway 12s ease-in-out infinite alternate;
        }

        .elite-beam-blue {
          background: linear-gradient(to top, rgba(99,102,241,.18), transparent 80%);
        }

        @keyframes beamSway {
          0% { transform: rotate(-12deg); }
          100% { transform: rotate(12deg); }
        }

        /* Horizon */
        .elite-horizon {
          background:
            radial-gradient(ellipse at 50% 100%, rgba(0,190,255,.20), transparent 65%),
            linear-gradient(to top, rgba(35,105,255,.10), transparent);
          animation: horizonPulse 8s ease-in-out infinite alternate;
        }

        @keyframes horizonPulse {
          0% { opacity: .7; }
          100% { opacity: 1; }
        }

        /* Skyline */
        .elite-skyline {
          opacity: .6;
          mask-image: linear-gradient(to top, black 15%, rgba(0,0,0,.55) 55%, transparent 100%);
          -webkit-mask-image: linear-gradient(to top, black 15%, rgba(0,0,0,.55) 55%, transparent 100%);
        }

        .elite-row-back {
          transform: translate3d(calc(var(--mx, 0) * 6px), 0, 0);
          transition: transform .6s ease-out;
        }

        .elite-row-front {
          transform: translate3d(calc(var(--mx, 0) * 12px), 0, 0);
          transition: transform .6s ease-out;
        }

        .elite-tower {
          border-radius: 2px 2px 0 0;
          border-top: 1px solid rgba(103,232,249,.28);
        }

        .tower-back {
          background: linear-gradient(to top, rgba(14,36,78,.85), rgba(22,56,110,.35));
          opacity: .7;
        }

        .tower-front {
          background: linear-gradient(to top, rgba(7,20,46,.95), rgba(16,40,84,.55));
          border-top-color: rgba(34,211,238,.4);
        }

        /* Sparse lit windows instead of a dense grid */
        .tower-front::before {
          content: "";
          position: absolute;
          inset: 10px 6px 0 6px;
          background-image: radial-gradient(circle, rgba(140,235,255,.8) 1px, transparent 1.6px);
          background-size: 14px 20px;
          opacity: .3;
          animation: windowGlow 9s ease-in-out infinite alternate;
          animation-delay: var(--wd, 0s);
        }

        .tower-beacon::after {
          content: "";
          position: absolute;
          left: 50%;
          top: -10px;
          width: 3px;
          height: 3px;
          margin-left: -1.5px;
          border-radius: 50%;
          background: #7dd3fc;
          box-shadow: 0 0 10px 2px rgba(125,211,252,.6);
          animation: beaconBlink 3s ease-in-out infinite;
        }

        @keyframes windowGlow {
          0% { opacity: .15; }
          100% { opacity: .4; }
        }

        @keyframes beaconBlink {
          0%, 100% { opacity: .2; }
          50% { opacity: .9; }
        }

        /* Fog */
        .elite-fog {
          background:
            radial-gradient(ellipse at 20% 100%, rgba(120,200,255,.14), transparent 60%),
            radial-gradient(ellipse at 75% 100%, rgba(150,130,255,.12), transparent 60%),
            linear-gradient(to top, rgba(9,26,55,.55), transparent);
          filter: blur(12px);
          animation: fogDrift 30s ease-in-out infinite alternate;
        }

        @keyframes fogDrift {
          0% { transform: translateX(-5%); }
          100% { transform: translateX(5%); }
        }

        /* Neon edge */
        .elite-edge {
          background: linear-gradient(90deg, transparent, rgba(34,211,238,.8), rgba(139,92,246,.8), rgba(34,211,238,.8), transparent);
          background-size: 200% 100%;
          box-shadow: 0 0 12px 1px rgba(34,211,238,.3);
          animation: edgeSlide 8s linear infinite;
        }

        @keyframes edgeSlide {
          from { background-position: 0% 0; }
          to { background-position: 200% 0; }
        }

        /* Cubes only where there is free space at the edges */
        @media(max-width: 1279px) {
          .elite-parallax-cubes { display: none; }
        }

        /* =========================================================
           REFERENCE-INSPIRED ELITEINOVA BACKGROUND DETAILS
           Deep navy, luminous city-blue highlights and flowing ribbons
           ========================================================= */

        .elite-hero-trails {
          opacity: .72;
          pointer-events: none;
          -webkit-mask-image: linear-gradient(to bottom, transparent 2%, black 16%, black 72%, transparent 94%);
          mask-image: linear-gradient(to bottom, transparent 2%, black 16%, black 72%, transparent 94%);
        }

        .elite-hero-trail {
          position: absolute;
          display: block;
          width: min(62vw, 900px);
          height: clamp(100px, 17vw, 230px);
          right: -7%;
          top: 8%;
          border: 1px solid transparent;
          border-top-color: rgba(105, 210, 255, .58);
          border-right-color: rgba(70, 160, 255, .22);
          border-radius: 50%;
          transform: rotate(-13deg);
          filter: drop-shadow(0 0 7px rgba(35, 170, 255, .42));
          animation: heroTrailDrift 17s ease-in-out infinite alternate;
        }

        .elite-hero-trail-two {
          top: 15%;
          right: -11%;
          width: min(70vw, 1000px);
          height: clamp(130px, 22vw, 290px);
          border-top-color: rgba(178, 111, 255, .42);
          border-right-color: rgba(87, 184, 255, .25);
          transform: rotate(-8deg);
          animation-duration: 23s;
          animation-delay: -7s;
        }

        .elite-hero-trail-three {
          top: 22%;
          right: 4%;
          width: min(48vw, 700px);
          height: clamp(75px, 12vw, 170px);
          border-top-color: rgba(49, 220, 255, .36);
          transform: rotate(-18deg);
          animation-duration: 19s;
          animation-delay: -11s;
        }

        .elite-hero-frame {
          position: absolute;
          top: 7%;
          right: 4%;
          width: min(36vw, 510px);
          height: clamp(170px, 27vw, 370px);
          border: 1px solid rgba(106, 196, 255, .36);
          border-left-color: transparent;
          border-bottom-color: rgba(106, 196, 255, .12);
          border-radius: 18px 24px 10px 10px;
          transform: skewY(-7deg);
          box-shadow: 12px 0 35px rgba(0, 132, 255, .08), inset -8px 0 28px rgba(38, 150, 255, .035);
          opacity: .55;
        }

        @keyframes heroTrailDrift {
          0% { transform: translate3d(0, 0, 0) rotate(-13deg) scale(.98); }
          100% { transform: translate3d(-2%, 12px, 0) rotate(-9deg) scale(1.035); }
        }

        .elite-bottom-ribbons {
          z-index: 0;
          opacity: .8;
          -webkit-mask-image: linear-gradient(to top, black 0%, black 48%, transparent 100%);
          mask-image: linear-gradient(to top, black 0%, black 48%, transparent 100%);
        }

        .elite-ribbon {
          position: absolute;
          display: block;
          right: -12%;
          bottom: -24%;
          width: 82%;
          height: 78%;
          border-radius: 50% 0 0 0;
          transform: rotate(-12deg) skewX(-18deg);
          transform-origin: bottom right;
          pointer-events: none;
        }

        .elite-ribbon-back {
          bottom: -31%;
          right: -17%;
          background: linear-gradient(145deg, transparent 20%, rgba(10, 72, 151, .2) 42%, rgba(18, 112, 214, .22) 66%, rgba(8, 32, 78, .08) 100%);
          border-top: 1px solid rgba(62, 159, 255, .22);
          filter: blur(1px);
        }

        .elite-ribbon-mid {
          bottom: -39%;
          right: -13%;
          width: 75%;
          height: 88%;
          background: linear-gradient(150deg, transparent 34%, rgba(0, 126, 255, .12) 55%, rgba(26, 108, 218, .25) 78%, rgba(9, 39, 91, .08) 100%);
          border-top: 1px solid rgba(73, 190, 255, .5);
          box-shadow: 0 -8px 28px rgba(0, 125, 255, .1);
        }

        .elite-ribbon-front {
          bottom: -48%;
          right: -7%;
          width: 66%;
          height: 92%;
          background: linear-gradient(155deg, transparent 42%, rgba(22, 94, 190, .1) 60%, rgba(36, 139, 255, .22) 82%, rgba(5, 27, 67, .2) 100%);
          border-top: 1px solid rgba(87, 196, 255, .7);
          filter: drop-shadow(0 -2px 10px rgba(0, 153, 255, .2));
        }

        .elite-ribbon-glow {
          position: absolute;
          right: -8%;
          bottom: 8%;
          width: 62%;
          height: 2px;
          transform: rotate(-15deg);
          background: linear-gradient(90deg, transparent, rgba(41, 173, 255, .08), rgba(99, 205, 255, .9), rgba(67, 130, 255, .2), transparent);
          box-shadow: 0 0 18px 3px rgba(20, 145, 255, .28);
          animation: ribbonGlow 8s ease-in-out infinite alternate;
        }

        @keyframes ribbonGlow {
          from { opacity: .35; transform: translateY(8px) rotate(-15deg); }
          to { opacity: .9; transform: translateY(-8px) rotate(-12deg); }
        }

        .elite-architecture-glow {
          pointer-events: none;
          background:
            radial-gradient(ellipse at 76% 20%, rgba(18, 119, 255, .16), transparent 34%),
            radial-gradient(ellipse at 57% 44%, rgba(0, 194, 255, .08), transparent 30%),
            linear-gradient(115deg, transparent 48%, rgba(34, 128, 255, .035) 72%, transparent 88%);
          mix-blend-mode: screen;
          opacity: .85;
        }

        /* Mobile optimization */
        @media(max-width: 768px) {
          .elite-hero-trails { opacity: .42; }
          .elite-hero-frame { width: 48vw; right: -3%; }
          .elite-bottom-ribbons { height: 30%; opacity: .58; }
          .elite-ribbon { width: 100%; }

          .elite-particle:nth-child(3n) { display: none; }
          .elite-bg .absolute.blur-\\[75px\\] { filter: blur(50px); }
          .elite-beam-blue { display: none; }
          .elite-skyline { height: 16%; }
        }

        /* Accessibility */
        @media(prefers-reduced-motion: reduce) {
          .elite-bg *,
          .elite-bg *::before,
          .elite-bg *::after {
            animation: none !important;
            transition: none !important;
          }

          .elite-particle,
          .elite-ripple { display: none; }
        }
      `}</style>
    </div>
  );
};

export default Background;