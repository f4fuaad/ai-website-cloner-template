import Image from "next/image";

export function FindBoutique() {
  return (
    <section data-theme="dark" className="relative bg-black text-white">
      <div className="relative h-[60vh] min-h-[480px] w-full overflow-hidden">
        <Image
          src="/images/lookbook-horiz-royal-oak-offshore.jpg"
          alt="AP boutique"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-start justify-end p-8 md:p-16 lg:p-24 max-w-[800px]">
          <h2 className="ap-display text-[44px] md:text-[64px] lg:text-[80px] leading-[1]">
            Find a boutique
          </h2>
          <p className="mt-6 text-[15px] md:text-[16px] leading-[1.55] font-light opacity-90 max-w-[58ch]">
            We invite you to visit our AP Houses and boutiques to explore a variety of Audemars
            Piguet timepieces and receive expert watch servicing from our skilled professionals,
            by appointment or walk-in.
          </p>
          <a href="#" className="ap-pill ap-pill-dark mt-8 text-white">
            <span>Explore all boutiques</span>
          </a>
        </div>
      </div>
    </section>
  );
}
