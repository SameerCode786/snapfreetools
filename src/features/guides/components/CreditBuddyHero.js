"use client";

import React, { useState } from "react";
import { RotateCw } from "lucide-react";

export default function CreditBuddyHero() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="relative flex flex-col items-center">
      <svg
        key={replayKey}
        xmlns="http://www.w3.org/2000/svg"
        width="460"
        height="300"
        viewBox="0 0 460 300"
        aria-hidden="true"
        className="w-full max-w-[460px] h-auto"
      >
        <defs>
          <linearGradient id="cbhair" x1=".25" y1="0" x2=".44" y2="1"><stop stopColor="#53638b"/><stop offset=".58" stopColor="#1b3153"/><stop offset="1" stopColor="#091937"/></linearGradient>
          <linearGradient id="cbskin" x1=".25" y1="0" x2=".44" y2="1"><stop stopColor="#ffddb2"/><stop offset=".58" stopColor="#ffb77c"/><stop offset="1" stopColor="#df784e"/></linearGradient>
          <linearGradient id="cbmint" x1=".25" y1="0" x2=".44" y2="1"><stop stopColor="#91ffdb"/><stop offset=".58" stopColor="#10bd96"/><stop offset="1" stopColor="#007662"/></linearGradient>
          <linearGradient id="cbblue" x1=".25" y1="0" x2=".44" y2="1"><stop stopColor="#9bb8ff"/><stop offset=".58" stopColor="#6077e7"/><stop offset="1" stopColor="#283b94"/></linearGradient>
          <linearGradient id="cbgold" x1=".25" y1="0" x2=".44" y2="1"><stop stopColor="#fff6a6"/><stop offset=".58" stopColor="#ffb32b"/><stop offset="1" stopColor="#f77b14"/></linearGradient>
          <linearGradient id="cbsnow" x1=".25" y1="0" x2=".44" y2="1"><stop stopColor="#ffffff"/><stop offset=".58" stopColor="#f8faff"/><stop offset="1" stopColor="#c3d5e6"/></linearGradient>
        </defs>
        <style>{`
          @media(prefers-reduced-motion:no-preference){
            .cbSheet{animation:cbSlide .85s ease-out}
            .cbBadge{transform-origin:366px 209px;animation:cbPop .65s .85s backwards}
            .cbHand{transform-origin:137px 187px;animation:cbWave 1.6s ease-in-out}
            .cbStar{animation:cbTw 1.1s .7s backwards}
          }
          @keyframes cbSlide{from{opacity:0;transform:translateY(16px)}}
          @keyframes cbPop{0%{opacity:0;transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:scale(1)}}
          @keyframes cbWave{45%,72%{transform:rotate(-13deg)}}
          @keyframes cbTw{from{opacity:0}}
        `}</style>
        <ellipse cx="239" cy="147" rx="202" ry="104" fill="none" stroke="#75bcb8" strokeDasharray="3 6" transform="rotate(-16 239 147)" opacity=".65"/>
        <ellipse cx="110" cy="268" rx="75" ry="9" fill="#085964" opacity=".12"/>
        <g className="cbSheet" transform="translate(0 0)">
          <rect x="196" y="65" width="198" height="185" rx="21" fill="#345293" opacity=".1"/>
          <rect x="190" y="56" width="198" height="185" rx="21" fill="url(#cbblue)"/>
          <rect x="186" y="50" width="198" height="185" rx="21" fill="url(#cbsnow)"/>
          <rect x="188" y="51" width="194" height="178" rx="19" fill="white"/>
          <path fill="url(#cbmint)" d="M186 92V71Q186 50 207 50H363Q384 50 384 71V92Z"/>
          <g fill="url(#cbsnow)"><rect x="213" y="37" width="12" height="27" rx="6"/><rect x="346" y="37" width="12" height="27" rx="6"/></g>
          <text x="285" y="79" fontFamily="Arial,sans-serif" fontSize="17" fontWeight="700" textAnchor="middle" fill="white">My credits</text>
          <g strokeLinecap="round" strokeWidth="10" stroke="#e2eaf5"><path d="M245 118h78M245 150h55M245 182h84"/></g>
          <circle cx="218" cy="118" r="11" fill="#d9f8ec"/><path d="M213 118l4 4 7-8" stroke="#00896d" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <circle cx="218" cy="150" r="11" fill="#d9f8ec"/><path d="M213 150l4 4 7-8" stroke="#00896d" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <circle cx="218" cy="182" r="11" fill="#d9f8ec"/><path d="M213 182l4 4 7-8" stroke="#00896d" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <rect x="208" y="207" width="148" height="8" rx="4" fill="#e5ebfa"/><rect x="208" y="207" width="105" height="8" rx="4" fill="url(#cbblue)"/>
        </g>
        <g className="cbBadge">
          <circle cx="368" cy="215" r="40" fill="#262860" opacity=".13"/>
          <circle cx="366" cy="209" r="40" fill="white"/>
          <circle cx="366" cy="209" r="35" fill="url(#cbmint)"/>
          <path d="M350 209l11 11 22-24" stroke="white" fill="none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <path d="M84 186L74 249H101L111 210L123 250H150L134 185Z" fill="url(#cbhair)"/>
        <g fill="url(#cbsnow)"><rect x="60" y="245" width="43" height="21" rx="10"/><rect x="121" y="245" width="43" height="21" rx="10"/></g>
        <rect x="55" y="143" width="62" height="65" rx="19" fill="url(#cbblue)"/>
        <g className="cbHand">
          <path d="M135 164Q161 187 187 144" fill="none" stroke="url(#cbmint)" strokeWidth="29" strokeLinecap="round"/>
          <g fill="url(#cbskin)"><rect x="180" y="112" width="13" height="33" rx="7" transform="rotate(10 185 141)"/><circle cx="186" cy="141" r="15"/></g>
        </g>
        <rect x="73" y="135" width="75" height="74" rx="26" fill="url(#cbmint)"/>
        <path d="M87 169Q93 187 120 184" fill="none" stroke="url(#cbmint)" strokeWidth="29" strokeLinecap="round"/>
        <rect x="97" y="123" width="29" height="31" rx="13" fill="url(#cbskin)"/>
        <g transform="rotate(-9 110 90)">
          <rect x="57" y="54" width="101" height="80" rx="35" fill="url(#cbhair)"/>
          <rect x="73" y="60" width="88" height="81" rx="35" fill="url(#cbskin)"/>
          <circle cx="72" cy="106" r="11" fill="url(#cbskin)"/>
          <path d="M72 105Q54 57 90 52C119 29 160 46 166 78Q132 88 107 69Q79 70 78 104Z" fill="url(#cbhair)"/>
          <g fill="#122341"><ellipse cx="111" cy="103" rx="4" ry="6"/><ellipse cx="145" cy="103" rx="4" ry="6"/></g>
          <path d="M104 91q6-4 12-1m22 0q6-3 11 1m-31 26q9 11 19 0" stroke="#612e28" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M36 45L104 19L177 43V50L105 72L36 51Z" fill="url(#cbhair)"/><path d="M36 45L104 17L177 43L105 65Z" fill="url(#cbblue)"/>
          <path d="M106 41L49 51V85" stroke="#ffbf3c" strokeWidth="4" fill="none"/><rect x="43" y="77" width="12" height="25" rx="6" fill="url(#cbgold)"/>
        </g>
        <g transform="rotate(13 134 173)"><rect x="122" y="148" width="40" height="55" rx="6" fill="url(#cbgold)"/><path d="M130 152V200" stroke="#fff4be" strokeWidth="3"/></g>
        <circle cx="118" cy="183" r="13" fill="url(#cbskin)"/>
        <g className="cbStar" fill="url(#cbgold)"><path d="M413 71Q416 91 433 93Q415 96 413 115Q411 96 394 93Q411 91 413 71"/><path d="M243 5Q245 18 258 20Q245 22 243 35Q241 22 228 20Q241 18 243 5"/></g>
        <circle cx="40" cy="181" r="6" fill="url(#cbblue)"/><circle cx="276" cy="265" r="6" fill="url(#cbmint)"/>
      </svg>
      <button
        type="button"
        onClick={() => setReplayKey((k) => k + 1)}
        className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-600 motion-reduce:hidden"
      >
        <RotateCw size={12} /> Replay animation
      </button>
    </div>
  );
}
