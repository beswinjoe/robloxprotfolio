import Image from "next/image";

const studies = [
  { slug: "grove", name: "Grove island", detail: "Daylight palette", alt: "A smiling, faceted blue island with mossy banks and square green tree canopies." },
  { slug: "moon", name: "Moonlit island", detail: "Crystal variation", alt: "An indigo island creature with violet crystals and lilac-tipped trees." },
];

export function ModelingSection() {
  return (
    <section id="modeling" aria-labelledby="modeling-title" className="mx-auto max-w-7xl scroll-mt-20 border-t border-gray-100 px-4 py-20 sm:px-6 lg:px-8">
      <h2 id="modeling-title" className="text-3xl font-extrabold tracking-tight sm:text-4xl">3D Modeling</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">
        I model stylized worlds for Roblox, from tiny island characters to planets with sweeping rings.
      </p>
      <figure className="mt-8 overflow-hidden rounded-2xl border border-gray-200 md:grid md:grid-cols-[3fr_2fr]">
        <Image src="/modeling/ringed-world.webp" alt="A blue and violet planet model with a glossy, uneven surface and dark rings tilted across its face." width={936} height={702} sizes="(min-width: 1280px) 730px, (min-width: 768px) 58vw, 100vw" className="w-full" />
        <figcaption className="flex flex-col justify-center gap-2 p-6 sm:p-9">
          <span className="text-xs font-semibold uppercase tracking-wider text-rose-600">Original model</span>
          <h3 className="text-2xl font-bold tracking-tight">Ringed world</h3>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">I built the silhouette around a tilted ring that sweeps past the planet’s edge. Blue and violet reflections pick out the facets across its surface.</p>
        </figcaption>
      </figure>
      <h3 className="mb-4 mt-9 text-xl font-bold tracking-tight">Sample studies</h3>
      <div className="grid gap-5 sm:grid-cols-2">
        {studies.map(({ slug, name, detail, alt }) => (
          <figure key={slug} className="overflow-hidden rounded-2xl border border-gray-200">
            <Image src={`/modeling/${slug}.webp`} width={880} height={680} sizes="(min-width: 640px) 50vw, 100vw" alt={alt} className="w-full" />
            <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4">
              <span className="font-bold">{name}</span>
              <span className="text-sm text-slate-600">{detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
