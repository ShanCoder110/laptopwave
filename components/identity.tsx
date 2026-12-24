import type { ComponentProps } from "react";
import { shopChat } from "../lib/catalog";

export function WaveMark() {
  return (
    <svg className="wave-mark" viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="7" fill="currentColor" />
      <path d="m7 19 5-6 5 9 5-9 4 6h3" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Wordmark() {
  return <a className="wordmark" href="#top"><WaveMark /><span>LaptopWave</span></a>;
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.3-4.2a8.5 8.5 0 1 1 15.7-4.5Z" />
      <path d="M9.1 8.1c-.3 0-.9.4-1 1.3-.2 1.8 2.8 5.5 5.7 6.2.9.2 1.8-.6 1.9-1.2.1-.3-1.8-1.5-2.1-1.4-.3 0-.6.7-.9.7-.8-.1-2.6-1.8-2.7-2.6 0-.3.6-.7.5-1-.1-.3-1-2.1-1.4-2Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ChatLink({ href = shopChat, ...props }: ComponentProps<"a">) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
}
