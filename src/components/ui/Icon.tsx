const paths: Record<string, React.ReactNode> = {
  shield: (
    <path d="M12 2.5 4 5.5v6c0 5 3.4 8.4 8 10 4.6-1.6 8-5 8-10v-6L12 2.5Z" />
  ),
  sparkle: (
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
  ),
  seat: (
    <path d="M7 4v9a4 4 0 0 0 4 4h4M7 4H5.5A1.5 1.5 0 0 0 4 5.5V9M17 13v6M7 20h10" />
  ),
  drop: <path d="M12 2.5s6.5 7 6.5 11.5a6.5 6.5 0 1 1-13 0C5.5 9.5 12 2.5 12 2.5Z" />,
  layer: (
    <path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5M3 8l9 5 9-5" />
  ),
  window: <path d="M4 4h16v16H4V4ZM4 12h16M12 4v16" />,
  calendar: (
    <path d="M4 5.5h16V20H4V5.5ZM4 9.5h16M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
  ),
};

export default function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name] ?? paths.sparkle}
    </svg>
  );
}
