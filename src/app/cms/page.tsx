import { SAMPLE_WORKS } from "@/lib/works";

export default function StudioCmsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Studio CMS — Projects</h1>
      <table className="w-full border-collapse border border-neutral-200 text-left text-sm">
        <thead className="bg-neutral-50 text-neutral-600">
          <tr>
            <th className="p-3">Title</th>
            <th className="p-3">Typology</th>
            <th className="p-3">Year</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {SAMPLE_WORKS.map((work) => (
            <tr key={work.slug} className="border-t border-neutral-200">
              <td className="p-3 font-medium">{work.title}</td>
              <td className="p-3">{work.typology}</td>
              <td className="p-3">{work.year}</td>
              <td className="p-3">{work.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
