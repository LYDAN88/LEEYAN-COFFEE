import type { SVGProps } from "react";

// Consistent 1.75 stroke, 24px grid — no emoji used anywhere as icons.
type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function CoffeeBean(props: IconProps) {
  // Brand mark — a stylized coffee bean
  return (
    <svg {...base} {...props}>
      <ellipse cx="12" cy="12" rx="7" ry="9" transform="rotate(30 12 12)" />
      <path d="M8.5 6.8c2.2 1.4 3 4.2 1.8 6.6-1.2 2.4-.4 5.2 1.8 6.6" transform="rotate(30 12 12)" />
    </svg>
  );
}

export function Sprout(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 20h10" />
      <path d="M12 20v-8" />
      <path d="M12 12c0-3 2-5 6-5-.5 3-2.5 5-6 5Z" />
      <path d="M12 14c0-2.5-2-4-5-4 .5 2.5 2.2 4 5 4Z" />
    </svg>
  );
}

export function Leaf(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M11 20A7 7 0 0 1 4 13c0-4 3-8 9-9 1 6-1 12-7 13Z" />
      <path d="M6.5 18.5C9 15 11 10.5 12.5 5" />
    </svg>
  );
}

export function Ship(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3 14l1.5 5.5a2 2 0 0 0 1.9 1.5h11.2a2 2 0 0 0 1.9-1.5L21 14" />
      <path d="M3 14l9-3 9 3" />
      <path d="M12 11V6" />
      <path d="M8 8V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v3" />
    </svg>
  );
}

export function ShieldCheck(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function Globe(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.5 3.8 5.7 3.8 9S14.5 18.5 12 21c-2.5-2.5-3.8-5.7-3.8-9S9.5 5.5 12 3Z" />
    </svg>
  );
}

export function Beaker(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9 3h6" />
      <path d="M10 3v6l-4.5 8A2 2 0 0 0 7.3 20h9.4a2 2 0 0 0 1.8-3L14 9V3" />
      <path d="M7 15h10" />
    </svg>
  );
}

export function Drop(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3c3 4 6 7 6 10a6 6 0 0 1-12 0c0-3 3-6 6-10Z" />
    </svg>
  );
}

export function Users(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M4 20c0-3 2.2-5 5-5s5 2 5 5" />
      <path d="M16 6.5a2.75 2.75 0 0 1 0 5" />
      <path d="M20 20c0-2.3-1.2-4-3-4.6" />
    </svg>
  );
}

export function MapPin(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21c4-4 7-7.2 7-11a7 7 0 1 0-14 0c0 3.8 3 7 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 5c0 8.3 6.7 15 15 15a1.5 1.5 0 0 0 1.5-1.5v-2.6a1.5 1.5 0 0 0-1.2-1.47l-3-.6a1.5 1.5 0 0 0-1.5.66l-.6.9a11.5 11.5 0 0 1-5-5l.9-.6a1.5 1.5 0 0 0 .66-1.5l-.6-3A1.5 1.5 0 0 0 8.1 3.5H5.5A1.5 1.5 0 0 0 4 5Z" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

export function Clock(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12l5 5 9-11" />
    </svg>
  );
}

export function Quote(props: IconProps) {
  return (
    <svg {...base} {...props} strokeWidth={0} fill="currentColor">
      <path d="M9.5 6C6.5 7 5 9.6 5 13.2V18h5v-5H7.7c0-2 .8-3.3 2.6-4L9.5 6Zm9 0c-3 1-4.5 3.6-4.5 7.2V18h5v-5h-2.3c0-2 .8-3.3 2.6-4L18.5 6Z" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function X(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function Recycle(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17l-2 3H3l2.5-4" />
      <path d="M12 4l2 3-3 1.5" />
      <path d="M17 17l2 3h2l-2.5-4" />
      <path d="M9.5 8.5 12 4l2.5 4.5" />
      <path d="M5 13l-1.5-3L7 8" />
      <path d="M19 13l1.5-3L17 8" />
    </svg>
  );
}
