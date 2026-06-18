import { kpiData } from "../data/mockData";

export default function KPISection() {
  return (
    <div className="grid md:grid-cols-4 gap-5">
      {kpiData.map((item) => (
        <div
          key={item.title}
          className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
        >
          <p className="text-slate-500">{item.title}</p>

          <h2 className="text-3xl font-bold mt-2">{item.value}</h2>

          <p className="text-green-600 mt-2">{item.change}</p>
        </div>
      ))}
    </div>
  );
}