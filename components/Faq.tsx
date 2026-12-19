export type FaqItem = { q: string; a: React.ReactNode };

// Native <details> keeps it working without JavaScript and for screen readers;
// the open/close height animation is pure CSS (see .faq in globals.css).
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="mx-auto mt-10 flex max-w-[820px] flex-col gap-3">
      {items.map((item) => (
        <details
          key={item.q}
          data-reveal
          name="faq"
          className="faq group rounded-[18px] border border-line bg-panel transition-colors duration-300 open:border-brand/50 hover:border-brand/40"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-[17px] font-semibold text-white md:px-7 md:py-5 md:text-lg [&::-webkit-details-marker]:hidden">
            {item.q}
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-brand-soft transition-transform duration-300 group-open:rotate-45"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <div className="px-5 pb-5 text-[16px] leading-[1.75] text-muted md:px-7 md:pb-6 md:text-[17px]">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
