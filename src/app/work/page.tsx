import { SAMPLE_WORKS } from "@/lib/works";

export default function WorkArchivePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Work Archive</h1>
      <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
        {SAMPLE_WORKS.map((work) => (
          <div key={work.slug} className="flex items-center justify-between py-3 text-sm">
            <span className="font-medium">{work.title}</span>
            <span className="text-neutral-500">{work.typology} · {work.year}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
