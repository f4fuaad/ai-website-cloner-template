export function CraftingDualText() {
  return (
    <section data-theme="light" className="bg-[var(--ap-light-beige)] text-[var(--ap-brand)] py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12 lg:px-20 grid gap-10 md:gap-16 lg:grid-cols-2">
        <div>
          <p className="ap-eyebrow text-[var(--ap-grey-3)]">Audemars Piguet</p>
          <h2 className="ap-display mt-6 text-[44px] md:text-[64px] lg:text-[80px] leading-[1]">
            Crafting time<br />since 1875
          </h2>
        </div>
        <div className="lg:pt-10 max-w-[55ch]">
          <p className="text-[15px] md:text-[16px] leading-[1.65] font-light text-[var(--ap-grey-5)]">
            Our craftsmanship thrives at the crossroads of tradition and innovation. Guided by the
            collective expertise of artisans across generations, every line, component and gesture
            brings aesthetic expression and technical mastery into a singular vision of fine
            watchmaking.
          </p>
          <a
            href="#"
            className="ap-link mt-8 text-[var(--ap-brand)] border-[var(--ap-brand)]"
          >
            Discover our story
          </a>
        </div>
      </div>
    </section>
  );
}
