import Image from "next/image";

export function APChroniclesTextImage() {
  return (
    <section data-theme="light" className="bg-white text-[var(--ap-brand)] py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-20 grid gap-10 md:gap-16 lg:grid-cols-2 items-center">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/images/lookbook-horiz-code1159.jpg"
            alt="AP Chronicles archives"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="lg:pl-8">
          <p className="ap-eyebrow text-[var(--ap-grey-3)]">AP Chronicles</p>
          <h2 className="ap-display mt-6 text-[40px] md:text-[56px] lg:text-[64px] leading-[1.05]">
            A living archive<br />of haute horlogerie
          </h2>
          <p className="mt-6 max-w-[52ch] text-[15px] md:text-[16px] leading-[1.65] font-light text-[var(--ap-grey-5)]">
            Travel back in time and immerse yourself into Audemars Piguet&apos;s universe through enriched
            articles, technical sheets of models and calibres as well as exclusive anecdotes and
            archival footages uncovered by our Heritage team.
          </p>
          <a
            href="#"
            className="ap-link mt-8 text-[var(--ap-brand)] border-[var(--ap-brand)]"
          >
            Discover
          </a>
        </div>
      </div>
    </section>
  );
}
