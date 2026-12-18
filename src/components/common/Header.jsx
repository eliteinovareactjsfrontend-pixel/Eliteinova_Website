import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import techLogo from "../../assets/logo/tech-logo.png";

const LOGO_SRC = techLogo;

const navItems = [
  { name: "Home", path: "/" },
  { name: "Website", path: "/website" },
  { name: "Mobile App", path: "/mobile-app" },
  {
    name: "Maintenance",
    path: "/maintenance",
    dropdown: [
      { name: "Website Maintenance", path: "/website-maintenance" },
      { name: "Application Maintenance", path: "/application-maintenance" },
      { name: "Technical Support", path: "/technical-support" },
    ],
  },
  { name: "SEO", path: "/seo" },
  { name: "Benefits", path: "/benefits" },
  { name: "About Us", path: "/about" },
  { name: "Blog", path: "/blog" },
  { name: "Contact Us", path: "/contact" },
  { name: "Privacy Policy", path: "/privacy-policy" },
];

const sparkles = [
  { l: "6%", t: "28%", d: "0s" },
  { l: "17%", t: "72%", d: "1.2s" },
  { l: "29%", t: "20%", d: "2.1s" },
  { l: "44%", t: "80%", d: "0.6s" },
  { l: "58%", t: "16%", d: "1.8s" },
  { l: "71%", t: "68%", d: "2.6s" },
  { l: "83%", t: "30%", d: "0.9s" },
  { l: "93%", t: "74%", d: "1.5s" },
];

const LogoMark = () =>
  LOGO_SRC ? (
    <img
      src={LOGO_SRC}
      alt="Eliteinova logo"
      className="h-[60px] w-[60px] max-md:h-11 max-md:w-11 rounded-xl object-contain"
    />
  ) : (
    <svg
      width="53"
      height="53"
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="eliteGradient" x1="5" y1="5" x2="55" y2="55">
          <stop offset="0%" stopColor="#00D4FF" />
          <stop offset="55%" stopColor="#477BFF" />
          <stop offset="100%" stopColor="#A044FF" />
        </linearGradient>
      </defs>
      <path
        d="M46 5H24C12 5 5 14 5 27V42C5 51 11 56 19 56H38L49 44H20C17 44 16 42 16 39V35H38L49 23H17C18 17 22 16 27 16H39L46 5Z"
        fill="url(#eliteGradient)"
      />
      <path d="M27 27H45L34 38H16L27 27Z" fill="#071B40" />
    </svg>
  );

const Chevron = ({ open, className = "" }) => (
  <svg
    className={`h-4 w-4 transition-transform duration-300 ${
      open ? "rotate-180" : ""
    } ${className}`}
    viewBox="0 0 20 20"
    fill="none"
  >
    <path
      d="M5 7L10 12L15 7"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ===== MOBILE ICON TABS ===== */
const tabs = [
  { name: "Home", label: "Home", d: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" },
  { name: "Website", label: "Website", d: "M3 4h18v12H3zM8 20h8M12 16v4" },
  { name: "Mobile App", label: "App", d: "M7 2h10v20H7zM11 18h2" },
  { name: "SEO", label: "SEO", d: "M3 17l6-6 4 4 8-8M15 7h6v6" },
  { name: "About Us", label: "About", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 8h.01" },
  { name: "Blog", label: "Blog", d: "M5 3h14v18H5zM9 8h6M9 12h6M9 16h3" },
  { name: "Contact Us", label: "Contact", d: "M3 5h18v14H3zM3 7l9 6 9-6" },
];

const MobileTabs = () => {
  const { pathname } = useLocation();

  return (
    <nav className="relative grid grid-cols-8 border-t border-cyan-400/20 bg-gradient-to-r from-[#102b50] via-[#183b67] to-[#102b50] md:hidden">
      {tabs.map((t) => {
        const item = navItems.find((n) => n.name === t.name);
        const on = pathname === item.path;
        const cls = `relative flex flex-col items-center gap-0.5 py-1 text-[9px] font-semibold transition ${
          on ? "bg-cyan-400/15 text-cyan-300" : "text-slate-200"
        }`;

        return (
          <Link
            key={t.name}
            to={item.path}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={cls}
          >
            <svg className="h-[15px] w-[15px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d={t.d} />
            </svg>
            {t.label}
            {on && <span className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5]" />}
          </Link>
        );
      })}
    </nav>
  );
};

/* ===== LEFT SIDE DRAWER ===== */
const drawerIcons = {
  Home: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6",
  Website: "M3 4h18v12H3zM8 20h8M12 16v4",
  "Mobile App": "M7 2h10v20H7zM11 18h2",
  Benefits: "M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z",
  SEO: "M3 17l6-6 4 4 8-8M15 7h6v6",
  "About Us": "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 8h.01",
  Blog: "M5 3h14v18H5zM9 8h6M9 12h6M9 16h3",
  "Contact Us": "M3 5h18v14H3zM3 7l9 6 9-6",
  "Privacy Policy": "M12 3l8 3v6c0 4.5-3 8-8 9-5-1-8-4.5-8-9V6z",
};

const drawerBrands = [
    { name: "Eliteinova Tech Pvt Ltd", href: "https://www.eliteinovatechpvtltd.in/", d: "M3 4h18v12H3zM8 20h8M12 16v4" },
  { name: "Eliteinova Matrimony", href: "https://eliteinovamatrimony.in/", d: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" },
  { name: "Eliteinova Properties Hub", href: "https://eliteinovapropertieshub.in/", d: "M4 21V5l8-2v18M12 9h8v12H4M8 8h.01M8 12h.01M8 16h.01M16 13h.01M16 17h.01" },
];

const DrawerIcon = ({ d, on }) => (
  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white ${on ? "bg-gradient-to-br from-[#00b9ed] via-[#3684ff] to-[#9145f5] shadow-[0_0_12px_rgba(54,132,255,0.6)]" : "bg-white/10 border border-cyan-300/30"}`}>
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  </span>
);

const MobileDrawer = ({ open, onClose, onConnect, pathname }) => {
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "unset"; };
  }, [open]);

  const row = (on) =>
    `flex items-center gap-3 rounded-xl px-2 py-1.5 text-[13px] font-semibold transition active:scale-[0.98] ${
      on ? "bg-cyan-400/15 text-cyan-300" : "text-slate-100 hover:bg-cyan-400/10"
    }`;

  return createPortal(
    <div className={`fixed inset-0 z-[90] xl:hidden ${open ? "visible" : "invisible"}`} style={{ transition: "visibility .3s" }}>
      <div onClick={onClose} className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />

      <aside className={`absolute inset-y-0 left-0 flex w-[82%] max-w-[300px] flex-col bg-gradient-to-b from-[#183358] to-[#142b4d] text-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        {/* top */}
        <div className="flex items-center gap-3 border-b border-cyan-400/20 bg-gradient-to-r from-[#24497a] to-[#2a548a] px-3 py-3">
          <img src={LOGO_SRC} alt="Eliteinova logo" className="h-10 w-10 rounded-full bg-white object-contain p-0.5 ring-2 ring-cyan-300/60" />
          <div className="min-w-0 flex-1 leading-tight">
            <div className="text-[15px] font-bold">Eliteinova</div>
            <div className="text-[11px] text-cyan-200">Tech Pvt Ltd</div>
          </div>
          <button type="button" onClick={onClose} aria-label="Close menu" className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-lg">✕</button>
        </div>

        {/* links */}
        <div className="flex-1 overflow-y-auto px-3 py-3">
          <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">Menu</div>
          {navItems.map((item) => {
            const on = item.path === pathname;
            const inner = (<><DrawerIcon d={drawerIcons[item.name]} on={on} />{item.name}</>);
            return item.href ? (
              <a key={item.name} href={item.href} target="_blank" rel="noopener noreferrer" onClick={onClose} className={row(false)}>{inner}</a>
            ) : (
              <Link key={item.name} to={item.path} onClick={() => { onClose(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={row(on)}>{inner}</Link>
            );
          })}

          <div className="mb-2 mt-3 border-t border-cyan-400/20 pt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">Our Brands</div>
          {drawerBrands.map((b) => (
            <a key={b.name} href={b.href} target="_blank" rel="noopener noreferrer" onClick={onClose} className={row(false)}>
              <DrawerIcon d={b.d} />{b.name}
            </a>
          ))}
        </div>

        {/* bottom button */}
        <div className="border-t border-cyan-400/20 p-3">
          <button type="button" onClick={onConnect} className="w-full rounded-xl bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5] py-2.5 text-[13px] font-bold shadow-[0_8px_20px_rgba(54,132,255,0.4)] active:scale-95">
            Connect With Us →
          </button>
        </div>
      </aside>
    </div>,
    document.body
  );
};

/* ===== CONNECT FORM ===== */
const CONTACT_EMAIL = "info@eliteinovatechpvtltd.in";

const ConnectForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: "" }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = "Please enter your name";
    if (!form.email.trim()) er.email = "Please enter your email";
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = "Please enter a valid email";
    if (!form.message.trim()) er.message = "Please enter your message";
    setErrors(er);
    if (Object.keys(er).length) return;

    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Website enquiry from " + form.name
    )}&body=${encodeURIComponent(body)}`;
    setSent(form);
  };

  const input = (name) =>
    `w-full rounded-xl border bg-[#061a36]/50 px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-cyan-400/60 ${
      errors[name] ? "border-red-400" : "border-cyan-400/20"
    }`;

  const error = (name) =>
    errors[name] && <p className="mt-1 text-xs text-red-300">{errors[name]}</p>;

  if (sent) {
    return (
      <div className="space-y-3 text-sm" role="status">
        <p className="text-center font-semibold text-emerald-300">
          Your message is ready. Press Send in your mail app.
        </p>
        <div className="space-y-2 break-words rounded-xl border border-cyan-400/20 bg-[#061a36]/60 p-4 text-slate-200">
          <p><span className="text-cyan-300">Name:</span> {sent.name}</p>
          <p><span className="text-cyan-300">Email:</span> {sent.email}</p>
          <p className="whitespace-pre-wrap"><span className="text-cyan-300">Message:</span> {sent.message}</p>
        </div>
        <button type="button" onClick={() => setSent(null)} className="w-full rounded-xl border border-cyan-400/30 py-3 font-semibold text-white">
          Edit Message
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-4">
      <div>
        <input name="name" value={form.name} onChange={onChange} placeholder="Your Name" className={input("name")} />
        {error("name")}
      </div>
      <div>
        <input name="email" type="email" value={form.email} onChange={onChange} placeholder="Email Address" className={input("email")} />
        {error("email")}
      </div>
      <div>
        <textarea name="message" rows="3" value={form.message} onChange={onChange} placeholder="Your Message" className={`${input("message")} resize-none`} />
        {error("message")}
      </div>
      <button type="submit" className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_20px_rgba(54,132,255,0.3)] active:scale-[0.98]">
        Send Message →
      </button>
    </form>
  );
};

/* ===== TOP CONTACT BAR ===== */
const PHONE_DISPLAY = "+91 99402 00736";
const PHONE_TEL = "+919940200736";
const WHATSAPP_LINK = "https://wa.me/919940200736";

const TopBar = ({ hidden }) => (
  <div
    className={`relative z-10 overflow-hidden border-b border-cyan-400/20 bg-gradient-to-r from-[#081a38] via-[#0f2a52] to-[#081a38] transition-all duration-300 ${
      hidden ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
    }`}
  >
    <div className="mx-auto flex max-w-[1600px] items-center justify-end gap-4 px-3 py-1 text-[12px]  font-semibold text-slate-200 max-md:justify-between sm:text-[13px] lg:px-8 xl:px-10">
      <a
        href={`tel:${PHONE_TEL}`}
        className="group flex items-center gap-1.5 transition hover:text-cyan-300"
      >
        <svg className="h-3.5 w-3.5 text-cyan-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
        </svg>
        <span className="text-slate-400 max-sm:hidden">Call:</span>
        {PHONE_DISPLAY}
      </a>

      <span className="h-3.5 w-px bg-cyan-400/30 max-md:hidden" />

      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-1.5 transition hover:text-emerald-300"
      >
        <svg className="h-3.5 w-3.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.6-5.4A8.4 8.4 0 1 1 21 11.5z" />
        </svg>
        <span className="text-slate-400 max-sm:hidden">WhatsApp:</span>
        {PHONE_DISPLAY}
      </a>
    </div>
  </div>
);

const Header = () => {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoverIdx, setHoverIdx] = useState(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const [pillAnimate, setPillAnimate] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [particles, setParticles] = useState([]);

  const closeTimer = useRef(null);
  const dropdownRef = useRef(null);
  const itemRefs = useRef([]);
  const progressRef = useRef(null);

  useEffect(() => {
    const newParticles = [...Array(6)].map(() => ({
      left: `${15 + Math.random() * 70}%`,
      bottom: "10%",
      animation: `modal-particle ${3 + Math.random() * 2}s ease-out infinite ${
        Math.random() * 2
      }s`,
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
  const open = () => setIsModalOpen(true);
  window.addEventListener("open-connect-modal", open);
  return () => window.removeEventListener("open-connect-modal", open);
}, []);

  // External pages (item.href) open in a new tab, so they are never "active" here.
  const isItemActive = (item) =>
    item.href
      ? false
      : item.dropdown
      ? pathname === item.path ||
        item.dropdown.some((s) => pathname === s.path)
      : pathname === item.path;

  const activeIdx = navItems.findIndex(isItemActive);
  const targetIdx = hoverIdx ?? activeIdx;

  useEffect(() => {
    setMobileOpen(false);
    setDesktopDropdown(false);
    setMobileDropdown(false);
    setHoverIdx(null);
    setIsModalOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDesktopDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${
          max > 0 ? Math.min(y / max, 1) : 0
        })`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const measure = () => {
    const el = itemRefs.current[targetIdx];
    if (!el) {
      setPill((p) => ({ ...p, ready: false }));
      return;
    }
    setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    requestAnimationFrame(() => setPillAnimate(true));
  };

  useLayoutEffect(measure, [targetIdx, pathname]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [targetIdx]);

  const openDropdown = () => {
    clearTimeout(closeTimer.current);
    setDesktopDropdown(true);
  };
  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setDesktopDropdown(false), 150);
  };

  return (
    <header
      className={`ei-header sticky top-0 z-50 w-full text-white transition-all duration-300 ${
        scrolled
          ? "bg-[#0c1e3f]/85 shadow-[0_10px_35px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          : "bg-[#0c1e3f]"
      }`}
    >
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        @keyframes ei-aurora-a { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(120px,18px) scale(1.25); } }
        @keyframes ei-aurora-b { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-140px,-14px) scale(1.2); } }
        @keyframes ei-border-flow { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        @keyframes ei-streak { 0% { transform: translateX(-120%); } 100% { transform: translateX(1200%); } }
        @keyframes ei-twinkle { 0%,100% { opacity: .05; transform: scale(.6); } 50% { opacity: .9; transform: scale(1.4); } }
        @keyframes ei-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-2.5px); } }
        @keyframes ei-glow { 0%,100% { opacity: .25; transform: scale(.85); } 50% { opacity: .6; transform: scale(1.15); } }
        @keyframes ei-ring { 0% { box-shadow: 0 0 0 0 rgba(54,132,255,.5); } 100% { box-shadow: 0 0 0 16px rgba(54,132,255,0); } }
        @keyframes ei-shine { 0% { transform: translateX(-250%) skewX(-20deg); } 100% { transform: translateX(450%) skewX(-20deg); } }
        @keyframes ei-drop { 0% { opacity: 0; transform: translateY(-8px); } 100% { opacity: 1; transform: translateY(0); } }
        @keyframes modal-3d-in { 0% { opacity: 0; transform: perspective(1000px) rotateX(-20deg) translateY(40px) scale(0.9); } 100% { opacity: 1; transform: perspective(1000px) rotateX(0deg) translateY(0) scale(1); } }
        @keyframes modal-float { 0%,100% { transform: translateY(0) rotateX(0deg) rotateY(0deg); } 50% { transform: translateY(-8px) rotateX(2deg) rotateY(-2deg); } }
        @keyframes modal-glow-pulse { 0%,100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 0.7; transform: scale(1.1); } }
        @keyframes modal-particle { 0% { transform: translateY(0) scale(1); opacity: 0; } 50% { opacity: 1; } 100% { transform: translateY(-100px) scale(0); opacity: 0; } }
        @keyframes btn-float-3d { 0%, 100% { transform: translateY(0) rotateX(0deg) rotateY(0deg); } 50% { transform: translateY(-4px) rotateX(4deg) rotateY(-4deg); } }

        .ei-aurora-a { animation: ei-aurora-a 14s ease-in-out infinite; }
        .ei-aurora-b { animation: ei-aurora-b 17s ease-in-out infinite; }
        .ei-border-flow { background-size: 200% 100%; animation: ei-border-flow 6s linear infinite; }
        .ei-streak { animation: ei-streak 7s ease-in-out infinite; }
        .ei-twinkle { animation: ei-twinkle 3.6s ease-in-out infinite; }
        .ei-float { animation: ei-float 4s ease-in-out infinite; }
        .ei-glow { animation: ei-glow 3.4s ease-in-out infinite; }
        .ei-ring { animation: ei-ring 2.4s ease-out infinite; }
        .ei-drop { animation: ei-drop .3s ease-out both; }

        @media (prefers-reduced-motion: reduce) {
          .ei-header *, .ei-header *::before, .ei-header *::after {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ===== BACKGROUND EFFECTS ===== */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ei-aurora-a absolute -top-24 left-1/4 h-48 w-96 rounded-full bg-blue-600/15 blur-[100px]" />
        <div className="ei-aurora-b absolute -bottom-20 right-1/4 h-40 w-80 rounded-full bg-purple-600/15 blur-[100px]" />
        <div className="ei-aurora-a absolute -bottom-24 left-0 h-36 w-72 rounded-full bg-cyan-500/10 blur-[90px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            maskImage:
              "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        {sparkles.map((s, i) => (
          <span
            key={i}
            className="ei-twinkle absolute h-1 w-1 rounded-full bg-cyan-300"
            style={{ left: s.l, top: s.t, animationDelay: s.d }}
          />
        ))}
        <div className="absolute bottom-0 left-0 h-px w-full bg-cyan-400/10">
          <div className="ei-streak h-px w-24 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
        </div>
      </div>

            {/* ===== TOP CONTACT BAR ===== */}
      <TopBar hidden={false} />

      {/* ===== MAIN BAR ===== */}
      <div
        className={`relative mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 transition-all duration-300 lg:px-8 xl:px-10 max-md:!min-h-[60px] max-md:!gap-2.5 max-md:!px-3 max-md:!py-1.5 ${
          scrolled ? "min-h-[58px] py-0" : "min-h-[64px] py-0"
        }`}
      >
        <Link to="/" className="group flex shrink-0 items-center gap-3 max-md:gap-2 max-xl:mr-auto">
          <div className="relative">
            <span className="ei-glow absolute inset-0 rounded-full bg-cyan-400/40 blur-xl" />
            <div
              className={`ei-float relative transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 ${
                scrolled ? "scale-90" : ""
              }`}
            >
              <LogoMark />
            </div>
          </div>
          <div className="leading-tight">
            <h1 className="text-[19px] max-md:!text-[16px] font-bold tracking-tight text-white sm:text-[22px]">
              Eliteinova
            </h1>
            <span className="block h-[2px] w-0 rounded-full bg-gradient-to-r from-cyan-300 to-purple-400 transition-all duration-500 group-hover:w-full" />
            <p className="mt-1 max-md:mt-0 max-md:!text-[11px] text-[13px] font-medium text-slate-300 transition-colors duration-300 group-hover:text-cyan-200 sm:text-[15px]">
              Tech Pvt Ltd
            </p>
          </div>
        </Link>

        <nav className="hidden xl:block">
          <div className="ei-border-flow rounded-full bg-[linear-gradient(90deg,rgba(34,211,238,0.5),rgba(59,130,246,0.15),rgba(168,85,247,0.5),rgba(59,130,246,0.15),rgba(34,211,238,0.5))] p-[1px]">
            <div className="flex items-center justify-center rounded-full bg-gradient-to-r from-[#102b50] via-[#183b67] to-[#102b50] px-1 py-1 shadow-[inset_0_0_20px_rgba(30,150,255,0.1)]">
              <ul
                className="relative flex items-center"
                onMouseLeave={() => setHoverIdx(null)}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-0 top-0 rounded-full border border-cyan-400/60 bg-gradient-to-b from-cyan-400/20 to-blue-500/10 shadow-[0_0_14px_rgba(34,211,238,0.35)] ${
                    pillAnimate
                      ? "transition-all duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
                      : ""
                  } ${pill.ready ? "opacity-100" : "opacity-0"}`}
                  style={{ left: pill.left, width: pill.width }}
                >
                  <span className="absolute -bottom-px left-1/2 h-[2px] w-1/2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_8px_2px_rgba(34,211,238,0.8)]" />
                </span>

                {navItems.map((item, i) => {
                  const highlighted = targetIdx === i;
                  const linkClass = `relative z-10 flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[14px] font-semibold transition-colors duration-300 2xl:px-3 2xl:text-[15px] ${
                    highlighted ? "text-white" : "text-slate-300"
                  }`;

                  return (
                    <li
                      key={item.name}
                      className="relative"
                      ref={(el) => {
                        itemRefs.current[i] = el;
                        if (item.dropdown) dropdownRef.current = el;
                      }}
                      onMouseEnter={() => {
                        setHoverIdx(i);
                        if (item.dropdown) openDropdown();
                      }}
                      onMouseLeave={item.dropdown ? closeDropdown : undefined}
                    >
                      {item.href ? (
                        /* EXTERNAL PAGE -> opens in a separate tab/window */
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onFocus={() => setHoverIdx(i)}
                          onBlur={() => setHoverIdx(null)}
                          className={linkClass}
                        >
                          {item.name}
                        </a>
                      ) : (
                        /* INTERNAL ROUTE */
                        <NavLink
                          to={item.path}
                          end
                          onFocus={() => setHoverIdx(i)}
                          onBlur={() => setHoverIdx(null)}
                          className={linkClass}
                        >
                          {item.name}
                          {item.dropdown && (
                            <Chevron
                              open={desktopDropdown}
                              className={highlighted ? "text-cyan-300" : ""}
                            />
                          )}
                        </NavLink>
                      )}

                      {item.dropdown && (
                        <div
                          className={`absolute left-0 top-full z-50 w-64 pt-3 transition-all duration-300 ${
                            desktopDropdown
                              ? "visible translate-y-0 opacity-100"
                              : "invisible translate-y-2 opacity-0"
                          }`}
                        >
                          <div className="relative rounded-2xl border border-cyan-400/25 bg-[#0b2041]/95 p-2 shadow-[0_10px_40px_rgba(0,0,0,0.45),0_0_25px_rgba(34,211,238,0.08)] backdrop-blur-xl">
                            <span className="absolute -top-1.5 left-8 h-3 w-3 rotate-45 border-l border-t border-cyan-400/25 bg-[#0b2041]" />
                            {item.dropdown.map((sub, j) => (
                              <NavLink
                                key={sub.name}
                                to={sub.path}
                                style={{
                                  transitionDelay: desktopDropdown
                                    ? `${80 + j * 70}ms`
                                    : "0ms",
                                }}
                                className={({ isActive }) =>
                                  `group/sub relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-3 text-sm transition-all duration-300 hover:bg-cyan-400/10 hover:text-cyan-300 ${
                                    desktopDropdown
                                      ? "translate-x-0 opacity-100"
                                      : "-translate-x-3 opacity-0"
                                  } ${
                                    isActive
                                      ? "bg-cyan-400/10 text-cyan-300"
                                      : "text-slate-300"
                                  }`
                                }
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/40 transition-all duration-300 group-hover/sub:scale-150 group-hover/sub:bg-cyan-300 group-hover/sub:shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                                <span className="transition-transform duration-300 group-hover/sub:translate-x-1">
                                  {sub.name}
                                </span>
                              </NavLink>
                            ))}
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </nav>

        {/* RIGHT: REDESIGNED 3D CONNECT BUTTON (DESKTOP) */}
        <div className="shrink-0">
          <button
            onClick={() => setIsModalOpen(true)}
            className="group relative flex items-center justify-center rounded-xl outline-none"
            style={{ perspective: "800px" }}
          >
            {/* 3D Depth Layer 1 (Back plate) */}
            <div className="absolute inset-0 rounded-xl bg-[#0a1d3a] translate-y-2 translate-z-[-10px] shadow-[0_10px_20px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:translate-y-2.5" />

            {/* 3D Depth Layer 2 (Back glow) */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00b9ed] to-[#9145f5] blur-[10px] opacity-40 transition-opacity duration-500 group-hover:opacity-70 translate-y-1 translate-z-[-5px]" />

            {/* Main Button Face */}
            <div className="relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-white/20 bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5] px-5 py-2.5 text-[14px] max-md:!gap-1 max-md:!px-3 max-md:!py-2 max-md:!text-[12px] font-bold text-white shadow-[inset_0_2px_8px_rgba(255,255,255,0.5),0_4px_10px_rgba(0,0,0,0.2)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[inset_0_2px_12px_rgba(255,255,255,0.7),0_8px_20px_rgba(54,132,255,0.5)] group-active:translate-y-0.5 group-active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.3),0_2px_5px_rgba(0,0,0,0.2)]">
              {/* Animated Ring / Pulse */}
              <span className="ei-ring pointer-events-none absolute inset-0 rounded-xl" />

              {/* Shine Sweep */}
              <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                <span className="absolute inset-y-0 left-0 w-1/3 -translate-x-[250%] bg-white/40 blur-[3px] group-hover:[animation:ei-shine_0.9s_ease]" />
              </span>

              {/* Floating particles inside button */}
              <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
                <span
                  className="absolute h-1 w-1 rounded-full bg-white/60 animate-[modal-particle_2s_ease-in-out_infinite]"
                  style={{ left: "10%", bottom: "20%" }}
                />
                <span
                  className="absolute h-1 w-1 rounded-full bg-white/60 animate-[modal-particle_2.5s_ease-in-out_infinite_0.5s]"
                  style={{ left: "80%", bottom: "30%" }}
                />
                <span
                  className="absolute h-1 w-1 rounded-full bg-white/60 animate-[modal-particle_3s_ease-in-out_infinite_1s]"
                  style={{ left: "50%", bottom: "10%" }}
                />
              </div>

              <span className="relative z-10 tracking-wide drop-shadow-md">
                Connect With Us
              </span>

              {/* 3D Arrow Icon */}
              <svg
                className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5 drop-shadow-md"
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M4 10H16M10 4L16 10L10 16"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </button>
        </div>

        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="relative order-first flex h-11 w-11 max-md:h-10 max-md:w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-[#12305a] text-white transition hover:bg-cyan-400/20 hover:shadow-[0_0_14px_rgba(34,211,238,0.3)] active:scale-95 xl:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${
              mobileOpen ? "rotate-45" : "-translate-y-[7px]"
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${
              mobileOpen ? "scale-x-0 opacity-0" : ""
            }`}
          />
          <span
            className={`absolute h-0.5 w-5 rounded bg-current transition-all duration-300 ${
              mobileOpen ? "-rotate-45" : "translate-y-[7px]"
            }`}
          />
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <MobileDrawer
        open={mobileOpen}
        pathname={pathname}
        onClose={() => setMobileOpen(false)}
        onConnect={() => {
          setMobileOpen(false);
          setIsModalOpen(true);
        }}
      />

      <MobileTabs />

      {/* SCROLL PROGRESS LINE */}
      <div
        ref={progressRef}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#00b9ed] via-[#3684ff] to-[#9145f5] shadow-[0_0_10px_rgba(54,132,255,0.8)]"
      />

      {/* 3D MODAL */}
      {isModalOpen && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          style={{ perspective: "1000px" }}
        >
          <div
            className="absolute inset-0 bg-[#061a36]/80 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setIsModalOpen(false)}
          />

          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto no-scrollbar rounded-[2rem]">
            <div
              className="relative w-full overflow-hidden rounded-[2rem] border border-cyan-400/30 bg-[#0b2041]/95 p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.7),0_0_40px_rgba(34,211,238,0.15)]"
              style={{
                animation: "modal-3d-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
                transformStyle: "preserve-3d",
              }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ transform: "translateZ(-20px)" }}
              >
                <div
                  className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-blue-500/20 blur-[80px]"
                  style={{ animation: "modal-glow-pulse 4s ease-in-out infinite" }}
                />
                <div
                  className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-purple-500/20 blur-[80px]"
                  style={{ animation: "modal-glow-pulse 4s ease-in-out infinite 2s" }}
                />

                {particles.map((particle, i) => (
                  <div
                    key={i}
                    className="absolute h-1 w-1 rounded-full bg-cyan-300/60"
                    style={{
                      left: particle.left,
                      bottom: particle.bottom,
                      animation: particle.animation,
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label="Close"
                onClick={() => setIsModalOpen(false)}
                style={{ transform: "translateZ(60px)" }}
                className="absolute right-4 top-4 z-50 flex h-10 w-10 touch-manipulation items-center justify-center rounded-full bg-white/10 text-slate-300 transition hover:bg-white/20 hover:text-white"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M1 1L13 13M1 13L13 1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <div
                 className="relative z-10 pointer-events-none [&>*]:pointer-events-auto"
                style={{
                  animation: "modal-float 6s ease-in-out infinite",
                }}
              >
                <div className="mb-6 flex justify-center">
                  <div
                    className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_30px_rgba(34,211,238,0.4)]"
                    style={{ transform: "translateZ(30px)" }}
                  >
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                </div>

                <h2
                  className="mb-2 text-center text-2xl font-bold text-white"
                  style={{ transform: "translateZ(20px)" }}
                >
                  Let's Connect
                </h2>
                <p
                  className="mb-8 text-center text-sm text-slate-300"
                  style={{ transform: "translateZ(15px)" }}
                >
                  Ready to elevate your digital presence? Drop us a line and our
                  team will get back to you within 24 hours.
                </p>

                <ConnectForm />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
};

export default Header;