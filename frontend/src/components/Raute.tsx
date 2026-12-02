type RauteProps = {
  filled?: boolean;
  // Eigene Farbe statt Lampen-Amber, nur für die gefüllte Raute
  color?: string;
};

// Die Raute von der Bartheke
const Raute = ({ filled = true, color }: RauteProps) => (
  <svg viewBox="0 0 12 18" className="h-[18px] w-3 flex-shrink-0" aria-hidden="true">
    <polygon
      points="6,1 11,9 6,17 1,9"
      className={filled ? "fill-haus-lampe stroke-haus-lampe" : "fill-none stroke-haus-stumm"}
      style={filled && color ? { fill: color, stroke: color } : undefined}
      strokeWidth="1.25"
    />
  </svg>
);

export default Raute;
