export default function TargetIcon({ className = 'w-11 h-11 md:w-12 md:h-12' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Concentric white target rings */}
      <circle
        cx="27"
        cy="37"
        r="21"
        stroke="#FFFFFF"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeDasharray="112 24"
        transform="rotate(20 27 37)"
      />
      <circle
        cx="27"
        cy="37"
        r="13.5"
        stroke="#FFFFFF"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeDasharray="72 16"
        transform="rotate(22 27 37)"
      />
      <circle cx="27" cy="37" r="6" stroke="#FFFFFF" strokeWidth="3.2" />
      <circle cx="27" cy="37" r="2.2" fill="#FFFFFF" />

      {/* Crisp dark halo under arrow shaft so green arrow pops sharply over rings */}
      <path
        d="M52 12L28.5 35.5"
        stroke="#050505"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Neon green arrow shaft */}
      <path
        d="M51 13L29 35"
        stroke="#20F000"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Neon green arrowhead piercing center */}
      <path
        d="M27 37L34.5 35.2L28.8 29.5L27 37Z"
        fill="#20F000"
      />

      {/* Stylized arrow fletching feathers (upper right) */}
      <path
        d="M44 10.5L47.5 16.5L53.5 19.5"
        stroke="#20F000"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M49.5 6.5L52.2 11.8L57.5 14.5"
        stroke="#20F000"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
