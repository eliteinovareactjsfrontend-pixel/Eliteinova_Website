import React, { useRef, useState } from "react";
import HERO_IMAGE from "../../assets/home/banner.png";

const inputCls =
  "w-full rounded-lg border border-white/15 bg-white/[0.07] px-3.5 py-2.5 text-sm text-white placeholder-slate-300 outline-none backdrop-blur transition-all duration-300 focus:border-cyan-300/70 focus:bg-white/10 focus:shadow-[0_0_16px_rgba(34,211,238,0.35)] max-md:rounded-md max-md:px-1.5 max-md:py-1 max-md:text-[length:clamp(7px,1.9vw,12px)]";

const Banner = () => {
  const tiltRef = useRef(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  // Mouse movement -> small 3D tilt of the form card
  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    if (tiltRef.current) {
      tiltRef.current.style.transform = `perspective(1400px) rotateY(${(x * 8).toFixed(
        2
      )}deg) rotateX(${(-y * 6).toFixed(2)}deg)`;
    }
  };

  const handleLeave = () => {
    if (tiltRef.current) {
      tiltRef.current.style.transform =
        "perspective(1400px) rotateY(0deg) rotateX(0deg)";
    }
  };

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect your API here (fetch/axios) and send `form`
    console.log("Call back request:", form);
    setSent(true);
    setForm({ name: "", phone: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative overflow-hidden"
    >
      {/* ---------- FULL BACKGROUND IMAGE ---------- */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Eliteinova city skyline at dusk"
          className="hp-breathe absolute inset-0 h-full w-full object-cover object-[65%_35%] brightness-110"
          draggable="false"
        />
        {/* overlay: a bit brighter than before */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050d1f]/70 via-[#07142e]/30 to-[#050d1f]/8" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050d1f]/25 via-transparent to-[#050d1f]/40" />
      </div>

      <div className="relative z-10 grid items-center max-md:grid-cols-[55%_45%] lg:min-h-[450px] lg:grid-cols-[52%_48%] 2xl:min-h-[540px]">
        {/* ---------- LEFT: TEXT ---------- */}
<div className="hp-textcol relative px-5 py-8 max-md:min-w-0 max-md:self-start max-md:pt-1.5 max-md:pb-3 max-md:pl-3 max-md:pr-0 lg:self-start lg:pb-4 lg:pt-3 lg:pr-0">

    {/* BADGE */}
<div
  className="hp-rise relative mb-4 inline-flex max-w-full items-center gap-2 overflow-hidden rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-cyan-200 backdrop-blur max-md:mb-1.5 max-md:gap-1 max-md:px-1.5 max-md:py-0.5 max-md:text-[6.5px] max-md:tracking-[0.04em] max-md:whitespace-nowrap sm:px-4 sm:text-[11px] sm:tracking-[0.18em]"
  style={{ animationDelay: "0s" }}
>
  <span className="hp-badge-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
  <span className="relative flex h-2 w-2 shrink-0">
    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" />
    <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
  </span>
  <span className="relative">Technology · Design · Development</span>
</div>

  <div className="hp-textshadow max-w-2xl">
  {/* HEADING 1 */}
  <h2
  className="hp-rise whitespace-nowrap text-[30px] font-bold leading-[1.12] tracking-tight text-white max-md:!text-[length:clamp(8px,3.2vw,24px)] md:text-[40px] lg:text-[30px] xl:text-[38px] 2xl:text-[46px]"
  style={{ animationDelay: "0.1s" }}
>
  Creating Real-World Opportunities
</h2>

  {/* HEADING 2 */}
 <div
  className="hp-rise mt-3 max-md:!mt-1"
  style={{ animationDelay: "0.2s" }}
>
  <h3 className="text-[26px] font-bold leading-snug max-md:!text-[length:clamp(11px,3.4vw,20px)] sm:text-[30px] lg:text-[26px] xl:text-[32px] 2xl:text-[38px]">
    <span className="hp-grad hp-grad-1 block">Custom Web &amp; Mobile</span>
    <span className="hp-grad hp-grad-2 block">Application Development</span>
  </h3>
</div>

  {/* DESCRIPTION */}
  <p
  className="hp-rise relative mt-4 max-w-xl border-l-2 border-cyan-400/50 pl-4 text-[15px] leading-relaxed text-slate-100 max-md:!mt-1.5 max-md:!pl-2 max-md:!text-[length:clamp(8px,2.2vw,13px)] max-md:!leading-[1.4] sm:text-base lg:text-[16px] xl:text-[17px] 2xl:text-[18px]"
  style={{ animationDelay: "0.3s" }}
>
  <span className="hp-bar pointer-events-none absolute -left-[2px] top-0 h-6 w-[2px] rounded-full bg-gradient-to-b from-transparent via-cyan-200 to-transparent shadow-[0_0_10px_2px_rgba(103,232,249,0.7)]" />
  We create innovative web and mobile applications that turn your business
  ideas into powerful digital solutions. Combining modern technologies,
  creative design and expert development, we deliver responsive, scalable and
  user-focused applications that enhance performance, simplify processes and
  drive business growth.
</p>

  {/* BUTTON (unchanged) */}
  <div
  className="hp-rise hp-btnrow mt-4 flex flex-wrap items-center gap-4 max-md:mt-2.5"
  style={{ animationDelay: "0.5s" }}
>
  <button
    type="button"
    onClick={() => window.dispatchEvent(new Event("open-connect-modal"))}
    className="hp-cta group relative inline-flex overflow-hidden rounded-full p-[2px] outline-none transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(54,132,255,0.45)] active:translate-y-0 active:scale-95"
  >
    <span className="hp-cta-spin absolute -inset-[150%]" />
    <span className="relative flex min-w-[240px] items-center justify-between gap-6 overflow-hidden rounded-full bg-[#0a1a38] py-1 pl-7 pr-1 text-sm font-bold text-white transition-colors duration-300 group-hover:bg-[#0d2147] max-md:!min-w-0 max-md:!gap-1.5 max-md:!py-0.5 max-md:!pl-2.5 max-md:!pr-0.5 max-md:whitespace-nowrap max-md:text-[length:clamp(8.5px,2.4vw,12px)] sm:min-w-[290px] sm:gap-8 sm:pl-9">
      <span className="relative transition-colors duration-300 group-hover:text-cyan-200">
        Connect With Us
      </span>
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00b9ed] via-[#3684ff] to-[#9145f5] shadow-[0_0_16px_rgba(54,132,255,0.6)] transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-110 max-md:h-6 max-md:w-6">
        <span className="hp-pulse absolute inset-0 rounded-full border border-cyan-300/70" />
        <svg className="relative h-4 w-4 max-md:h-3 max-md:w-3" viewBox="0 0 20 20" fill="none">
          <path d="M4 10H16M10 4L16 10L10 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  </button>
</div>
</div>
</div>

        {/* ---------- RIGHT: CALL BACK FORM ---------- */}
        <div className="hp-scene flex justify-center px-5 py-5 max-md:min-w-0 max-md:px-1.5 max-md:py-2 lg:justify-end lg:pr-10 xl:pr-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))]">
          <div ref={tiltRef} className="hp-tilt w-full max-w-[420px]">
            {/* rotating neon border */}
            <div className="relative overflow-hidden rounded-2xl p-[2px] shadow-[0_20px_60px_rgba(0,0,0,0.4)] max-md:rounded-lg">
              <span className="hp-cta-spin absolute -inset-[150%]" />

              <form
                onSubmit={handleSubmit}
                className="relative rounded-2xl bg-[#08142e]/72 p-5 backdrop-blur-xl max-md:rounded-lg max-md:p-2"
              >

                <div className="relative mb-4 flex items-center justify-center gap-2 max-md:mb-1.5 max-md:gap-1">
                  <span className="relative flex h-2 w-2 shrink-0 max-md:h-1 max-md:w-1">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" />
                    <span className="relative inline-flex h-full w-full rounded-full bg-cyan-300" />
                  </span>
                  <h3 className="hp-grad hp-grad-1 text-xl font-bold tracking-tight max-md:text-[length:clamp(8px,2.4vw,14px)]">
                    Request a Call Back
                  </h3>
                </div>

                <div className="relative space-y-3 max-md:space-y-1">
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className={inputCls}
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    required
                    className={inputCls}
                  />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    required
                    className={inputCls}
                  />
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Your Message"
                    rows={3}
                    className={`${inputCls} resize-none max-md:!h-[clamp(22px,7vw,48px)]`}
                  />

                  <button
                    type="submit"
                    className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-lg bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5] py-3 text-sm font-bold text-white shadow-[0_0_20px_rgba(54,132,255,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(54,132,255,0.6)] active:translate-y-0 active:scale-[0.98] max-md:gap-1 max-md:rounded-md max-md:py-1 max-md:text-[length:clamp(7.5px,2vw,12px)]"
                  >
                    <span className="hp-badge-shine pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                    <span className="relative">Submit Request</span>
                    <svg
                      className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 max-md:h-2.5 max-md:w-2.5"
                      viewBox="0 0 20 20"
                      fill="none"
                    >
                      <path d="M4 10H16M10 4L16 10L10 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>

                  {sent && (
                    <p className="text-center text-xs font-semibold text-cyan-200 max-md:text-[length:clamp(6.5px,1.8vw,11px)]">
                      Thank you! We will call you back soon.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- BANNER STYLES ---------- */}
      <style>{`
        @keyframes hp-rise { 0% { opacity: 0; transform: translateY(26px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes hp-scene { 0% { opacity: 0; transform: translateX(50px); } 100% { opacity: 1; transform: translateX(0); } }
        @keyframes hp-breathe { 0% { transform: scale(1); } 100% { transform: scale(1.06); } }
        @keyframes hp-gradmove { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes hp-spin { to { transform: rotate(360deg); } }
        @keyframes hp-badge-shine { 0%, 60% { transform: translateX(-120%) skewX(-18deg); } 100% { transform: translateX(420%) skewX(-18deg); } }
        @keyframes hp-bar { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { transform: translateY(calc(100% * 3)); opacity: 0; } }
        @keyframes hp-pulse { 0% { transform: scale(1); opacity: .8; } 100% { transform: scale(1.9); opacity: 0; } }

        .hp-rise { opacity: 0; animation: hp-rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
        .hp-scene { opacity: 0; animation: hp-scene 1.1s cubic-bezier(.2,.7,.2,1) .25s forwards; }
        .hp-breathe { animation: hp-breathe 22s ease-in-out infinite alternate; }
        .hp-sweep { animation: hp-sweep 9s ease-in-out 2s infinite; }
        .hp-sweep-form { animation: hp-sweep 7s ease-in-out 1s infinite; }
        .hp-badge-shine { animation: hp-badge-shine 5s ease-in-out infinite; }
        .hp-bar { animation: hp-bar 4.5s ease-in-out 1.5s infinite; }
        .hp-pulse { animation: hp-pulse 2.2s ease-out infinite; }

        /* soft shadow keeps text readable on the background */
        .hp-textshadow { text-shadow: 0 2px 14px rgba(3, 10, 30, 0.75); }
        .hp-textshadow .hp-grad { text-shadow: none; filter: drop-shadow(0 2px 10px rgba(3, 10, 30, 0.7)); }

        .hp-cta-spin {
          background: conic-gradient(from 0deg, transparent 0%, #22d3ee 18%, #3684ff 36%, #a855f7 55%, transparent 70%, transparent 100%);
          animation: hp-spin 4s linear infinite;
        }

        .hp-grad {
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation: hp-gradmove 7s linear infinite;
        }
        .hp-grad-1 { background-image: linear-gradient(90deg, #22d3ee, #3684ff, #a855f7, #3684ff, #22d3ee); }
        .hp-grad-2 { background-image: linear-gradient(90deg, #3684ff, #7c6cf5, #a855f7, #7c6cf5, #3684ff); }

        .hp-tilt {
          transform-style: preserve-3d;
          transform: perspective(1400px) rotateY(0deg) rotateX(0deg);
          transition: transform .35s ease-out;
          will-change: transform;
        }

        @media (min-width: 1024px) {
          .hp-textcol { padding-left: max(2rem, calc((100vw - 1600px) / 2 + 2.5rem)); }
        }

        @media (prefers-reduced-motion: reduce) {
          .hp-rise, .hp-scene { opacity: 1; animation: none; }
          .hp-breathe, .hp-grad,
          .hp-cta-spin, .hp-badge-shine, .hp-bar, .hp-pulse { animation: none; }
          .hp-tilt { transition: none; }
        }
      `}</style>
    </section>
  );
};

export default Banner;