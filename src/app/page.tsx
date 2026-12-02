import { SAMPLE_WORKS } from "@/lib/works";

export default function PlatePage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Works drawn at one shared scale</h1>
        <p className="max-w-2xl text-neutral-600">
          Comparative figure-ground plate starter. Each building footprint is normalized to a shared
          1:500 coordinate box.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {SAMPLE_WORKS.map((work) => (
          <figure key={work.slug} className="border border-neutral-200 p-5">
            <svg viewBox="0 0 85 85" className="h-36 w-full">
              <path
                d={work.pathD}
                fill={work.status === "Completed" ? "#171717" : "none"}
                stroke="#171717"
                strokeWidth="2"
              />
            </svg>
            <figcaption className="mt-4">
              <p className="font-medium">{work.title}</p>
              <p className="text-xs text-neutral-500">{work.typology}, {work.year}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
