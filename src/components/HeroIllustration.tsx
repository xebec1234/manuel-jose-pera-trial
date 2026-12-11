export default function HeroIllustration() {
  return (
    <svg
      viewBox="-30 0 590 450"
      role="img"
      aria-label="Cutaway illustration of a home, septic tank with risers and lids, and a drain field"
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <defs>
        <clipPath id="tankClip">
          <rect x="200" y="196" width="150" height="100" rx="18" />
        </clipPath>
      </defs>
      <path
        d="M20 70C60 10 250 0 420 20C530 34 560 170 535 290C515 400 330 445 170 435C40 425 -25 300 -15 190C-10 130 0 95 20 70Z"
        fill="#F4F4F2"
      />
      <g transform="rotate(-1.5 260 230)">
        <rect x="8" y="40" width="504" height="380" rx="28" fill="#fff" />
        <path d="M8 170H512V392a28 28 0 0 1-28 28H36a28 28 0 0 1-28-28Z" fill="#ECECE8" />
        <rect x="8" y="40" width="504" height="380" rx="28" fill="none" stroke="#111" strokeWidth="3" />
        {/* sun */}
        <circle cx="440" cy="100" r="20" fill="#fff" stroke="#111" strokeWidth="3" />
        <path
          d="M469 100h9M460.5 120.5l6.4 6.4M440 129v9M419.5 120.5l-6.4 6.4M411 100h-9M419.5 79.5l-6.4-6.4M440 71v-9M460.5 79.5l6.4-6.4"
          stroke="#111"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* ground */}
        <path d="M8 170H512" stroke="#111" strokeWidth="3" />
        <path
          d="M150 170l-4-10M150 170v-12M150 170l4-10M172 170l-4-8M172 170v-10M172 170l4-8M470 170l-4-10M470 170v-12M470 170l4-10M492 170l-4-8M492 170v-10M492 170l4-8"
          stroke="#111"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        {/* soil specks */}
        <g fill="#D0D0CA">
          <circle cx="30" cy="300" r="3" />
          <circle cx="52" cy="372" r="3" />
          <circle cx="118" cy="318" r="3" />
          <circle cx="148" cy="392" r="3" />
          <circle cx="176" cy="350" r="3" />
          <circle cx="120" cy="205" r="3" />
          <circle cx="150" cy="232" r="3" />
          <circle cx="30" cy="215" r="3" />
          <circle cx="250" cy="378" r="3" />
          <circle cx="300" cy="398" r="3" />
          <circle cx="336" cy="362" r="3" />
          <circle cx="372" cy="402" r="3" />
        </g>
        {/* gravel bed */}
        <rect x="380" y="288" width="126" height="92" rx="14" fill="#DADAD4" />
        <g fill="#9A9A94">
          <circle cx="392" cy="296" r="2.5" />
          <circle cx="420" cy="318" r="2.5" />
          <circle cx="452" cy="296" r="2.5" />
          <circle cx="486" cy="318" r="2.5" />
          <circle cx="436" cy="350" r="2.5" />
          <circle cx="472" cy="348" r="2.5" />
          <circle cx="410" cy="376" r="2.5" />
          <circle cx="496" cy="372" r="2.5" />
          <circle cx="388" cy="340" r="2.5" />
        </g>
        {/* pipes: home to tank, tank to drain field */}
        <path d="M72 170V246H204" fill="none" stroke="#111" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M72 170V246H204" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M343 246H395V365" fill="none" stroke="#111" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M343 246H395V365" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M395 305H498M395 335H498M395 365H498" fill="none" stroke="#111" strokeWidth="14" strokeLinecap="round" />
        <path d="M395 305H498M395 335H498M395 365H498" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        {/* house */}
        <rect x="108" y="76" width="14" height="26" fill="#111" />
        <rect x="36" y="112" width="96" height="58" fill="#fff" stroke="#111" strokeWidth="3" />
        <path d="M24 116L84 64L144 116Z" fill="#111" stroke="#111" strokeWidth="3" strokeLinejoin="round" />
        <rect x="60" y="134" width="24" height="36" fill="#fff" stroke="#111" strokeWidth="3" />
        <rect x="98" y="128" width="20" height="18" rx="2" fill="#fff" stroke="#111" strokeWidth="3" />
        {/* tank */}
        <rect x="200" y="196" width="150" height="100" rx="18" fill="#fff" />
        <g clipPath="url(#tankClip)">
          <path d="M200 238q18.75-10 37.5 0t37.5 0t37.5 0t37.5 0V296H200Z" fill="#C4C4BF" />
        </g>
        <path d="M275 196V266" stroke="#111" strokeWidth="3" />
        <g fill="none" stroke="#111" strokeWidth="2.5">
          <circle cx="230" cy="272" r="4" />
          <circle cx="302" cy="282" r="3" />
          <circle cx="322" cy="262" r="5" />
        </g>
        <rect x="200" y="196" width="150" height="100" rx="18" fill="none" stroke="#111" strokeWidth="3" />
        {/* risers and lids */}
        <rect x="222" y="156" width="20" height="42" fill="#fff" stroke="#111" strokeWidth="3" />
        <rect x="216" y="146" width="32" height="12" rx="4" fill="#111" />
        <rect x="308" y="156" width="20" height="42" fill="#fff" stroke="#111" strokeWidth="3" />
        <rect x="302" y="146" width="32" height="12" rx="4" fill="#111" />
      </g>
    </svg>
  );
}
