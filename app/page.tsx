import Image from "next/image";
import Header from "@/components/Header";
import PageMotion from "@/components/PageMotion";
import Faq, { type FaqItem } from "@/components/Faq";
import SiteFooter from "@/components/SiteFooter";
import ScreensCarousel, { type Screen } from "@/components/ScreensCarousel";
import { getSiteConfig, toBanglaDigits } from "@/lib/app-config";

const OPERATORS = [
  { src: "/operators/gp.png", alt: "Grameenphone" },
  { src: "/operators/robi.png", alt: "Robi" },
  { src: "/operators/banglalink.png", alt: "Banglalink" },
  { src: "/operators/airtel.png", alt: "Airtel" },
  { src: "/operators/teletalk.png", alt: "Teletalk" },
];

const PAYMENTS = [
  { src: "/payments/bkash.png", alt: "bKash" },
  { src: "/payments/nagad.png", alt: "Nagad" },
  { src: "/payments/rocket.png", alt: "Rocket" },
  { src: "/payments/upay.png", alt: "Upay" },
];

const FEATURES = [
  {
    title: "সেরা ড্রাইভ অফার",
    body: "৫টা অপারেটরের ইন্টারনেট ও মিনিট প্যাক এক তালিকায়, নম্বর দিলেই অপারেটর চিনে নেয়।",
  },
  {
    title: "অটো ব্যালেন্স যোগ",
    body: "টাকা পাঠিয়ে TrxID দিন — মানুষের অপেক্ষা ছাড়াই ওয়ালেটে ব্যালেন্স চলে আসে।",
  },
  { title: "পিন আর OTP সুরক্ষা", body: "প্রতিটি কেনায় পিন লাগে। রেজিস্ট্রেশন আর পিন ভুলে গেলে ইমেইলে OTP যায়।" },
  { title: "লাইভ অর্ডার স্ট্যাটাস", body: "অর্ডার কোথায় আছে সাথে সাথে দেখুন, ফেল হলে টাকা অটো ফেরত।" },
  { title: "পুরো স্টেটমেন্ট", body: "সব লেনদেন আর কেনা প্যাকের হিসাব এক জায়গায়।" },
  { title: "কম খরচে রিচার্জ", body: "১০০ টাকা রিচার্জে ওয়ালেট থেকে কাটবে মাত্র ৯৮ টাকা।" },
];

const SCREENS: Screen[] = [
  { src: "/screens/home.jpg", label: "হোম", alt: "অ্যাপের হোম স্ক্রিন: ব্যালেন্স কার্ড, অপারেটর বাছাই আর দ্রুত কাজের বাটন" },
  { src: "/screens/drive-offers.jpg", label: "ড্রাইভ অফার", alt: "ড্রাইভ অফারের তালিকা, দাম আর মেয়াদসহ" },
  { src: "/screens/add-money.jpg", label: "অ্যাড মানি", alt: "ব্যালেন্স অ্যাড স্ক্রিন: বিকাশ, নগদ, রকেট, উপায় বাছাই আর TrxID দেওয়ার ঘর" },
  { src: "/screens/profile.jpg", label: "প্রোফাইল", alt: "প্রোফাইল ও সেটিংস স্ক্রিন" },
];

function DownloadIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function Phone({ src, alt, className, preload }: { src: string; alt: string; className: string; preload?: boolean }) {
  return (
    <div className={`rounded-[42px] border bg-phone p-3 ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={540}
        height={1200}
        preload={preload}
        sizes="(min-width: 768px) 290px, 240px"
        className="h-full w-full rounded-[32px] object-cover object-top"
      />
    </div>
  );
}

const FAQ: FaqItem[] = [
  {
    q: "অ্যাপটা কি ফ্রি?",
    a: "হ্যাঁ। অ্যাপ ডাউনলোড আর অ্যাকাউন্ট খোলা একদম ফ্রি। শুধু যে অফার বা রিচার্জ কিনবেন, তার দাম ওয়ালেট থেকে কাটা হয়।",
  },
  {
    q: "ওয়ালেটে টাকা যোগ করব কীভাবে?",
    a: "অ্যাপের “অ্যাড মানি”-তে বিকাশ, নগদ, রকেট বা উপায় বেছে নিন। দেখানো নম্বরে Send Money করুন, তারপর টাকার পরিমাণ আর মেসেজে পাওয়া TrxID দিন। সর্বনিম্ন ২০ টাকা।",
  },
  {
    q: "টাকা পাঠানোর কতক্ষণ পর ব্যালেন্সে আসে?",
    a: "আপনার দেওয়া TrxID আর টাকার পরিমাণ পেমেন্টের মেসেজের সাথে মিলে গেলেই ব্যালেন্স নিজে থেকে যোগ হয়ে যায়। মেসেজ পৌঁছাতে দেরি হলে কিছুক্ষণ “যাচাই চলছে” দেখাবে। টাকার পরিমাণ ঠিক যত পাঠিয়েছেন ততই লিখবেন।",
  },
  {
    q: "ভুল TrxID দিলে কী হবে?",
    a: "ভুল TrxID কোনো পেমেন্টের সাথে মিলবে না, তাই রিকোয়েস্টটা “যাচাই চলছে” অবস্থায় থেকে যাবে। এমন হলে সাপোর্টে যোগাযোগ করুন। একটা TrxID একবারের বেশি ব্যবহার করা যায় না।",
  },
  {
    q: "অফার কেনার পর কখন চালু হয়?",
    a: "অর্ডার করলেই সেটা আমাদের টিমের কাছে চলে যায়, তারা অফার চালু করে অর্ডার Complete করে দেয়। অর্ডার কোন অবস্থায় আছে, অ্যাপের “অর্ডার” পাতায় সাথে সাথে দেখতে পাবেন। রাতে আর নামাজের সময় সেবা কিছুক্ষণ বন্ধ থাকতে পারে, তখন অ্যাপে নোটিশ দেখাবে।",
  },
  {
    q: "অর্ডার ফেল হলে টাকা কি ফেরত পাব?",
    a: "হ্যাঁ। অর্ডার ফেল বা বাতিল হলে পুরো টাকা নিজে থেকেই ওয়ালেটে ফেরত আসে, আর অ্যাপে নোটিফিকেশন পাবেন।",
  },
  {
    q: "রিচার্জে ওয়ালেট থেকে কত টাকা কাটে?",
    a: "এখন প্রতি ১০০ টাকা রিচার্জে ২ টাকা কম কাটে, মানে ১০০ টাকা রিচার্জে ৯৮ টাকা। রিচার্জ নিশ্চিত করার আগে অ্যাপেই ঠিক কত কাটবে দেখিয়ে দেয়।",
  },
  {
    q: "ওয়ালেটের টাকা কি তুলে নেওয়া যায়?",
    a: "না। ওয়ালেটের ব্যালেন্স শুধু অ্যাপের ভেতরে অফার আর রিচার্জ কেনার জন্য। তাই যতটুকু দরকার ততটুকুই যোগ করুন।",
  },
  {
    q: "পিন ভুলে গেলে কী করব?",
    a: "লগইন পাতায় “পিন ভুলে গেছেন?” চাপুন। আপনার ইমেইলে একটা OTP যাবে, সেটা দিয়ে নতুন পিন সেট করুন।",
  },
  {
    q: "iPhone বা কম্পিউটারে চালানো যায়?",
    a: "হ্যাঁ। ওয়েব অ্যাপ খুলে একই অ্যাকাউন্টে লগইন করুন, সব কাজ ব্রাউজার থেকেই করা যায়।",
  },
];

export default async function Home() {
  const { customer, webAppUrl } = await getSiteConfig();
  const version = toBanglaDigits(customer.version);
  const size = toBanglaDigits(customer.sizeMb);

  return (
    <>
      <PageMotion />
      <Header />

      <main id="top" className="overflow-x-clip">
        {/* Hero */}
        <section data-hero-stage className="relative px-5 pt-[120px] text-center md:pt-[150px]">
          <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto flex max-w-[1160px] flex-col items-center gap-6">
            <span data-hero className="rounded-full border border-green-800 bg-[#0b1f17] px-4 py-1.5 text-sm font-semibold text-brand-pale md:text-[15px]">
              অফিসিয়াল গ্রাহক অ্যাপ · ভার্সন {version}
            </span>
            <h1 data-hero className="max-w-[900px] text-[38px] leading-[1.22] font-bold text-white md:text-[64px] md:leading-[1.18]">
              সব সিমের ড্রাইভ অফার,
              <br />
              <span className="text-brand-soft">এক ট্যাপে।</span>
            </h1>
            <p data-hero className="max-w-[640px] text-[17px] leading-[1.7] text-muted md:text-xl">
              বিকাশ-নগদে টাকা পাঠান, কয়েক সেকেন্ডে ব্যালেন্স যোগ। তারপর পছন্দের প্যাক কিনুন — পিন দিয়ে সুরক্ষিত।
            </p>
            <div data-hero className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <a
                href={customer.downloadUrl}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand px-7 py-4 text-lg font-bold text-brand-deep shadow-[0_10px_40px_rgba(34,197,94,0.35)] transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98]"
              >
                <DownloadIcon />
                APK ডাউনলোড · {size} MB
              </a>
              <a
                href={webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-7 py-4 text-lg font-semibold text-white transition-colors duration-300 hover:border-brand-soft hover:text-brand-soft"
              >
                ওয়েব অ্যাপ (iPhone / PC)
              </a>
            </div>

            {/* Three phones: drift wrappers move on scroll, inner phones animate in */}
            <div className="relative mt-10 flex w-full items-end justify-center gap-7 md:mt-14">
              <div data-phone-drift="left" className="hidden md:block">
                <div data-phone="left" className="mb-8">
                  <Phone src="/screens/add-money.jpg" alt="অ্যাড মানি স্ক্রিন" className="h-[470px] w-[230px] -rotate-6 border-line-strong p-2.5" />
                </div>
              </div>
              <div data-phone-drift="main" className="relative z-10">
                <div data-phone="main">
                  <Phone
                    src="/screens/home.jpg"
                    alt="আলোকিত টেলিকম অ্যাপের হোম স্ক্রিন"
                    preload
                    className="h-[500px] w-[244px] border-brand shadow-[0_30px_80px_rgba(34,197,94,0.22)] md:h-[600px] md:w-[290px]"
                  />
                </div>
              </div>
              <div data-phone-drift="right" className="hidden md:block">
                <div data-phone="right" className="mb-8">
                  <Phone src="/screens/drive-offers.jpg" alt="ড্রাইভ অফার স্ক্রিন" className="h-[470px] w-[230px] rotate-6 border-line-strong p-2.5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Operators and payment methods */}
        <section className="mx-auto max-w-[1160px] px-5 pt-16 md:px-8">
          <div data-reveal className="flex flex-col items-center gap-5 rounded-[20px] border border-line bg-panel px-5 py-6 md:flex-row md:justify-center md:gap-9 md:px-8">
            <span className="text-[15px] text-muted md:text-base">সাপোর্টেড:</span>
            <ul className="flex flex-wrap justify-center gap-3" aria-label="অপারেটর">
              {OPERATORS.map((o) => (
                <li key={o.src}>
                  <Image src={o.src} alt={o.alt} width={48} height={48} className="h-12 w-12 rounded-xl bg-white object-contain p-1.5 transition-transform duration-300 hover:-translate-y-1" />
                </li>
              ))}
            </ul>
            <span className="hidden h-9 w-px bg-line-strong md:block" aria-hidden="true" />
            <ul className="grid grid-cols-4 gap-3" aria-label="পেমেন্ট মাধ্যম">
              {PAYMENTS.map((p) => (
                <li key={p.src}>
                  <Image src={p.src} alt={p.alt} width={72} height={48} className="h-12 w-[68px] rounded-xl bg-white object-contain p-1.5 transition-transform duration-300 hover:-translate-y-1" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-[1160px] scroll-mt-24 px-5 pt-24 md:px-8 md:pt-28">
          <h2 data-reveal className="text-center text-[30px] font-bold text-white md:text-[40px]">
            যা যা পাচ্ছেন
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {FEATURES.map((f, i) => (
              <article
                key={f.title}
                data-reveal
                className="group flex gap-4 rounded-[20px] border border-line bg-panel p-6 transition-[border-color,background-color,transform] duration-500 hover:-translate-y-1 hover:border-brand/50 hover:bg-[#0d2018] md:flex-col md:gap-2.5 md:p-8"
              >
                <span className="font-display pt-1 text-[15px] font-extrabold text-brand-soft md:pt-0">
                  {toBanglaDigits(String(i + 1).padStart(2, "0"))}
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-xl font-bold text-white md:text-[22px]">{f.title}</h3>
                  <p className="text-[16px] leading-[1.65] text-muted md:text-[17px]">{f.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Screenshots */}
        <section id="screens" className="mx-auto max-w-[1160px] scroll-mt-24 px-5 pt-24 md:px-8 md:pt-28">
          <h2 data-reveal className="mb-10 text-center text-[30px] font-bold text-white md:text-[40px]">
            অ্যাপের ভেতরটা দেখুন
          </h2>
          <ScreensCarousel screens={SCREENS} />
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-[1160px] scroll-mt-24 px-5 pt-24 md:px-8 md:pt-28">
          <h2 data-reveal className="text-center text-[30px] font-bold text-white md:text-[40px]">
            সাধারণ প্রশ্নোত্তর
          </h2>
          <Faq items={FAQ} />
        </section>

        {/* Download */}
        <section id="download" className="mx-auto max-w-[1160px] scroll-mt-24 px-5 pt-24 md:px-8 md:pt-28">
          <div data-pop className="flex flex-col items-center gap-5 rounded-[28px] bg-brand px-6 py-12 text-center text-brand-deep md:px-10 md:py-16">
            <h2 className="text-[30px] leading-[1.3] font-bold md:text-[44px]">এখনই শুরু করুন — একদম ফ্রি</h2>
            <p className="text-base leading-relaxed text-green-900 md:text-[19px]">
              ভার্সন {version} · Android 5.0+ · {size} MB
              <br className="md:hidden" />
              <span className="hidden md:inline"> · </span>
              iPhone বা কম্পিউটারে ওয়েব অ্যাপ ব্যবহার করুন
            </p>
            <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <a
                href={customer.downloadUrl}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-deep px-8 py-4 text-lg font-bold text-white transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98]"
              >
                <DownloadIcon />
                APK ডাউনলোড করুন
              </a>
              <a
                href={customer.downloadUrlV7a}
                className="inline-flex items-center justify-center rounded-full border-2 border-brand-deep px-7 py-4 text-lg font-bold transition-colors duration-300 hover:bg-brand-deep hover:text-white"
              >
                পুরনো ফোনের জন্য (v7a)
              </a>
            </div>
            <p className="max-w-[560px] text-[15px] leading-relaxed text-green-900">
              Chrome সতর্ক করলে &quot;Download anyway&quot; চাপুন, তারপর ফাইলে ট্যাপ করে Install দিন।
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
