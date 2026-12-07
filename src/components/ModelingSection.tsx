import Image from "next/image";
import { Download } from "lucide-react";

export function ModelingSection() {
  return (
    <section id="modeling" aria-labelledby="modeling-title" className="mx-auto max-w-7xl scroll-mt-20 border-t border-gray-100 px-4 py-20 sm:px-6 lg:px-8">
      <h2 id="modeling-title" className="mb-8 text-3xl font-extrabold tracking-tight sm:text-4xl">3D Modeling</h2>
      <article className="grid overflow-hidden rounded-3xl border border-gray-200 bg-white md:grid-cols-[3fr_2fr]">
        <Image src="/workbench-study.webp" width={800} height={512} alt="Isometric view of a timber workbench with a green bench vise, hammer and wood stock." className="h-full w-full object-cover" />
        <div className="flex flex-col items-start justify-center p-7 lg:p-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-rose-600">Environment prop study</p>
          <h3 className="text-3xl font-bold tracking-tight">Workshop bench</h3>
          <p className="mt-4 max-w-prose leading-relaxed text-slate-600">
            A low-poly workbench built from anchored Roblox parts. Open the model in Studio to inspect the joinery, recolor the vise or rearrange the tools for your own scene.
          </p>
          <a href="/workshop-bench.rbxmx" download className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800">
            <Download size={16} aria-hidden="true" /> Download model <span className="text-xs text-slate-300">.rbxmx</span>
          </a>
        </div>
      </article>
    </section>
  );
}
