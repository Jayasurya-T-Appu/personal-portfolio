import { ReactNode } from "react";

// Bold client name followed by a small "open in new tab" icon linking to the live site.
export function ClientLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${children} (opens in a new tab)`}
      className="group/link inline-flex items-baseline gap-1 text-black font-bold hover:underline underline-offset-4 decoration-black/30"
    >
      {children}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        aria-hidden
        className="h-3.5 w-3.5 shrink-0 self-center text-black/75 transition-all group-hover/link:text-black group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
      </svg>
    </a>
  );
}
