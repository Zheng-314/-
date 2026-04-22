export default function LanternFloat({ count = 3 }: { count?: number }) {
  const delays = ['0s', '1.5s', '3s'];
  const positions = ['left-[8%]', 'left-[50%]', 'right-[10%]'];
  const sizes = ['w-8 h-12', 'w-6 h-9', 'w-7 h-10'];

  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className={`absolute bottom-20 ${positions[i]} ${sizes[i]} animate-lantern opacity-70`}
          style={{ animationDelay: delays[i] }}
        >
          <svg viewBox="0 0 40 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* string */}
            <line x1="20" y1="0" x2="20" y2="8" stroke="#f5c842" strokeWidth="1.5" />
            {/* top cap */}
            <rect x="12" y="8" width="16" height="4" rx="2" fill="#f5c842" />
            {/* body */}
            <ellipse cx="20" cy="32" rx="14" ry="20" fill="#f97316" fillOpacity="0.85" />
            <ellipse cx="20" cy="32" rx="10" ry="16" fill="#fbbf24" fillOpacity="0.4" />
            {/* bottom cap */}
            <rect x="12" y="48" width="16" height="4" rx="2" fill="#f5c842" />
            {/* tassel */}
            <line x1="18" y1="52" x2="16" y2="60" stroke="#f5c842" strokeWidth="1" />
            <line x1="20" y1="52" x2="20" y2="60" stroke="#f5c842" strokeWidth="1" />
            <line x1="22" y1="52" x2="24" y2="60" stroke="#f5c842" strokeWidth="1" />
          </svg>
        </div>
      ))}
    </>
  );
}
