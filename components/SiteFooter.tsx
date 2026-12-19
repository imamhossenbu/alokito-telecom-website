import Link from "next/link";
import { getSiteConfig, toBanglaDigits } from "@/lib/app-config";

const pill =
  "rounded-xl border border-line bg-panel px-2 py-3 text-center font-semibold text-brand-soft transition-colors hover:border-brand/60 md:border-0 md:bg-transparent md:p-0";

export default async function SiteFooter() {
  const { support } = await getSiteConfig();
  const phoneBn = toBanglaDigits(support.phone);

  return (
    <footer id="help" className="mx-auto max-w-[1160px] scroll-mt-24 px-5 pt-16 pb-12 md:px-8 md:pt-20">
      {/* No reveal here: at the very bottom the footer never crosses the reveal line. */}
      <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
        <div className="grid w-full grid-cols-3 gap-3 md:order-2 md:flex md:w-auto md:gap-6">
          <a href={`tel:${support.phone}`} className={pill}>
            <span className="md:hidden">কল করুন</span>
            <span className="hidden md:inline">হেল্পলাইন {phoneBn}</span>
          </a>
          <a href={`https://wa.me/${support.whatsapp}`} target="_blank" rel="noopener noreferrer" className={pill}>
            WhatsApp
          </a>
          <a href={`https://t.me/${support.telegram}`} target="_blank" rel="noopener noreferrer" className={pill}>
            Telegram
          </a>
        </div>
        <p className="text-sm text-muted md:hidden">হেল্পলাইন {phoneBn}</p>
        <div className="flex flex-col items-center gap-2 text-sm text-slate-500 md:order-1 md:flex-row md:gap-5 md:text-[15px]">
          <p>© ২০২৬ আলোকিত টেলিকম</p>
          <nav aria-label="নীতিমালা" className="flex gap-5">
            <Link href="/privacy" className="transition-colors hover:text-brand-soft">
              গোপনীয়তা নীতি
            </Link>
            <Link href="/terms" className="transition-colors hover:text-brand-soft">
              শর্তাবলি
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
