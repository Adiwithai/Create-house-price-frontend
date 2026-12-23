export default function HouseIllustration() {
  return (
    <svg viewBox="0 0 520 380" role="img" aria-label="Illustration of a modern house"
         className="h-auto w-full">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0e7ff" />
          <stop offset="100%" stopColor="#dbeafe" />
        </linearGradient>
        <linearGradient id="roof" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <rect width="520" height="380" rx="24" fill="url(#sky)" />
      <circle cx="440" cy="64" r="30" fill="#fbbf24" opacity="0.9" />
      <ellipse cx="110" cy="70" rx="52" ry="18" fill="#ffffff" opacity="0.85" />
      <ellipse cx="330" cy="48" rx="40" ry="14" fill="#ffffff" opacity="0.7" />
      <rect x="0" y="318" width="520" height="62" fill="#bbf7d0" />
      <rect x="130" y="180" width="260" height="140" rx="8" fill="#ffffff" />
      <polygon points="105,185 260,95 415,185" fill="url(#roof)" />
      <rect x="235" y="245" width="50" height="75" rx="6" fill="#1e3a8a" />
      <circle cx="276" cy="285" r="4" fill="#fbbf24" />
      <rect x="155" y="215" width="52" height="44" rx="6" fill="#bfdbfe" />
      <rect x="313" y="215" width="52" height="44" rx="6" fill="#bfdbfe" />
      <line x1="181" y1="215" x2="181" y2="259" stroke="#ffffff" strokeWidth="4" />
      <line x1="339" y1="215" x2="339" y2="259" stroke="#ffffff" strokeWidth="4" />
      <rect x="390" y="240" width="80" height="80" rx="8" fill="#eef2ff" />
      <polygon points="382,242 430,205 478,242" fill="#3730a3" />
      <rect x="404" y="262" width="52" height="58" rx="4" fill="#c7d2fe" />
      <line x1="404" y1="278" x2="456" y2="278" stroke="#ffffff" strokeWidth="3" />
      <line x1="404" y1="294" x2="456" y2="294" stroke="#ffffff" strokeWidth="3" />
      <circle cx="78" cy="268" r="34" fill="#22c55e" />
      <rect x="73" y="292" width="10" height="30" fill="#92400e" />
      <circle cx="492" cy="292" r="22" fill="#16a34a" />
    </svg>
  );
}
