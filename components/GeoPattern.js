// The site's signature motif: an eight-pointed star lattice referencing the
// jaali screens and dome tilework found at the Dargah of Khaja Bandanawaz
// Gesudaraz in Kalaburagi. Rendered as thin interlocking outlines so it can
// sit behind text at low opacity without ever fighting for attention.
export default function GeoPattern({
  id = "kbnu-star-lattice",
  color = "#C9962C",
  opacity = 0.16,
  className = "",
}) {
  return (
    <svg
      className={className}
      width="100%"
      height="100%"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id={id}
          x="0"
          y="0"
          width="84"
          height="84"
          patternUnits="userSpaceOnUse"
        >
          <g
            transform="translate(42,42)"
            fill="none"
            stroke={color}
            strokeWidth="1"
            strokeOpacity={opacity}
          >
            {/* two overlapping squares = eight-pointed star outline */}
            <rect x="-24" y="-24" width="48" height="48" />
            <rect
              x="-24"
              y="-24"
              width="48"
              height="48"
              transform="rotate(45)"
            />
            {/* connecting octagon ring linking neighbouring stars */}
            <circle r="34" strokeDasharray="1 7.4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
