import Image from "next/image";

export function ModelingSection() {
  return (
    <section id="modeling" aria-labelledby="modeling-title" className="mx-auto max-w-7xl scroll-mt-20 border-t border-gray-100 px-4 py-20 sm:px-6 lg:px-8">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-rose-600">3D Modeling</p>
      <h2 id="modeling-title" className="mb-8 text-3xl font-extrabold tracking-tight sm:text-4xl">
        Wanna see my builds?
      </h2>
      <div className="grid gap-6 md:grid-cols-[1fr_1.6fr]">
        <figure>
          <Image
            src="/modeling/speaker-mech.webp"
            alt="Red and black blocky mech with stacked speakers above its shoulders and a faceted chest light."
            width={840}
            height={840}
            sizes="(min-width: 1280px) 460px, (min-width: 768px) 38vw, 100vw"
            className="w-full rounded-2xl"
          />
          <figcaption className="mt-3 text-lg font-bold tracking-tight">Speaker Mech</figcaption>
        </figure>
        <figure>
          <Image
            src="/modeling/galaxy-eggs.webp"
            alt="Six galaxy-patterned eggs in two rows, each surrounded by orbital rings and floating crystals."
            width={1392}
            height={870}
            sizes="(min-width: 1280px) 740px, (min-width: 768px) 61vw, 100vw"
            className="w-full rounded-2xl"
          />
          <figcaption className="mt-3 text-lg font-bold tracking-tight">Galaxy Eggs</figcaption>
        </figure>
      </div>
    </section>
  );
}
