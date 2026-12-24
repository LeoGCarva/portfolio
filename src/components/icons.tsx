import type { ReactNode } from "react";

/** Line icons copied from the design. All are decorative (aria-hidden). */
function Icon({
  width,
  height,
  strokeWidth = 1.4,
  children,
}: {
  width: number;
  height: number;
  strokeWidth?: number;
  children: ReactNode;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {children}
    </svg>
  );
}

export function MenuIcon() {
  return (
    <Icon width={16} height={10}>
      <path d="M1 2h14M1 8h14" />
    </Icon>
  );
}

export function CloseIcon() {
  return (
    <Icon width={12} height={12}>
      <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" />
    </Icon>
  );
}

export function ArrowDownIcon() {
  return (
    <Icon width={16} height={26} strokeWidth={1.3}>
      <path d="M8 1.5v22M2 17.5l6 6 6-6" />
    </Icon>
  );
}

/** Projects carousel: previous and next. */
export function ArrowLeftIcon() {
  return (
    <Icon width={20} height={20} strokeWidth={1.5}>
      <path d="M16 10H4M9 5l-5 5 5 5" />
    </Icon>
  );
}

export function ArrowRightIcon() {
  return (
    <Icon width={20} height={20} strokeWidth={1.5}>
      <path d="M4 10h12M11 5l5 5-5 5" />
    </Icon>
  );
}

/** After links that open another site ("View live ↗"). */
export function ArrowUpRightIcon() {
  return (
    <Icon width={11} height={11}>
      <path d="M2 9l7-7M3.4 2H9v5.6" />
    </Icon>
  );
}

/** After "Download resume". */
export function DownloadIcon() {
  return (
    <Icon width={13} height={14}>
      <path d="M6.5 1.5v7.6M3.2 6l3.3 3.3L9.8 6M1.5 12.5h10" />
    </Icon>
  );
}

export function PauseIcon() {
  return (
    <Icon width={16} height={16}>
      <path d="M5.4 3v10M10.6 3v10" />
    </Icon>
  );
}

export function PlayIcon() {
  return (
    <Icon width={16} height={16}>
      <path d="M4.6 2.8v10.4L13 8z" />
    </Icon>
  );
}
