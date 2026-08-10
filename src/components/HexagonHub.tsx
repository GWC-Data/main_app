import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Hexagon,
  Sparkles,
  Cpu,
  ArrowLeft,
  Loader,
  AppWindow,
  Banknote,
  BookOpen,
  Landmark,
  Target,
  TrendingUp,
  Kanban,
  Building2,
  Handshake,
  Factory,
  Boxes,
  ShieldCheck,
  Wrench,
  Truck,
  Package,
  Route,
  ClipboardList,
  UsersRound,
  UserPlus,
  DoorOpen,
  CalendarClock,
  Headset,
  LifeBuoy,
  MapPin,
  BookMarked,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Design tokens                                                      */
/*  (Reconstructed from the source file's rgba() literals — swap these */
/*  for your real design-system values if you have them.)              */
/* ------------------------------------------------------------------ */

const COLOR = {
  bg: "#201e1d",
  panelBg: "rgba(249,244,237,.045)",
  panelBorder: "rgba(249,244,237,.09)",
  hairline: "rgba(249,244,237,.08)",

  neutral100: "#F3ECE0",
  neutral200: "#E4DACB",
  neutral300: "#C9BCA8",
  neutral400: "#A79A85",
  neutral500: "#8C8070",
  neutral600: "#6B6156",

  accent300: "#E3A67D",
  accent400: "#DB8F5C",
  accent500: "#D67F48",
  accent600: "#B8663A",

  accent2_300: "#A8B98A",
  accent2_400: "#93A874",
  accent2_500: "#7A8A5E",
  accent2_600: "#626F4A",
} as const;

const FONT_HEADING = "'Alfa Slab One', cursive";
const FONT_BODY = "'Figtree', sans-serif";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface SubCategory {
  name: string;
  icon: LucideIcon;
  apps: string[];
}

interface Sector {
  key: string;
  name: string;
  icon: LucideIcon;
  tone: "a" | "b";
  body: string;
  subs: SubCategory[];
}

interface QueueItem {
  sector: number;
  sub: number;
  name: string;
}

const SECTORS: Sector[] = [
  {
    key: "finance",
    name: "Finance",
    icon: Banknote,
    tone: "a",
    body: "Ledger, treasury and planning surfaces generated against the finance schema, each with signed endpoints and an audit entry in the registry.",
    subs: [
      { name: "Accounting", icon: BookOpen, apps: ["Sample Overview", "Ledger Close", "AP Inbox", "Tax Packs"] },
      { name: "Treasury", icon: Landmark, apps: ["Cash Radar", "FX Hedge Log", "Liquidity Map"] },
      { name: "Planning", icon: Target, apps: ["Monthly Performance Overview", "Budget Builder", "Scenario Lab", "Variance Desk", "Driver Tree"] },
    ],
  },
  {
    key: "sales",
    name: "Sales",
    icon: TrendingUp,
    tone: "b",
    body: "Revenue-facing apps: pipeline, account and partner surfaces wired to the CRM sync endpoints.",
    subs: [
      { name: "Pipeline", icon: Kanban, apps: ["Sales Dashboard", "Deal Board", "Quote Builder", "Forecast Roll"] },
      { name: "Accounts", icon: Building2, apps: ["Store Performance Trends", "Account 360", "Renewal Watch", "Territory Map"] },
      { name: "Partners", icon: Handshake, apps: ["Partner Portal", "Co-sell Tracker", "MDF Claims"] },
    ],
  },
  {
    key: "mfg",
    name: "Manufacturing",
    icon: Factory,
    tone: "a",
    body: "Shop-floor surfaces generated per line, each publishing telemetry endpoints the registry maps to plant assets.",
    subs: [
      { name: "Production", icon: Boxes, apps: ["Line Monitor", "Batch Runner", "Yield Board"] },
      { name: "Quality", icon: ShieldCheck, apps: ["NCR Log", "SPC Charts", "Audit Trail"] },
      { name: "Maintenance", icon: Wrench, apps: ["Asset Registry", "Work Orders", "PM Planner", "Downtime Log"] },
    ],
  },
  {
    key: "supply",
    name: "Supply Chain",
    icon: Truck,
    tone: "b",
    body: "Inventory, movement and sourcing apps, generated with reorder logic and carrier integrations attached.",
    subs: [
      { name: "Inventory", icon: Package, apps: ["Stock Ledger", "Reorder Bot", "Bin Mapper"] },
      { name: "Logistics", icon: Route, apps: ["Load Planner", "Freight Rates", "Dock Board"] },
      { name: "Procurement", icon: ClipboardList, apps: ["Vendor Hub", "RFQ Desk", "PO Tracker"] },
    ],
  },
  {
    key: "people",
    name: "People",
    icon: UsersRound,
    tone: "a",
    body: "HR surfaces generated behind stricter guards — every endpoint scoped, every field logged in the registry.",
    subs: [
      { name: "Hiring", icon: UserPlus, apps: ["Req Board", "Interview Kit", "Offer Desk"] },
      { name: "Onboarding", icon: DoorOpen, apps: ["Day-One Flow", "Access Grants", "Buddy Match"] },
      { name: "Payroll", icon: CalendarClock, apps: ["Time Sheets", "Payslip Vault", "Leave Ledger"] },
    ],
  },
  {
    key: "service",
    name: "Service",
    icon: Headset,
    tone: "b",
    body: "Customer-facing service apps with SLA endpoints and a knowledge index the generator keeps in sync.",
    subs: [
      { name: "Support", icon: LifeBuoy, apps: ["Ticket Desk", "SLA Monitor", "Macro Studio"] },
      { name: "Field Ops", icon: MapPin, apps: ["Dispatch Map", "Site Visits", "Parts Van"] },
      { name: "Knowledge", icon: BookMarked, apps: ["Answer Base", "Deflect Bot", "Gap Finder"] },
    ],
  },
];

const QUEUE: QueueItem[] = [
  { sector: 0, sub: 2, name: "Covenant Watch" },
  { sector: 3, sub: 1, name: "Yard Slotting" },
  { sector: 5, sub: 2, name: "Answer Ranker" },
];

/* ------------------------------------------------------------------ */
/*  Geometry helpers (ported 1:1 from the source)                      */
/* ------------------------------------------------------------------ */

const VB_W = 1420;
const VB_H = 1060;
const CX = 710;
const CY = 520;
const R_HUB = 118;
const R_CAT = 240;
const R_SUB = 400;
const R_APP = 58;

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

const spread = (n: number) => (n === 4 ? [-24, -8, 8, 24] : n === 3 ? [-20, 0, 20] : [-10, 10]);

function fan(n: number) {
  if (n <= 1) return [0];
  const span = Math.min(9, 3.5 * (n - 1));
  const step = (span * 2) / (n - 1);
  return Array.from({ length: n }, (_, i) => -span + i * step);
}

const fanRadius = (n: number, k: number) => R_APP + (k % 2) * 22 + (n > 3 ? Math.floor(k / 2) * 8 : 0);

const HEX_CLIP = "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)";

/* ------------------------------------------------------------------ */
/*  Render-model types                                                 */
/* ------------------------------------------------------------------ */

interface TraceItem { d: string; color: string; w: number; op: number; transition: string }
interface PadItem { x: number; y: number; color: string; op: number; transition: string }
interface FlowItem { d: string }
interface DotItem { left: number; top: number; name: string; pending: boolean; bg: string; border: string; ink: string; op: number; scale: number; transition: string }
interface CatItem {
  left: number; top: number; name: string; Icon: LucideIcon; ring: string; bg: string; ink: string;
  op: number; show: number; hit: boolean; scale: number; transition: string; onClick: () => void;
}
interface SubItem {
  left: number; top: number; name: string; Icon: LucideIcon; bg: string; border: string; ink: string;
  op: number; scale: number; count: string; transition: string; onClick: () => void;
}
interface PanelSubApp { name: string; dot: string }
interface PanelSub { name: string; Icon: LucideIcon; count: string; apps: PanelSubApp[] }
interface FocusApp { name: string; pending: boolean; meta: string; status: string; tagBg: string; tagInk: string; border: string; ink: string }
interface FocusSub { name: string; Icon: LucideIcon; count: string; apps: FocusApp[] }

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

export default function AtlasHub({ hubLabel = "ATLAS", showApps = true, animateTraces = true, dashboards }: AtlasHubProps) {
  const navigate = useNavigate();
  const [sel, setSel] = useState(0);
  const [focus, setFocus] = useState<number | null>(null);
  const [made, setMade] = useState(1);
  const [closing, setClosing] = useState(false);
  const closeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const findDashboard = (appName: string, dashboardsList: any[]) => {
    if (!dashboardsList) return null;
    const normalizedApp = appName.toLowerCase().replace(/[^a-z0-9]/g, "");
    return dashboardsList.find(d => {
      const normalizedName = d.name.toLowerCase().replace(/[^a-z0-9]/g, "");
      const normalizedId = d.id.toLowerCase().replace(/[^a-z0-9]/g, "");
      return normalizedName === normalizedApp || normalizedId === normalizedApp;
    }) || null;
  };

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
  const [feed, setFeed] = useState([
    { t: "12:06", msg: "Registry synced — 6 sectors, 18 sub-categories, 0 drift" },
    { t: "12:04", msg: "Covenant Watch → 4 endpoints + manifest written" },
    { t: "12:01", msg: "Yield Board scaffolded from plant telemetry schema" },
    { t: "11:57", msg: "Territory Map page drafted, awaiting review" },
  ]);
  const [tab, setTab] = useState<"Graph" | "Table" | "Logs">("Graph");

  const isFocus = focus !== null;
  const FOCUS_HEX = { x: 300, y: 530 };

  // Leaving focus mode: hide every branch element (other sector hexes,
  // sub-category nodes, connecting traces/pads, generated-app dots)
  // until the hub finishes travelling back to the center. Only the
  // previously-focused sector's own hex stays visible while it moves.
  const goingHome = closing && !isFocus;

  const returnToOverview = () => {
    playSFX('back');
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setClosing(true);
    setFocus(null);
    closeTimerRef.current = setTimeout(() => setClosing(false), HUB_RETURN_MS);
  };

  React.useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const cats: CatItem[] = [];
  const subs: SubItem[] = [];
  const dots: DotItem[] = [];
  const traces: TraceItem[] = [];
  const pads: PadItem[] = [];
  const flows: FlowItem[] = [];
  const pending = QUEUE.slice(0, made);
  let totalApps = 0;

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

      if (active && !hideBranch) flows.push({ d: trunk });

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
      const trunk = "M 118 530 L 236 530";
      traces.push({ d: trunk, color: tone.trace, w: 2.4, op: 0.95, transition: "opacity .3s ease .05s" });
      traces.push({ d: "M 364 530 L 424 530 L 424 96 L 444 96", color: COLOR.accent2_500, w: 2.2, op: 0.85, transition: "opacity .3s ease .05s" });
      flows.push({ d: trunk });
      pads.push({ x: 296.5, y: 526.5, color: tone.ring, op: 1, transition: "opacity .3s ease .05s" });
      pads.push({ x: 420.5, y: 92.5, color: COLOR.accent2_400, op: 1, transition: "opacity .3s ease .05s" });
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
      left: r1(c.x - 73),
      top: r1(c.y - 64),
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

    

    const offs = spread(sec.subs.length);
    const c_orbit = pt(catA, R_CAT);
    sec.subs.forEach((sub, j) => {
      const subA = catA + offs[j];
      const s_orbit = pt(subA, R_SUB);
      const s = { x: c.x + (s_orbit.x - c_orbit.x), y: c.y + (s_orbit.y - c_orbit.y) };
      const transSubTrace = goingHome
        ? (active ? "opacity 0.4s ease" : "opacity 2.5s ease 0.3s")
        : "opacity .3s ease .05s";

      traces.push({
        d: circuit(c, s),
        color: tone.trace,
        w: 1.6,
        op: hideBranch ? 0 : active ? 0.8 : 0.28,
        transition: transSubTrace
      });

      const transSubPad = goingHome
        ? (active ? "opacity 0.4s ease" : "opacity 2.5s ease 0.3s")
        : "opacity .3s ease .05s";

      pads.push({
        x: r1(s.x - 3.5),
        y: r1(s.y - 3.5),
        color: tone.ring,
        op: hideBranch ? 0 : active ? 0.9 : 0.3,
        transition: transSubPad
      });

      const extra = pending.filter((p) => p.sector === i && p.sub === j);
      const apps = sub.apps
        .map((n) => ({ name: n, pending: false }))
        .concat(extra.map((p) => ({ name: p.name, pending: true })));
      totalApps += sub.apps.length;

      let transSub = "left 0.5s cubic-bezier(.25,1,.5,1), top 0.5s cubic-bezier(.25,1,.5,1), opacity .25s ease .03s, transform .25s ease .03s";
      if (goingHome) {
        if (active) {
          transSub = "left 0.45s cubic-bezier(.25,1,.5,1), top 0.45s cubic-bezier(.25,1,.5,1), opacity 0.4s ease, transform 0.4s ease";
        } else {
          transSub = "left 2.5s cubic-bezier(.25,1,.5,1) 0.3s, top 2.5s cubic-bezier(.25,1,.5,1) 0.3s, opacity 2.5s ease 0.3s, transform 2.5s ease 0.3s";
        }
      }

      subs.push({
        left: r1(s.x - 37),
        top: r1(s.y - 37),
        name: sub.name,
        Icon: sub.icon,
        bg: "#2a2620",
        border: `2px solid ${tone.ring}`,
        ink: tone.ink,
        op: hideBranch ? 0 : active ? 1 : 0.5,
        scale: hideBranch ? 0.8 : 1,
        count: `${apps.length} apps`,
        transition: transSub,
        onClick: () => {
          playSFX('category');
          setSel(i);
          setFocus(i);
        },
      });

      if (!active) return;
      const dOffs = fan(apps.length);
      apps.forEach((app, k) => {
        const dA = subA + dOffs[k];
        const d_orbit = pt(dA, R_SUB + fanRadius(apps.length, k));
        const d = { x: s.x + (d_orbit.x - s_orbit.x), y: s.y + (d_orbit.y - s_orbit.y) };
        const p = { x: s.x + Math.cos(rad(dA)) * 8, y: s.y + Math.sin(rad(dA)) * 8 };
        const transDotTrace = goingHome
          ? (active ? "opacity 0.4s ease" : "opacity 2.5s ease 0.3s")
          : "opacity .3s ease .05s";

        traces.push({
          d: circuit(p, d),
          color: tone.trace,
          w: 1.2,
          op: hideBranch ? 0 : 0.7,
          transition: transDotTrace
        });

        let transDot = "left 0.5s cubic-bezier(.25,1,.5,1), top 0.5s cubic-bezier(.25,1,.5,1), opacity .25s ease .05s, transform .25s ease .05s";
        if (goingHome) {
          if (active) {
            transDot = "left 0.45s cubic-bezier(.25,1,.5,1), top 0.45s cubic-bezier(.25,1,.5,1), opacity 0.4s ease, transform 0.4s ease";
          } else {
            transDot = "left 2.5s cubic-bezier(.25,1,.5,1) 0.3s, top 2.5s cubic-bezier(.25,1,.5,1) 0.3s, opacity 2.5s ease 0.3s, transform 2.5s ease 0.3s";
          }
        }

        dots.push({
          left: r1(d.x - 17),
          top: r1(d.y - 17),
          name: app.name,
          pending: app.pending,
          bg: app.pending ? "#332b23" : "#312c26",
          border: app.pending ? `2px dashed ${tone.ring}` : "1.5px solid rgba(249,244,237,.22)",
          ink: app.pending ? tone.ink : COLOR.neutral300,
          op: hideBranch ? 0 : app.pending ? 1 : 0.92,
          scale: hideBranch ? 0.7 : 1,
          transition: transDot,
        });
      });
    });
  });

  const sec = SECTORS[sel];
  const panelSubs: PanelSub[] = sec.subs.map((sub, j) => {
    const extra = pending
      .filter((p) => p.sector === sel && p.sub === j)
      .map((p) => ({ name: p.name, dot: COLOR.accent400 as string }));
    const list = sub.apps.map((n) => ({ name: n, dot: COLOR.accent2_400 as string })).concat(extra);
    return { name: sub.name, Icon: sub.icon, count: `${list.length} apps`, apps: list };
  });

  const focusSecIdx = isFocus ? (focus as number) : sel;
  const focusSec = SECTORS[focusSecIdx];
  const focusSubs: FocusSub[] = focusSec.subs.map((sub, j) => {
    const extra = pending.filter((p) => p.sector === focusSecIdx && p.sub === j);
    const list: FocusApp[] = sub.apps
      .map((n, k): FocusApp => ({
        name: n,
        pending: false,
        ink: COLOR.neutral300,
        border: "1px solid rgba(249,244,237,.09)",
        meta: `${2 + (k % 3)} endpoints · manifest v${1 + ((j + k) % 3)} · ${12 + k * 3} routes`,
        status: k === 0 ? "live" : k === 1 ? "live" : "staged",
        tagBg: "rgba(122,138,94,.18)",
        tagInk: COLOR.accent2_300,
      }))
      .concat(
        extra.map((p): FocusApp => ({
          name: p.name,
          pending: true,
          ink: COLOR.accent300,
          border: `1px dashed ${COLOR.accent400}`,
          meta: "writing handlers · registry entry pending",
          status: "generating",
          tagBg: "rgba(214,127,72,.2)",
          tagInk: COLOR.accent300,
        }))
      );
    return { name: sub.name, Icon: sub.icon, count: `${list.length} apps`, apps: list };
  });

  const countSubs = SECTORS.reduce((n, s) => n + s.subs.length, 0);
  const countApps = totalApps + made;
  const focusMeta = `${focusSec.subs.length} sub-categories · ${focusSubs.reduce((n, s) => n + s.apps.length, 0)} apps`;
  const panelTitle = isFocus ? focusSec.name : sec.name;
  const panelBody = isFocus ? focusSec.body : sec.body;

  const hubLeft = isFocus ? 0 : CX;
  const hubTop = isFocus ? 530 : CY;

  const canGenerate = made < QUEUE.length;
  const handleGenerate = () => {
    if (!canGenerate) return;
    const n = Math.min(QUEUE.length, made + 1);
    const q = QUEUE[n - 1];
    setMade(n);
    setSel(q.sector);
    setFocus((f) => (f === null ? null : q.sector));
    setFeed((prev) => [{ t: `12:0${6 + n}`, msg: `${q.name} requested — generating app, endpoints and registry entry` }, ...prev].slice(0, 5));
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col gap-6 p-6"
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

      

      <div className="flex justify-center w-full">
        {/* ---------------- Graph canvas ---------------- */}
        <div
          className="relative flex-none overflow-hidden"
          style={{
            width: VB_W,
            height: VB_H,
            maxWidth: "100%",
            borderRadius: "calc(1rem * 1.15)",
            border: `1px solid ${COLOR.hairline}`,
            background: "rgba(249,244,237,.02)",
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
                  stroke={COLOR.accent300}
                  strokeWidth={2.2}
                  strokeDasharray="9 15"
                  opacity={0.95}
                  style={{ animation: "atlas-flow 5s linear infinite" }}
                />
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
              style={{ left: -205, top: -205, width: 410, height: 410, border: "1px dashed rgba(122,138,94,.42)", animation: "atlas-spin 70s linear infinite" }}
            />
            <div
              className="absolute rounded-full"
              style={{
                left: -168,
                top: -168,
                width: 336,
                height: 336,
                background: `repeating-conic-gradient(from 0deg, ${COLOR.accent400} 0deg 1.3deg, transparent 1.3deg 7.5deg)`,
                WebkitMask: "radial-gradient(circle, transparent 0 68%, #000 68% 78%, transparent 78%)",
                mask: "radial-gradient(circle, transparent 0 68%, #000 68% 78%, transparent 78%)",
                opacity: 0.65,
                animation: "atlas-spinback 95s linear infinite",
              }}
            />
            <div
              className="absolute rounded-full"
              style={{ left: -148, top: -148, width: 296, height: 296, border: "2px solid rgba(214,127,72,.32)", boxShadow: "0 0 70px rgba(214,127,72,.2) inset" }}
            />
            <div
              className="absolute rounded-full flex flex-col items-center justify-center gap-1.5"
              style={{
                left: -112,
                top: -112,
                width: 224,
                height: 224,
                background: "radial-gradient(circle at 50% 34%, #453b31 0%, #262320 72%)",
                border: `3px dashed ${COLOR.accent400}`,
                boxShadow: `0 0 44px rgba(214,127,72,.28), 0 0 0 12px rgba(32,30,29,.65)`,
              }}
            >
              <Cpu size={26} color={COLOR.accent400} />
              <div style={{ fontFamily: FONT_HEADING, fontSize: 26, color: COLOR.neutral100, textAlign: "center", lineHeight: 1.05 }}>
                {hubLabel}
              </div>
              <div className="text-[10px] uppercase" style={{ letterSpacing: ".18em", color: COLOR.accent2_400 }}>
                orchestrator
              </div>
            </div>
          </div>

          {/* Generated apps */}
          {showApps &&
            dots.map((d, i) => (
              <div
                key={i}
                title={d.name}
                className="absolute rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  width: 34,
                  height: 34,
                  left: d.left,
                  top: d.top,
                  background: d.bg,
                  border: d.border,
                  opacity: d.op,
                  transform: `scale(${d.scale})`,
                  transition: d.transition,
                  pointerEvents: d.op === 0 ? "none" : "auto",
                }}
                onClick={() => {
                  playSFX('app');
                  const db = findDashboard(d.name, dashboards);
                  if (db) navigate(`/dashboards/${db.id}`);
                }}
              >
                {d.pending ? <Loader size={14} color={d.ink} className="animate-spin" /> : <AppWindow size={14} color={d.ink} />}
              </div>
            ))}

          {/* Sub-categories */}
          {subs.map((s, i) => (
            <div
              key={i}
              onClick={s.onClick}
              className="absolute rounded-full cursor-pointer flex items-center justify-center hover:brightness-125 transition-[filter]"
              style={{
                width: 74,
                height: 74,
                left: s.left,
                top: s.top,
                opacity: s.op,
                background: s.bg,
                border: s.border,
                transform: `scale(${s.scale})`,
                transition: s.transition,
                pointerEvents: s.op === 0 ? "none" : "auto",
              }}
            >
              <s.Icon size={20} color={s.ink} />
              <div className="absolute text-center text-[11px] leading-tight" style={{ top: 80, left: -43, width: 160, color: COLOR.neutral300 }}>
                {s.name}
              </div>
              <div className="absolute text-center text-[10px] uppercase" style={{ top: 96, left: -43, width: 160, letterSpacing: ".1em", color: COLOR.neutral600 }}>
                {s.count}
              </div>
            </div>
          ))}

          {/* Sectors */}
          {cats.map((c, i) => (
            <div
              key={i}
              onClick={c.onClick}
              className="absolute cursor-pointer"
              style={{
                width: 146,
                height: 128,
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
                className="absolute flex flex-col items-center justify-center gap-1.5 hover:brightness-125 transition-[filter]"
                style={{ inset: 2.5, clipPath: HEX_CLIP, background: c.bg }}
              >
                <c.Icon size={24} color={c.ink} />
                <div
                  className="text-center text-[11px] font-bold uppercase leading-tight px-2.5"
                  style={{ letterSpacing: ".08em", color: COLOR.neutral100 }}
                >
                  {c.name}
                </div>
              </div>
            </div>
          ))}

          {/* Focus mode: back button + detail panel */}
          {isFocus && (
            <>
              <button
                onClick={returnToOverview}
                className="absolute z-10 flex items-center gap-2 px-4 py-[9px] rounded-full text-[12px] uppercase transition-colors"
                style={{ left: 24, top: 24, letterSpacing: ".06em", background: "rgba(32,30,29,.8)", border: "1px solid rgba(249,244,237,.16)", color: COLOR.neutral300 }}
              >
                <ArrowLeft size={14} />
                All sectors
              </button>

              <div
                className="absolute overflow-y-auto flex flex-col gap-6"
                style={{ left: 402, top: 56, width: 972, height: 948, paddingRight: 10, animation: "atlas-pop 1.2s cubic-bezier(.22,1,.36,1) both" }}
              >
                <div className="flex items-baseline gap-3.5" style={{ paddingLeft: 42 }}>
                  <div style={{ fontFamily: FONT_HEADING, fontSize: 30, color: COLOR.neutral100 }}>{panelTitle}</div>
                  <div className="text-[11px] uppercase" style={{ letterSpacing: ".14em", color: COLOR.neutral500 }}>
                    {focusMeta}
                  </div>
                </div>

                <div
                  className="flex flex-col gap-5"
                  style={{ marginLeft: 12, paddingLeft: 30, borderLeft: `2px solid ${COLOR.accent2_600}` }}
                >
                  {focusSubs.map((sub, si) => (
                    <div
                      key={si}
                      className="relative flex flex-col gap-3 p-5 rounded-2xl"
                      style={{ background: "rgba(249,244,237,.035)", border: `1px solid ${COLOR.hairline}` }}
                    >
                      <span className="absolute" style={{ left: -30, top: 40, width: 30, height: 2, background: COLOR.accent2_500 }} />
                      <div className="flex items-center gap-3">
                        <div
                          className="flex-none rounded-full flex items-center justify-center"
                          style={{ width: 46, height: 46, background: "#2a2620", border: `2px solid ${COLOR.accent2_400}` }}
                        >
                          <sub.Icon size={18} color={COLOR.accent2_300} />
                        </div>
                        <div className="mr-auto" style={{ fontFamily: FONT_HEADING, fontSize: 18, color: COLOR.neutral100 }}>
                          {sub.name}
                        </div>
                        <div className="text-[11px] uppercase" style={{ letterSpacing: ".1em", color: COLOR.neutral500 }}>
                          {sub.count}
                        </div>
                      </div>
                      <div
                        className="flex flex-col gap-2.5"
                        style={{ marginLeft: 22, paddingLeft: 26, borderLeft: "1px dashed rgba(214,127,72,.4)" }}
                      >
                        {sub.apps.map((app, ai) => (
                          <div
                            key={ai}
                            className="relative flex items-center gap-3.5 px-4 py-3 rounded-full cursor-pointer transition-colors hover:bg-[rgba(58,47,38,.7)]"
                            style={{ background: "rgba(32,30,29,.6)", border: app.border }}
                            onClick={() => {
                              playSFX('app');
                              const db = findDashboard(app.name, dashboards);
                              if (db) navigate(`/dashboards/${db.id}`);
                            }}
                          >
                            <span className="absolute" style={{ left: -26, top: "50%", width: 26, height: 1, background: "rgba(214,127,72,.45)" }} />
                            <div
                              className="flex-none rounded-full flex items-center justify-center"
                              style={{ width: 34, height: 34, background: "#312c26", border: "1px solid rgba(249,244,237,.18)" }}
                            >
                              {app.pending ? <Loader size={15} color={app.ink} className="animate-spin" /> : <AppWindow size={15} color={app.ink} />}
                            </div>
                            <div className="flex flex-col gap-0.5 mr-auto">
                              <div className="text-[14px] font-semibold" style={{ color: COLOR.neutral100 }}>
                                {app.name}
                              </div>
                              <div className="text-[11px]" style={{ color: COLOR.neutral500 }}>
                                {app.meta}
                              </div>
                            </div>
                            <div
                              className="text-[10px] uppercase px-3 py-[5px] rounded-full"
                              style={{ letterSpacing: ".12em", background: app.tagBg, color: app.tagInk }}
                            >
                              {app.status}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Legend */}
          <div className="absolute flex items-center gap-4 text-[11px]" style={{ left: 24, bottom: 20, color: COLOR.neutral500 }}>
            <div className="flex items-center gap-1.5">
              <span style={{ width: 12, height: 12, clipPath: HEX_CLIP, background: COLOR.accent400 }} />
              Sector
            </div>
            <div className="flex items-center gap-1.5">
              <span className="rounded-full" style={{ width: 11, height: 11, border: `2px solid ${COLOR.accent2_400}` }} />
              Sub-category
            </div>
            <div className="flex items-center gap-1.5">
              <span className="rounded-full" style={{ width: 9, height: 9, background: COLOR.neutral400 }} />
              Generated app
            </div>
            <div className="flex items-center gap-1.5">
              <span className="rounded-full" style={{ width: 11, height: 11, border: `2px dashed ${COLOR.accent400}` }} />
              Generating
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}