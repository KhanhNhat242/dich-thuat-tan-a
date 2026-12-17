import type { ReactNode } from 'react'

const paths = {
  phone: <path d="M5 3h3.6l1.7 4.6-2.2 1.6a13 13 0 0 0 6.7 6.7l1.6-2.2L21 15.4V19a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3Z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  pin: (
    <>
      <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  messenger: (
    <>
      <path d="M12 3c5.2 0 9 3.7 9 8.5s-3.8 8.5-9 8.5c-.9 0-1.8-.1-2.6-.4L6 21v-3.1c-1.9-1.5-3-3.8-3-6.4C3 6.7 6.8 3 12 3Z" />
      <path d="m7.5 13.5 3-3.2 2.7 2 3.3-2.8" />
    </>
  ),
  chat: <path d="M4 5h16v11H10l-4.5 3.5V16H4V5ZM8 9.5h8M8 12.5h5" />,
  tourism: (
    <>
      <rect x="5" y="8" width="14" height="12" rx="2" />
      <path d="M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M9.5 12v4M14.5 12v4" />
    </>
  ),
  business: (
    <>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M8.5 8V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2M3 13h18M12 12v2.5" />
    </>
  ),
  family: (
    <>
      <circle cx="8" cy="7" r="3" />
      <circle cx="17" cy="9.5" r="2.3" />
      <path d="M2.5 20v-2a5.5 5.5 0 0 1 11 0v2M15.5 15.2A4.3 4.3 0 0 1 21.5 19v1" />
    </>
  ),
  marriage: (
    <>
      <circle cx="8.5" cy="14.5" r="5.5" />
      <circle cx="15.5" cy="14.5" r="5.5" />
      <path d="m6.5 4 2-1.5 2 1.5-2 2.5-2-2.5Z" />
    </>
  ),
  translation: <path d="M3 6h10M8 4v2M11 6c-.8 4-3.3 7-7 8.5M5.5 9c1.2 2.4 3 4.2 5.5 5.3M12.5 20l4-10 4 10M14 16.5h5" />,
  copy: (
    <>
      <rect x="8" y="8" width="12" height="13" rx="1.5" />
      <path d="M16 8V4.5A1.5 1.5 0 0 0 14.5 3h-9A1.5 1.5 0 0 0 4 4.5v10A1.5 1.5 0 0 0 5.5 16H8M11.5 12.5h5M11.5 16h5" />
    </>
  ),
  legalisation: <path d="M9 12c1.5-1.5 1-3 .5-4.5a3 3 0 1 1 5 0C14 9 13.5 10.5 15 12h3a2 2 0 0 1 2 2v3H4v-3a2 2 0 0 1 2-2h3ZM5 21h14" />,
  finance: <path d="M4 20V4M4 20h17M8 16v-4M12.5 16V8M17 16v-6" />,
  urgent: (
    <>
      <circle cx="12" cy="13" r="8" />
      <path d="M12 8.5V13l3 2M9.5 2.5h5" />
    </>
  ),
  alert: <path d="M12 3.5 2.5 20h19L12 3.5ZM12 10v4.5M12 17.2v.1" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4M9 15.2l2.2 2.2 4-4" />
    </>
  ),
  result: (
    <>
      <path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8l-5-5Z" />
      <path d="M14 3v5h5M8.5 14.5l2.5 2.5 4.5-4.5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  link: <path d="M8 16 17 7M9.5 7H17v7.5" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths

export function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {paths[name]}
    </svg>
  )
}
