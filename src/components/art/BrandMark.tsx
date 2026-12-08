type MarkProps = { className?: string; size?: number };

export function BrandMark({ className, size = 44 }: MarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M32 3 57 17.5v29L32 61 7 46.5v-29Z"
        fill="#0e1b29"
        stroke="#536c76"
        strokeWidth="1.2"
      />
      <path
        d="M7 23h7l4-4m39 23h-7l-4 4m1-34v6m-31 33v-6"
        stroke="#67e8f9"
        strokeWidth="1.25"
      />
      <g fill="#f5c451">
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M32 15Q41 22 32 29Q23 22 32 15Z"
            transform={`rotate(${i * 30} 32 32)`}
          />
        ))}
      </g>
      <circle
        cx="32"
        cy="32"
        r="6"
        fill="#0d1921"
        stroke="#f5c451"
        strokeWidth="1.5"
      />
      <circle cx="18" cy="19" r="2" fill="#67e8f9" />
      <circle cx="46" cy="46" r="2" fill="#67e8f9" />
      <circle cx="32" cy="32" r="1.8" fill="#f5c451" />
    </svg>
  );
}
