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
        Stylized characters and miniature environments for Roblox. I build the silhouette first, then use color, materials and small details to give each model its personality.
      </p>
      <dl className="my-8 grid gap-5 border-y border-gray-100 py-6 sm:grid-cols-3">
        <div><dt className="font-bold">Character modeling</dt><dd className="mt-1 text-sm leading-relaxed text-slate-600">Rounded eyes and a simple smile keep expressions readable against angular forms.</dd></div>
        <div><dt className="font-bold">Environment modeling</dt><dd className="mt-1 text-sm leading-relaxed text-slate-600">Layered stone, moss banks and clusters of trees turn a tiny island into a habitat.</dd></div>
        <div><dt className="font-bold">Materials and lighting</dt><dd className="mt-1 text-sm leading-relaxed text-slate-600">Glossy water catches the light while softer foliage frames the face.</dd></div>
      </dl>
      <h3 className="mb-4 text-xl font-bold tracking-tight">Sample studies</h3>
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
