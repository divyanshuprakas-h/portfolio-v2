export function KubernetesMark({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <polygon points="12 2 20.5 6.8 22 16.2 15.5 22 8.5 22 2 16.2 3.5 6.8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 5v4M12 15v4M6 9l3.5 2M14.5 13l3.5 2M18 9l-3.5 2M9.5 13L6 15" strokeLinecap="round" />
    </svg>
  );
}

export function OpenSuseMark({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M7.5 13.5c1-3.5 4-5.5 7-4.5 2.2.7 3 2.5 2 4.3-1 1.7-3.4 2.2-4.8 1.2-1-.7-1-2 0-2.7" strokeLinecap="round" />
      <circle cx="15.5" cy="10.5" r="1" fill="currentColor" />
    </svg>
  );
}
