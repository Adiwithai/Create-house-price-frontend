// Dynamic architectural preview — reacts to the form inputs.
// Windows light up with rooms, garage bays appear with capacity,
// roof/wall tones deepen with quality, house widens with living area.
export default function HousePreview({ values }) {
  const quality = Number(values.OverallQual) || 5;
  const rooms = Math.min(10, Number(values.TotRmsAbvGrd) || 5);
  const garage = Number(values.GarageCars) || 0;
  const area = Number(values.GrLivArea) || 1500;
  const width = 150 + Math.min(110, (area / 5000) * 110);
  const wall = quality >= 8 ? '#173e2b' : quality >= 6 ? '#2e6b4f' : quality >= 4 ? '#7d9b8a' : '#b6c2b2';
  const roof = quality >= 7 ? '#0a2015' : '#4a5d50';
  const x0 = 210 - width / 2;

  return (
    <svg viewBox="0 0 420 240" role="img" aria-label="Live preview of the configured house"
         className="h-auto w-full">
      <circle cx="352" cy="42" r="20" fill="#e3c98a" opacity="0.9" />
      <rect x="0" y="205" width="420" height="35" fill="#e9e0cb" />
      <line x1="0" y1="205" x2="420" y2="205" stroke="#c19a3f" strokeWidth="1.5" />
      {/* trees */}
      {[36, 384].map((cx) => (
        <g key={cx}>
          <rect x={cx - 2} y="178" width="4" height="27" fill="#6b5136" />
          <circle cx={cx} cy="162" r="20" fill="#2e6b4f" opacity="0.85" />
          <circle cx={cx + 12} cy="174" r="13" fill="#1f5138" opacity="0.8" />
        </g>
      ))}
      {/* main body */}
      <rect x={x0} y="110" width={width} height="95" rx="4" fill={wall}
            style={{ transition: 'all .5s ease' }} />
      <polygon points={`${x0 - 16},112 ${210},58 ${x0 + width + 16},112`} fill={roof}
               style={{ transition: 'all .5s ease' }} />
      <rect x="200" y="74" width="20" height="26" fill={roof} opacity="0.85" />
      {/* door */}
      <rect x="198" y="158" width="24" height="47" rx="3" fill="#d4af5f" />
      <circle cx="216" cy="182" r="2.4" fill="#0a2015" />
      {/* windows = rooms */}
      {Array.from({ length: rooms }, (_, i) => {
        const cols = 5;
        const col = i % cols;
        const row = Math.floor(i / cols);
        const wx = x0 + 16 + col * ((width - 32) / (cols - 1)) - 9;
        const wy = 126 + row * 34;
        if (Math.abs(wx + 9 - 210) < 22 && row === 1) return null;
        return (
          <rect key={i} x={wx} y={wy} width="18" height="22" rx="2"
                fill="#f6d98a" stroke="#0a2015" strokeOpacity="0.25"
                style={{ transition: 'all .4s ease' }} />
        );
      })}
      {/* garage bays */}
      {garage > 0 && (
        <g style={{ transition: 'all .5s ease' }}>
          <rect x={x0 + width + 6} y="146" width={garage * 30 + 12} height="59" rx="4" fill="#e9e0cb"
                stroke="#c9b98f" />
          <polygon points={`${x0 + width},148 ${x0 + width + (garage * 30 + 12) / 2 + 6},128 ${x0 + width + garage * 30 + 18},148`}
                   fill={roof} />
          {Array.from({ length: garage }, (_, i) => (
            <rect key={i} x={x0 + width + 13 + i * 30} y="158" width="24" height="47" rx="2"
                  fill="#102e20" opacity="0.88" />
          ))}
        </g>
      )}
      {/* path */}
      <polygon points="202,205 218,205 228,240 192,240" fill="#ded2b4" />
    </svg>
  );
}
