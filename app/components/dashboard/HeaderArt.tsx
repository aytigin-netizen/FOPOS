/*
 * Açılış başlığı illüstrasyonu: Atina stoası, açık kitap ve yükselen düşünce noktaları.
 * Yalnız süs amaçlıdır (erişilebilirlik ağacında yok); renkler theme-remaining-modules.css'ten gelir.
 * Gün saatine göre gök cismi değişir: sabah/gün güneş, akşam ay ve yıldızlar.
 */
export type Daypart = "morning" | "day" | "evening";

const columns = [82, 152, 222, 292, 362];
const rays = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * Math.PI) / 6;
  return { x1: 470 + Math.cos(angle) * 70, y1: 104 + Math.sin(angle) * 70, x2: 470 + Math.cos(angle) * 88, y2: 104 + Math.sin(angle) * 88 };
});
const stars: [number, number, number][] = [[400, 52, 3], [530, 150, 2.5], [352, 112, 2], [512, 40, 3.5], [430, 168, 2]];

export function HeaderArt({ daypart }: { daypart: Daypart }) {
  return (
    <div className="today-header-art" aria-hidden="true" data-daypart={daypart}>
      <svg viewBox="0 0 560 380" focusable="false" preserveAspectRatio="xMaxYMax meet">
        <circle className="art-halo" cx="470" cy="104" r="104" />
        {daypart === "evening" ? (
          <>
            <path className="art-moon" d="M477.7 53.3 A52 52 0 1 0 514.9 121.6 A40 40 0 0 1 477.7 53.3 Z" />
            {stars.map(([x, y, r]) => <circle key={`${x}-${y}`} className="art-star" cx={x} cy={y} r={r} />)}
          </>
        ) : (
          <>
            <circle className="art-orb" cx="470" cy="104" r="52" />
            {daypart === "morning" && rays.map((ray, index) => <line key={index} className="art-ray" x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />)}
          </>
        )}

        {/* Stoa: alınlık, arşitrav, sütunlar, basamaklar */}
        <polygon className="art-col art-line" points="52,150 222,86 392,150" />
        <rect className="art-cap art-line" x="48" y="150" width="348" height="20" rx="2" />
        {columns.map(center => (
          <g key={center}>
            <rect className="art-cap art-line" x={center - 18} y="170" width="36" height="9" rx="2" />
            <rect className="art-col art-line" x={center - 12} y="179" width="24" height="147" />
            <line className="art-flute" x1={center - 4} y1="184" x2={center - 4} y2="322" />
            <line className="art-flute" x1={center + 4} y1="184" x2={center + 4} y2="322" />
            <rect className="art-cap art-line" x={center - 18} y="326" width="36" height="8" rx="2" />
          </g>
        ))}
        <rect className="art-col art-line" x="38" y="334" width="368" height="16" rx="2" />
        <rect className="art-cap art-line" x="26" y="350" width="392" height="14" rx="2" />

        {/* Açık kitap */}
        <path className="art-book" d="M432 262 Q452 254 470 262 L470 304 Q452 296 432 304 Z" />
        <path className="art-book art-book-right" d="M470 262 Q488 254 508 262 L508 304 Q488 296 470 304 Z" />
        <line className="art-spine" x1="470" y1="262" x2="470" y2="304" />

        {/* Yükselen düşünce noktaları */}
        <circle className="art-dot art-dot-1" cx="476" cy="236" r="5" />
        <circle className="art-dot art-dot-2" cx="490" cy="208" r="7" />
        <circle className="art-dot art-dot-3" cx="502" cy="172" r="10" />
      </svg>
    </div>
  );
}
