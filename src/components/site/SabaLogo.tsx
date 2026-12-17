interface Props { lightText?: boolean; size?: 'sm' | 'md' }

export default function SabaLogo({ lightText = false, size = 'md' }: Props) {
  const iconSize = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  const titleSize = size === 'sm' ? 'text-xl' : 'text-2xl';
  const dark = lightText ? 'text-white' : 'text-[#271953]';
  return (
    <div className="flex items-center gap-3 select-none">
      <div className={`${iconSize} relative flex items-center justify-center shrink-0`}>
        <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-sm" fill="none" aria-hidden>
          <rect x="6" y="10" width="36" height="36" rx="6" transform="rotate(-8 6 10)" stroke="#0096C7" strokeWidth="4.5" />
          <rect x="18" y="16" width="36" height="36" rx="6" transform="rotate(6 18 16)" stroke="#0096C7" strokeWidth="4.5" fill={lightText ? 'rgba(39,25,83,0.6)' : 'rgba(255,255,255,0.85)'} />
          <path d="M22 25C27 25 30 29 30 33C30 37 27 41 22 41V25Z" fill={lightText ? '#E0F4FC' : '#271953'} />
          <path d="M42 29C37 29 34 33 34 37C34 41 37 45 42 45V29Z" fill={lightText ? '#E0F4FC' : '#271953'} />
          <path d="M16 48L48 16" stroke="#0096C7" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="leading-none">
        <div className={`${titleSize} font-black tracking-tight flex items-center`}>
          <span className={dark}>С</span><span className="text-[#0096C7]">А</span><span className={dark}>Б</span><span className="text-[#0096C7]">А</span>
        </div>
        <div className={`text-[9px] font-bold tracking-[0.14em] uppercase mt-1 ${lightText ? 'text-[#E0F4FC]/80' : 'text-[#271953]/75'}`}>Приватно средно училиште</div>
      </div>
    </div>
  );
}
