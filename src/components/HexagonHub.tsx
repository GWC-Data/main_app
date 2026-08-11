import React, { useState } from "react";
import {
  Cpu,
  ArrowLeft,
  ExternalLink,
  CreditCard,
  Undo2,
  ShieldCheck,
  Route,
  Landmark,
  Headset,
  X,
  type LucideIcon,
} from "lucide-react";
import TeamDashboard from "./TeamDashboard";
import { getTeamDashboard } from "../data/teamDashboards";
import { COLOR, FONT_HEADING, FONT_BODY } from "./atlasTheme";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/*                                                                      */
/*  Each sector hex IS a team now — one workspace, reached by opening   */
/*  the panel and pressing "Open workspace". Edit name/body/url here    */
/*  to relabel a team or wire up its link; nothing else needs to change.*/
/* ------------------------------------------------------------------ */

interface Sector {
  key: string;
  name: string;
  icon: LucideIcon;
  tone: "a" | "b";
  body: string;
  url?: string;
  /** Short phrases pulled from `body`, shown as satellite chips around the hex. */
  highlights: string[];
}

const SECTORS: Sector[] = [
  {
    key: "finance",
    name: "Credit & Underwriting",
    icon: CreditCard,
    tone: "a",
    body: "Agent Suite — credit decisioning and underwriting workspace. Automates document intake, risk scoring and approval routing so underwriters spend their time on the exceptions, not the paperwork. Pulls credit bureau data, income verification and prior repayment history into one decisioning view, with a full audit trail on every approval or decline.",
    url: "https://finance-doc-innovation-462434048008.asia-south1.run.app/",
    highlights: ["Agent Suite", "Decisioning", "Underwriting"],
  },
  {
    key: "sales",
    name: "Collections & Recovery",
    icon: Undo2,
    tone: "b",
    body: "Collections workflows and recovery tracking for overdue accounts. Prioritizes at-risk balances, logs every promise-to-pay, and hands escalations to the right recovery agent automatically. Segments delinquent accounts by risk band, schedules follow-up outreach, and reports recovery rate trends back to finance leadership weekly.",
    url: " https://finance-collective-innovation-frontend-462434048008.asia-south1.run.app/",
    highlights: ["Collections", "Recovery", "Overdue accounts"],
  },
  {
    key: "mfg",
    name: "Risk & Compliance",
    icon: ShieldCheck,
    tone: "a",
    body: "Risk and Compliance — Atlas Hub for regulatory and compliance monitoring. Tracks policy exceptions, audit findings and regulatory filings in one place, with alerts before anything breaches threshold. Maintains a live register of open findings and their owners, and keeps a defensible history of every remediation for the next regulatory review.",
    url: "https://risk-compliance-innovation-frontend-462434048008.asia-south1.run.app",
    highlights: ["Risk monitoring", "Compliance", "Atlas Hub"],
  },
  {
    key: "supply",
    name: "Sales & Branch Distribution",
    icon: Route,
    tone: "b",
    body: "Branch-level sales performance and distribution tracking. Rolls up daily branch numbers against target, flags underperforming territories, and keeps the distribution network visible end to end. Compares branch-by-branch conversion, footfall and basket size, and surfaces which locations need support before quarter close.",
    url: "https://finance-teame-innovation-frontend-462434048008.asia-south1.run.app/",
    highlights: ["Branch sales", "Distribution", "Performance"],
  },
  {
    key: "people",
    name: "Finance & Treasury",
    icon: Landmark,
    tone: "a",
    body: "Treasury operations, cash position and finance oversight. Watches liquidity across accounts, reconciles cash movement daily, and gives finance leadership a single view before it's time to close the books. Forecasts short-term cash needs, flags accounts approaching covenant limits, and keeps the treasury calendar synced with upcoming settlements.",
    highlights: ["Treasury ops", "Cash position", "Oversight"],
  },
  {
    key: "service",
    name: "Customer service and operation",
    icon: Headset,
    tone: "b",
    body: "Customer service and operations workspace. Handles inbound service requests, routes escalations to the right desk, and keeps operational SLAs visible so nothing slips through unnoticed. Tracks first-response and resolution time by channel, and rolls up recurring complaint themes for the operations team to act on.",
    url: "https://finance-customer-services-innovation-frontend-462434048008.asia-south1.run.app",
    highlights: ["Customer service", "Operations", "Support"],
  },
];

/* ------------------------------------------------------------------ */
/*  Geometry helpers (ported 1:1 from the source)                      */
/* ------------------------------------------------------------------ */

const VB_W = 1420;
const VB_H = 1200;
const CX = 710;
const CY = 600;
const R_HUB = 160;
const R_CAT = 330;
const R_HL = 480;
const HL_W = 122;
const HL_H = 34;

const hlFan = (n: number) => (n === 3 ? [-16, 0, 16] : n === 2 ? [-11, 11] : [0]);

const TONE = {
  a: { ring: COLOR.accent400, bg: "#2c2621", ink: COLOR.accent300, trace: COLOR.accent500 },
  b: { ring: COLOR.accent2_400, bg: "#262a20", ink: COLOR.accent2_300, trace: COLOR.accent2_500 },
} as const;

const rad = (d: number) => (d * Math.PI) / 180;
const pt = (a: number, r: number) => ({ x: CX + Math.cos(rad(a)) * r, y: CY + Math.sin(rad(a)) * r });
const r1 = (n: number) => Math.round(n * 10) / 10;

function circuit(a: { x: number; y: number }, b: { x: number; y: number }) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const sx = Math.sign(dx);
  const sy = Math.sign(dy);
  if (Math.abs(dx) >= Math.abs(dy)) {
    const k = Math.abs(dy);
    return `M ${r1(a.x)} ${r1(a.y)} L ${r1(a.x + sx * (Math.abs(dx) - k))} ${r1(a.y)} L ${r1(b.x)} ${r1(b.y)}`;
  }
  const k = Math.abs(dx);
  return `M ${r1(a.x)} ${r1(a.y)} L ${r1(a.x)} ${r1(a.y + sy * (Math.abs(dy) - k))} L ${r1(b.x)} ${r1(b.y)}`;
}

const HEX_CLIP = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

/* ------------------------------------------------------------------ */
/*  Render-model types                                                 */
/* ------------------------------------------------------------------ */

interface TraceItem { d: string; color: string; w: number; op: number; transition: string }
interface PadItem { x: number; y: number; color: string; op: number; transition: string }
interface FlowItem { d: string; color: string; dur: number }
interface CatItem {
  left: number; top: number; name: string; Icon: LucideIcon; ring: string; bg: string; ink: string;
  op: number; show: number; hit: boolean; scale: number; transition: string; onClick: () => void;
}
interface HighlightItem {
  left: number; top: number; label: string; border: string; ink: string;
  op: number; scale: number; transition: string;
}

/* ------------------------------------------------------------------ */
/*  Props                                                              */
/* ------------------------------------------------------------------ */

export interface AtlasHubProps {
  hubLabel?: string;
  showApps?: boolean;
  animateTraces?: boolean;
  dashboards?: any;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

// How long the hub's left/top "return to center" transition takes.
const HUB_RETURN_MS = 1200;

export default function AtlasHub({ hubLabel = "FINANCE", animateTraces = true }: AtlasHubProps) {
  const fitRef = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  React.useEffect(() => {
    const el = fitRef.current;
    if (!el) return;
    const compute = () => {
      const s = Math.min(el.clientWidth / VB_W, el.clientHeight / VB_H);
      setScale(s > 0 ? s : 1);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  const [sel, setSel] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const [embedUrl, setEmbedUrl] = useState<string | null>(null);
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const playSFX = (type: 'category' | 'app' | 'back') => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();

      // Ensure context is running (browser autoplay policies)
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      if (type === 'category') {
        // Ascending Success Chime (three rapid rising notes)
        const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
        notes.forEach((freq, index) => {
          const timeOffset = index * 0.05;
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + timeOffset);

          gainNode.gain.setValueAtTime(0.0, ctx.currentTime + timeOffset);
          gainNode.gain.linearRampToValueAtTime(0.18, ctx.currentTime + timeOffset + 0.01);
          gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + timeOffset + 0.08);

          osc.connect(gainNode);
          gainNode.connect(ctx.destination);

          osc.start(ctx.currentTime + timeOffset);
          osc.stop(ctx.currentTime + timeOffset + 0.1);
        });
      } else if (type === 'app') {
        // Metallic Resonant Pluck/Click
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gainNode = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(750, ctx.currentTime);
        osc1.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.06);

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1500, ctx.currentTime);

        filter.type = 'bandpass';
        filter.Q.setValueAtTime(12, ctx.currentTime);
        filter.frequency.setValueAtTime(1000, ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.06);

        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc1.start(ctx.currentTime);
        osc2.start(ctx.currentTime);
        osc1.stop(ctx.currentTime + 0.08);
        osc2.stop(ctx.currentTime + 0.08);
      } else if (type === 'back') {
        // Descending chime tone
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.2);

        gainNode.gain.setValueAtTime(0.25, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.2);
      }

      // Close the context after playing to free hardware resources
      setTimeout(() => {
        ctx.close();
      }, 500);

    } catch (e) {
      console.warn("Web Audio SFX blocked or unsupported:", e);
    }
  };

  const isFocus = focus !== null;
  const FOCUS_HEX = { x: 300, y: 530 };

  // Leaving focus mode: hide every branch element (other sector hexes,
  // connecting traces/pads) until the hub finishes travelling back to
  // the center. Only the previously-focused sector's own hex stays
  // visible while it moves.
  const goingHome = closing && !isFocus;

  const returnToOverview = () => {
    playSFX('back');
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setClosing(true);
    setFocus(null);
    setEmbedUrl(null);
    closeTimerRef.current = setTimeout(() => setClosing(false), HUB_RETURN_MS);
  };

  React.useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const cats: CatItem[] = [];
  const highlights: HighlightItem[] = [];
  const traces: TraceItem[] = [];
  const pads: PadItem[] = [];
  const flows: FlowItem[] = [];

  SECTORS.forEach((sec, i) => {
    const tone = TONE[sec.tone];
    const active = i === sel;
    const catA = -90 + i * 60;
    const focused = focus === i;
    const c = focused ? FOCUS_HEX : pt(catA, R_CAT);
    const hideBranch = isFocus;

    if (!isFocus || !focused) {
      const hubEdge = pt(catA, R_HUB);
      const trunk = circuit(hubEdge, c);

      const transTrace = goingHome
        ? (active
            ? "opacity 0.4s ease"
            : "opacity 2.5s ease 0.3s")
        : "opacity .3s ease .05s";

      traces.push({
        d: trunk,
        color: tone.trace,
        w: 2.4,
        op: hideBranch ? 0 : active ? 0.95 : 0.4,
        transition: transTrace
      });

      if (!hideBranch) flows.push({ d: trunk, color: active ? COLOR.accent300 : tone.trace, dur: 4.5 + i * 0.6 });

      const transPad = goingHome
        ? (active
            ? "opacity 0.4s ease"
            : "opacity 2.5s ease 0.3s")
        : "opacity .3s ease .05s";

      pads.push({
        x: r1(c.x - 3.5),
        y: r1(c.y - 3.5),
        color: tone.ring,
        op: hideBranch ? 0 : active ? 1 : 0.45,
        transition: transPad
      });
    } else if (focused) {
      const trunk = "M 160 530 L 236 530";
      traces.push({ d: trunk, color: tone.trace, w: 2.4, op: 0.95, transition: "opacity .3s ease .05s" });
      traces.push({ d: "M 364 530 L 424 530 L 424 140 L 444 140", color: COLOR.accent2_500, w: 2.2, op: 0.85, transition: "opacity .3s ease .05s" });
      flows.push({ d: trunk, color: COLOR.accent300, dur: 4.5 });
      pads.push({ x: 296.5, y: 526.5, color: tone.ring, op: 1, transition: "opacity .3s ease .05s" });
      pads.push({ x: 420.5, y: 136.5, color: COLOR.accent2_400, op: 1, transition: "opacity .3s ease .05s" });
    }

    // While going home, other sector hexes should animate in slowly, not be hidden instantly.
    // They are only hidden when in active focus mode.
    const showCat = isFocus ? (focused ? 1 : 0) : 1;
    const hitCat = !(isFocus && !focused) && !goingHome;
    const scaleCat = focused ? 1.18 : (isFocus || goingHome) && !focused ? 0.75 : 1;

    let transCat = "left 1.2s cubic-bezier(.22,1,.36,1), top 1.2s cubic-bezier(.22,1,.36,1), opacity .4s ease, transform .4s ease";
    if (goingHome) {
      if (active) {
        // Selected sector returns fast/first
        transCat = "left 0.45s cubic-bezier(.25,1,.5,1), top 0.45s cubic-bezier(.25,1,.5,1), opacity 0.4s ease, transform 0.4s ease";
      } else {
        // Other sectors remain completely hidden during selected sector travel, then fade in slowly
        transCat = "left 2.5s cubic-bezier(.25,1,.5,1) 0.3s, top 2.5s cubic-bezier(.25,1,.5,1) 0.3s, opacity 2.5s ease 0.3s, transform 2.5s ease 0.3s";
      }
    }

    cats.push({
      left: r1(c.x - 98),
      top: r1(c.y - 85),
      name: sec.name,
      Icon: sec.icon,
      ring: tone.ring,
      bg: tone.bg,
      ink: tone.ink,
      op: active || focused ? 1 : 0.55,
      show: showCat,
      hit: hitCat,
      scale: scaleCat,
      transition: transCat,
      onClick: () => {
        playSFX('category');
        setSel(i);
        setFocus(i);
      },
    });

    const c_orbit = pt(catA, R_CAT);
    const offs = hlFan(sec.highlights.length);
    sec.highlights.forEach((label, j) => {
      const hlA = catA + offs[j];
      const s_orbit = pt(hlA, R_HL);
      const s = { x: c.x + (s_orbit.x - c_orbit.x), y: c.y + (s_orbit.y - c_orbit.y) };

      const transHLTrace = goingHome
        ? (active ? "opacity 0.4s ease" : "opacity 2.5s ease 0.3s")
        : "opacity .3s ease .05s";

      const hlTrunk = circuit(c, s);
      traces.push({
        d: hlTrunk,
        color: tone.trace,
        w: 1.4,
        op: hideBranch ? 0 : active ? 0.7 : 0.24,
        transition: transHLTrace,
      });

      if (!hideBranch) flows.push({ d: hlTrunk, color: tone.ring, dur: 3 + j * 0.4 });

      pads.push({
        x: r1(s.x - 3),
        y: r1(s.y - 3),
        color: tone.ring,
        op: hideBranch ? 0 : active ? 0.85 : 0.28,
        transition: transHLTrace,
      });

      let transHL = "left 0.5s cubic-bezier(.25,1,.5,1), top 0.5s cubic-bezier(.25,1,.5,1), opacity .25s ease .03s, transform .25s ease .03s";
      if (goingHome) {
        transHL = active
          ? "left 0.45s cubic-bezier(.25,1,.5,1), top 0.45s cubic-bezier(.25,1,.5,1), opacity 0.4s ease, transform 0.4s ease"
          : "left 2.5s cubic-bezier(.25,1,.5,1) 0.3s, top 2.5s cubic-bezier(.25,1,.5,1) 0.3s, opacity 2.5s ease 0.3s, transform 2.5s ease 0.3s";
      }

      highlights.push({
        left: r1(s.x - HL_W / 2),
        top: r1(s.y - HL_H / 2),
        label,
        border: `1px solid ${tone.ring}`,
        ink: tone.ink,
        op: hideBranch ? 0 : active ? 0.95 : 0.45,
        scale: hideBranch ? 0.8 : 1,
        transition: transHL,
      });
    });
  });

  const sec = SECTORS[sel];
  const focusSecIdx = isFocus ? (focus as number) : sel;
  const focusSec = SECTORS[focusSecIdx];
  const panelTitle = isFocus ? focusSec.name : sec.name;
  const panelBody = isFocus ? focusSec.body : sec.body;
  const panelUrl = isFocus ? focusSec.url : sec.url;
  const teamDashboard = getTeamDashboard(focusSec.key);

  const hubLeft = isFocus ? 0 : CX;
  const hubTop = isFocus ? 530 : CY;

  return (
    <div
      className="h-screen w-full flex flex-col overflow-hidden"
      style={{
        background:
          "radial-gradient(1000px 800px at 40% 52%, #3b332b 0%, rgba(59,51,43,0) 62%)," +
          "radial-gradient(700px 600px at 92% 8%, #2f3428 0%, rgba(47,52,40,0) 60%)," +
          COLOR.bg,
        color: COLOR.neutral200,
        fontFamily: FONT_BODY,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Figtree:wght@300;400;500;600;700;800;900&display=swap');
        @keyframes atlas-spin { to { transform: rotate(360deg); } }
        @keyframes atlas-spinback { to { transform: rotate(-360deg); } }
        @keyframes atlas-flow { to { stroke-dashoffset: -320; } }
        @keyframes atlas-pop { from { transform: scale(.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}</style>

      <div ref={fitRef} className="flex justify-center items-center w-full h-full flex-1 min-h-0">
        {/* ---------------- Graph canvas ---------------- */}
        <div
          className="relative flex-none overflow-hidden origin-center"
          style={{
            width: VB_W,
            height: VB_H,
            transform: `scale(${scale})`,
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              opacity: 0.45,
              backgroundImage:
                "linear-gradient(rgba(249,244,237,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(249,244,237,.05) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="absolute inset-0 w-full h-full">
            {traces.map((tr, i) => (
              <path
                key={i}
                d={tr.d}
                fill="none"
                stroke={tr.color}
                strokeWidth={tr.w}
                strokeLinecap="square"
                opacity={tr.op}
                style={{ transition: tr.transition }}
              />
            ))}
            {pads.map((p, i) => (
              <rect
                key={i}
                x={p.x}
                y={p.y}
                width={7}
                height={7}
                fill={p.color}
                opacity={p.op}
                style={{ transition: p.transition }}
              />
            ))}
            {animateTraces &&
              flows.map((f, i) => (
                <path
                  key={i}
                  d={f.d}
                  fill="none"
                  stroke={f.color}
                  strokeWidth={2.2}
                  strokeDasharray="9 15"
                  opacity={0.65}
                  style={{ animation: "atlas-flow 5s linear infinite" }}
                />
              ))}
            {animateTraces &&
              flows.map((f, i) => (
                <circle key={`dot-${i}`} r={3.4} fill={f.color}>
                  <animateMotion path={f.d} dur={`${f.dur}s`} repeatCount="indefinite" rotate="auto" />
                </circle>
              ))}
          </svg>

          {/* Hub */}
          <div
            className="absolute"
            style={{
              width: 0,
              height: 0,
              left: hubLeft,
              top: hubTop,
              transition: "left 1.2s cubic-bezier(.22,1,.36,1), top 1.2s cubic-bezier(.22,1,.36,1)",
            }}
          >
            <div
              className="absolute rounded-full"
              style={{ left: -270, top: -270, width: 540, height: 540, border: "1px dashed rgba(122,138,94,.42)", animation: "atlas-spin 70s linear infinite" }}
            />
            <div
              className="absolute rounded-full"
              style={{
                left: -222,
                top: -222,
                width: 444,
                height: 444,
                background: `repeating-conic-gradient(from 0deg, ${COLOR.accent400} 0deg 1.3deg, transparent 1.3deg 7.5deg)`,
                WebkitMask: "radial-gradient(circle, transparent 0 68%, #000 68% 78%, transparent 78%)",
                mask: "radial-gradient(circle, transparent 0 68%, #000 68% 78%, transparent 78%)",
                opacity: 0.65,
                animation: "atlas-spinback 95s linear infinite",
              }}
            />
            <div
              className="absolute rounded-full"
              style={{ left: -196, top: -196, width: 392, height: 392, border: "2px solid rgba(214,127,72,.32)", boxShadow: "0 0 92px rgba(214,127,72,.2) inset" }}
            />
            <div
              className="absolute rounded-full flex flex-col items-center justify-center gap-2"
              style={{
                left: -148,
                top: -148,
                width: 296,
                height: 296,
                background: "radial-gradient(circle at 50% 34%, #453b31 0%, #262320 72%)",
                border: `3px dashed ${COLOR.accent400}`,
                boxShadow: `0 0 58px rgba(214,127,72,.28), 0 0 0 16px rgba(32,30,29,.65)`,
              }}
            >
              <Cpu size={34} color={COLOR.accent400} />
              <div style={{ fontFamily: FONT_HEADING, fontSize: 34, color: COLOR.neutral100, textAlign: "center", lineHeight: 1.05 }}>
                {hubLabel}
              </div>
              <div className="text-[12px] uppercase" style={{ letterSpacing: ".18em", color: COLOR.accent2_400 }}>
                orchestrator
              </div>
            </div>
          </div>

          {/* Sectors */}
          {cats.map((c, i) => (
            <div
              key={i}
              onClick={c.onClick}
              className="absolute cursor-pointer"
              style={{
                width: 196,
                height: 170,
                left: c.left,
                top: c.top,
                opacity: c.show,
                pointerEvents: c.hit ? "auto" : "none",
                transform: `scale(${c.scale})`,
                transition: c.transition,
              }}
            >
              <div className="absolute inset-0" style={{ clipPath: HEX_CLIP, background: c.ring, opacity: c.op }} />
              <div
                className="absolute flex flex-col items-center justify-center gap-2 hover:brightness-125 transition-[filter]"
                style={{ inset: 3, clipPath: HEX_CLIP, background: c.bg }}
              >
                <c.Icon size={32} color={c.ink} />
                <div
                  className="text-center text-[14px] font-bold uppercase leading-tight px-3.5"
                  style={{ letterSpacing: ".07em", color: COLOR.neutral100 }}
                >
                  {c.name}
                </div>
              </div>
            </div>
          ))}

          {/* Highlight chips: short phrases pulled from each team's description */}
          {highlights.map((h, i) => (
            <div
              key={i}
              className="absolute rounded-full flex items-center justify-center text-center px-2"
              style={{
                left: h.left,
                top: h.top,
                width: HL_W,
                height: HL_H,
                opacity: h.op,
                background: "rgba(249,244,237,.035)",
                border: h.border,
                transform: `scale(${h.scale})`,
                transition: h.transition,
                pointerEvents: "none",
              }}
            >
              <span className="text-[9.5px] font-semibold uppercase leading-tight" style={{ letterSpacing: ".04em", color: h.ink }}>
                {h.label}
              </span>
            </div>
          ))}

          {/* Focus mode: back button + detail panel */}
          {isFocus && (
            <>
              <button
                onClick={returnToOverview}
                className="absolute z-10 flex items-center gap-2 px-4 py-[9px] rounded-full text-[12px] uppercase transition-colors"
                style={{ left: 24, top: 48, letterSpacing: ".06em", background: "rgba(32,30,29,.8)", border: "1px solid rgba(249,244,237,.16)", color: COLOR.neutral300 }}
              >
                <ArrowLeft size={14} />
                All
              </button>

              <div
                className="absolute flex flex-col gap-6 overflow-y-auto"
                style={{ left: 402, top: 100, width: 972, height: VB_H - 140, paddingRight: 10, paddingBottom: 40, animation: "atlas-pop 1.2s cubic-bezier(.22,1,.36,1) both" }}
              >
                <div className="flex items-center gap-4" style={{ paddingLeft: 42 }}>
                  <div
                    className="flex-none rounded-full flex items-center justify-center"
                    style={{ width: 56, height: 56, background: "#2a2620", border: `2px solid ${COLOR.accent2_400}` }}
                  >
                    <focusSec.icon size={24} color={COLOR.accent2_300} />
                  </div>
                  <div style={{ fontFamily: FONT_HEADING, fontSize: 28, color: COLOR.neutral100 }}>{panelTitle}</div>
                </div>

                <div className="text-[19px] leading-relaxed" style={{ paddingLeft: 42, maxWidth: 720, color: COLOR.neutral300 }}>
                  {panelBody}
                </div>

                <div className="flex items-center gap-3" style={{ paddingLeft: 42 }}>
                  {panelUrl ? (
                    <button
                      onClick={() => {
                        playSFX('app');
                        setEmbedUrl(panelUrl);
                      }}
                      className="flex items-center gap-2 px-5 py-3 rounded-full text-[12px] uppercase transition-colors hover:brightness-125"
                      style={{
                        letterSpacing: ".08em",
                        background: "rgba(214,127,72,.18)",
                        border: `1px solid ${COLOR.accent400}`,
                        color: COLOR.accent300,
                      }}
                    >
                      Open workspace
                      <ExternalLink size={15} />
                    </button>
                  ) : (
                    <span
                      className="inline-block text-[11px] uppercase px-4 py-[9px] rounded-full"
                      style={{ letterSpacing: ".1em", color: COLOR.neutral500, border: `1px solid ${COLOR.hairline}` }}
                    >
                      Coming soon
                    </span>
                  )}
                </div>

                {teamDashboard && (
                  <div style={{ paddingLeft: 42 }}>
                    <TeamDashboard data={teamDashboard} />
                  </div>
                )}
              </div>
            </>
          )}

          {/* Legend */}
          <div className="absolute flex items-center gap-4 text-[11px]" style={{ left: 24, bottom: 20, color: COLOR.neutral500 }}>
            <div className="flex items-center gap-1.5">
              <span style={{ width: 12, height: 12, clipPath: HEX_CLIP, background: COLOR.accent400 }} />
              Team
            </div>
          </div>
        </div>

        {embedUrl && (
          <div
            className="fixed inset-0 flex flex-col"
            style={{ zIndex: 100, background: COLOR.bg }}
          >
            <div
              className="flex items-center justify-between px-5 py-3 flex-none"
              style={{ background: "#2a2620", borderBottom: `1px solid ${COLOR.hairline}` }}
            >
              <div className="flex items-center gap-3">
                <div style={{ fontFamily: FONT_HEADING, fontSize: 18, color: COLOR.neutral100 }}>{panelTitle}</div>
                <a
                  href={embedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] uppercase"
                  style={{ letterSpacing: ".08em", color: COLOR.neutral500 }}
                >
                  Open in new tab instead ↗
                </a>
              </div>
              <button
                onClick={() => setEmbedUrl(null)}
                className="flex items-center gap-2 px-4 py-[9px] rounded-full text-[12px] uppercase transition-colors hover:brightness-125"
                style={{ letterSpacing: ".06em", background: "rgba(32,30,29,.8)", border: "1px solid rgba(249,244,237,.16)", color: COLOR.neutral300 }}
              >
                <X size={14} />
                Close
              </button>
            </div>
            <iframe src={embedUrl} title={`${panelTitle} workspace`} className="flex-1 w-full" style={{ border: "none", background: "#100f0e" }} />
          </div>
        )}
      </div>
    </div>
  );
}
