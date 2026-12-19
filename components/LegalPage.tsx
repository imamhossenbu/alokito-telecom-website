import Header from "@/components/Header";
import SiteFooter from "@/components/SiteFooter";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-[820px] px-5 pt-[120px] md:px-8 md:pt-[150px]">
        <h1 className="text-[34px] leading-tight font-bold text-white md:text-[46px]">{title}</h1>
        <p className="mt-3 text-[15px] text-muted">সর্বশেষ হালনাগাদ: {updated}</p>
        <article className="legal mt-10 border-t border-line pt-8">{children}</article>
      </main>
      <SiteFooter />
    </>
  );
}
