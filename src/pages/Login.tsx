import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { Hexagon, Share2, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useTransition } from "../components/TransitionContext";

/* ------------------------------------------------------------------ */
/*  Decorative nodes positioned around the central logo               */
/* ------------------------------------------------------------------ */

interface BackdropNode {
  label: string;
  left: string;
  top: string;
}



export default function Login() {
  const { login: performLogin } = useAuth();
  const navigate = useNavigate();
  const { startTransition } = useTransition();
  const [operatorId, setOperatorId] = useState("");
  const [passkey, setPasskey] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await performLogin(operatorId, passkey);
      // Successful login - trigger global GSAP grid transition
      startTransition("/");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Node Authorization Failed",
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#0d0c0c] text-white font-sans relative overflow-hidden select-none">
      {/* ---------------- Fine grid backdrop ---------------- */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage:
            "radial-gradient(circle at 50% 50%, black 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, black 50%, transparent 100%)",
        }}
      />

      {/* ---------------- Video Background ---------------- */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0 opacity-45"
      >
        <source src="/videos/login_bg_video2.mp4" type="video/mp4" />
      </video>

      {/* ---------------- Volumetric Light Rays (Top Center) ---------------- */}
      <svg
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] pointer-events-none z-0"
        viewBox="0 0 1000 600"
        fill="none"
      >
        <defs>
          <linearGradient id="rayGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D67F48" stopOpacity="0.45" />
            <stop offset="30%" stopColor="#D67F48" stopOpacity="0.25" />
            <stop offset="70%" stopColor="#D67F48" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#D67F48" stopOpacity="0" />
          </linearGradient>
          <filter id="rayBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="20" />
          </filter>
        </defs>

        <g filter="url(#rayBlur)" stroke="url(#rayGrad)" strokeLinecap="round">
          {/* Strand 1 (Far Left) */}
          <line x1="500" y1="-50" x2="150" y2="600" strokeWidth="50" opacity="0.2" />
          {/* Strand 2 (Mid Left) */}
          <line x1="500" y1="-50" x2="320" y2="600" strokeWidth="65" opacity="0.45" />
          {/* Strand 3 (Left Center) */}
          <line x1="500" y1="-50" x2="450" y2="600" strokeWidth="75" opacity="0.75" />
          {/* Strand 4 (Center) */}
          <line x1="500" y1="-50" x2="500" y2="600" strokeWidth="85" opacity="0.85" />
          {/* Strand 5 (Right Center) */}
          <line x1="500" y1="-50" x2="550" y2="600" strokeWidth="75" opacity="0.75" />
          {/* Strand 6 (Mid Right) */}
          <line x1="500" y1="-50" x2="680" y2="600" strokeWidth="65" opacity="0.45" />
          {/* Strand 7 (Far Right) */}
          <line x1="500" y1="-50" x2="850" y2="600" strokeWidth="50" opacity="0.2" />
        </g>
      </svg>

      {/* ---------------- Outer wrapper ---------------- */}
      <div className="relative w-full max-w-[860px] h-[640px] flex flex-col items-center justify-center p-6">
        {/* Top Wordmark */}
        

        

        {/* ---------------- Central Hub Logo ---------------- */}
        <div className="relative z-10 flex flex-col items-center mb-5 mt-10">
          {/* Custom SVG Hexagon to matches mockup exactly */}
          <div className="w-[84px] h-[74px] relative flex items-center justify-center mb-3">
            <svg
              className="absolute inset-0 size-full"
              viewBox="0 0 100 100"
              fill="none"
            >
              <polygon
                points="50,3 93,28 93,78 50,97 7,78 7,28"
                stroke="#D67F48"
                strokeWidth="2.5"
                fill="#0f0d0c"
              />
            </svg>
            <div className="relative z-10 flex items-center justify-center">
              <Share2 className="size-7 text-[#D67F48]" />
            </div>
          </div>

          <div className="text-[19px] font-bold text-white tracking-[0.25em] leading-none uppercase">
            ATLAS
          </div>
          <div className="text-[15px] font-semibold text-[#D67F48] tracking-[0.2em] mt-1.5 uppercase">
            ORCHESTRATOR
          </div>
          
        </div>

        {/* ---------------- Login Card ---------------- */}
        <div className="w-[330px] relative z-10">
          <form
            onSubmit={handleSubmit}
            className="relative flex flex-col gap-6 bg-[#161413] border border-neutral-900 p-7 rounded-sm shadow-2xl"
          >
            {/* Gold Corner Accents/Brackets */}
            <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#D67F48]" />
            <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#D67F48]" />
            <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#D67F48]" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#D67F48]" />

            {/* Username */}
            <div className="flex flex-col gap-2 relative">
              <label className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono font-medium">
                Username
              </label>
              
              <div className="relative w-full group">
                {/* Plus signs */}
                <span className="absolute -top-3 -left-2 text-[9px] text-neutral-600 pointer-events-none select-none">+</span>
                <span className="absolute -top-3 -right-2 text-[9px] text-neutral-600 pointer-events-none select-none">+</span>
                <span className="absolute -bottom-3 -left-2 text-[9px] text-neutral-600 pointer-events-none select-none">+</span>
                <span className="absolute -bottom-3 -right-2 text-[9px] text-neutral-600 pointer-events-none select-none">+</span>

                {/* L-brackets offset */}
                <div className="absolute -inset-x-1.5 -inset-y-1 border-t border-b border-white/10 pointer-events-none transition-colors duration-300 group-focus-within:border-[#D67F48]/40">
                  <div className="absolute top-0 left-0 h-1.5 w-1 border-l border-white/10 group-focus-within:border-l group-focus-within:border-[#D67F48]/40" />
                  <div className="absolute top-0 right-0 h-1.5 w-1 border-r border-white/10 group-focus-within:border-r group-focus-within:border-[#D67F48]/40" />
                  <div className="absolute bottom-0 left-0 h-1.5 w-1 border-l border-white/10 group-focus-within:border-l group-focus-within:border-[#D67F48]/40" />
                  <div className="absolute bottom-0 right-0 h-1.5 w-1 border-r border-white/10 group-focus-within:border-r group-focus-within:border-[#D67F48]/40" />
                </div>

                {/* Main input container box */}
                <div className="flex items-center bg-[#0c0a0a] border border-white/10 h-11 px-3 relative focus-within:border-[#D67F48]/80 transition-colors duration-300">
                  {/* Left LED meter */}
                  <div className="flex flex-col gap-[1.5px] justify-center items-center mr-3 pointer-events-none select-none">
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/10 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/20 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/35 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1.5px] bg-[#D67F48] shadow-[0_0_4px_#D67F48] transition-all duration-300 led-bright" />
                    <div className="w-1.5 h-[1.5px] bg-[#D67F48] shadow-[0_0_4px_#D67F48] transition-all duration-300 led-bright" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/35 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/20 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/10 transition-all duration-300 led-dim" />
                  </div>

                  <input
                    type="text"
                    value={operatorId}
                    onChange={(e) => setOperatorId(e.target.value)}
                    placeholder="Username"
                    required
                    className="tech-input-field flex-1 bg-transparent border-none outline-none text-xs font-mono tracking-wider text-white placeholder:text-neutral-600 focus:ring-0 h-full p-0"
                  />

                  {/* Right LED meter */}
                  <div className="flex flex-col gap-[1.5px] justify-center items-center ml-3 pointer-events-none select-none">
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/10 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/20 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/35 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1.5px] bg-[#D67F48] shadow-[0_0_4px_#D67F48] transition-all duration-300 led-bright" />
                    <div className="w-1.5 h-[1.5px] bg-[#D67F48] shadow-[0_0_4px_#D67F48] transition-all duration-300 led-bright" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/35 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/20 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/10 transition-all duration-300 led-dim" />
                  </div>
                </div>
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2 relative">
              <label className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono font-medium">
                Password
              </label>
              
              <div className="relative w-full group">
                {/* Plus signs */}
                <span className="absolute -top-3 -left-2 text-[9px] text-neutral-600 pointer-events-none select-none">+</span>
                <span className="absolute -top-3 -right-2 text-[9px] text-neutral-600 pointer-events-none select-none">+</span>
                <span className="absolute -bottom-3 -left-2 text-[9px] text-neutral-600 pointer-events-none select-none">+</span>
                <span className="absolute -bottom-3 -right-2 text-[9px] text-neutral-600 pointer-events-none select-none">+</span>

                {/* L-brackets offset */}
                <div className="absolute -inset-x-1.5 -inset-y-1 border-t border-b border-white/10 pointer-events-none transition-colors duration-300 group-focus-within:border-[#D67F48]/40">
                  <div className="absolute top-0 left-0 h-1.5 w-1 border-l border-white/10 group-focus-within:border-l group-focus-within:border-[#D67F48]/40" />
                  <div className="absolute top-0 right-0 h-1.5 w-1 border-r border-white/10 group-focus-within:border-r group-focus-within:border-[#D67F48]/40" />
                  <div className="absolute bottom-0 left-0 h-1.5 w-1 border-l border-white/10 group-focus-within:border-l group-focus-within:border-[#D67F48]/40" />
                  <div className="absolute bottom-0 right-0 h-1.5 w-1 border-r border-white/10 group-focus-within:border-r group-focus-within:border-[#D67F48]/40" />
                </div>

                {/* Main input container box */}
                <div className="flex items-center bg-[#0c0a0a] border border-white/10 h-11 px-3 relative focus-within:border-[#D67F48]/80 transition-colors duration-300">
                  {/* Left LED meter */}
                  <div className="flex flex-col gap-[1.5px] justify-center items-center mr-3 pointer-events-none select-none">
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/10 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/20 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/35 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1.5px] bg-[#D67F48] shadow-[0_0_4px_#D67F48] transition-all duration-300 led-bright" />
                    <div className="w-1.5 h-[1.5px] bg-[#D67F48] shadow-[0_0_4px_#D67F48] transition-all duration-300 led-bright" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/35 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/20 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/10 transition-all duration-300 led-dim" />
                  </div>

                  <input
                    type={showPassword ? "text" : "password"}
                    value={passkey}
                    onChange={(e) => setPasskey(e.target.value)}
                    placeholder="Password"
                    required
                    className={`tech-input-field flex-1 bg-transparent border-none outline-none text-xs font-mono text-white placeholder:text-neutral-600 focus:ring-0 h-full p-0 ${showPassword ? 'tracking-wider' : 'tracking-widest'}`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-neutral-500 hover:text-neutral-300 transition-colors focus:outline-none cursor-pointer flex items-center justify-center mr-1"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>

                  {/* Right LED meter */}
                  <div className="flex flex-col gap-[1.5px] justify-center items-center ml-3 pointer-events-none select-none">
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/10 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/20 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/35 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1.5px] bg-[#D67F48] shadow-[0_0_4px_#D67F48] transition-all duration-300 led-bright" />
                    <div className="w-1.5 h-[1.5px] bg-[#D67F48] shadow-[0_0_4px_#D67F48] transition-all duration-300 led-bright" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/35 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/20 transition-all duration-300 led-dim" />
                    <div className="w-1.5 h-[1px] bg-[#D67F48]/10 transition-all duration-300 led-dim" />
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="text-[11px] font-mono text-red-500 bg-red-950/40 border border-red-900/40 rounded-sm p-2 text-center">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="slide-hover-btn mt-2 w-full border border-[#D67F48] bg-transparent text-[#D67F48] py-3 rounded-sm font-bold tracking-[0.18em] text-[11.5px] uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span className="size-4 border-2 border-[#D67F48] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  LOGIN
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>

            
          </form>
        </div>

             </div>

      <style>{`
        /* Slide-in hover button styling */
        .slide-hover-btn {
          position: relative;
          overflow: hidden;
          z-index: 1;
          transition: color 0.3s ease;
        }

        .slide-hover-btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background-color: #D67F48;
          z-index: -1;
          transition: left 0.3s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .slide-hover-btn:hover::before {
          left: 0;
        }

        .slide-hover-btn:hover {
          color: #161413 !important;
        }

        .slide-hover-btn * {
          transition: color 0.3s ease;
        }

        .slide-hover-btn:hover * {
          color: #161413 !important;
        }

        .slide-hover-btn:disabled::before {
          display: none;
        }

        /* Focus styles for the tech inputs */
        input.tech-input-field:focus {
          outline: none !important;
          box-shadow: none !important;
          border-color: #D67F48 !important;
        }

        /* Autofill styles */
        input.tech-input-field:-webkit-autofill,
        input.tech-input-field:-webkit-autofill:hover,
        input.tech-input-field:-webkit-autofill:focus,
        input.tech-input-field:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 30px #161413 inset !important;
          -webkit-text-fill-color: #ffffff !important;
          border-color: #D67F48 !important;
          transition: background-color 5000s ease-in-out 0s;
        }

        /* Prevent browser red validation line/shadow */
        input.tech-input-field:invalid,
        input.tech-input-field:focus:invalid {
          box-shadow: none !important;
          outline: none !important;
          border-color: #D67F48 !important;
        }

        /* LED meter glowing animation on hover/focus */
        .group:focus-within .led-bright,
        .group:hover .led-bright {
          background-color: #ff9800 !important;
          box-shadow: 0 0 8px #ff9800 !important;
        }
        .group:focus-within .led-dim,
        .group:hover .led-dim {
          background-color: rgba(214, 127, 72, 0.6) !important;
        }
      `}</style>
    </div>
  );
}
