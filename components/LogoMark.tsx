export function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" focusable="false" aria-hidden="true">
      <defs>
        <linearGradient id="flexui-mark" x1="3" y1="1" x2="29" y2="31" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366f1" />
          <stop offset="0.52" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#flexui-mark)" />
      <path
        d="M10.4 8.4h12.2a1.75 1.75 0 0 1 0 3.5h-8.8v2.7h7a1.75 1.75 0 0 1 0 3.5h-7v5.5a1.75 1.75 0 0 1-3.5 0V10.15c0-.97.79-1.75 1.75-1.75Z"
        fill="#ffffff"
      />
      <circle cx="24" cy="24" r="2.3" fill="#67e8f9" />
    </svg>
  );
}
